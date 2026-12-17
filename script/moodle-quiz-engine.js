/* ==========================================================================
   Motor Universal de Cuestionarios en Formato Moodle · 2º DAM
   - 6 Formas de examen: Simulacro, Rápido (10), Corrección Inmediata,
     Supervivencia (3 vidas), Repaso de Falladas/Marcadas y Modo Revisión.
   - 5 Tipos de preguntas Moodle: Opción única (a/b/c/d), Verdadero/Falso,
     Respuesta múltiple, Emparejamiento y Completar sintaxis (Cloze).
   - Puntuación exacta: Buenas +1 · Malas -1/3 (-0,33) · En blanco 0.
   - Rotación automática sin repetir al entregar, cronómetro y barajar opciones.
   ========================================================================== */
(function () {
  "use strict";

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatComma(num) {
    return Number(num).toFixed(2).replace(".", ",");
  }

  function formatClock(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function normAnswer(str) {
    return String(str || "")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  const KIND_LABELS = {
    single: "Opción única (a/b/c/d)",
    tf: "Verdadero / Falso",
    multi: "Respuesta múltiple",
    match: "Emparejamiento",
    fill: "Completar sintaxis"
  };

  window.createMoodleQuiz = function createMoodleQuiz(cfg) {
    const QUESTIONS = cfg.questions || [];
    const EXAM_COMPOSITION = Array.isArray(cfg.examComposition) ? cfg.examComposition : null;
    const EXAM_SIZE = cfg.examSize || (EXAM_COMPOSITION ? EXAM_COMPOSITION.reduce((s, slot) => s + (slot.count || 0), 0) : 30);
    const QUICK_SIZE = cfg.quickSize || 10;
    const PENALTY = typeof cfg.penalty === "number" ? cfg.penalty : 1 / 3;
    const HAS_PENALTY = PENALTY > 0;
    const SCORING_BY_KIND = cfg.scoringByKind || null;
    const KIND_LABELS_MAP = Object.assign({}, KIND_LABELS, cfg.kindLabels || {});
    const RULES_TEXT = typeof cfg.rulesText === "string" ? cfg.rulesText : null;
    const STORAGE_KEY = cfg.storageKey || "moodle_quiz_v2";
    const BLOCKS = cfg.blocks || [{ id: "all", label: "Todo el tema" }];
    const TYPE_FILTERS = cfg.typeFilters || [{ id: "all", label: "Todos los tipos" }];
    const TYPE_FIELD = cfg.typeField || "kind"; // "category" (AD) o "kind" (OPTATIVA)
    const STRICT_EXAM_FORMAT = !!cfg.strictExamFormat;

    function loadHistory() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          const validIds = new Set(QUESTIONS.map((q) => q.id));
          return {
            seenIds: Array.isArray(parsed.seenIds) ? parsed.seenIds.filter((id) => validIds.has(id)) : [],
            mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes.filter((id) => validIds.has(id)) : [],
            flagged: Array.isArray(parsed.flagged) ? parsed.flagged.filter((id) => validIds.has(id)) : [],
            attempt: Number(parsed.attempt) || 1,
            bestStreak: Number(parsed.bestStreak) || 0
          };
        }
      } catch (e) {}
      return { seenIds: [], mistakes: [], flagged: [], attempt: 1, bestStreak: 0 };
    }

    function saveHistory() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          seenIds: history.seenIds,
          mistakes: history.mistakes,
          flagged: history.flagged,
          attempt: history.attempt,
          bestStreak: history.bestStreak
        }));
      } catch (e) {}
    }

    const history = loadHistory();

    const state = {
      mode: "exam", // exam | quick | instant | survival | mistakes | review
      blockFilter: "all",
      typeFilter: "all",
      shuffleOptions: false,
      timerMinutes: 0,
      secondsLeft: 0,
      timerRunning: false,
      order: [],
      optOrder: {},       // { [qId]: [{ key, origKey, opt }] }
      matchChoices: {},   // { [qId]: [string, ...] }
      answers: {},        // single: origKey | tf: true/false | multi: [origKey] | match: {pId: val} | fill: string
      checked: {},        // { [qId]: true }
      hints: {},          // { [qId]: true }
      submitted: false,
      reviewOverlay: false,
      attempt: history.attempt,
      // Supervivencia
      survivalIndex: 0,
      survivalLives: 3,
      survivalStreak: 0,
      survivalOver: false
    };

    let timerHandle = null;

    function stopTimer() {
      if (timerHandle) {
        clearInterval(timerHandle);
        timerHandle = null;
      }
      state.timerRunning = false;
    }

    function getQuestionById(id) {
      return QUESTIONS.find((q) => q.id === id);
    }

    function getKind(q) {
      return q.kind || "single";
    }

    function getPoints(q) {
      const kind = getKind(q);
      if (SCORING_BY_KIND && SCORING_BY_KIND[kind] && typeof SCORING_BY_KIND[kind].points === "number") {
        return SCORING_BY_KIND[kind].points;
      }
      return typeof q.points === "number" ? q.points : 1;
    }

    function getPenalty(q) {
      const kind = getKind(q);
      if (SCORING_BY_KIND && SCORING_BY_KIND[kind] && typeof SCORING_BY_KIND[kind].penalty === "number") {
        return SCORING_BY_KIND[kind].penalty;
      }
      return typeof q.penalty === "number" ? q.penalty : PENALTY;
    }

    function isThird(num) {
      return Math.abs(num - 1 / 3) < 1e-6;
    }

    function drawWithComposition(pool, useRotation, prevOrder) {
      if (!EXAM_COMPOSITION || !EXAM_COMPOSITION.length || state.blockFilter !== "all" || state.typeFilter !== "all") {
        return drawFromPool(pool, EXAM_SIZE, useRotation, prevOrder);
      }
      let picked = [];
      EXAM_COMPOSITION.forEach((slot) => {
        const subPool = pool.filter((q) => getKind(q) === slot.kind);
        const subIds = new Set(subPool.map((q) => q.id));
        const subPrev = (prevOrder || []).filter((id) => subIds.has(id));
        picked = picked.concat(drawFromPool(subPool, slot.count, useRotation, subPrev));
      });
      return picked;
    }

    function getFilteredPool() {
      return QUESTIONS.filter((q) => {
        if (state.blockFilter !== "all" && q.block !== state.blockFilter) return false;
        if (state.typeFilter !== "all") {
          const val = TYPE_FIELD === "category" ? q.category : getKind(q);
          if (val !== state.typeFilter) return false;
        }
        return true;
      });
    }

    function buildOptionMaps(ids) {
      const letters = ["a", "b", "c", "d", "e", "f"];
      state.optOrder = {};
      state.matchChoices = {};
      ids.forEach((qId) => {
        const q = getQuestionById(qId);
        if (!q) return;
        const kind = getKind(q);
        if ((kind === "single" || kind === "multi") && Array.isArray(q.options)) {
          const list = state.shuffleOptions ? shuffleArray(q.options) : q.options.slice();
          state.optOrder[qId] = list.map((opt, idx) => ({
            displayKey: letters[idx] || opt.key,
            origKey: opt.key,
            opt
          }));
        }
        if (kind === "match" && Array.isArray(q.pairs)) {
          state.matchChoices[qId] = shuffleArray(q.pairs.map((p) => p.right));
        }
      });
    }

    function drawFromPool(pool, count, useRotation, excludeIds) {
      const allIds = pool.map((q) => q.id);
      if (!allIds.length) return [];
      const target = Math.min(count, allIds.length);
      if (!useRotation) {
        return shuffleArray(allIds).slice(0, target);
      }

      const seenSet = new Set(history.seenIds);
      const excludeSet = new Set(excludeIds || []);
      const unseen = allIds.filter((id) => !seenSet.has(id));
      let picked = [];

      if (unseen.length >= target) {
        picked = shuffleArray(unseen).slice(0, target);
      } else {
        picked = shuffleArray(unseen);
        const restNoPrev = allIds.filter((id) => !picked.includes(id) && !excludeSet.has(id));
        picked = picked.concat(shuffleArray(restNoPrev).slice(0, target - picked.length));
        if (picked.length < target) {
          const rest = allIds.filter((id) => !picked.includes(id));
          picked = picked.concat(shuffleArray(rest).slice(0, target - picked.length));
        }
        // Reiniciar vistos solo para este pool cuando se completa el ciclo
        const poolSet = new Set(allIds);
        history.seenIds = history.seenIds.filter((id) => !poolSet.has(id));
      }

      const updatedSeen = new Set(history.seenIds);
      picked.forEach((id) => updatedSeen.add(id));
      history.seenIds = Array.from(updatedSeen);
      saveHistory();
      return picked;
    }

    function setupSession(opts) {
      const options = opts || {};
      stopTimer();

      const prevOrder = state.order.slice();
      const pool = getFilteredPool();

      state.answers = {};
      state.checked = {};
      state.hints = {};
      state.submitted = false;
      state.reviewOverlay = false;
      state.survivalIndex = 0;
      state.survivalLives = 3;
      state.survivalStreak = 0;
      state.survivalOver = false;

      if (options.incrementAttempt) {
        history.attempt = (history.attempt || 1) + 1;
        state.attempt = history.attempt;
        saveHistory();
      }

      if (options.keepSameOrder && prevOrder.length) {
        state.order = prevOrder;
      } else if (state.mode === "exam") {
        state.order = drawWithComposition(pool, true, prevOrder);
      } else if (state.mode === "quick") {
        state.order = drawFromPool(pool, QUICK_SIZE, false, prevOrder);
      } else if (state.mode === "instant") {
        state.order = drawWithComposition(pool, false, prevOrder);
      } else if (state.mode === "survival") {
        state.order = shuffleArray(pool.map((q) => q.id));
      } else if (state.mode === "mistakes") {
        const focusSet = new Set([...history.mistakes, ...history.flagged]);
        const filteredFocus = pool.filter((q) => focusSet.has(q.id)).map((q) => q.id);
        state.order = shuffleArray(filteredFocus);
      } else if (state.mode === "review") {
        state.order = pool.map((q) => q.id);
        state.reviewOverlay = true;
      }

      buildOptionMaps(state.order);

      if ((state.mode === "exam" || state.mode === "quick") && state.timerMinutes > 0 && state.order.length > 0) {
        state.secondsLeft = state.timerMinutes * 60;
        startTimer();
      } else {
        state.secondsLeft = 0;
      }
    }

    function startTimer() {
      stopTimer();
      if (state.secondsLeft <= 0) return;
      state.timerRunning = true;
      timerHandle = setInterval(() => {
        const container = document.getElementById("quiz-container");
        if (!container) {
          stopTimer();
          return;
        }
        if (state.submitted || (state.mode !== "exam" && state.mode !== "quick")) {
          stopTimer();
          return;
        }
        state.secondsLeft--;
        const pill = container.querySelector("#moodle-timer-display");
        if (pill) {
          pill.textContent = `⏱ ${formatClock(state.secondsLeft)}`;
          pill.classList.toggle("is-low", state.secondsLeft <= 120);
        }
        if (state.secondsLeft <= 0) {
          stopTimer();
          finalizeAttempt(container);
        }
      }, 1000);
    }

    function isAnswered(q) {
      const ans = state.answers[q.id];
      const kind = getKind(q);
      if (kind === "single") return typeof ans === "string" && ans.length > 0;
      if (kind === "tf") return typeof ans === "boolean";
      if (kind === "multi") return Array.isArray(ans) && ans.length > 0;
      if (kind === "match") {
        if (!ans || typeof ans !== "object") return false;
        return Object.values(ans).some((v) => typeof v === "string" && v.length > 0);
      }
      if (kind === "fill") return typeof ans === "string" && ans.trim().length > 0;
      return false;
    }

    function evaluateQuestion(q) {
      const pts = getPoints(q);
      const pen = getPenalty(q);
      const ptsStr = formatComma(pts);

      if (!isAnswered(q)) {
        return { status: "blank", score: 0, maxScore: pts, penalty: pen, label: "Sin contestar", scoreText: `Se puntúa como 0 sobre ${ptsStr}` };
      }

      const ans = state.answers[q.id];
      const kind = getKind(q);
      let ok = false;

      if (kind === "single") {
        ok = ans === q.correct;
      } else if (kind === "tf") {
        ok = ans === q.correct;
      } else if (kind === "multi") {
        const chosenSet = new Set(ans);
        const correctArr = Array.isArray(q.correct) ? q.correct : [];
        ok = chosenSet.size === correctArr.length && correctArr.every((k) => chosenSet.has(k));
      } else if (kind === "match") {
        ok = q.pairs.every((p) => ans[p.id] === p.right);
      } else if (kind === "fill") {
        const n = normAnswer(ans);
        const accepted = Array.isArray(q.accepted) ? q.accepted : [q.displayAnswer || ""];
        ok = accepted.some((a) => normAnswer(a) === n);
      }

      if (ok) {
        return { status: "correct", score: pts, maxScore: pts, penalty: pen, label: "Correcta", scoreText: `Se puntúa ${ptsStr} sobre ${ptsStr}` };
      }
      return {
        status: "wrong",
        score: -pen,
        maxScore: pts,
        penalty: pen,
        label: "Incorrecta",
        scoreText: pen > 0 ? `Se puntúa -${formatComma(pen)} sobre ${ptsStr}` : `Se puntúa 0,00 sobre ${ptsStr}`
      };
    }

    function recordOutcomeInHistory(q, status) {
      if (status === "wrong") {
        if (!history.mistakes.includes(q.id)) {
          history.mistakes.push(q.id);
          saveHistory();
        }
      } else if (status === "correct") {
        const idx = history.mistakes.indexOf(q.id);
        if (idx !== -1) {
          history.mistakes.splice(idx, 1);
          saveHistory();
        }
      }
    }

    function computeTotals(idsList) {
      const ids = idsList || state.order;
      let correct = 0, wrong = 0, blank = 0, rawScore = 0, maxScore = 0;
      const byKind = {};
      ids.forEach((qId) => {
        const q = getQuestionById(qId);
        if (!q) return;
        const kind = getKind(q);
        const pts = getPoints(q);
        const pen = getPenalty(q);
        const r = evaluateQuestion(q);
        maxScore += pts;
        rawScore += r.score;
        if (!byKind[kind]) {
          byKind[kind] = { correct: 0, wrong: 0, blank: 0, points: pts, penalty: pen, score: 0, maxScore: 0 };
        }
        byKind[kind].maxScore += pts;
        byKind[kind].score += r.score;
        if (r.status === "correct") { correct++; byKind[kind].correct++; }
        else if (r.status === "wrong") { wrong++; byKind[kind].wrong++; }
        else { blank++; byKind[kind].blank++; }
      });
      rawScore = Math.round(rawScore * 10000) / 10000;
      maxScore = Math.round(maxScore * 10000) / 10000;
      const clampedScore = Math.max(0, rawScore);
      const denom = maxScore || 1;
      const grade10 = (clampedScore / denom) * 10;
      const pct = (clampedScore / denom) * 100;
      return { correct, wrong, blank, rawScore, clampedScore, maxScore, grade10, pct, total: ids.length, byKind };
    }

    function isQuestionRevealed(qId) {
      return state.submitted || state.reviewOverlay || state.mode === "review" || !!state.checked[qId];
    }

    function finalizeAttempt(container) {
      stopTimer();
      state.submitted = true;
      state.order.forEach((qId) => {
        const q = getQuestionById(qId);
        if (!q) return;
        const res = evaluateQuestion(q);
        recordOutcomeInHistory(q, res.status);
      });
      renderQuiz(container);
      const sum = container.querySelector("#moodle-summary-box");
      if (sum) sum.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function renderOptionContent(opt) {
      let html = "";
      if (opt.text) html += `<div class="moodle-opt-text">${opt.text}</div>`;
      if (opt.code) html += `<pre class="moodle-opt-code"><code>${esc(opt.code)}</code></pre>`;
      return html;
    }

    function renderCorrectAnswerBlock(q) {
      const kind = getKind(q);

      if (kind === "single") {
        const mapped = (state.optOrder[q.id] || []).find((m) => m.origKey === q.correct);
        const opt = mapped ? mapped.opt : q.options.find((o) => o.key === q.correct);
        const letter = mapped ? mapped.displayKey : q.correct;
        if (!opt) return "";
        if (opt.code && !opt.text) {
          return `<div class="moodle-rightanswer-label">La respuesta correcta es (${letter}):</div><pre class="moodle-code"><code>${esc(opt.code)}</code></pre>`;
        }
        if (opt.text && !opt.code) {
          return `<div class="moodle-rightanswer-label">La respuesta correcta es (${letter}):</div><div>${opt.text}</div>`;
        }
        return `<div class="moodle-rightanswer-label">La respuesta correcta es (${letter}):</div>${renderOptionContent(opt)}`;
      }

      if (kind === "tf") {
        return `<div class="moodle-rightanswer-label">La respuesta correcta es:</div><div><strong>${q.correct ? "Verdadero" : "Falso"}</strong></div>`;
      }

      if (kind === "multi") {
        const map = state.optOrder[q.id] || q.options.map((o) => ({ displayKey: o.key, origKey: o.key, opt: o }));
        const correctItems = map.filter((m) => q.correct.includes(m.origKey));
        const itemsHtml = correctItems.map((m) => `<li><strong>${m.displayKey}.</strong> ${m.opt.text || `<code>${esc(m.opt.code)}</code>`}</li>`).join("");
        return `<div class="moodle-rightanswer-label">Las respuestas correctas son:</div><ul style="margin:.25rem 0 0;padding-left:1.25rem">${itemsHtml}</ul>`;
      }

      if (kind === "match") {
        const rows = q.pairs.map((p) => `<li><strong>${p.left}</strong> → ${p.right}</li>`).join("");
        return `<div class="moodle-rightanswer-label">Emparejamiento correcto:</div><ul style="margin:.25rem 0 0;padding-left:1.25rem">${rows}</ul>`;
      }

      if (kind === "fill") {
        return `<div class="moodle-rightanswer-label">La respuesta correcta es:</div><pre class="moodle-code"><code>${esc(q.displayAnswer || (q.accepted && q.accepted[0]) || "")}</code></pre>`;
      }

      return "";
    }

    function renderQuestionBody(q, visualIndex, revealed, locked) {
      const kind = getKind(q);

      if (kind === "single") {
        const chosen = state.answers[q.id] || null;
        const map = state.optOrder[q.id] || q.options.map((o) => ({ displayKey: o.key, origKey: o.key, opt: o }));
        const optionsHtml = map.map(({ displayKey, origKey, opt }) => {
          const isSelected = chosen === origKey;
          const isCorrect = origKey === q.correct;
          let optCls = "moodle-opt";
          let mark = "";
          let specificFb = "";

          if (isSelected) optCls += " is-selected";
          if (revealed) {
            if (isCorrect) {
              optCls += " opt-correct";
              mark = `<span class="moodle-opt-mark" aria-label="Correcta">✓</span>`;
            } else if (isSelected) {
              optCls += " opt-wrong";
              mark = `<span class="moodle-opt-mark" aria-label="Incorrecta">✗</span>`;
              if (opt.why) specificFb = `<div class="moodle-specific-fb">${opt.why}</div>`;
            }
          }

          return `
            <label class="${optCls}" data-opt="${origKey}">
              <input type="radio" name="mq_${q.id}" value="${origKey}" ${isSelected ? "checked" : ""} ${locked ? "disabled" : ""}>
              <span class="moodle-opt-letter">${displayKey}.</span>
              <div class="moodle-opt-body">
                ${renderOptionContent(opt)}
                ${specificFb}
              </div>
              ${mark}
            </label>
          `;
        }).join("");

        return `
          <div class="moodle-prompt">Pregunta ${visualIndex} Respuesta · Seleccione una:</div>
          <div class="moodle-options">${optionsHtml}</div>
        `;
      }

      if (kind === "tf") {
        const chosen = state.answers[q.id];
        const choices = [
          { val: true, label: "Verdadero", letter: "a" },
          { val: false, label: "Falso", letter: "b" }
        ];
        const optionsHtml = choices.map((c) => {
          const isSelected = chosen === c.val;
          const isCorrect = q.correct === c.val;
          let optCls = "moodle-opt";
          let mark = "";
          if (isSelected) optCls += " is-selected";
          if (revealed) {
            if (isCorrect) { optCls += " opt-correct"; mark = `<span class="moodle-opt-mark">✓</span>`; }
            else if (isSelected) { optCls += " opt-wrong"; mark = `<span class="moodle-opt-mark">✗</span>`; }
          }
          return `
            <label class="${optCls}">
              <input type="radio" name="mq_tf_${q.id}" value="${c.val ? "true" : "false"}" ${isSelected ? "checked" : ""} ${locked ? "disabled" : ""}>
              <span class="moodle-opt-letter">${c.letter}.</span>
              <div class="moodle-opt-body"><div class="moodle-opt-text"><strong>${c.label}</strong></div></div>
              ${mark}
            </label>
          `;
        }).join("");

        return `
          <div class="moodle-prompt">Pregunta ${visualIndex} Respuesta · Seleccione Verdadero o Falso:</div>
          <div class="moodle-options moodle-options-tf">${optionsHtml}</div>
        `;
      }

      if (kind === "multi") {
        const chosen = Array.isArray(state.answers[q.id]) ? state.answers[q.id] : [];
        const map = state.optOrder[q.id] || q.options.map((o) => ({ displayKey: o.key, origKey: o.key, opt: o }));
        const optionsHtml = map.map(({ displayKey, origKey, opt }) => {
          const isSelected = chosen.includes(origKey);
          const isCorrect = q.correct.includes(origKey);
          let optCls = "moodle-opt";
          let mark = "";
          if (isSelected) optCls += " is-selected";
          if (revealed) {
            if (isCorrect) { optCls += " opt-correct"; mark = `<span class="moodle-opt-mark">✓</span>`; }
            else if (isSelected) { optCls += " opt-wrong"; mark = `<span class="moodle-opt-mark">✗</span>`; }
          }
          return `
            <label class="${optCls}">
              <input type="checkbox" name="mq_multi_${q.id}" value="${origKey}" ${isSelected ? "checked" : ""} ${locked ? "disabled" : ""}>
              <span class="moodle-opt-letter">${displayKey}.</span>
              <div class="moodle-opt-body">${renderOptionContent(opt)}</div>
              ${mark}
            </label>
          `;
        }).join("");

        return `
          <div class="moodle-prompt">Pregunta ${visualIndex} Respuesta · Seleccione TODAS las opciones correctas (${q.correct.length} correctas):</div>
          <div class="moodle-options">${optionsHtml}</div>
        `;
      }

      if (kind === "match") {
        const chosenMap = (state.answers[q.id] && typeof state.answers[q.id] === "object") ? state.answers[q.id] : {};
        const choices = state.matchChoices[q.id] || q.pairs.map((p) => p.right);
        const rowsHtml = q.pairs.map((p) => {
          const val = chosenMap[p.id] || "";
          let rowCls = "moodle-match-row";
          let hintHtml = "";
          if (revealed) {
            if (val === p.right) {
              rowCls += " opt-correct";
            } else {
              rowCls += " opt-wrong";
              hintHtml = `<div class="moodle-match-answer-hint">✓ Correcto: ${p.right}</div>`;
            }
          }
          const opts = `<option value="">— Elegir —</option>` + choices.map((c) =>
            `<option value="${esc(c)}" ${val === c ? "selected" : ""}>${esc(c)}</option>`
          ).join("");
          return `
            <div class="${rowCls}">
              <div class="moodle-match-prompt">${p.left}</div>
              <select class="moodle-match-select" data-match-qid="${q.id}" data-pair-id="${esc(p.id)}" ${locked ? "disabled" : ""}>
                ${opts}
              </select>
              ${hintHtml}
            </div>
          `;
        }).join("");

        return `
          <div class="moodle-prompt">Pregunta ${visualIndex} Respuesta · Empareja cada elemento con su definición:</div>
          <div class="moodle-match-list">${rowsHtml}</div>
        `;
      }

      if (kind === "fill") {
        const val = typeof state.answers[q.id] === "string" ? state.answers[q.id] : "";
        let inputCls = "moodle-fill-input";
        if (revealed) {
          const r = evaluateQuestion(q);
          if (r.status === "correct") inputCls += " opt-correct";
          else if (r.status === "wrong") inputCls += " opt-wrong";
        }
        const hintHtml = (q.hint && state.hints[q.id])
          ? `<div class="moodle-hint-box"><strong>Pista:</strong> ${q.hint}</div>`
          : "";
        return `
          <div class="moodle-prompt">Pregunta ${visualIndex} Respuesta · Escribe la sintaxis o término exacto:</div>
          <div class="moodle-fill-wrap">
            <input type="text" class="${inputCls}" data-fill-qid="${q.id}" value="${esc(val)}" placeholder="${esc(q.placeholder || "Escribe aquí tu respuesta…")}" autocomplete="off" spellcheck="false" ${locked ? "disabled" : ""}>
            ${q.hint && !revealed ? `<button type="button" class="moodle-btn moodle-btn-sm" data-action="toggle-hint" data-qid="${q.id}">${state.hints[q.id] ? "Ocultar pista" : "Ver pista"}</button>` : ""}
          </div>
          ${hintHtml}
        `;
      }

      return "";
    }

    function renderQuestionCard(q, visualIndex) {
      const revealed = isQuestionRevealed(q.id);
      const answered = isAnswered(q);
      const flagged = history.flagged.includes(q.id);
      const evalRes = revealed ? evaluateQuestion(q) : null;
      const kind = getKind(q);
      const pts = getPoints(q);
      const pen = getPenalty(q);
      const ptsStr = formatComma(pts);

      let stateClass = "";
      let stateLabel = answered ? "Respuesta guardada" : "Sin responder aún";
      let gradeLabel = `Puntúa como ${ptsStr}`;

      if (revealed) {
        if ((state.reviewOverlay || state.mode === "review") && !state.submitted && !state.checked[q.id] && !answered) {
          stateClass = "state-review";
          stateLabel = "Modo revisión";
          gradeLabel = `Puntúa como ${ptsStr}`;
        } else {
          stateClass = evalRes.status === "correct" ? "state-correct" : (evalRes.status === "wrong" ? "state-wrong" : "state-blank");
          stateLabel = evalRes.label;
          gradeLabel = evalRes.scoreText;
        }
      }

      const stemHtml = q.stem.map((p) => `<p>${p}</p>`).join("")
        + (q.code ? `<pre class="moodle-code"><code>${esc(q.code)}</code></pre>` : "")
        + `<p><strong>${q.question}</strong></p>`;

      const locked = state.submitted || !!state.checked[q.id] || state.mode === "review";
      const bodyHtml = renderQuestionBody(q, visualIndex, revealed, locked);

      let outcomeHtml = "";
      if (revealed) {
        let verdictText = "Solución de repaso.";
        let verdictCls = "moodle-outcome-verdict";
        if (state.submitted || state.checked[q.id] || answered) {
          if (evalRes.status === "correct") {
            verdictText = `Respuesta correcta (+${ptsStr}).`;
            verdictCls += " verdict-ok";
          } else if (evalRes.status === "wrong") {
            verdictText = pen > 0
              ? (isThird(pen) ? "Respuesta incorrecta (-1/3 = -0,33)." : `Respuesta incorrecta (-${formatComma(pen)}).`)
              : "Respuesta incorrecta (0,00 · no resta).";
            verdictCls += " verdict-bad";
          } else {
            verdictText = pen > 0 ? "Sin contestar (0,00 · ni suma ni resta)." : "Sin contestar (0,00).";
            verdictCls += " verdict-bad";
          }
        }
        outcomeHtml = `
          <div class="moodle-outcome">
            <div class="moodle-outcome-head">Retroalimentación</div>
            <div class="${verdictCls}">${verdictText}</div>
            <p class="moodle-outcome-exp">${q.feedback}</p>
            <div class="moodle-rightanswer">${renderCorrectAnswerBlock(q)}</div>
          </div>
        `;
      }

      const showNextSurvival = state.mode === "survival" && !!state.checked[q.id] && !state.survivalOver;

      const typePillHtml = !STRICT_EXAM_FORMAT
        ? `<div class="moodle-type-pill">${esc(KIND_LABELS_MAP[kind] || "Tipo test")}</div>`
        : (q.categoryLabel ? `<div class="moodle-type-pill">${esc(q.categoryLabel)}</div>` : "");

      return `
        <article class="moodle-que ${stateClass}" id="moodle-q-${q.id}" data-qid="${q.id}">
          <aside class="moodle-info">
            <h3 class="moodle-info-no">Pregunta <span>${visualIndex}</span></h3>
            <div class="moodle-state">${stateLabel}</div>
            <div class="moodle-grade">${gradeLabel}</div>
            <div class="moodle-ref-pill">${esc(q.ref)} · #${q.id}</div>
            ${typePillHtml}
            <div>
              <button type="button" class="moodle-flag-btn ${flagged ? "flagged" : ""}" data-action="flag" data-qid="${q.id}">
                <span>${flagged ? "🚩" : "⚑"}</span>
                <span>${flagged ? "Quitar marca" : "Marcar pregunta"}</span>
              </button>
            </div>
          </aside>

          <div class="moodle-content">
            <div class="moodle-formulation">
              <div class="moodle-section-tag">Enunciado de la pregunta</div>
              <div class="moodle-qtext">${stemHtml}</div>
              ${bodyHtml}
              <div class="moodle-form-actions">
                <button type="button" class="moodle-clear-btn" data-action="clear" data-qid="${q.id}" ${(!answered || locked) ? "disabled" : ""}>
                  Quitar mi elección
                </button>
                <div style="display:flex;gap:.45rem;flex-wrap:wrap">
                  ${showNextSurvival
                    ? `<button type="button" class="moodle-btn moodle-btn-primary moodle-btn-sm" data-action="survival-next">Siguiente pregunta →</button>`
                    : (state.mode !== "review"
                      ? `<button type="button" class="moodle-btn moodle-btn-sm" data-action="check-one" data-qid="${q.id}" ${locked ? "disabled" : ""}>Comprobar pregunta</button>`
                      : "")}
                </div>
              </div>
            </div>
            ${outcomeHtml}
          </div>
        </article>
      `;
    }

    function renderModesBar() {
      const mistakesCount = new Set([...history.mistakes, ...history.flagged]).size;
      const modes = [
        { id: "exam", title: `Simulacro (${EXAM_SIZE})`, sub: cfg.examModeSub || "Examen Moodle real + rotación" },
        { id: "quick", title: `Rápido (${QUICK_SIZE})`, sub: `Repaso corto de ${QUICK_SIZE} preguntas` },
        { id: "instant", title: "Corrección Inmediata", sub: "Feedback al instante en cada clic" },
        { id: "survival", title: "Supervivencia ♥♥♥", sub: `3 vidas · Récord: ${history.bestStreak}` },
        { id: "mistakes", title: `Falladas / Marcadas (${mistakesCount})`, sub: "Machaca solo lo que te cuesta" },
        { id: "review", title: `Modo Revisión (${QUESTIONS.length})`, sub: "Ver todo el banco con soluciones" }
      ];
      return `
        <div class="moodle-modes" role="tablist" aria-label="Formas de examen">
          ${modes.map((m) => `
            <button type="button" class="moodle-mode-btn ${state.mode === m.id ? "active" : ""}" data-action="set-mode" data-mode="${m.id}">
              <span class="moodle-mode-title">${m.title}</span>
              <span class="moodle-mode-sub">${m.sub}</span>
            </button>
          `).join("")}
        </div>
      `;
    }

    function renderFiltersBar() {
      const blockOpts = BLOCKS.map((b) =>
        `<option value="${esc(b.id)}" ${state.blockFilter === b.id ? "selected" : ""}>${esc(b.label)}</option>`
      ).join("");

      const typeOpts = TYPE_FILTERS.map((t) =>
        `<option value="${esc(t.id)}" ${state.typeFilter === t.id ? "selected" : ""}>${esc(t.label)}</option>`
      ).join("");

      const showTimerSelect = state.mode === "exam" || state.mode === "quick";
      const timerOpts = [
        { v: 0, l: "Sin límite" },
        { v: 15, l: "15 min" },
        { v: 25, l: "25 min" },
        { v: 35, l: "35 min" },
        { v: 45, l: "45 min" }
      ].map((t) => `<option value="${t.v}" ${state.timerMinutes === t.v ? "selected" : ""}>${t.l}</option>`).join("");

      return `
        <div class="moodle-filters">
          <label class="moodle-filter-group">
            <span>Temario:</span>
            <select class="moodle-select" data-filter="block">${blockOpts}</select>
          </label>
          <label class="moodle-filter-group">
            <span>${STRICT_EXAM_FORMAT ? "Tipo de enunciado:" : "Tipo de pregunta:"}</span>
            <select class="moodle-select" data-filter="type">${typeOpts}</select>
          </label>
          ${showTimerSelect ? `
            <label class="moodle-filter-group">
              <span>Tiempo:</span>
              <select class="moodle-select" data-filter="timer">${timerOpts}</select>
            </label>
          ` : ""}
          <label class="moodle-check-label">
            <input type="checkbox" data-filter="shuffle-opts" ${state.shuffleOptions ? "checked" : ""}>
            <span>Barajar opciones a/b/c/d</span>
          </label>
        </div>
      `;
    }

    function renderQuiz(container) {
      if (!container) return;

      const pool = getFilteredPool();
      const unseenRemaining = pool.filter((q) => !history.seenIds.includes(q.id)).length;
      const answeredCount = state.order.filter((id) => {
        const q = getQuestionById(id);
        return q && isAnswered(q);
      }).length;
      const totals = computeTotals();

      let liveBarHtml = "";
      if ((state.mode === "exam" || state.mode === "quick") && state.timerMinutes > 0 && state.order.length > 0) {
        liveBarHtml = `
          <div class="moodle-live-bar">
            <span>Modo cronometrado activo (${state.timerMinutes} min)</span>
            <span id="moodle-timer-display" class="moodle-timer-pill ${state.secondsLeft <= 120 ? "is-low" : ""}">
              ⏱ ${state.submitted ? "Finalizado" : formatClock(state.secondsLeft)}
            </span>
          </div>
        `;
      } else if (state.mode === "instant" && state.order.length > 0) {
        const checkedIds = state.order.filter((id) => !!state.checked[id]);
        const liveTotals = computeTotals(checkedIds);
        liveBarHtml = `
          <div class="moodle-live-bar">
            <span>Corrección inmediata · Respondidas: ${checkedIds.length} / ${state.order.length}</span>
            <span class="moodle-streak-pill">
              Buenas: ${liveTotals.correct} · Malas: ${liveTotals.wrong} · Puntos: ${formatComma(liveTotals.clampedScore)}${SCORING_BY_KIND ? ` / ${formatComma(liveTotals.maxScore)}` : ""}
            </span>
          </div>
        `;
      } else if (state.mode === "survival" && state.order.length > 0) {
        const hearts = "♥".repeat(state.survivalLives) + "♡".repeat(Math.max(0, 3 - state.survivalLives));
        liveBarHtml = `
          <div class="moodle-live-bar">
            <span class="moodle-hearts" style="color:${state.survivalLives <= 1 ? "var(--mq-bad)" : "var(--mq-ok)"}">${hearts}</span>
            <div style="display:flex;gap:.5rem;flex-wrap:wrap">
              <span class="moodle-streak-pill">Racha actual: <strong>${state.survivalStreak}</strong></span>
              <span class="moodle-streak-pill">Récord personal: <strong>${history.bestStreak}</strong></span>
            </div>
          </div>
        `;
      }

      let summaryHtml = "";
      if (state.submitted && state.order.length > 0 && state.mode !== "survival") {
        const pass = totals.grade10 >= 5;
        let answersSummaryHtml = `
          <strong>${totals.correct}</strong> buenas (+1) ·
          <strong>${totals.wrong}</strong> malas (${HAS_PENALTY ? (isThird(PENALTY) ? "−1/3" : `−${formatComma(PENALTY)}`) : "0, no restan"}) ·
          <strong>${totals.blank}</strong> en blanco (0)
        `;
        let formulaHtml = `<code>${HAS_PENALTY ? `${totals.correct} × 1 − ${totals.wrong} × ${isThird(PENALTY) ? "1/3" : formatComma(PENALTY)}` : `${totals.correct} × 1`}</code>`;

        if (SCORING_BY_KIND) {
          const orderedKinds = EXAM_COMPOSITION
            ? EXAM_COMPOSITION.map((s) => s.kind).filter((k) => totals.byKind[k])
            : Object.keys(totals.byKind);
          Object.keys(totals.byKind).forEach((k) => {
            if (!orderedKinds.includes(k)) orderedKinds.push(k);
          });
          const breakdownLines = orderedKinds.map((k) => {
            const b = totals.byKind[k];
            const label = esc(KIND_LABELS_MAP[k] || k);
            const penInfo = b.penalty > 0 ? `−${formatComma(b.penalty)}` : "sin penalización";
            return `<div><strong>${label}:</strong> ${b.correct} bien (+${formatComma(b.points)}), ${b.wrong} mal (${penInfo}), ${b.blank} blanco</div>`;
          }).join("");
          answersSummaryHtml = `
            <div><strong>${totals.correct}</strong> buenas · <strong>${totals.wrong}</strong> malas · <strong>${totals.blank}</strong> en blanco</div>
            <div style="font-size:.82rem;color:var(--txt2);margin-top:.2rem">${breakdownLines}</div>
          `;
          const terms = [];
          orderedKinds.forEach((k) => {
            const b = totals.byKind[k];
            if (b.correct > 0) terms.push(`${terms.length ? "+ " : ""}${b.correct} × ${formatComma(b.points)}`);
            if (b.wrong > 0 && b.penalty > 0) terms.push(`− ${b.wrong} × ${formatComma(b.penalty)}`);
          });
          formulaHtml = `<code>${terms.length ? terms.join(" ") : "0"}</code>`;
        }

        summaryHtml = `
          <div class="moodle-summary" id="moodle-summary-box">
            <table>
              <tbody>
                <tr>
                  <th>Estado</th>
                  <td><strong>Finalizado</strong> · Intento #${state.attempt}</td>
                </tr>
                <tr>
                  <th>Resumen de respuestas</th>
                  <td>${answersSummaryHtml}</td>
                </tr>
                <tr>
                  <th>Cálculo y puntos</th>
                  <td>
                    ${formulaHtml} =
                    <strong>${formatComma(totals.clampedScore)} / ${formatComma(totals.maxScore)}</strong>${totals.rawScore < 0 ? ` <small>(bruta: ${formatComma(totals.rawScore)})</small>` : ""}
                  </td>
                </tr>
                <tr>
                  <th>Calificación</th>
                  <td class="${pass ? "moodle-grade-pass" : "moodle-grade-fail"}">
                    ${formatComma(totals.grade10)} de 10,00 (${Math.round(totals.pct)}%) · ${pass ? "Aprobado" : "Suspenso"}
                  </td>
                </tr>
              </tbody>
            </table>
            <div style="padding:.8rem .9rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.65rem;border-top:1px solid var(--mq-info-border);background:var(--mq-info-bg)">
              <span style="font-size:.86rem;color:var(--txt2)">
                ${unseenRemaining > 0
                  ? `Quedan <strong>${unseenRemaining}</strong> preguntas nuevas sin ver en este filtro (${pool.length} totales).`
                  : `Has recorrido todo el banco de este filtro (${pool.length}): el siguiente intento inicia una nueva rotación aleatoria.`}
              </span>
              <div class="moodle-toolbar">
                <button type="button" class="moodle-btn moodle-btn-primary" data-action="new-exam">
                  Cargar otras ${state.mode === "quick" ? QUICK_SIZE : EXAM_SIZE} preguntas nuevas
                </button>
                <button type="button" class="moodle-btn" data-action="retry-same">
                  Repetir estas mismas
                </button>
              </div>
            </div>
          </div>
        `;
      }

      let mainContentHtml = "";
      let navHtml = "";
      let footerHtml = "";

      if (state.order.length === 0) {
        const emptyMsg = state.mode === "mistakes"
          ? "No tienes preguntas falladas ni marcadas (🚩) todavía con los filtros actuales."
          : "No hay preguntas que coincidan con la combinación de filtros seleccionada.";
        mainContentHtml = `
          <div class="moodle-empty">
            <h3>Sin preguntas en esta vista</h3>
            <p>${emptyMsg}</p>
            <button type="button" class="moodle-btn moodle-btn-primary" data-action="set-mode" data-mode="exam">
              Ir al Simulacro de Examen
            </button>
          </div>
        `;
      } else if (state.mode === "survival") {
        let bannerHtml = "";
        if (state.survivalOver) {
          const won = state.survivalLives > 0;
          bannerHtml = `
            <div class="moodle-survival-banner ${won ? "is-win" : ""}">
              <div>
                <strong>${won ? "¡Has completado todas las preguntas del modo Supervivencia!" : "Fin del modo Supervivencia (0 vidas)"}</strong>
                <div>Racha conseguida: <strong>${state.survivalStreak}</strong> aciertos · Récord: <strong>${history.bestStreak}</strong></div>
              </div>
              <button type="button" class="moodle-btn moodle-btn-primary" data-action="new-exam">
                Jugar de nuevo
              </button>
            </div>
          `;
        }
        const curQId = state.order[Math.min(state.survivalIndex, state.order.length - 1)];
        const curQ = getQuestionById(curQId);
        mainContentHtml = `
          ${bannerHtml}
          <div class="moodle-questions">
            ${curQ ? renderQuestionCard(curQ, state.survivalIndex + 1) : ""}
          </div>
        `;
      } else {
        const navTilesHtml = state.order.map((qId, idx) => {
          const q = getQuestionById(qId);
          const revealed = isQuestionRevealed(qId);
          const answered = isAnswered(q);
          const flagged = history.flagged.includes(qId);
          let cls = "moodle-nav-btn";
          let icon = "";

          if (flagged) cls += " is-flagged";
          if (revealed && (state.submitted || state.checked[qId] || answered)) {
            const r = evaluateQuestion(q);
            if (r.status === "correct") { cls += " is-correct"; icon = "✓"; }
            else if (r.status === "wrong") { cls += " is-wrong"; icon = "✗"; }
            else { cls += " is-blank"; icon = "–"; }
          } else if (answered) {
            cls += " is-answered";
          }

          return `
            <button type="button" class="${cls}" data-action="jump" data-qid="${qId}" title="Ir a la pregunta ${idx + 1} (Banco #${qId})">
              <span class="mn-num">${idx + 1}</span>
              <span class="mn-bar">${icon}</span>
            </button>
          `;
        }).join("");

        navHtml = `
          <div class="moodle-nav">
            <div class="moodle-nav-head">
              <span class="moodle-nav-title">Navegación por el cuestionario</span>
              <span class="moodle-nav-progress">Respondidas: ${answeredCount} / ${state.order.length} · Banco filtrado: ${pool.length} (sin ver: ${unseenRemaining})</span>
            </div>
            <div class="moodle-nav-grid">${navTilesHtml}</div>
          </div>
        `;

        mainContentHtml = `
          <div class="moodle-questions">
            ${state.order.map((qId, idx) => renderQuestionCard(getQuestionById(qId), idx + 1)).join("")}
          </div>
        `;

        if (state.mode !== "review") {
          footerHtml = `
            <div class="moodle-footer">
              <span class="moodle-nav-progress">Progreso actual: ${answeredCount} de ${state.order.length} preguntas respondidas</span>
              <div class="moodle-toolbar">
                ${state.submitted
                  ? `<button type="button" class="moodle-btn moodle-btn-primary" data-action="new-exam">Cargar otras ${state.mode === "quick" ? QUICK_SIZE : EXAM_SIZE} preguntas nuevas</button>`
                  : `<button type="button" class="moodle-btn moodle-btn-primary" data-action="submit">Terminar intento y corregir</button>`
                }
                <button type="button" class="moodle-btn" data-action="retry-same">
                  Reiniciar intento actual
                </button>
              </div>
            </div>
          `;
        }
      }

      const topPrimaryBtn = state.mode === "review"
        ? `<button type="button" class="moodle-btn moodle-btn-primary" data-action="set-mode" data-mode="exam">Empezar Simulacro (${EXAM_SIZE} preg.)</button>`
        : state.mode === "survival"
          ? `<button type="button" class="moodle-btn moodle-btn-primary" data-action="new-exam">Reiniciar Supervivencia</button>`
          : (state.submitted
            ? `<button type="button" class="moodle-btn moodle-btn-primary" data-action="new-exam">Cargar otras ${state.mode === "quick" ? QUICK_SIZE : EXAM_SIZE} preguntas nuevas</button>`
            : `<button type="button" class="moodle-btn moodle-btn-primary" data-action="submit">Terminar intento y corregir</button>`);

      container.innerHTML = `
        <div class="moodle-header">
          <div class="moodle-header-top">
            <span class="moodle-badge">Formato Moodle · Intento #${state.attempt} · Banco de ${QUESTIONS.length} preguntas</span>
            <span class="moodle-rules">${RULES_TEXT || (HAS_PENALTY ? (isThird(PENALTY) ? "Buenas: +1 · Malas: −1/3 (−0,33) · En blanco: 0" : `Buenas: +1 · Malas: −${formatComma(PENALTY)} · En blanco: 0`) : "Buenas: +1 · Malas: 0 (no restan) · En blanco: 0")}</span>
          </div>
          <h2 class="moodle-title">${cfg.title}</h2>
          <p class="moodle-desc">${cfg.subtitle}</p>
          ${renderModesBar()}
          ${renderFiltersBar()}
          <div class="moodle-toolbar">
            ${topPrimaryBtn}
            ${state.mode !== "review" && state.mode !== "survival" ? `
              <button type="button" class="moodle-btn ${state.reviewOverlay ? "moodle-btn-active" : ""}" data-action="toggle-review">
                ${state.reviewOverlay ? "Ocultar soluciones" : "Ver soluciones de este intento"}
              </button>
              <button type="button" class="moodle-btn" data-action="new-exam">
                Cambiar a otras preguntas
              </button>
              <button type="button" class="moodle-btn" data-action="retry-same">
                Reiniciar intento actual
              </button>
            ` : ""}
          </div>
          ${summaryHtml}
        </div>
        ${liveBarHtml}
        ${navHtml}
        ${mainContentHtml}
        ${footerHtml}
      `;
    }

    function checkSingleQuestion(container, qId) {
      const q = getQuestionById(qId);
      if (!q || state.checked[qId]) return;
      state.checked[qId] = true;
      const res = evaluateQuestion(q);
      recordOutcomeInHistory(q, res.status);

      if (state.mode === "survival") {
        if (res.status === "correct") {
          state.survivalStreak++;
          if (state.survivalStreak > history.bestStreak) {
            history.bestStreak = state.survivalStreak;
            saveHistory();
          }
          if (state.survivalIndex + 1 >= state.order.length) {
            state.survivalOver = true;
          }
        } else {
          state.survivalLives = Math.max(0, state.survivalLives - 1);
          if (state.survivalLives === 0) {
            state.survivalOver = true;
          }
        }
      }

      renderQuiz(container);
      const el = container.querySelector(`#moodle-q-${qId}`);
      if (el) el.scrollIntoView({ behavior: "nearest", block: "nearest" });
    }

    function bindEvents(container) {
      if (container.dataset.mqBound === "1") return;
      container.dataset.mqBound = "1";

      container.addEventListener("input", (e) => {
        const fillInput = e.target.closest("[data-fill-qid]");
        if (!fillInput) return;
        const qId = Number(fillInput.dataset.fillQid);
        if (state.submitted || state.checked[qId] || state.mode === "review") return;
        state.answers[qId] = fillInput.value;
      });

      container.addEventListener("keydown", (e) => {
        if (e.key !== "Enter") return;
        const fillInput = e.target.closest("[data-fill-qid]");
        if (!fillInput) return;
        e.preventDefault();
        const qId = Number(fillInput.dataset.fillQid);
        state.answers[qId] = fillInput.value;
        if (state.mode === "instant" || state.mode === "survival") {
          checkSingleQuestion(container, qId);
        } else {
          renderQuiz(container);
        }
      });

      container.addEventListener("change", (e) => {
        // Filtros y ajustes
        const filterEl = e.target.closest("[data-filter]");
        if (filterEl) {
          const f = filterEl.dataset.filter;
          if (f === "block") state.blockFilter = filterEl.value;
          else if (f === "type") state.typeFilter = filterEl.value;
          else if (f === "timer") state.timerMinutes = Number(filterEl.value) || 0;
          else if (f === "shuffle-opts") state.shuffleOptions = !!filterEl.checked;
          setupSession({ incrementAttempt: false, keepSameOrder: f === "shuffle-opts" });
          renderQuiz(container);
          return;
        }

        // Emparejamiento (select)
        const matchSel = e.target.closest("[data-match-qid]");
        if (matchSel) {
          const qId = Number(matchSel.dataset.matchQid);
          const pairId = matchSel.dataset.pairId;
          if (state.submitted || state.checked[qId] || state.mode === "review") return;
          if (!state.answers[qId] || typeof state.answers[qId] !== "object") state.answers[qId] = {};
          state.answers[qId][pairId] = matchSel.value;
          renderQuiz(container);
          return;
        }

        // Opción única (radio)
        const radio = e.target.closest('input[type="radio"]');
        if (radio) {
          if (radio.name.startsWith("mq_tf_")) {
            const qId = Number(radio.name.slice(6));
            if (state.submitted || state.checked[qId] || state.mode === "review") return;
            state.answers[qId] = radio.value === "true";
            if (state.mode === "instant" || state.mode === "survival") {
              checkSingleQuestion(container, qId);
            } else {
              renderQuiz(container);
            }
            return;
          }
          if (radio.name.startsWith("mq_")) {
            const qId = Number(radio.name.slice(3));
            if (state.submitted || state.checked[qId] || state.mode === "review") return;
            state.answers[qId] = radio.value;
            if (state.mode === "instant" || state.mode === "survival") {
              checkSingleQuestion(container, qId);
            } else {
              renderQuiz(container);
            }
            return;
          }
        }

        // Respuesta múltiple (checkbox)
        const cb = e.target.closest('input[type="checkbox"][name^="mq_multi_"]');
        if (cb) {
          const qId = Number(cb.name.slice(9));
          if (state.submitted || state.checked[qId] || state.mode === "review") return;
          const prev = Array.isArray(state.answers[qId]) ? state.answers[qId].slice() : [];
          if (cb.checked) {
            if (!prev.includes(cb.value)) prev.push(cb.value);
          } else {
            const idx = prev.indexOf(cb.value);
            if (idx !== -1) prev.splice(idx, 1);
          }
          state.answers[qId] = prev;
          renderQuiz(container);
        }
      });

      container.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-action]");
        if (!btn) return;
        const action = btn.dataset.action;
        const qId = btn.dataset.qid ? Number(btn.dataset.qid) : null;

        if (action === "set-mode") {
          const newMode = btn.dataset.mode;
          if (newMode) {
            state.mode = newMode;
            setupSession({ incrementAttempt: false });
            renderQuiz(container);
          }
          return;
        }

        if (action === "jump" && qId) {
          const el = container.querySelector(`#moodle-q-${qId}`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }

        if (action === "flag" && qId) {
          const idx = history.flagged.indexOf(qId);
          if (idx === -1) history.flagged.push(qId);
          else history.flagged.splice(idx, 1);
          saveHistory();
          renderQuiz(container);
          return;
        }

        if (action === "toggle-hint" && qId) {
          state.hints[qId] = !state.hints[qId];
          renderQuiz(container);
          return;
        }

        if (action === "clear" && qId) {
          if (state.submitted || state.checked[qId] || state.mode === "review") return;
          delete state.answers[qId];
          renderQuiz(container);
          return;
        }

        if (action === "check-one" && qId) {
          checkSingleQuestion(container, qId);
          return;
        }

        if (action === "survival-next") {
          if (state.survivalIndex + 1 < state.order.length && !state.survivalOver) {
            state.survivalIndex++;
          } else {
            state.survivalOver = true;
          }
          renderQuiz(container);
          return;
        }

        if (action === "submit") {
          finalizeAttempt(container);
          return;
        }

        if (action === "toggle-review") {
          state.reviewOverlay = !state.reviewOverlay;
          renderQuiz(container);
          return;
        }

        if (action === "new-exam") {
          setupSession({ incrementAttempt: true });
          renderQuiz(container);
          container.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }

        if (action === "retry-same") {
          setupSession({ incrementAttempt: false, keepSameOrder: true });
          renderQuiz(container);
          container.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    // Inicializar primera sesión al cargar
    setupSession({ incrementAttempt: false });

    return function init() {
      const container = document.getElementById("quiz-container");
      if (!container) return;
      bindEvents(container);
      if ((state.mode === "exam" || state.mode === "quick") && state.timerMinutes > 0 && !state.submitted && state.secondsLeft > 0 && !state.timerRunning) {
        startTimer();
      }
      renderQuiz(container);
    };
  };
})();
