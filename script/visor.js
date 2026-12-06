        // Evitar abrir un visor.html dentro de otro visor.html
        if (window.self !== window.top) {
            try {
                window.top.location.replace(window.location.href);
            } catch (_) {
                try { window.top.location.href = window.location.href; } catch (__) {}
            }
        }

        const params = new URLSearchParams(window.location.search);
        const fileUrl = params.get('file');
        const statusEl = document.getElementById('status');
        const container = document.getElementById('pdfContainer');
        const fallbackFrame = document.getElementById('fallbackFrame');
        const downloadBtn = document.getElementById('downloadBtn');
        const downloadText = document.getElementById('downloadText');
        const fileTitle = document.getElementById('fileTitle');
        const moduleBadge = document.getElementById('moduleBadge');
        const faviconEl = document.getElementById('favicon');
        const backBtn = document.getElementById('backBtn');

        const fromParam = params.get('from');
        if (fromParam && backBtn) {
            backBtn.href = fromParam;
        } else if (document.referrer && document.referrer.includes(window.location.hostname) && backBtn) {
            backBtn.href = document.referrer;
        }

        const MODULE_ICONS = {
            AD: {
                title: 'Acceso a Datos',
                color: '#a485ff',
                bg: 'rgba(127, 82, 255, 0.16)',
                border: 'rgba(127, 82, 255, 0.35)',
                mode: 'stroke',
                svgInner: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>'
            },
            PMYDM: {
                title: 'Programación Multimedia y Dispositivos Móviles',
                color: '#3DDC84',
                bg: 'rgba(61, 220, 132, 0.16)',
                border: 'rgba(61, 220, 132, 0.38)',
                mode: 'fill',
                svgInner: '<path fill="#3DDC84" d="M17.6 11.48 L19.44 8.3 a0.63 0.63 0 0 0 -1.09 -0.63 l-1.88 3.24 a11.43 11.43 0 0 0 -8.94 0 L5.65 7.67 a0.63 0.63 0 0 0 -1.09 0.63 L6.4 11.48 A10.81 10.81 0 0 0 1 20 h22 A10.81 10.81 0 0 0 17.6 11.48 Z M7 17.25 A1.25 1.25 0 1 1 8.25 16 A1.25 1.25 0 0 1 7 17.25 Z M17 17.25 A1.25 1.25 0 1 1 18.25 16 A1.25 1.25 0 0 1 17 17.25 Z"/>'
            },
            DI: {
                title: 'Desarrollo de Interfaces',
                color: '#e879f9',
                bg: 'rgba(199, 17, 225, 0.16)',
                border: 'rgba(199, 17, 225, 0.35)',
                mode: 'stroke',
                svgInner: '<rect x="3" y="3" width="18" height="18" rx="2.5"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>'
            },
            PSP: {
                title: 'Programación de Servicios y Procesos',
                color: '#fb923c',
                bg: 'rgba(248, 137, 9, 0.16)',
                border: 'rgba(248, 137, 9, 0.38)',
                mode: 'stroke',
                svgInner: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><line x1="9" y1="2" x2="9" y2="5"/><line x1="15" y1="2" x2="15" y2="5"/><line x1="9" y1="19" x2="9" y2="22"/><line x1="15" y1="19" x2="15" y2="22"/><line x1="19" y1="9" x2="22" y2="9"/><line x1="19" y1="15" x2="22" y2="15"/><line x1="2" y1="9" x2="5" y2="9"/><line x1="2" y1="15" x2="5" y2="15"/>'
            },
            SSGE: {
                title: 'Sistemas de Gestión Empresarial',
                color: '#38bdf8',
                bg: 'rgba(56, 189, 248, 0.16)',
                border: 'rgba(56, 189, 248, 0.38)',
                mode: 'stroke',
                svgInner: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/>'
            },
            DIGIT: {
                title: 'Digitalización',
                color: '#a485ff',
                bg: 'rgba(127, 82, 255, 0.16)',
                border: 'rgba(127, 82, 255, 0.35)',
                mode: 'stroke',
                svgInner: '<circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14.5 14.5 0 0 1 4 9 14.5 14.5 0 0 1-4 9 14.5 14.5 0 0 1-4-9 14.5 14.5 0 0 1 4-9z"/>'
            },
            SOST: {
                title: 'Sostenibilidad',
                color: '#3DDC84',
                bg: 'rgba(61, 220, 132, 0.16)',
                border: 'rgba(61, 220, 132, 0.38)',
                mode: 'stroke',
                svgInner: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>'
            },
            OPTATIVA: {
                title: 'Optativa',
                color: '#fb923c',
                bg: 'rgba(248, 137, 9, 0.16)',
                border: 'rgba(248, 137, 9, 0.38)',
                mode: 'stroke',
                svgInner: '<rect x="2" y="4" width="20" height="16" rx="2.5"/><polyline points="7 9 10 12 7 15"/><line x1="12" y1="15" x2="17" y2="15"/>'
            }
        };

        function buildInlineSvg(mod, size) {
            if (mod.mode === 'fill') {
                return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${mod.svgInner}</svg>`;
            }
            return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${mod.color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${mod.svgInner}</svg>`;
        }

        function buildFaviconHref(mod) {
            const inner = mod.mode === 'fill'
                ? `<g transform="translate(6,6) scale(0.833)">${mod.svgInner}</g>`
                : `<g transform="translate(6,6) scale(0.833)" fill="none" stroke="${mod.color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${mod.svgInner}</g>`;
            const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><defs><linearGradient id='g' x1='0' y1='1' x2='1' y2='0'><stop offset='0%' stop-color='#2563eb'/><stop offset='52%' stop-color='#3b82f6'/><stop offset='100%' stop-color='#06b6d4'/></linearGradient></defs><rect width='32' height='32' rx='8' fill='#0f172a' stroke='url(#g)' stroke-width='1.8'/>${inner}</svg>`;
            return 'data:image/svg+xml,' + encodeURIComponent(svg);
        }

        function detectModuleFromPath(url, fileName) {
            // 0. Si viene en los parámetros de la URL (?modulo=DI o ?mod=DI)
            const explicitMod = (params.get('modulo') || params.get('mod') || '').toUpperCase();
            if (explicitMod && MODULE_ICONS[explicitMod]) {
                return explicitMod;
            }

            const decoded = decodeURIComponent(url || '');
            // 1. Buscar en la ruta /modulos/<MOD>/ o Temas-<MOD>
            const pathMatch = decoded.match(/(?:modulos[\/\\]|Temas-)(AD|PMYDM|DI|PSP|SSGE|DIGIT|SOST|OPTATIVA)\b/i);
            if (pathMatch) {
                return pathMatch[1].toUpperCase();
            }
            // 2. Buscar por prefijo del nombre del archivo (ej. DI-UT3.pdf, DI-UT01.html, PSP-UT01.html, AD-UT1.html)
            const nameMatch = (fileName || '').match(/^(AD|PMYDM|DI|PSP|SSGE|DIGIT|SOST|OPTATIVA)[\s\-_]/i);
            if (nameMatch) {
                return nameMatch[1].toUpperCase();
            }
            // 3. Buscar coincidencia de clave de módulo en la ruta completa
            const keys = Object.keys(MODULE_ICONS);
            for (const key of keys) {
                const regex = new RegExp(`\\b${key}\\b`, 'i');
                if (regex.test(decoded)) {
                    return key;
                }
            }
            return null;
        }

        function applyModuleBranding(modKey, fileName) {
            const mod = MODULE_ICONS[modKey];
            if (!mod) return;

            // Actualizar icono de la pestaña / ventana del navegador (favicon)
            const favHref = buildFaviconHref(mod);
            if (faviconEl) {
                faviconEl.setAttribute('href', favHref);
            } else {
                const link = document.createElement('link');
                link.id = 'favicon';
                link.rel = 'icon';
                link.type = 'image/svg+xml';
                link.href = favHref;
                document.head.appendChild(link);
            }

            // Mostrar insignia e icono del módulo en la barra superior junto al nombre del fichero
            if (moduleBadge) {
                moduleBadge.style.display = 'inline-flex';
                moduleBadge.style.background = mod.bg;
                moduleBadge.style.borderColor = mod.border;
                moduleBadge.style.color = mod.color;
                moduleBadge.title = mod.title;
                moduleBadge.innerHTML = `${buildInlineSvg(mod, 17)}<span>${modKey}</span>`;
            }

            document.title = `${fileName} · ${modKey} · Apuntes 2º DAM`;
        }

        let currentFileUrl = '';
        let currentFileName = '';
        let currentIsHtml = false;
        let themeObserver = null;
        let isDownloading = false;

        function stripQueryAndHash(url) {
            return (url || '').split('#')[0].split('?')[0];
        }

        function isHtmlPath(url) {
            return /\.(html|htm)$/i.test(stripQueryAndHash(url));
        }

        function isPdfPath(url) {
            return /\.pdf$/i.test(stripQueryAndHash(url));
        }

        function extractFileName(url) {
            const clean = stripQueryAndHash(url);
            const raw = clean.split('/').pop() || 'documento';
            try {
                return decodeURIComponent(raw);
            } catch (_) {
                return raw;
            }
        }

        function getDownloadLabel(url) {
            if (isHtmlPath(url)) return 'Descargar HTML';
            if (isPdfPath(url)) return 'Descargar PDF';
            return 'Descargar archivo';
        }

        function triggerBlobDownload(blob, fileName) {
            const blobUrl = URL.createObjectURL(blob);
            const tempLink = document.createElement('a');
            tempLink.href = blobUrl;
            tempLink.download = fileName;
            tempLink.style.display = 'none';
            document.body.appendChild(tempLink);
            tempLink.click();
            tempLink.remove();
            setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
        }

        function triggerNativeDownload(url, fileName) {
            const tempLink = document.createElement('a');
            tempLink.href = url;
            tempLink.setAttribute('download', fileName);
            tempLink.style.display = 'none';
            document.body.appendChild(tempLink);
            tempLink.click();
            tempLink.remove();
        }

        function setCurrentDocument(rawUrl) {
            if (!rawUrl) return;
            const cleanUrl = stripQueryAndHash(rawUrl);
            const fileName = extractFileName(cleanUrl);
            const htmlDoc = isHtmlPath(cleanUrl);

            currentFileUrl = rawUrl;
            currentFileName = fileName;
            currentIsHtml = htmlDoc;

            if (fileTitle) fileTitle.textContent = fileName;
            if (downloadBtn) {
                downloadBtn.href = cleanUrl;
                downloadBtn.setAttribute('download', fileName);
            }
            if (downloadText) {
                downloadText.textContent = getDownloadLabel(cleanUrl);
            }

            const detectedMod = detectModuleFromPath(cleanUrl, fileName);
            if (detectedMod) {
                applyModuleBranding(detectedMod, fileName);
            } else {
                document.title = fileName + ' · Apuntes 2º DAM';
            }
            return { cleanUrl, fileName, htmlDoc, detectedMod };
        }

        function syncCurrentFromFrame() {
            try {
                const frameHref = fallbackFrame.contentWindow && fallbackFrame.contentWindow.location
                    ? fallbackFrame.contentWindow.location.href
                    : '';
                if (!frameHref || frameHref === 'about:blank') return null;
                if (!/^(https?|file):\/\//i.test(frameHref)) return null;
                if (window.location.protocol !== 'file:' && new URL(frameHref).origin !== window.location.origin) {
                    return null;
                }

                const cleanPath = stripQueryAndHash(frameHref);
                // Si el iframe navega a otro visor, al inicio o al índice de un módulo, salir del iframe
                if (/\/visor\.html$/i.test(cleanPath) || /\/index\.html$/i.test(cleanPath) || /\/admin\.html$/i.test(cleanPath)) {
                    window.location.href = frameHref;
                    return { redirected: true };
                }

                const info = setCurrentDocument(frameHref);
                if (info && info.htmlDoc) {
                    document.body.classList.add('html-mode');
                } else {
                    document.body.classList.remove('html-mode');
                }

                try {
                    const baseDir = window.location.href.substring(0, window.location.href.lastIndexOf('/') + 1);
                    let relPath = cleanPath;
                    if (cleanPath.startsWith(baseDir)) {
                        relPath = './' + cleanPath.slice(baseDir.length);
                    }
                    const nextParams = new URLSearchParams(window.location.search);
                    nextParams.set('file', relPath);
                    if (info && info.detectedMod) nextParams.set('modulo', info.detectedMod);
                    window.history.replaceState(null, '', window.location.pathname + '?' + nextParams.toString());
                } catch (_) {}

                return info;
            } catch (_) {
                return null;
            }
        }

        function syncIframeThemeAndOverrides() {
            if (!currentIsHtml) return;
            try {
                const doc = fallbackFrame.contentDocument || fallbackFrame.contentWindow.document;
                if (!doc) return;

                const syncTheme = () => {
                    const curTheme = document.documentElement.getAttribute('data-theme');
                    const isLight = curTheme === 'light' || (!curTheme && localStorage.getItem('tema_apuntes') === 'light');
                    const targetTheme = isLight ? 'light' : 'dark';

                    if (isLight) {
                        doc.documentElement.setAttribute('data-theme', 'light');
                        doc.documentElement.dataset.theme = 'light';
                        doc.documentElement.classList.remove('dark');
                        doc.documentElement.classList.add('light');
                    } else {
                        doc.documentElement.setAttribute('data-theme', 'dark');
                        doc.documentElement.dataset.theme = 'dark';
                        doc.documentElement.classList.add('dark');
                        doc.documentElement.classList.remove('light');
                    }

                    try {
                        if (typeof fallbackFrame.contentWindow.applyTheme === 'function') {
                            fallbackFrame.contentWindow.applyTheme(targetTheme);
                        }
                    } catch (_) {}
                };
                syncTheme();

                // Inyectar estilos para ocultar botones redundantes de volver y temas
                let overrideStyle = doc.getElementById('visor-injected-overrides');
                if (!overrideStyle) {
                    overrideStyle = doc.createElement('style');
                    overrideStyle.id = 'visor-injected-overrides';
                    overrideStyle.textContent = `
                        #ut-floating-theme-btn,
                        .ut-floating-theme-btn,
                        #btn-tema,
                        #theme-toggle,
                        button[onclick*="toggleTheme"],
                        .ut-top-bar,
                        .top-bar {
                            display: none !important;
                        }
                    `;
                    (doc.head || doc.documentElement).appendChild(overrideStyle);
                }

                // Ocultar botones y barras directamente en el DOM
                const hideElements = [
                    '#ut-floating-theme-btn',
                    '.ut-floating-theme-btn',
                    '#btn-tema',
                    '#theme-toggle',
                    'button[onclick*="toggleTheme"]',
                    '.ut-top-bar',
                    '.top-bar'
                ];
                hideElements.forEach(selector => {
                    doc.querySelectorAll(selector).forEach(el => {
                        el.style.setProperty('display', 'none', 'important');
                    });
                });

                if (themeObserver) {
                    themeObserver.disconnect();
                }
                themeObserver = new MutationObserver(syncTheme);
                themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
            } catch (_) {
                // Ignorar si hay restricción cross-origin
            }
        }

        fallbackFrame.addEventListener('load', () => {
            const res = syncCurrentFromFrame();
            if (res && res.redirected) return;
            syncIframeThemeAndOverrides();
        });

        function showFallback(url) {
            statusEl.style.display = 'none';
            if (container) container.style.display = 'none';
            document.body.classList.remove('html-mode');
            fallbackFrame.src = url;
            fallbackFrame.style.display = 'block';
        }

        function showHtmlDocument(url) {
            statusEl.style.display = 'none';
            if (container) container.style.display = 'none';
            document.body.classList.add('html-mode');
            fallbackFrame.src = url;
            fallbackFrame.style.display = 'block';
        }

        async function buildStandaloneHtml(htmlUrl) {
            const absHtmlUrl = new URL(stripQueryAndHash(htmlUrl), window.location.href).href;
            const res = await fetch(absHtmlUrl);
            if (!res.ok) throw new Error('No se pudo obtener el HTML');
            const rawHtml = await res.text();

            const parser = new DOMParser();
            const doc = parser.parseFromString(rawHtml, 'text/html');

            // Mantener el tema (oscuro/claro) activo actualmente en el visor al exportar
            const curTheme = document.documentElement.getAttribute('data-theme');
            const isLight = curTheme === 'light' || (!curTheme && localStorage.getItem('tema_apuntes') === 'light');
            if (isLight) {
                doc.documentElement.setAttribute('data-theme', 'light');
                doc.documentElement.classList.remove('dark');
            } else {
                doc.documentElement.setAttribute('data-theme', 'dark');
                doc.documentElement.classList.add('dark');
            }

            // Ocultar botones de "Volver al inicio" que apuntan a rutas relativas inexistentes fuera de la web
            doc.querySelectorAll('.ut-top-bar, .ut-floating-back-btn').forEach(el => el.remove());

            // 1. Incrustar todas las hojas de estilo locales (<link rel="stylesheet" href="...">) como <style> inline
            const links = Array.from(doc.querySelectorAll('link[rel="stylesheet"][href]'));
            for (const link of links) {
                const href = link.getAttribute('href');
                if (!href || /^https?:\/\//i.test(href)) continue;
                try {
                    const cssUrl = new URL(href, absHtmlUrl).href;
                    const cssRes = await fetch(cssUrl);
                    if (cssRes.ok) {
                        const cssText = await cssRes.text();
                        const styleEl = doc.createElement('style');
                        styleEl.setAttribute('data-inlined-from', href);
                        styleEl.textContent = cssText;
                        link.replaceWith(styleEl);
                    }
                } catch (_) {}
            }

            // 2. Incrustar todos los scripts locales (<script src="...">) como <script> inline para que conserve el botón de tema e interactividad
            const scripts = Array.from(doc.querySelectorAll('script[src]'));
            for (const script of scripts) {
                const src = script.getAttribute('src');
                if (!src || /^https?:\/\//i.test(src)) continue;
                try {
                    const jsUrl = new URL(src, absHtmlUrl).href;
                    const jsRes = await fetch(jsUrl);
                    if (jsRes.ok) {
                        const jsText = await jsRes.text();
                        const inlineScript = doc.createElement('script');
                        inlineScript.setAttribute('data-inlined-from', src);
                        const typeAttr = script.getAttribute('type');
                        if (typeAttr) inlineScript.setAttribute('type', typeAttr);
                        // Evitar que una cadena "</script>" dentro del JS rompa el HTML
                        inlineScript.textContent = jsText.replace(/<\/script>/gi, '<\\/script>');
                        script.replaceWith(inlineScript);
                    }
                } catch (_) {}
            }

            // 3. Si no se pudo hacer fetch (p. ej. abriendo con file://), extraer las reglas CSS directamente del iframe ya cargado
            const remainingLocalLinks = doc.querySelectorAll('link[rel="stylesheet"][href]:not([href^="http"])');
            if (remainingLocalLinks.length > 0 && fallbackFrame.contentDocument) {
                try {
                    let combinedCss = '';
                    for (const sheet of Array.from(fallbackFrame.contentDocument.styleSheets)) {
                        if (sheet.href && !sheet.href.startsWith('http://') && !sheet.href.startsWith('https://') || sheet.href && sheet.href.startsWith(window.location.origin)) {
                            try {
                                for (const rule of Array.from(sheet.cssRules)) {
                                    combinedCss += rule.cssText + '\n';
                                }
                            } catch (_) {}
                        }
                    }
                    if (combinedCss) {
                        const styleEl = doc.createElement('style');
                        styleEl.textContent = combinedCss;
                        doc.head.appendChild(styleEl);
                        remainingLocalLinks.forEach(l => l.remove());
                    }
                } catch (_) {}
            }

            return '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
        }

        async function downloadCurrentHtml(url, fileName) {
            try {
                const standaloneHtml = await buildStandaloneHtml(url);
                const blob = new Blob([standaloneHtml], { type: 'text/html;charset=utf-8' });
                triggerBlobDownload(blob, fileName);
                return;
            } catch (_) {
                // Fallback: clonar desde el iframe si fetch falla (p. ej. protocolo file://)
                try {
                    const iframeDoc = fallbackFrame.contentDocument || (fallbackFrame.contentWindow && fallbackFrame.contentWindow.document);
                    if (iframeDoc) {
                        const clone = iframeDoc.documentElement.cloneNode(true);
                        const injected = clone.querySelector('#visor-injected-overrides');
                        if (injected) injected.remove();
                        clone.querySelectorAll('#ut-floating-theme-btn, .ut-floating-theme-btn, #btn-tema, #theme-toggle, button[onclick*="toggleTheme"]').forEach(el => {
                            el.style.removeProperty('display');
                        });
                        let cssDump = '';
                        for (const sheet of Array.from(iframeDoc.styleSheets)) {
                            try {
                                for (const rule of Array.from(sheet.cssRules)) {
                                    cssDump += rule.cssText + '\n';
                                }
                            } catch (_) {}
                        }
                        if (cssDump) {
                            const st = document.createElement('style');
                            st.textContent = cssDump;
                            const head = clone.querySelector('head');
                            if (head) head.appendChild(st);
                        }
                        const blob = new Blob(['<!DOCTYPE html>\n' + clone.outerHTML], { type: 'text/html;charset=utf-8' });
                        triggerBlobDownload(blob, fileName);
                        return;
                    }
                } catch (__) {}

                // Último recurso: descarga nativa del archivo HTML actual
                triggerNativeDownload(stripQueryAndHash(url), fileName);
            }
        }

        async function downloadCurrentBinary(url, fileName) {
            const cleanUrl = stripQueryAndHash(url);
            try {
                const absUrl = new URL(cleanUrl, window.location.href).href;
                const res = await fetch(absUrl);
                if (!res.ok) throw new Error('Error al descargar el archivo');
                const blob = await res.blob();
                const typedBlob = (!blob.type && isPdfPath(cleanUrl))
                    ? new Blob([blob], { type: 'application/pdf' })
                    : blob;
                triggerBlobDownload(typedBlob, fileName);
            } catch (_) {
                // Fallback en file:// o cross-origin sin CORS
                triggerNativeDownload(cleanUrl, fileName);
            }
        }

        function setupUnifiedDownload() {
            if (!downloadBtn) return;
            downloadBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                if (isDownloading) return;

                // Asegurarnos de tener el archivo exacto que está abierto en este momento
                syncCurrentFromFrame();
                const targetUrl = currentFileUrl || downloadBtn.getAttribute('href') || '';
                if (!targetUrl || targetUrl === '#') return;

                const targetName = currentFileName || extractFileName(targetUrl);
                const targetIsHtml = isHtmlPath(targetUrl);
                const originalLabel = getDownloadLabel(targetUrl);

                isDownloading = true;
                try {
                    if (downloadText) {
                        downloadText.textContent = targetIsHtml ? 'Preparando HTML...' : 'Descargando PDF...';
                    }
                    if (targetIsHtml) {
                        await downloadCurrentHtml(targetUrl, targetName);
                    } else {
                        await downloadCurrentBinary(targetUrl, targetName);
                    }
                } finally {
                    isDownloading = false;
                    if (downloadText) downloadText.textContent = originalLabel;
                }
            });
        }

        setupUnifiedDownload();

        if (!fileUrl) {
            statusEl.textContent = 'No se ha especificado ningún archivo para visualizar.';
        } else {
            const docInfo = setCurrentDocument(fileUrl);

            if (docInfo && docInfo.htmlDoc) {
                // Modo HTML: Mostrar directamente en el iframe integrado con toolbar y branding
                showHtmlDocument(fileUrl);
            } else {
                // Modo PDF: en ordenador usamos visor nativo de PDF en iframe, en móvil pdfjs
                const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.matchMedia('(max-width: 768px)').matches;
                if (!isMobile) {
                    showFallback(fileUrl);
                } else if (window.pdfjsLib && window.location.protocol !== 'file:') {
                    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

                    pdfjsLib.getDocument(fileUrl).promise.then(async (pdf) => {
                        statusEl.style.display = 'none';
                        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                            const page = await pdf.getPage(pageNum);
                            const viewport = page.getViewport({ scale: 1.6 });
                            const canvas = document.createElement('canvas');
                            const ctx = canvas.getContext('2d');
                            canvas.width = viewport.width;
                            canvas.height = viewport.height;
                            container.appendChild(canvas);
                            await page.render({ canvasContext: ctx, viewport }).promise;
                        }
                    }).catch(() => {
                        showFallback(fileUrl);
                    });
                } else {
                    showFallback(fileUrl);
                }
            }
        }
