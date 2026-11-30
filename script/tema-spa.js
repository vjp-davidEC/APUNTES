/* ==========================================================================
   Motor SPA Universal estilo teoria-kotlin.html para todos los apuntes 2º DAM
   - Barra superior limpia sin botón redundante de inicio
   - Agrupación automática en "Parte 1", "Parte 2"... cuando hay > 6 bloques
   - Enlace al módulo con target="_top" para no anidar visores
   ========================================================================== */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const CFG = window.TEMA_CONFIG || {
    modulo: "DAM",
    moduloNombre: "Apuntes 2º DAM",
    titulo: document.title || "Apuntes",
    subtitulo: "2º DAM · IES Valle del Jerte",
    resumen: "",
    mode: "standard",
    accent: "#38bdf8",
    moduloHref: "../index.html",
    extraLinks: []
  };

  const MODULE_ICONS = {
    AD: `<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>`,
    DI: `<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="#e879f9" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2.5"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
    DIGIT: `<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="#a485ff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14.5 14.5 0 0 1 4 9 14.5 14.5 0 0 1-4 9 14.5 14.5 0 0 1-4-9 14.5 14.5 0 0 1 4-9z"/></svg>`,
    OPTATIVA: `<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2.5"/><polyline points="7 9 10 12 7 15"/><line x1="12" y1="15" x2="17" y2="15"/></svg>`,
    PMYDM: `<svg class="ic-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="#3DDC84" d="M17.6 11.48 L19.44 8.3 a0.63 0.63 0 0 0 -1.09 -0.63 l-1.88 3.24 a11.43 11.43 0 0 0 -8.94 0 L5.65 7.67 a0.63 0.63 0 0 0 -1.09 0.63 L6.4 11.48 A10.81 10.81 0 0 0 1 20 h22 A10.81 10.81 0 0 0 17.6 11.48 Z M7 17.25 A1.25 1.25 0 1 1 8.25 16 A1.25 1.25 0 0 1 7 17.25 Z M17 17.25 A1.25 1.25 0 1 1 18.25 16 A1.25 1.25 0 0 1 17 17.25 Z"/></svg>`,
    PSP: `<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><line x1="9" y1="2" x2="9" y2="5"/><line x1="15" y1="2" x2="15" y2="5"/><line x1="9" y1="19" x2="9" y2="22"/><line x1="15" y1="19" x2="15" y2="22"/><line x1="19" y1="9" x2="22" y2="9"/><line x1="19" y1="15" x2="22" y2="15"/><line x1="2" y1="9" x2="5" y2="9"/><line x1="2" y1="15" x2="5" y2="15"/></svg>`,
    SOST: `<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="#3DDC84" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    SSGE: `<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/></svg>`
  };

  const ICON_BOOK = `<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;
  const ICON_CODE = `<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="#3DDC84" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;
  const ICON_LIST = `<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`;
  const COPY_ICON = `<svg class="ic-svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;

  const MOD_ICON = MODULE_ICONS[CFG.modulo] || ICON_BOOK;

  function slugify(text, fallback) {
    const s = String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48);
    return s || fallback;
  }

  function detectLang(codeText) {
    const t = codeText.trim();
    if (/^\s*<(!DOCTYPE|\?xml|[a-zA-Z][\w:-]*[\s>])/.test(t)) return "xml";
    if (/\b(SELECT|INSERT\s+INTO|UPDATE|DELETE\s+FROM|CREATE\s+TABLE)\b/i.test(t)) return "sql";
    if (/\b(def\s+\w+\(|import\s+\w+|elif\s+|print\()/.test(t)) return "python";
    if (/\b(fun\s+\w+|val\s+\w+|@Composable|LazyColumn)\b/.test(t)) return "kotlin";
    if (/\b(public\s+class|private\s+|System\.out|import\s+java\.|extends\s+Thread|implements\s+Runnable|@Entity|PreparedStatement|JFrame)\b/.test(t)) return "java";
    if (/^\s*(#!\/bin\/|sudo\s|apt\s|chmod\s|chown\s|ssh\s|grep\s|ls\s|cd\s|systemctl\s|mkdir\s)/m.test(t)) return "bash";
    if (/^\s*[\{\[]\s*"/.test(t)) return "json";
    return CFG.defaultLang || "code";
  }

  function enhanceFragment(container) {
    $$("table", container).forEach((tbl) => {
      if (tbl.closest(".table-wrap") || tbl.closest(".pf")) return;
      const wrap = document.createElement("div");
      wrap.className = "table-wrap";
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    });

    $$("pre", container).forEach((pre) => {
      if (pre.closest(".code") || pre.closest(".pf")) return;
      const rawText = pre.textContent || "";
      const lang = detectLang(rawText);
      const label = lang === "code" ? "CÓDIGO" : lang.toUpperCase();
      const box = document.createElement("div");
      box.className = "code";
      box.setAttribute("data-lang", lang);
      box.innerHTML = `<div class="code-head"><div class="code-title"><span class="code-dots"><i></i><i></i><i></i></span>${MOD_ICON}<span class="code-file">${esc(CFG.modulo)} · Ejemplo</span><span class="code-lang-pill">${esc(label)}</span></div><button class="copy" type="button">${COPY_ICON}<span>Copiar</span></button></div>`;
      pre.parentNode.insertBefore(box, pre);
      box.appendChild(pre);
    });

    const subs = [];
    const usedIds = new Set();
    $$("h3", container).forEach((h3, i) => {
      if (h3.closest(".pf")) return;
      const txt = h3.textContent.trim();
      if (!txt) return;
      let id = h3.id || slugify(txt, "sub-" + (i + 1));
      while (usedIds.has(id)) id += "-" + (i + 1);
      usedIds.add(id);
      h3.id = id;
      if (!h3.querySelector(".h3-dot")) {
        const inner = h3.innerHTML;
        h3.innerHTML = `<span class="h3-dot"></span><span>${inner}</span>`;
      }
      subs.push({ id, titulo: txt });
    });

    return {
      html: container.innerHTML,
      subs,
      codes: $$(".code, pre", container).length,
      tables: $$("table", container).length
    };
  }

  function makeSummary(htmlStr) {
    const tmp = document.createElement("div");
    tmp.innerHTML = htmlStr;
    const text = (tmp.textContent || "").replace(/\s+/g, " ").trim();
    return text.length > 175 ? text.slice(0, 172).trim() + "…" : text;
  }

  /* ---------------- Agrupación automática en Partes si hay > 6 bloques ---------------- */
  function groupIntoPartsIfNeeded(temas, techs) {
    if (temas.length <= 6) return temas;

    const numPartes = Math.min(6, Math.ceil(temas.length / 4));
    const baseSize = Math.floor(temas.length / numPartes);
    const extra = temas.length % numPartes;

    const partes = [];
    let cursor = 0;

    for (let p = 0; p < numPartes; p++) {
      const count = baseSize + (p < extra ? 1 : 0);
      const slice = temas.slice(cursor, cursor + count);
      const startNum = cursor + 1;
      const endNum = cursor + count;
      cursor += count;

      const seccionesParte = [];
      slice.forEach((b, idxInPart) => {
        if (b.secciones.length === 1) {
          const s = b.secciones[0];
          seccionesParte.push({
            ...s,
            id: `p${p + 1}-s${seccionesParte.length + 1}`,
            titulo: b.titulo
          });
        } else {
          const combinedSubs = [];
          const combinedHtmlParts = [];
          let codes = 0, tables = 0;
          b.secciones.forEach((s, sIdx) => {
            const h2Id = `p${p + 1}-b${idxInPart + 1}-h${sIdx + 1}`;
            if (s.titulo && s.titulo !== b.titulo) {
              combinedHtmlParts.push(`<h3 id="${h2Id}"><span class="h3-dot"></span><span>${esc(s.titulo)}</span></h3>`);
              combinedSubs.push({ id: h2Id, titulo: s.titulo });
            }
            combinedHtmlParts.push(s.html);
            if (s.subs && s.subs.length) {
              s.subs.forEach((sub) => combinedSubs.push(sub));
            }
            codes += s.codes || 0;
            tables += s.tables || 0;
          });
          seccionesParte.push({
            id: `p${p + 1}-s${seccionesParte.length + 1}`,
            titulo: b.titulo,
            html: combinedHtmlParts.join("\n"),
            subs: combinedSubs.slice(0, 14),
            codes,
            tables
          });
        }
      });

      const firstClean = slice[0] ? slice[0].titulo.replace(/^\d+[\.\-:\s]+/, "").trim() : "";
      const shortFirst = firstClean.length > 42 ? firstClean.slice(0, 39).trim() + "…" : firstClean;

      partes.push({
        id: `parte${p + 1}`,
        numero: p + 1,
        isParte: true,
        titulo: shortFirst ? `Parte ${p + 1} · ${shortFirst}` : `Parte ${p + 1}`,
        resumen: `Agrupa los apartados ${startNum} al ${endNum}: ` + slice.map((x) => x.titulo).join(" · "),
        badge: `Parte ${p + 1} (${startNum}–${endNum})`,
        tech: techs[p % techs.length],
        secciones: seccionesParte
      });
    }

    return partes;
  }

  /* ---------------- Parseo según modo ---------------- */
  function buildTemasFromSource() {
    if (Array.isArray(window.TEMAS) && window.TEMAS.length) return window.TEMAS;

    const tpl = $("#doc-source");
    if (!tpl) return [];

    const root = document.createElement("div");
    if (tpl.tagName === "TEMPLATE") {
      root.appendChild(tpl.content.cloneNode(true));
    } else {
      root.innerHTML = tpl.innerHTML;
    }

    $$(".ut-top-bar, .ut-floating-back-btn, .page-break", root).forEach((el) => el.remove());

    const docTitleEl = $(".doc-title", root);
    const docSubEl = $(".doc-subtitle", root);
    if (docTitleEl) {
      if (!CFG.titulo || CFG.titulo === document.title) CFG.titulo = docTitleEl.textContent.trim();
      docTitleEl.remove();
    }
    if (docSubEl) {
      if (!CFG.subtitulo) CFG.subtitulo = docSubEl.textContent.trim();
      docSubEl.remove();
    }

    const techs = ["kotlin", "android", "compose"];

    // MODO 1: PDF2HTMLEX (Cuestionarios SSGE)
    if (CFG.mode === "pdf2html") {
      const pages = $$(".pf", root);
      if (!pages.length) return [];
      const secciones = pages.map((pf, idx) => {
        const num = idx + 1;
        const wrap = document.createElement("div");
        wrap.className = "pdf2html-stage";
        wrap.appendChild(pf);
        return {
          id: `pag-${num}`,
          titulo: `Página ${num} del Cuestionario`,
          html: wrap.outerHTML,
          subs: [],
          codes: 0,
          tables: 0
        };
      });
      return [{
        id: "bloque1",
        numero: 1,
        titulo: CFG.titulo,
        resumen: CFG.subtitulo || "Documento completo del cuestionario de SSGE.",
        badge: `${pages.length} ${pages.length === 1 ? "página" : "páginas"}`,
        tech: "kotlin",
        secciones
      }];
    }

    // MODO 2: TAILWIND-TABS (DI-UT01, PSP-UT01)
    if (CFG.mode === "tailwind") {
      const tabBtns = Array.isArray(CFG.tabs) ? CFG.tabs : [];
      const tabSections = $$("section.tab-content, section[id^='sec-']", root);
      const temas = [];
      tabSections.forEach((secEl, idx) => {
        const rawId = secEl.id.replace(/^(sec-|content-)/, "");
        const tabMeta = tabBtns.find((t) => t.id === rawId) || {};
        const heading = tabMeta.titulo || ($("h2", secEl)?.textContent.trim()) || `Bloque ${idx + 1}`;
        secEl.classList.remove("hidden");
        const wrapper = document.createElement("div");
        wrapper.className = "tw-compat";
        wrapper.innerHTML = secEl.innerHTML;
        const enh = enhanceFragment(wrapper);
        temas.push({
          id: `bloque${idx + 1}`,
          numero: idx + 1,
          titulo: heading.replace(/^\d+\.\s*/, ""),
          resumen: makeSummary(enh.html),
          badge: tabMeta.badge || `Sección ${idx + 1}`,
          tech: techs[idx % techs.length],
          secciones: [{
            id: `b${idx + 1}-s1`,
            titulo: heading,
            html: `<div class="tw-compat">${enh.html}</div>`,
            subs: enh.subs.slice(0, 14),
            codes: enh.codes,
            tables: enh.tables,
            isQuiz: rawId === "test"
          }]
        });
      });
      return groupIntoPartsIfNeeded(temas, techs);
    }

    // MODO 3: STANDARD (12 archivos DOC-STANDARD)
    const nodes = Array.from(root.children);
    const bloques = [];
    let currentBloque = null;

    const ensureBloque = (title) => {
      currentBloque = { titulo: title, nodes: [] };
      bloques.push(currentBloque);
    };

    nodes.forEach((node) => {
      if (node.classList && node.classList.contains("pdf-section")) {
        ensureBloque(node.textContent.trim());
      } else {
        if (!currentBloque) ensureBloque("Introducción y Presentación");
        currentBloque.nodes.push(node);
      }
    });

    if (bloques.length === 1 && bloques[0].titulo === "Introducción y Presentación") {
      bloques[0].titulo = CFG.titulo || "Contenido del Tema";
    }

    const temas = [];
    bloques.forEach((b, bIdx) => {
      const rawSecs = [];
      let curSec = null;
      b.nodes.forEach((n) => {
        if (n.tagName === "H2") {
          curSec = { titulo: n.textContent.trim(), nodes: [] };
          rawSecs.push(curSec);
        } else {
          if (!curSec) {
            curSec = { titulo: b.titulo, nodes: [] };
            rawSecs.push(curSec);
          }
          curSec.nodes.push(n);
        }
      });

      if (!rawSecs.length) return;

      const secciones = rawSecs.map((rs, sIdx) => {
        const box = document.createElement("div");
        rs.nodes.forEach((n) => box.appendChild(n));
        const enh = enhanceFragment(box);
        return {
          id: `b${bIdx + 1}-s${sIdx + 1}`,
          titulo: rs.titulo,
          html: enh.html,
          subs: enh.subs,
          codes: enh.codes,
          tables: enh.tables
        };
      });

      const firstHtml = secciones[0] ? secciones[0].html : "";
      temas.push({
        id: `bloque${bIdx + 1}`,
        numero: bIdx + 1,
        titulo: b.titulo,
        resumen: makeSummary(firstHtml),
        badge: `${secciones.length} ${secciones.length === 1 ? "apartado" : "apartados"}`,
        tech: techs[bIdx % techs.length],
        secciones
      });
    });

    return groupIntoPartsIfNeeded(temas, techs);
  }

  /* ---------------- Montar estructura base (Topbar + Sidebar + Main) ---------------- */
  function mountShell() {
    const extraLinksHtml = (CFG.extraLinks || []).map((l) => `
      <a class="btn primary" href="${esc(l.href)}" ${l.target ? `target="${esc(l.target)}"` : ""} title="${esc(l.title || l.label)}">
        ${ICON_BOOK}
        <span>${esc(l.label)}</span>
      </a>
    `).join("");

    const shell = document.createElement("div");
    shell.innerHTML = `
      <div id="progress-bar"></div>
      <header class="topbar">
        <button id="btn-menu" class="icon-btn only-mobile" aria-label="Abrir índice"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg></button>

        <a class="brand" href="#/inicio">
          <div class="brand-logos" title="${esc(CFG.modulo)} · ${esc(CFG.moduloNombre)}">
            ${MOD_ICON}
          </div>
          <div class="brand-text">
            <span>${esc(CFG.titulo)}</span>
            <small>${esc(CFG.modulo)} · ${esc(CFG.moduloNombre)}</small>
          </div>
        </a>

        <div class="search" id="caja-buscar">
          <div class="search-input-wrap">
            <svg class="s-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input id="buscador" type="search" placeholder="Buscar en este tema…" autocomplete="off" enterkeyhint="search">
            <span class="kbd-hint hide-mobile">Ctrl+K</span>
            <button type="button" id="cerrar-buscar" class="icon-btn only-mobile" aria-label="Cerrar búsqueda"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
          </div>
          <div id="resultados" class="search-results" hidden></div>
        </div>

        <div class="top-actions">
          <button type="button" id="btn-buscar-movil" class="icon-btn only-mobile" title="Buscar en los apuntes" aria-label="Buscar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></button>
          <a class="btn primary" href="${esc(CFG.moduloHref || "../index.html")}" target="_top" title="Abrir índice del módulo ${esc(CFG.modulo)}">
            <svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
            <span>Módulo ${esc(CFG.modulo)}</span>
          </a>
          ${extraLinksHtml}
          <a class="btn and-pill hide-mobile" href="#/todo" title="Ver todo el tema seguido en una sola página">
            <svg class="ic-svg" viewBox="0 0 24 24"><path fill="currentColor" d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>
            <span>Modo Todo Continuo</span>
          </a>
        </div>
      </header>

      <aside id="sidebar" class="sidebar"></aside>
      <div id="overlay" class="overlay"></div>
      <main id="contenido" class="content" tabindex="-1"></main>

      <button id="btn-top" title="Volver arriba" aria-label="Volver arriba"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg></button>
      <button id="btn-tema" class="icon-btn" title="Cambiar modo claro / oscuro" aria-label="Cambiar tema"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg></button>
    `;

    while (shell.firstChild) {
      document.body.appendChild(shell.firstChild);
    }
  }

  /* ---------------- Inicialización ---------------- */
  const TEMAS = buildTemasFromSource();
  window.TEMAS = TEMAS;
  const isPartesMode = TEMAS.some((t) => t.isParte);
  const unitSing = isPartesMode ? "Parte" : "Bloque";
  const unitPlur = isPartesMode ? "Partes" : "Bloques";
  mountShell();

  /* ---------------- Tema Claro / Oscuro (sincronizado con visor.html) ---------------- */
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    document.documentElement.setAttribute("data-theme", t);
    if (t === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }
    const btnTema = $("#btn-tema");
    if (btnTema) {
      btnTema.innerHTML = t === "dark"
        ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
        : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    }
    try { localStorage.setItem("tema_apuntes", t); } catch (e) {}
  }
  window.applyTheme = applyTheme;
  applyTheme(localStorage.getItem("tema_apuntes") || "dark");

  const btnTemaEl = $("#btn-tema");
  if (btnTemaEl) {
    if (window.self !== window.top) {
      btnTemaEl.style.setProperty("display", "none", "important");
    }
    btnTemaEl.addEventListener("click", () => {
      const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(t);
    });
  }

  /* ---------------- Progreso de lectura y botón arriba ---------------- */
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = h.scrollTop || document.body.scrollTop;
    const max = (h.scrollHeight - h.clientHeight) || 1;
    $("#progress-bar").style.width = Math.min(100, (scrolled / max) * 100) + "%";
    $("#btn-top").classList.toggle("show", scrolled > 380);
  }, { passive: true });
  $("#btn-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------------- Sidebar ---------------- */
  function renderSidebar(route) {
    let h = `
      <a class="nav-home ${route.view === "inicio" ? "active" : ""}" href="#/inicio">
        ${MOD_ICON}<span>Portada e Índice General</span>
      </a>
      <a class="nav-home ${route.view === "todo" ? "active" : ""}" href="#/todo">
        ${ICON_LIST}<span>Toda la Teoría Continua</span>
      </a>
      <div class="nav-divider"><span>${esc(CFG.modulo)} · Contenidos</span><span>${TEMAS.length} ${TEMAS.length === 1 ? unitSing.toLowerCase() : unitPlur.toLowerCase()}</span></div>
    `;

    TEMAS.forEach((t) => {
      const cur = route.tema === t.id || route.view === "todo";
      h += `<div class="nav-tema ${cur ? "open" : ""} ${route.tema === t.id ? "current" : ""}" data-tema="${t.id}" data-tech="${t.tech}">
        <button type="button">
          <span class="t-icon-box">${MOD_ICON}<span class="t-num">${t.numero}</span></span>
          <span class="t-title">${esc(t.titulo)}</span>
          <span class="chev"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><polyline points="9 18 15 12 9 6"></polyline></svg></span>
        </button>
        <ul>
          ${t.secciones.map((s) => `
            <li>
              <a href="#/${t.id}/${s.id}" class="${route.sec === s.id ? "active" : ""}">
                <span>${esc(s.titulo)}</span>
              </a>
            </li>`).join("")}
        </ul>
      </div>`;
    });

    const sb = $("#sidebar");
    sb.innerHTML = h;
    $$(".nav-tema > button", sb).forEach((b) =>
      b.addEventListener("click", () => b.parentElement.classList.toggle("open"))
    );
    const act = $("a.active", sb);
    if (act && act.scrollIntoView) act.scrollIntoView({ block: "nearest" });
  }

  /* ---------------- Vista Inicio ---------------- */
  function viewInicio() {
    const totalSecs = TEMAS.reduce((a, t) => a + t.secciones.length, 0);
    const totalCodes = TEMAS.reduce((a, t) => a + t.secciones.reduce((b, s) => b + s.codes, 0), 0);
    const totalTables = TEMAS.reduce((a, t) => a + t.secciones.reduce((b, s) => b + s.tables, 0), 0);
    const firstHref = TEMAS.length ? `#/${TEMAS[0].id}/${TEMAS[0].secciones[0].id}` : "#/todo";

    return `
      <section class="hero-banner">
        <div class="hero-grid">
          <div>
            <div class="hero-pills">
              <span class="tech-pill">${MOD_ICON}<span>${esc(CFG.modulo)} · 2º DAM</span></span>
              <span class="tech-pill">${ICON_BOOK}<span>${esc(CFG.moduloNombre)}</span></span>
            </div>
            <h1><span class="grad-text">${esc(CFG.titulo)}</span></h1>
            <p>${esc(CFG.subtitulo || CFG.resumen || ("Manual de apuntes de " + CFG.moduloNombre + " (2º DAM)."))}</p>
            <div class="hero-actions">
              <a class="btn primary" href="${firstHref}">
                ${MOD_ICON}<span>Empezar a leer</span>
              </a>
              <a class="btn and-pill" href="#/todo">
                ${ICON_LIST}<span>Leer Todo Seguido</span>
              </a>
            </div>
          </div>
          <div class="hero-art">
            <div class="hero-emblem kt-emblem" title="${esc(CFG.modulo)}">${MOD_ICON}</div>
            <div class="hero-emblem and-emblem" title="Apuntes">${ICON_BOOK}</div>
          </div>
        </div>
      </section>

      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-ic">${MOD_ICON}</div>
          <div class="stat-info"><strong>${TEMAS.length} ${TEMAS.length === 1 ? unitSing : unitPlur}</strong><span>${isPartesMode ? "Agrupado automáticamente" : "Estructura temática"}</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-ic">${ICON_BOOK}</div>
          <div class="stat-info"><strong>${totalSecs} ${totalSecs === 1 ? "Apartado" : "Apartados"}</strong><span>Teoría organizada</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-ic">${ICON_CODE}</div>
          <div class="stat-info"><strong>${totalCodes} Bloques</strong><span>Código y ejemplos</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-ic">${ICON_LIST}</div>
          <div class="stat-info"><strong>${totalTables} Tablas</strong><span>Resúmenes y referencia</span></div>
        </div>
      </div>

      <div class="section-heading">
        <h2>${MOD_ICON}<span>Índice Completo de Contenidos</span></h2>
      </div>

      <div class="temas-grid">
        ${TEMAS.map((t) => {
          const codes = t.secciones.reduce((a, s) => a + s.codes, 0);
          const tagPrefix = t.isParte ? "PARTE" : "BLOQUE";
          return `
            <article class="tema-card" data-tech="${t.tech}">
              <div>
                <div class="tc-top">
                  <span class="tc-badge">${MOD_ICON}<span>${esc(t.badge)}</span></span>
                  <span class="tc-num">${tagPrefix} ${String(t.numero).padStart(2, "0")}</span>
                </div>
                <h3><a href="#/${t.id}/${t.secciones[0].id}">${esc(t.titulo)}</a></h3>
                <p>${esc(t.resumen)}</p>
                <ul class="tc-secs">
                  ${t.secciones.map((s) => `
                    <li>
                      <a href="#/${t.id}/${s.id}">
                        <span class="dot"></span>
                        <span>${esc(s.titulo)}</span>
                      </a>
                    </li>`).join("")}
                </ul>
              </div>
              <div class="tc-foot">
                <span>${t.secciones.length} ${t.secciones.length === 1 ? "apartado" : "apartados"}</span>
                <span>${codes} bloques de código</span>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  /* ---------------- Vista Sección Individual ---------------- */
  function viewSeccion(tema, sec) {
    const all = TEMAS.flatMap((t) => t.secciones.map((s) => ({ t, s })));
    const idx = all.findIndex((x) => x.s.id === sec.id);
    const prev = all[idx - 1], next = all[idx + 1];
    const lbl = tema.isParte ? "Parte" : "Bloque";

    const subToc = sec.subs && sec.subs.length
      ? `<div class="sub-toc">
          <span class="sub-toc-label">En este apartado:</span>
          ${sec.subs.map((sub) => `<a class="sub-chip" href="javascript:void(0)" data-scroll="${esc(sub.id)}">${esc(sub.titulo)}</a>`).join("")}
         </div>`
      : "";

    return `
      <header class="sec-header" data-tech="${tema.tech}">
        <nav class="crumbs">
          <a href="#/inicio">Inicio</a>
          <span>›</span>
          <a href="#/${tema.id}/${tema.secciones[0].id}">${esc(tema.titulo)}</a>
        </nav>
        <div class="sec-title-row">
          <h1>${esc(sec.titulo)}</h1>
          <span class="tech-pill">${MOD_ICON}<span>${lbl} ${tema.numero} · ${esc(CFG.modulo)}</span></span>
        </div>
        ${subToc}
      </header>

      <article class="section-card">
        <div class="section-body">${sec.html}</div>
      </article>

      <nav class="pager">
        ${prev ? `<a class="prev" href="#/${prev.t.id}/${prev.s.id}"><small><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><polyline points="15 18 9 12 15 6"></polyline></svg> Apartado anterior</small><strong>${esc(prev.s.titulo)}</strong></a>` : "<span></span>"}
        ${next ? `<a class="next" href="#/${next.t.id}/${next.s.id}"><small>Siguiente apartado <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><polyline points="9 18 15 12 9 6"></polyline></svg></small><strong>${esc(next.s.titulo)}</strong></a>` : ""}
      </nav>
    `;
  }

  /* ---------------- Vista Todo Continuo ---------------- */
  function viewTodo() {
    let out = `
      <header class="sec-header">
        <nav class="crumbs"><a href="#/inicio">Inicio</a><span>›</span><span>Modo Lectura Completa</span></nav>
        <div class="sec-title-row">
          <h1>${esc(CFG.titulo)} (Completo)</h1>
          <div style="display:flex;gap:.5rem">
            <span class="tech-pill">${MOD_ICON}<span>${esc(CFG.modulo)}</span></span>
          </div>
        </div>
      </header>
    `;

    TEMAS.forEach((t) => {
      const lblUpper = t.isParte ? "PARTE" : "BLOQUE";
      const lblTitle = t.isParte ? "Parte" : "Bloque";
      out += `
        <div class="tema-banner" id="${t.id}">
          <div class="tb-icon">${MOD_ICON}</div>
          <div class="tb-info">
            <span>${lblUpper} ${t.numero} · ${esc(CFG.modulo)}</span>
            <h2>${esc(t.titulo)}</h2>
            <p>${esc(t.resumen)}</p>
          </div>
        </div>
      `;
      t.secciones.forEach((s) => {
        out += `
          <article class="section-card" id="${s.id}">
            <div class="crumbs" style="margin-bottom:.35rem"><span>${lblTitle} ${t.numero}</span><span>›</span><span>${esc(t.titulo)}</span></div>
            <h2 style="margin:0 0 1.2rem;font-size:1.5rem">${esc(s.titulo)}</h2>
            <div class="section-body">${s.html}</div>
          </article>
        `;
      });
    });
    return out;
  }

  /* ---------------- Router ---------------- */
  function parseRoute() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (!parts.length || parts[0] === "inicio") return { view: "inicio" };
    if (parts[0] === "todo") return { view: "todo" };
    return { view: "seccion", tema: parts[0], sec: parts[1] };
  }

  function render() {
    const route = parseRoute();
    const main = $("#contenido");
    let html = "";
    if (route.view === "todo") {
      html = viewTodo();
    } else if (route.view === "seccion" && TEMAS.length) {
      const tema = TEMAS.find((t) => t.id === route.tema) || TEMAS[0];
      const sec = tema.secciones.find((s) => s.id === route.sec) || tema.secciones[0];
      route.tema = tema.id;
      route.sec = sec.id;
      html = viewSeccion(tema, sec);
    } else {
      html = viewInicio();
    }
    renderSidebar(route);
    main.innerHTML = html;
    window.scrollTo(0, 0);
    $("#sidebar").classList.remove("open");
    $("#overlay").classList.remove("show");

    if (typeof window.renderExercises === "function" && $("#exercises-container")) {
      try { window.renderExercises(); } catch (e) {}
    }
    if (typeof window.initQuiz === "function" && $("#quiz-container")) {
      try { window.initQuiz(); } catch (e) {}
    } else if (typeof window.renderQuiz === "function" && $("#quiz-container")) {
      try { window.renderQuiz(); } catch (e) {}
    }
  }

  window.addEventListener("hashchange", render);

  /* ---------------- Eventos delegados ---------------- */
  document.addEventListener("click", (e) => {
    const scrollBtn = e.target.closest("[data-scroll]");
    if (scrollBtn) {
      const target = document.getElementById(scrollBtn.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const copy = e.target.closest(".copy");
    if (copy) {
      const code = copy.closest(".code").querySelector("pre").innerText;
      const span = copy.querySelector("span");
      const done = () => {
        if (span) span.textContent = "¡Copiado!";
        setTimeout(() => { if (span) span.textContent = "Copiar"; }, 1500);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(code).then(done, () => fallbackCopy(code, done));
      } else {
        fallbackCopy(code, done);
      }
      return;
    }

    const tab = e.target.closest(".tab");
    if (tab) {
      const box = tab.closest(".tabs");
      $$(":scope > .tab-heads > .tab", box).forEach((b) => b.classList.toggle("active", b === tab));
      $$(":scope > .tab-body", box).forEach((b) => b.classList.toggle("active", b.dataset.i === tab.dataset.i));
    }
  });

  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (err) {}
    ta.remove();
  }

  /* ---------------- Menú lateral (escritorio + móvil) y buscador ---------------- */
  try {
    if (localStorage.getItem("sidebar_collapsed") === "1") {
      document.body.classList.add("sidebar-collapsed");
    }
  } catch (e) {}
  $("#btn-menu").addEventListener("click", () => {
    if (window.innerWidth > 960) {
      const collapsed = document.body.classList.toggle("sidebar-collapsed");
      try { localStorage.setItem("sidebar_collapsed", collapsed ? "1" : "0"); } catch (e) {}
    } else {
      $("#sidebar").classList.toggle("open");
      $("#overlay").classList.toggle("show");
    }
  });
  $("#overlay").addEventListener("click", () => {
    $("#sidebar").classList.remove("open");
    $("#overlay").classList.remove("show");
  });

  const cajaBuscar = $("#caja-buscar");
  const btnBuscarMovil = $("#btn-buscar-movil");
  const btnCerrarBuscar = $("#cerrar-buscar");
  const input = $("#buscador"), box = $("#resultados");

  function toggleMobileSearch(open) {
    if (!cajaBuscar) return;
    cajaBuscar.classList.toggle("open", open);
    if (open) { input.focus(); input.select(); }
    else { input.value = ""; box.hidden = true; input.blur(); }
  }
  if (btnBuscarMovil) btnBuscarMovil.addEventListener("click", () => toggleMobileSearch(!cajaBuscar.classList.contains("open")));
  if (btnCerrarBuscar) btnCerrarBuscar.addEventListener("click", () => toggleMobileSearch(false));

  let index = null;
  function buildIndex() {
    const tmp = document.createElement("div");
    index = [];
    TEMAS.forEach((t) => t.secciones.forEach((s) => {
      tmp.innerHTML = s.html;
      index.push({ t, s, text: (s.titulo + " " + tmp.textContent).replace(/\s+/g, " ") });
    }));
  }
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  input.addEventListener("input", () => {
    const q = input.value.trim();
    if (q.length < 2) { box.hidden = true; return; }
    if (!index) buildIndex();
    const nq = norm(q);
    const res = index.filter((x) => norm(x.text).includes(nq)).slice(0, 20);
    box.innerHTML = res.length ? res.map((x, i) => {
      const pos = norm(x.text).indexOf(nq);
      const frag = x.text.slice(Math.max(0, pos - 38), pos + q.length + 62);
      const fpos = norm(frag).indexOf(nq);
      const snip = esc(frag.slice(0, fpos)) + "<mark>" + esc(frag.slice(fpos, fpos + q.length)) + "</mark>" + esc(frag.slice(fpos + q.length));
      const lbl = x.t.isParte ? "Parte" : "Bloque";
      return `<a href="#/${x.t.id}/${x.s.id}" class="${i === 0 ? "sel" : ""}">
        <div class="sr-head">${MOD_ICON}<span>${esc(x.s.titulo)}</span></div>
        <small>${lbl} ${x.t.numero} (${esc(x.t.titulo)}) · …${snip}…</small>
      </a>`;
    }).join("") : `<a href="javascript:void(0)">Sin resultados para «${esc(q)}»</a>`;
    box.hidden = false;
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const a = $("a.sel", box);
      if (a && a.getAttribute("href") && a.getAttribute("href").startsWith("#")) {
        location.hash = a.getAttribute("href");
        box.hidden = true;
        input.blur();
      }
    }
    if (e.key === "Escape") { box.hidden = true; input.blur(); if (cajaBuscar) cajaBuscar.classList.remove("open"); }
  });
  box.addEventListener("click", () => { box.hidden = true; if (cajaBuscar) cajaBuscar.classList.remove("open"); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".search")) box.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      input.focus();
      input.select();
    }
  });

  render();
})();
