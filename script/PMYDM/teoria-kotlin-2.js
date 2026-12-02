  (function () {
    "use strict";
    const $ = (s, el = document) => el.querySelector(s);
    const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const TEMAS = window.TEMAS || [];

    const SVG = {
      kotlin: `<svg class="ic-svg" viewBox="0 0 24 24"><defs><linearGradient id="kt-g2" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#7F52FF"/><stop offset="50%" stop-color="#C711E1"/><stop offset="100%" stop-color="#F88909"/></linearGradient></defs><polygon fill="url(#kt-g2)" points="2,2 22,2 12,12 22,22 2,22"/></svg>`,
      android: `<svg class="ic-svg" viewBox="0 0 24 24"><path fill="#3DDC84" d="M17.6 11.48 L19.44 8.3 a0.63 0.63 0 0 0 -1.09 -0.63 l-1.88 3.24 a11.43 11.43 0 0 0 -8.94 0 L5.65 7.67 a0.63 0.63 0 0 0 -1.09 0.63 L6.4 11.48 A10.81 10.81 0 0 0 1 20 h22 A10.81 10.81 0 0 0 17.6 11.48 Z M7 17.25 A1.25 1.25 0 1 1 8.25 16 A1.25 1.25 0 0 1 7 17.25 Z M17 17.25 A1.25 1.25 0 1 1 18.25 16 A1.25 1.25 0 0 1 17 17.25 Z"/></svg>`,
      compose: `<svg class="ic-svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" opacity="0.24"/><path fill="none" stroke="#4285F4" stroke-width="1.8" d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"/><path fill="#3DDC84" d="M12 6.2L17 9.1V14.9L12 17.8L7 14.9V9.1L12 6.2Z"/><circle cx="12" cy="12" r="2.3" fill="#073042"/></svg>`,
      tools: `<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
      copy: `<svg class="ic-svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`
    };

    /* ---------------- Tema Claro / Oscuro ---------------- */
    const THEME_KEY = "teoriaKotlin.theme";
    function applyTheme(t) {
      document.documentElement.dataset.theme = t;
      document.documentElement.setAttribute('data-theme', t);
      if (t === "dark") {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
      } else {
        document.documentElement.classList.remove("dark");
        document.documentElement.classList.add("light");
      }
      const btnTema = $("#btn-tema");
      if (btnTema) {
        btnTema.innerHTML = t === "dark" ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>` : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
      }
      try { localStorage.setItem("tema_apuntes", t); } catch (e) {}
    }
    window.applyTheme = applyTheme;
    applyTheme(localStorage.getItem("tema_apuntes") || localStorage.getItem(THEME_KEY) || "dark");
    const btnTemaEl = $("#btn-tema");
    if (btnTemaEl) {
      if (window.self !== window.top) {
        btnTemaEl.style.setProperty("display", "none", "important");
      }
      btnTemaEl.addEventListener("click", () => {
        const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        localStorage.setItem(THEME_KEY, t);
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
          ${SVG.kotlin}<span>Portada e Índice General</span>
        </a>
        <a class="nav-home ${route.view === "recursos" ? "active" : ""}" href="#/recursos">
          ${SVG.tools}<span>Gradle &amp; Colores (Rápido)</span>
        </a>
        <a class="nav-home ${route.view === "todo" ? "active" : ""}" href="#/todo">
          ${SVG.android}<span>Toda la Teoría Continua</span>
        </a>
        <div class="nav-divider"><span>Temario Oficial (3 – 8)</span><span>${TEMAS.length} temas</span></div>
      `;

      TEMAS.forEach((t) => {
        const cur = route.tema === t.id || route.view === "todo";
        const ic = SVG[t.icon] || SVG.kotlin;
        h += `<div class="nav-tema ${cur ? "open" : ""} ${route.tema === t.id ? "current" : ""}" data-tema="${t.id}" data-tech="${t.tech}">
          <button type="button">
            <span class="t-icon-box">${ic}<span class="t-num">${t.numero}</span></span>
            <span class="t-title">Tema ${t.numero}: ${esc(t.titulo)}</span>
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

      return `
        <section class="hero-banner">
          <div class="hero-grid">
            <div>
              <div class="hero-pills">
                <span class="tech-pill">${SVG.kotlin}<span>Kotlin 2.0</span></span>
                <span class="tech-pill">${SVG.android}<span>Android SDK</span></span>
                <span class="tech-pill">${SVG.compose}<span>Jetpack Compose & Material 3</span></span>
              </div>
              <h1>Manual de Teoría <span class="grad-text">Kotlin</span> & <span class="grad-and-text">Android</span></h1>
              <p>Toda la teoría oficial de la carpeta <strong>ApuntesKotlin</strong> (Temas 3 al 8): sintaxis del lenguaje Kotlin, Logcat, arquitectura de una App Android, ciclo de vida de una Activity, diseño declarativo con Jetpack Compose, Material Design 3, componentes, estados, listas Lazy, navegación con Navigation Compose e Intents implícitos.</p>
              <div class="hero-actions">
                <a class="btn primary" href="#/${TEMAS[0].id}/${TEMAS[0].secciones[0].id}">
                  ${SVG.kotlin}<span>Empezar por el Tema 3</span>
                </a>
                <a class="btn" href="#/recursos">
                  ${SVG.tools}<span>Gradle &amp; Selector de Colores</span>
                </a>
                <a class="btn and-pill" href="#/todo">
                  ${SVG.android}<span>Leer los 6 Temas Seguidos</span>
                </a>
              </div>
            </div>
            <div class="hero-art">
              <div class="hero-emblem kt-emblem" title="Kotlin">${SVG.kotlin}</div>
              <div class="hero-emblem and-emblem" title="Android">${SVG.android}</div>
            </div>
          </div>
        </section>

        <div class="stats-row">
          <div class="stat-card">
            <div class="stat-ic">${SVG.kotlin}</div>
            <div class="stat-info"><strong>${TEMAS.length} Temas</strong><span>Temas 3, 4, 5, 6, 7 y 8</span></div>
          </div>
          <div class="stat-card">
            <div class="stat-ic">${SVG.android}</div>
            <div class="stat-info"><strong>${totalSecs} Apartados</strong><span>100% Teoría estructurada</span></div>
          </div>
          <div class="stat-card">
            <div class="stat-ic">${SVG.compose}</div>
            <div class="stat-info"><strong>${totalCodes} Ejemplos</strong><span>Snippets listos para copiar</span></div>
          </div>
          <div class="stat-card">
            <div class="stat-ic">${SVG.kotlin}</div>
            <div class="stat-info"><strong>${totalTables} Tablas</strong><span>Resúmenes y parámetros</span></div>
          </div>
        </div>

        <div class="section-heading">
          <h2>${SVG.kotlin}<span>Índice Completo de Temas y Apartados</span></h2>
        </div>

        <div class="temas-grid">
          ${TEMAS.map((t) => {
            const ic = SVG[t.icon] || SVG.kotlin;
            const codes = t.secciones.reduce((a, s) => a + s.codes, 0);
            return `
              <article class="tema-card" data-tech="${t.tech}">
                <div>
                  <div class="tc-top">
                    <span class="tc-badge">${ic}<span>${esc(t.badge)}</span></span>
                    <span class="tc-num">TEMA 0${t.numero}</span>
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
                  <span>${t.secciones.length} apartados teóricos</span>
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
      const ic = SVG[tema.icon] || SVG.kotlin;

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
            <a href="#/${tema.id}/${tema.secciones[0].id}">Tema ${tema.numero} · ${esc(tema.titulo)}</a>
          </nav>
          <div class="sec-title-row">
            <h1>${esc(sec.titulo)}</h1>
            <span class="tech-pill">${ic}<span>Tema ${tema.numero} · ${esc(tema.badge)}</span></span>
          </div>
          ${subToc}
        </header>

        <article class="section-card">
          <div class="section-body">${sec.html}</div>
        </article>

        <nav class="pager">
          ${prev ? `<a class="prev" href="#/${prev.t.id}/${prev.s.id}"><small><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><polyline points="15 18 9 12 15 6"></polyline></svg> Apartado anterior (Tema ${prev.t.numero})</small><strong>${esc(prev.s.titulo)}</strong></a>` : "<span></span>"}
          ${next ? `<a class="next" href="#/${next.t.id}/${next.s.id}"><small>Siguiente apartado (Tema ${next.t.numero}) <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px"><polyline points="9 18 15 12 9 6"></polyline></svg></small><strong>${esc(next.s.titulo)}</strong></a>` : ""}
        </nav>
      `;
    }

    /* ---------------- Vista Todo Continuo ---------------- */
    function viewTodo() {
      let out = `
        <header class="sec-header">
          <nav class="crumbs"><a href="#/inicio">Inicio</a><span>›</span><span>Modo Lectura Completa</span></nav>
          <div class="sec-title-row">
            <h1>Toda la Teoría de Kotlin y Android (Temas 3 al 8)</h1>
            <div style="display:flex;gap:.5rem">
              <span class="tech-pill">${SVG.kotlin}<span>Kotlin</span></span>
              <span class="tech-pill">${SVG.android}<span>Android</span></span>
            </div>
          </div>
        </header>
      `;

      TEMAS.forEach((t) => {
        const ic = SVG[t.icon] || SVG.kotlin;
        out += `
          <div class="tema-banner" id="${t.id}">
            <div class="tb-icon">${ic}</div>
            <div class="tb-info">
              <span>TEMA ${t.numero} · ${esc(t.badge)}</span>
              <h2>${esc(t.titulo)}</h2>
              <p>${esc(t.resumen)}</p>
            </div>
          </div>
        `;
        t.secciones.forEach((s) => {
          out += `
            <article class="section-card" id="${s.id}">
              <div class="crumbs" style="margin-bottom:.35rem"><span>Tema ${t.numero}</span><span>›</span><span>${esc(t.titulo)}</span></div>
              <h2 style="margin:0 0 1.2rem;font-size:1.5rem">${esc(s.titulo)}</h2>
              <div class="section-body">${s.html}</div>
            </article>
          `;
        });
      });
      return out;
    }

    /* ---------------- Vista Recursos Rápidos (Gradle & Colores) ---------------- */
    const QUICK_SWATCHES = [
      { name: "AzulPrimario", hex: "#2563EB" },
      { name: "CianAcento", hex: "#38BDF8" },
      { name: "VerdeAndroid", hex: "#3DDC84" },
      { name: "MoradoKotlin", hex: "#7F52FF" },
      { name: "NaranjaKotlin", hex: "#F88909" },
      { name: "RojoError", hex: "#EF4444" },
      { name: "AmarilloAviso", hex: "#FBBF24" },
      { name: "GrisOscuro", hex: "#0F172A" }
    ];

    function viewRecursos() {
      return `
        <header class="sec-header" data-tech="compose">
          <nav class="crumbs">
            <a href="#/inicio">Inicio</a>
            <span>›</span>
            <span>Acceso Rápido · Gradle &amp; Colores</span>
          </nav>
          <div class="sec-title-row">
            <h1>Importar Gradle &amp; Selector de Colores</h1>
            <span class="tech-pill">${SVG.tools}<span>Utilidad Rápida Android Studio</span></span>
          </div>
          <div class="sub-toc">
            <span class="sub-toc-label">Ir directamente a:</span>
            <a class="sub-chip" href="javascript:void(0)" data-scroll="sec-gradle">Dependencias Gradle ([versions] · [libraries] · [plugins] · dependencies)</a>
            <a class="sub-chip" href="javascript:void(0)" data-scroll="sec-colores">Selector de Color &amp; htmlcolorcodes.com</a>
          </div>
        </header>

        <article class="section-card" id="sec-gradle">
          <div class="section-body">
            <div class="qt-head">
              <div>
                <h2 style="margin:0 0 .35rem;font-size:1.35rem">1. Importar Dependencias en Android Studio (Gradle)</h2>
                <p style="margin:0;color:var(--txt2)">Marca lo que necesites en tu proyecto y copia directamente cada bloque en <code>gradle/libs.versions.toml</code> y <code>app/build.gradle.kts</code>. Luego pulsa <strong>Sync Now</strong>.</p>
              </div>
            </div>

            <div class="qt-checks">
              <label class="qt-check-card">
                <input type="checkbox" id="chk-nav" checked>
                <div>
                  <strong>Navigation Compose + Kotlin Serialization</strong>
                  <small>Rutas tipadas (<code>@Serializable</code>, <code>NavHost</code>, <code>rememberNavController</code>)</small>
                </div>
              </label>
              <label class="qt-check-card">
                <input type="checkbox" id="chk-icons" checked>
                <div>
                  <strong>Material Icons Extended</strong>
                  <small>Catálogo completo de iconos (<code>Icons.Default.*</code>, <code>Icons.AutoMirrored.*</code>)</small>
                </div>
              </label>
            </div>

            <div class="qt-quick-actions">
              <button type="button" class="btn primary" id="btn-copy-all-toml">${SVG.copy}<span>Copiar todo para libs.versions.toml</span></button>
              <button type="button" class="btn and-pill" id="btn-copy-all-gradle">${SVG.copy}<span>Copiar todo para build.gradle.kts</span></button>
            </div>

            <div class="qt-grid-2">
              <div class="code" data-lang="toml">
                <div class="code-head">
                  <div class="code-title"><span class="code-dots"><i></i><i></i><i></i></span>${SVG.kotlin}<span class="code-file">[versions] · libs.versions.toml</span><span class="code-lang-pill">TOML</span></div>
                  <button class="copy" type="button">${SVG.copy}<span>Copiar</span></button>
                </div>
                <pre><code id="out-versions"></code></pre>
              </div>

              <div class="code" data-lang="toml">
                <div class="code-head">
                  <div class="code-title"><span class="code-dots"><i></i><i></i><i></i></span>${SVG.kotlin}<span class="code-file">[libraries] · libs.versions.toml</span><span class="code-lang-pill">TOML</span></div>
                  <button class="copy" type="button">${SVG.copy}<span>Copiar</span></button>
                </div>
                <pre><code id="out-libraries"></code></pre>
              </div>

              <div class="code" data-lang="toml">
                <div class="code-head">
                  <div class="code-title"><span class="code-dots"><i></i><i></i><i></i></span>${SVG.kotlin}<span class="code-file">[plugins] · libs.versions.toml</span><span class="code-lang-pill">TOML</span></div>
                  <button class="copy" type="button">${SVG.copy}<span>Copiar</span></button>
                </div>
                <pre><code id="out-plugins-toml"></code></pre>
              </div>

              <div class="code" data-lang="kotlin">
                <div class="code-head">
                  <div class="code-title"><span class="code-dots"><i></i><i></i><i></i></span>${SVG.android}<span class="code-file">plugins &amp; dependencies · build.gradle.kts (:app)</span><span class="code-lang-pill">GRADLE KTS</span></div>
                  <button class="copy" type="button">${SVG.copy}<span>Copiar</span></button>
                </div>
                <pre><code id="out-dependencies"></code></pre>
              </div>
            </div>
          </div>
        </article>

        <article class="section-card" id="sec-colores">
          <div class="section-body">
            <div class="qt-color-header">
              <div>
                <h2 style="margin:0 0 .35rem;font-size:1.35rem">2. Selector y Conversor de Colores para Jetpack Compose</h2>
                <p style="margin:0;color:var(--txt2)">Elige un color aquí mismo o pega el código <code>#HEX</code> que saques de <strong>HTML Color Codes</strong> para obtener directamente <code>Color(0xFF...)</code> listo para pegar en <code>Color.kt</code>.</p>
              </div>
              <a class="btn primary" href="https://htmlcolorcodes.com/es/" target="_blank" rel="noopener noreferrer" title="Abrir selector oficial HTML Color Codes en español">
                <svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>
                <span>Abrir htmlcolorcodes.com/es/</span>
              </a>
            </div>

            <div class="qt-color-panel">
              <div class="qt-color-controls">
                <div class="qt-picker-wrap">
                  <input type="color" id="qt-color-picker" value="#38BDF8" aria-label="Selector de color">
                  <div class="qt-preview-chip" id="qt-color-preview" style="background:#38BDF8">
                    <span id="qt-preview-label">#38BDF8</span>
                  </div>
                </div>

                <div class="qt-inputs">
                  <label class="qt-field">
                    <span>Código HEX (pega aquí el de htmlcolorcodes.com)</span>
                    <input type="text" id="qt-hex-input" value="#38BDF8" maxlength="9" placeholder="#38BDF8">
                  </label>
                  <label class="qt-field">
                    <span>Nombre para Color.kt</span>
                    <input type="text" id="qt-name-input" value="AzulAcento" placeholder="MiColor">
                  </label>
                  <label class="qt-field">
                    <span>Opacidad (Alpha: <strong id="qt-alpha-val">100% · FF</strong>)</span>
                    <input type="range" id="qt-alpha-range" min="0" max="255" value="255">
                  </label>
                </div>
              </div>

              <div class="qt-swatches">
                ${QUICK_SWATCHES.map((sw) => `<button type="button" class="qt-swatch" data-hex="${sw.hex}" data-name="${sw.name}" title="${sw.name} (${sw.hex})"><span style="background:${sw.hex}"></span><small>${sw.name}</small></button>`).join("")}
              </div>

              <div class="qt-color-outputs">
                <div class="code" data-lang="kotlin">
                  <div class="code-head">
                    <div class="code-title"><span class="code-dots"><i></i><i></i><i></i></span>${SVG.compose}<span class="code-file">Compose · Color(...)</span><span class="code-lang-pill">KOTLIN</span></div>
                    <button class="copy" type="button">${SVG.copy}<span>Copiar</span></button>
                  </div>
                  <pre><code id="qt-out-compose">Color(0xFF38BDF8)</code></pre>
                </div>

                <div class="code" data-lang="kotlin">
                  <div class="code-head">
                    <div class="code-title"><span class="code-dots"><i></i><i></i><i></i></span>${SVG.kotlin}<span class="code-file">ui/theme/Color.kt</span><span class="code-lang-pill">KOTLIN</span></div>
                    <button class="copy" type="button">${SVG.copy}<span>Copiar</span></button>
                  </div>
                  <pre><code id="qt-out-colorkt">val AzulAcento = Color(0xFF38BDF8)</code></pre>
                </div>

                <div class="code" data-lang="text">
                  <div class="code-head">
                    <div class="code-title"><span class="code-dots"><i></i><i></i><i></i></span>${SVG.android}<span class="code-file">HEX / RGB</span><span class="code-lang-pill">WEB</span></div>
                    <button class="copy" type="button">${SVG.copy}<span>Copiar</span></button>
                  </div>
                  <pre><code id="qt-out-hexrgb">#38BDF8  ·  rgb(56, 189, 248)</code></pre>
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    }

    function initRecursos() {
      const chkNav = $("#chk-nav");
      const chkIcons = $("#chk-icons");
      const outVer = $("#out-versions");
      const outLib = $("#out-libraries");
      const outPlugToml = $("#out-plugins-toml");
      const outDeps = $("#out-dependencies");
      if (!chkNav || !chkIcons) return;

      let fullToml = "";
      let fullGradle = "";

      function updateGradle() {
        const useNav = chkNav.checked;
        const useIcons = chkIcons.checked;

        const verLines = [];
        const libLines = [];
        const plugTomlLines = [];
        const plugAppLines = [];
        const depLines = [];

        if (useNav) {
          verLines.push("# Navigation Compose y Serialización");
          verLines.push('navigationCompose = "2.8.8"');
          verLines.push('kotlinxSerialization = "1.7.3"');

          libLines.push("# Navigation Compose y Serialización");
          libLines.push('androidx-navigation-compose = { group = "androidx.navigation", name = "navigation-compose", version.ref = "navigationCompose" }');
          libLines.push('kotlinx-serialization-json = { group = "org.jetbrains.kotlinx", name = "kotlinx-serialization-json", version.ref = "kotlinxSerialization" }');

          plugTomlLines.push("# Plugin para la Serialización de objetos Kotlin");
          plugTomlLines.push('kotlin-serialization = { id = "org.jetbrains.kotlin.plugin.serialization", version.ref = "kotlin" }');

          plugAppLines.push("    // Plugin para Serialización de objetos Kotlin");
          plugAppLines.push("    alias(libs.plugins.kotlin.serialization)");

          depLines.push("    // Navigation Compose y Serialización");
          depLines.push("    implementation(libs.androidx.navigation.compose)");
          depLines.push("    implementation(libs.kotlinx.serialization.json)");
        }

        if (useIcons) {
          if (libLines.length) libLines.push("");
          libLines.push("# Material Icons Extended");
          libLines.push('androidx-compose-material-icons-extended = { group = "androidx.compose.material", name = "material-icons-extended" }');

          if (depLines.length) depLines.push("");
          depLines.push("    // Material Icons Extended");
          depLines.push("    implementation(libs.androidx.compose.material.icons.extended)");
        }

        outVer.textContent = verLines.length
          ? "[versions]\n" + verLines.join("\n")
          : "# No hace falta añadir nada en [versions] para las opciones seleccionadas";
        outLib.textContent = libLines.length
          ? "[libraries]\n" + libLines.join("\n")
          : "# Selecciona al menos una librería arriba";
        outPlugToml.textContent = plugTomlLines.length
          ? "[plugins]\n" + plugTomlLines.join("\n")
          : "# No hace falta añadir plugins en [plugins] para las opciones seleccionadas";

        const gradleBlocks = [];
        if (plugAppLines.length) gradleBlocks.push("plugins {\n" + plugAppLines.join("\n") + "\n}");
        if (depLines.length) gradleBlocks.push("dependencies {\n" + depLines.join("\n") + "\n}");
        outDeps.textContent = gradleBlocks.length
          ? gradleBlocks.join("\n\n")
          : "// Selecciona al menos una librería arriba";

        const tomlBlocks = [];
        if (verLines.length) tomlBlocks.push("[versions]\n" + verLines.join("\n"));
        if (libLines.length) tomlBlocks.push("[libraries]\n" + libLines.join("\n"));
        if (plugTomlLines.length) tomlBlocks.push("[plugins]\n" + plugTomlLines.join("\n"));
        fullToml = tomlBlocks.join("\n\n");
        fullGradle = gradleBlocks.join("\n\n");
      }

      chkNav.addEventListener("change", updateGradle);
      chkIcons.addEventListener("change", updateGradle);
      updateGradle();

      function copyDirect(text, btn) {
        if (!text) return;
        const span = btn.querySelector("span");
        const prev = span ? span.textContent : "";
        const done = () => {
          if (span) span.textContent = "¡Copiado!";
          setTimeout(() => { if (span) span.textContent = prev; }, 1500);
        };
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
        } else {
          fallbackCopy(text, done);
        }
      }

      $("#btn-copy-all-toml").addEventListener("click", function () { copyDirect(fullToml, this); });
      $("#btn-copy-all-gradle").addEventListener("click", function () { copyDirect(fullGradle, this); });

      // Selector y conversor de colores
      const picker = $("#qt-color-picker");
      const hexIn = $("#qt-hex-input");
      const nameIn = $("#qt-name-input");
      const alphaRange = $("#qt-alpha-range");
      const alphaVal = $("#qt-alpha-val");
      const preview = $("#qt-color-preview");
      const previewLabel = $("#qt-preview-label");
      const outCompose = $("#qt-out-compose");
      const outColorKt = $("#qt-out-colorkt");
      const outHexRgb = $("#qt-out-hexrgb");

      function updateColor(hexRaw) {
        let h = String(hexRaw || picker.value).trim().replace(/^#/, "").replace(/^0x/i, "");
        if (h.length === 8) h = h.slice(2);
        if (!/^[0-9a-fA-F]{6}$/.test(h)) return;
        h = h.toUpperCase();
        const alphaInt = parseInt(alphaRange.value, 10);
        const alphaHex = alphaInt.toString(16).padStart(2, "0").toUpperCase();
        const alphaPct = Math.round((alphaInt / 255) * 100);
        const r = parseInt(h.slice(0, 2), 16);
        const g = parseInt(h.slice(2, 4), 16);
        const b = parseInt(h.slice(4, 6), 16);
        const varName = (nameIn.value.trim().replace(/[^A-Za-z0-9_]/g, "") || "MiColor");
        const composeExpr = `Color(0x${alphaHex}${h})`;

        picker.value = "#" + h;
        if (document.activeElement !== hexIn) hexIn.value = "#" + h;
        alphaVal.textContent = `${alphaPct}% · ${alphaHex}`;
        preview.style.background = `rgba(${r}, ${g}, ${b}, ${(alphaInt / 255).toFixed(2)})`;
        const lum = (0.299 * r + 0.587 * g + 0.114 * b);
        previewLabel.style.color = (alphaPct < 45 || lum > 155) ? "#0f172a" : "#ffffff";
        previewLabel.textContent = `#${h}`;

        outCompose.textContent = composeExpr;
        outColorKt.textContent = `val ${varName} = ${composeExpr}`;
        outHexRgb.textContent = `#${h}  ·  rgb(${r}, ${g}, ${b})`;
      }

      picker.addEventListener("input", () => updateColor(picker.value));
      hexIn.addEventListener("input", () => updateColor(hexIn.value));
      nameIn.addEventListener("input", () => updateColor(picker.value));
      alphaRange.addEventListener("input", () => updateColor(picker.value));
      $$(".qt-swatch").forEach((btn) => {
        btn.addEventListener("click", () => {
          nameIn.value = btn.dataset.name;
          alphaRange.value = 255;
          updateColor(btn.dataset.hex);
        });
      });
      updateColor("#38BDF8");
    }

    /* ---------------- Router ---------------- */
    function parseRoute() {
      const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
      if (!parts.length || parts[0] === "inicio") return { view: "inicio" };
      if (parts[0] === "recursos") return { view: "recursos" };
      if (parts[0] === "todo") return { view: "todo" };
      return { view: "seccion", tema: parts[0], sec: parts[1] };
    }

    function render() {
      const route = parseRoute();
      const main = $("#contenido");
      let html = "";
      if (route.view === "todo") {
        html = viewTodo();
      } else if (route.view === "recursos") {
        html = viewRecursos();
      } else if (route.view === "seccion") {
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
      if (route.view === "recursos") initRecursos();
      window.scrollTo(0, 0);
      $("#sidebar").classList.remove("open");
      $("#overlay").classList.remove("show");
    }

    window.addEventListener("hashchange", render);

    /* ---------------- Eventos delegados (Copiar, Tabs, Scroll a H3) ---------------- */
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

    /* ---------------- Menú lateral (escritorio + móvil) y buscador móvil ---------------- */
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
    function toggleMobileSearch(open) {
      if (!cajaBuscar) return;
      cajaBuscar.classList.toggle("open", open);
      if (open) {
        input.focus();
        input.select();
      } else {
        input.value = "";
        box.hidden = true;
        input.blur();
      }
    }
    if (btnBuscarMovil) btnBuscarMovil.addEventListener("click", () => toggleMobileSearch(!cajaBuscar.classList.contains("open")));
    if (btnCerrarBuscar) btnCerrarBuscar.addEventListener("click", () => toggleMobileSearch(false));

    /* ---------------- Buscador instantáneo ---------------- */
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
    const input = $("#buscador"), box = $("#resultados");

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
        const ic = SVG[x.t.icon] || SVG.kotlin;
        return `<a href="#/${x.t.id}/${x.s.id}" class="${i === 0 ? "sel" : ""}">
          <div class="sr-head">${ic}<span>${esc(x.s.titulo)}</span></div>
          <small>Tema ${x.t.numero} (${esc(x.t.titulo)}) · …${snip}…</small>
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
  
