/* ==========================================================================
   Cuestionario de Repaso Tipo Test (Formato Moodle) · OPTATIVA UT 3
   Control de versiones: Historia, Git, GitHub, Markdown (GFM) y Mermaid
   - Banco de 120 preguntas únicas en 5 tipos distintos:
     Opción única (75), Verdadero/Falso (15), Respuesta múltiple (10),
     Emparejamiento (8) y Completar sintaxis (12)
   - 6 formas de examen + rotación automática (25 por intento)
   - Puntuación exacta: Buenas +1 · Malas -1/3 (-0,33) · En blanco 0
   ========================================================================== */
(function () {
  "use strict";

  const QUESTIONS = [
    /* ===================== SECCIÓN 1: HISTORIA VCS (1–30) ===================== */
    {
      id: 1,
      ref: "1.1 · Concepto",
      stem: [
        "En la introducción del tema se insiste en que un sistema de control de versiones <strong>no es simplemente «guardar copias»</strong> (como <code>informe_final_v2_DEFINITIVO.doc</code>)."
      ],
      question: "¿Cuál de las siguientes definiciones describe correctamente qué es realmente un sistema de control de versiones?",
      options: [
        { key: "a", text: "Una herramienta de copia de seguridad comprimida en la nube que sobreescribe archivos antiguos.", why: "El tema remarca explícitamente que el control de versiones no es un simple backup." },
        { key: "b", text: "Una base de datos de la historia de un proyecto con autoría, causalidad y reconciliación de cambios concurrentes." },
        { key: "c", text: "Un editor de texto colaborativo que impide que dos personas trabajen en el mismo proyecto.", why: "Al contrario, es la infraestructura de la colaboración." },
        { key: "d", text: "Un protocolo exclusivo para subir archivos binarios a un servidor FTP.", why: "No es un protocolo FTP ni exclusivo de binarios." }
      ],
      correct: "b",
      feedback:
        "El control de versiones es una base de datos de la historia de un proyecto con autoría, causalidad y reconciliación de cambios concurrentes: es la infraestructura de la colaboración, no un backup."
    },
    {
      id: 2,
      ref: "1.2 · Vocabulario",
      stem: [
        "Según la tabla de vocabulario mínimo del control de versiones, ¿qué término corresponde a <strong>«poder ir de un requisito → commit → línea → despliegue»</strong>?"
      ],
      question: "Seleccione el término correcto:",
      options: [
        { key: "a", text: "<code>Checkout</code>", why: "Checkout es materializar un estado en el directorio de trabajo." },
        { key: "b", text: "<code>Diff / patch</code>", why: "Diff o patch es la diferencia entre dos estados." },
        { key: "c", text: "<code>Trazabilidad</code>" },
        { key: "d", text: "<code>Remote</code>", why: "Remote es un repositorio gemelo en otra máquina." }
      ],
      correct: "c",
      feedback:
        "La trazabilidad permite seguir el hilo completo desde un requisito hasta el commit, la línea de código concreta y su despliegue."
    },
    {
      id: 3,
      ref: "1.2 · Vocabulario",
      stem: [
        "En el vocabulario mínimo del control de versiones, ¿qué acción describe exactamente el término <code>Checkout</code>?"
      ],
      question: "Seleccione la definición correcta:",
      options: [
        { key: "a", text: "Materializar un estado concreto del historial en el directorio de trabajo." },
        { key: "b", text: "Poner un nombre permanente a una versión de lanzamiento como <code>v1.0.0</code>.", why: "Eso corresponde a Tag." },
        { key: "c", text: "Resolver automáticamente dos ediciones incompatibles sin intervención humana.", why: "Los conflictos requieren decisión humana." },
        { key: "d", text: "Eliminar la historia de una rama remota.", why: "Checkout no elimina historial remoto." }
      ],
      correct: "a",
      feedback:
        "Checkout consiste en materializar un estado determinado (revisión o rama) en el directorio de trabajo local."
    },
    {
      id: 4,
      ref: "1.2 · Ejes",
      stem: [
        "Todos los sistemas de control de versiones pueden clasificarse atendiendo a dos ejes fundamentales."
      ],
      question: "¿Cuáles son esos dos ejes de clasificación?",
      options: [
        { key: "a", text: "Lenguaje de programación y tamaño máximo de archivo.", why: "No son los ejes clasificatorios del tema." },
        { key: "b", text: "Topología (local → centralizado → distribuido) y Concurrencia (pesimista con bloqueo → optimista con fusión)." },
        { key: "c", text: "Licencia comercial y existencia de interfaz gráfica.", why: "Son características accesorias, no los dos ejes estructurales." },
        { key: "d", text: "Compresión binaria y cifrado simétrico.", why: "No corresponden a los ejes de clasificación de los VCS." }
      ],
      correct: "b",
      feedback:
        "Los dos ejes son la topología (local, centralizado o distribuido) y el modelo de concurrencia (pesimista basado en lock frente a optimista basado en merge)."
    },
    {
      id: 5,
      ref: "1.3 · Gen 0",
      stem: [
        "En 1972 nació en Bell Labs el primer sistema de control de versiones ampliamente documentado (escrito primero en SNOBOL y luego en C), que guardaba deltas archivo a archivo con bloqueo pesimista."
      ],
      question: "¿A qué sistema hace referencia esta descripción?",
      options: [
        { key: "a", text: "CVS", why: "CVS apareció en 1986 como sistema centralizado sobre RCS." },
        { key: "b", text: "Subversion (SVN)", why: "Subversion nació en el año 2000." },
        { key: "c", text: "SCCS (Marc Rochkind)" },
        { key: "d", text: "BitKeeper", why: "BitKeeper es un DVCS de 1998–2000." }
      ],
      correct: "c",
      feedback:
        "SCCS (1972, Bell Labs, Marc Rochkind) inauguró la Generación 0: local, archivo a archivo, basado en deltas y bloqueo pesimista."
    },
    {
      id: 6,
      ref: "1.3 · Gen 0",
      stem: [
        "En 1982 Walter Tichy creó <strong>RCS</strong>, que todavía existe en muchos sistemas Unix/Linux:"
      ],
      code:
`ci -l archivo.txt
co -l archivo.txt`,
      question: "¿Qué característica técnica clave introdujo RCS para acelerar la lectura de la versión más reciente?",
      options: [
        { key: "a", text: "Almacena archivos <code>,v</code> junto al fichero fuente usando <strong>deltas hacia atrás</strong> (la última versión se lee rápido)." },
        { key: "b", text: "Almacena todo el proyecto en una base de datos SQLite única.", why: "Eso es característico de Fossil (2007), no de RCS." },
        { key: "c", text: "Utiliza commits atómicos globales sobre directorios completos.", why: "RCS trabaja archivo a archivo y carece de cambios atómicos de proyecto." },
        { key: "d", text: "Usa hashes criptográficos SHA-256 por cada carpeta.", why: "La identidad criptográfica llegó con Monotone y Git en la Generación 2." }
      ],
      correct: "a",
      feedback:
        "RCS crea ficheros ,v aplicando deltas hacia atrás (almacenando completa la última revisión) e introdujo vocabulario vigente hoy: revision, lock, checkout y checkin."
    },
    {
      id: 7,
      ref: "1.3 · Gen 0",
      stem: [
        "Una refactorización en un proyecto gestionado con SCCS o RCS (Generación 0) modifica 12 ficheros a la vez."
      ],
      question: "¿Cuál es la gran limitación estructural de la Generación 0 en esa situación?",
      options: [
        { key: "a", text: "No permite editar archivos de texto plano.", why: "Precisamente estaban pensados para texto plano." },
        { key: "b", text: "No existe el concepto de <strong>cambio atómico</strong> sobre varios archivos: la refactorización se convierte en 12 historias independientes e inconexas." },
        { key: "c", text: "Obliga a conectarse a un servidor remoto en internet.", why: "La Generación 0 era estrictamente local." },
        { key: "d", text: "Borra los 11 archivos anteriores al guardar el duodécimo.", why: "Guarda cada archivo, pero sin agruparlos en una revisión común del proyecto." }
      ],
      correct: "b",
      feedback:
        "Al operar archivo a archivo sin noción de proyecto, la Generación 0 carecía de cambios atómicos multi-archivo."
    },
    {
      id: 8,
      ref: "1.4 · Gen 1",
      stem: [
        "En la Generación 1 (sistemas centralizados), <strong>CVS</strong> (1986–1990) supuso un punto de inflexión respecto a RCS."
      ],
      question: "¿Qué gran cambio cultural introdujo CVS en la concurrencia?",
      options: [
        { key: "a", text: "Pasó al modelo de <strong>fusiones optimistas</strong>, dando origen a la cultura del <em>merge</em> (todos editan y luego se reconcilia)." },
        { key: "b", text: "Eliminó completamente el servidor central para ser 100% distribuido.", why: "CVS era cliente/servidor centralizado." },
        { key: "c", text: "Introdujo commits atómicos perfectos y excelente renombrado de directorios.", why: "Precisamente los commits no atómicos y el mal soporte de renombrados fueron las carencias de CVS que resolvió Subversion." },
        { key: "d", text: "Introdujo los Pull Requests web.", why: "Los Pull Requests populares llegaron en 2008 con GitHub." }
      ],
      correct: "a",
      feedback:
        "CVS construyó una capa cliente/servidor sobre RCS a nivel de proyecto e impulsó el modelo optimista de edición concurrente con merge."
    },
    {
      id: 9,
      ref: "1.4 · Gen 1",
      stem: [
        "Dentro de los sistemas centralizados comerciales de los años 90, uno sigue siendo hoy referencia en la industria de videojuegos y monorepos gigantes con grandes binarios, mientras que otro adquirió mala fama por su bloqueo pesimista y corrupción de repositorios."
      ],
      question: "¿A qué dos sistemas corresponde ese contraste, en ese orden?",
      options: [
        { key: "a", text: "Perforce (1995) y Microsoft Visual SourceSafe (1994)." },
        { key: "b", text: "Mercurial (2005) y Fossil (2007).", why: "Son sistemas distribuidos de código abierto de la Generación 2." },
        { key: "c", text: "ClearCase (1992) y GitLab (2011).", why: "GitLab es una forja web sobre Git, no el sistema con corrupción legendaria." },
        { key: "d", text: "Subversion (2000) y Darcs (2003).", why: "Ambos son libres; Darcs es distribuido basado en teoría de parches." }
      ],
      correct: "a",
      feedback:
        "Perforce (1995) destaca en videojuegos y grandes binarios; Microsoft Visual SourceSafe (1994) usaba bloqueo pesimista y es recordado por la corrupción de repositorios."
    },
    {
      id: 10,
      ref: "1.4 · Gen 1",
      stem: [
        "<strong>Subversion (SVN)</strong> nació en el año 2000 (1.0 en 2004) concebido como «CVS hecho bien»."
      ],
      question: "¿Qué conjunto de características define a Subversion?",
      options: [
        { key: "a", text: "Commits atómicos, numeración global de revisiones (<code>r1234</code>), versionado de directorios/renombrados y ramas como copias baratas (<code>/trunk</code>, <code>/branches</code>, <code>/tags</code>)." },
        { key: "b", text: "Historia local completa sin red y commits identificados por SHA-1.", why: "Eso describe a Git, no a SVN." },
        { key: "c", text: "Bloqueo pesimista obligatorio archivo a archivo con ficheros <code>,v</code>.", why: "Eso describe a RCS." },
        { key: "d", text: "Forja social peer-to-peer sin servidor central.", why: "Eso describe a Radicle." }
      ],
      correct: "a",
      feedback:
        "SVN resolvió los defectos de CVS con commits atómicos, revisiones globales (r1234), soporte de renombrados/directorios y la convención /trunk, /branches y /tags bajo el modelo copy-modify-merge."
    },
    {
      id: 11,
      ref: "1.4 · Gen 1",
      stem: [
        "A pesar de sus mejoras, los sistemas centralizados como SVN pagan «el precio del centralismo»."
      ],
      question: "¿En qué consiste esa desventaja práctica en el trabajo diario?",
      options: [
        { key: "a", text: "No permiten trabajar a más de un desarrollador en el mismo proyecto.", why: "Sí permiten múltiples desarrolladores mediante copy-modify-merge." },
        { key: "b", text: "Casi todas las operaciones (<code>log</code>, <code>diff</code>, <code>commit</code>, crear ramas) requieren acceso a la red y al servidor central: sin conexión no puedes trabajar con el historial." },
        { key: "c", text: "No soportan archivos binarios bajo ninguna circunstancia.", why: "SVN precisamente tiene buen soporte binario." },
        { key: "d", text: "No permiten gestionar permisos por subdirectorio.", why: "De hecho, los permisos por subdirectorio son naturales en SVN y no nativos en Git." }
      ],
      correct: "b",
      feedback:
        "En un VCS centralizado el historial reside en el servidor único (punto único de fallo), por lo que sin red no se puede consultar el log completo ni confirmar commits."
    },
    {
      id: 12,
      ref: "1.5 · Gen 2",
      stem: [
        "¿Cuál es la <strong>idea clave</strong> que define a la Generación 2 (sistemas de control de versiones distribuidos o DVCS)?"
      ],
      question: "Seleccione la respuesta correcta:",
      options: [
        { key: "a", text: "Cada clon es un repositorio completo con toda la historia del proyecto; el servidor pasa de ser una necesidad técnica a una simple convención social." },
        { key: "b", text: "Los commits se dividen entre varios servidores para que nadie tenga la historia completa.", why: "Es justo lo contrario: cada clon contiene la historia completa." },
        { key: "c", text: "Se elimina la posibilidad de crear ramas para evitar conflictos.", why: "Los DVCS abaratan las ramas y fomentan el desarrollo no lineal." },
        { key: "d", text: "Solo funciona cuando todos los programadores están en la misma red local.", why: "Al ser distribuido, funciona incluso desconectado de la red." }
      ],
      correct: "a",
      feedback:
        "En un DVCS cada clon contiene el repositorio íntegro con toda su historia, eliminando el punto único de fallo y convirtiendo al servidor remoto en una convención de equipo."
    },
    {
      id: 13,
      ref: "1.5 · DVCS",
      stem: [
        "En la tabla de principales DVCS, ¿qué sistema de 2003 (creado por Graydon Hoare) aportó la <strong>identidad criptográfica de revisiones con SHA-1</strong>?"
      ],
      question: "Seleccione el sistema correcto:",
      options: [
        { key: "a", text: "Darcs", why: "Darcs (2003) aportó la teoría de parches." },
        { key: "b", text: "Monotone" },
        { key: "c", text: "Fossil", why: "Fossil (2007) integró repo, wiki, tickets y foro en un solo fichero SQLite." },
        { key: "d", text: "Bazaar", why: "Bazaar (2005, Canonical) destacó por soportar flujos centralizados o distribuidos." }
      ],
      correct: "b",
      feedback:
        "Monotone (2003, Graydon Hoare) fue pionero en identificar las revisiones mediante hashes criptográficos SHA-1, idea que influyó en el diseño de Git."
    },
    {
      id: 14,
      ref: "1.5 · DVCS",
      stem: [
        "¿Qué sistema distribuido, creado en 2007 por D. Richard Hipp (autor de SQLite), integra <strong>repositorio + wiki + tickets + foro en un único fichero SQLite</strong>?"
      ],
      question: "Seleccione el sistema correcto:",
      options: [
        { key: "a", text: "Mercurial (<code>hg</code>)", why: "Mercurial (2005) es el gran competidor clásico de Git, pero no es un todo-en-uno en SQLite." },
        { key: "b", text: "BitKeeper", why: "BitKeeper era el DVCS comercial usado por el kernel Linux." },
        { key: "c", text: "Fossil" },
        { key: "d", text: "Darcs", why: "Darcs se basa en teoría de parches." }
      ],
      correct: "c",
      feedback:
        "Fossil (2007, D. Richard Hipp) ofrece un modelo distribuido «todo en uno» empaquetado en un único archivo SQLite."
    },
    {
      id: 15,
      ref: "1.6 · Origen Git",
      stem: [
        "El nacimiento de Git en abril de 2005 fue consecuencia de un «accidente histórico» en el desarrollo del kernel Linux."
      ],
      question: "¿Qué evento desencadenó que Linus Torvalds creara Git?",
      options: [
        { key: "a", text: "El cierre de GitHub en 2005.", why: "GitHub ni siquiera existía aún (nació en 2008)." },
        { key: "b", text: "La retirada de la licencia gratuita de BitKeeper por parte de BitMover tras los intentos de ingeniería inversa del protocolo (episodio de Andrew Tridgell)." },
        { key: "c", text: "La compra de Subversion por parte de Microsoft.", why: "Subversion era de CollabNet/Apache; Microsoft compró GitHub en 2018." },
        { key: "d", text: "Una vulnerabilidad en el lenguaje Markdown.", why: "Markdown no tuvo relación con la ruptura de BitKeeper." }
      ],
      correct: "b",
      feedback:
        "El kernel Linux usó BitKeeper de 2002 a 2005; tras la ruptura con BitMover y la retirada de la licencia gratuita, Linus Torvalds escribió el primer prototipo de Git en abril de 2005."
    },
    {
      id: 16,
      ref: "1.6 · Origen Git",
      stem: [
        "Respecto a los hitos iniciales de Git en el año 2005:"
      ],
      question: "¿Quién asumió el mantenimiento oficial de Git en julio de 2005 y continúa desempeñando ese cargo hasta hoy?",
      options: [
        { key: "a", text: "Matt Mackall", why: "Matt Mackall es el creador de Mercurial (hg)." },
        { key: "b", text: "John Gruber", why: "John Gruber es cocreador de Markdown junto a Aaron Swartz." },
        { key: "c", text: "Junio C. Hamano" },
        { key: "d", text: "Larry McVoy", why: "Larry McVoy creó BitKeeper." }
      ],
      correct: "c",
      feedback:
        "El 7 de abril de 2005 Git se alojó en sí mismo, en julio de 2005 Junio C. Hamano asumió su mantenimiento y el 21 de diciembre de 2005 salió Git 1.0."
    },
    {
      id: 17,
      ref: "1.8 · Forjas",
      stem: [
        "Antes de 2008 ya existían forjas web como SourceForge (1999). Sin embargo, la Generación 3 (la forja social o <em>social coding</em>) liderada por GitHub cambió la industria."
      ],
      question: "¿Qué pieza clave de GitHub unificó en un único objeto <strong>conversación + diff + revisión de código + integración continua (CI) + fusión</strong>?",
      options: [
        { key: "a", text: "El archivo <code>,v</code>", why: "Es el formato de deltas de RCS." },
        { key: "b", text: "El <strong>Pull Request (PR)</strong>" },
        { key: "c", text: "El comando <code>git stash</code>", why: "Stash sirve para apartar cambios locales temporales." },
        { key: "d", text: "La carpeta <code>/trunk</code>", why: "/trunk es la convención de ramas en Subversion." }
      ],
      correct: "b",
      feedback:
        "Junto al fork con un clic, el Pull Request redujo drásticamente el coste de colaborar al reunir discusión, diff, revisión, pruebas de CI y fusión."
    },
    {
      id: 18,
      ref: "1.8 · Docs-as-code",
      stem: [
        "En la Generación 3, el README renderizado en la portada de la forja provocó una consecuencia cultural conocida como <strong><em>docs-as-code</em></strong>."
      ],
      question: "¿Qué implica el enfoque <em>docs-as-code</em>?",
      options: [
        { key: "a", text: "La documentación forma parte del producto, se escribe dentro del propio repositorio (habitualmente en Markdown), se revisa como código y se versiona junto a él." },
        { key: "b", text: "Se sustituyen los comentarios del código por documentos Word enviados por correo electrónico.", why: "Es justamente el antipatrón que docs-as-code elimina." },
        { key: "c", text: "La documentación se compila a código máquina C antes de subirla.", why: "Se escribe en texto plano ligero (Markdown), no en código máquina." },
        { key: "d", text: "Solo los administradores pueden leer el archivo README.", why: "El README es el escaparate público del proyecto." }
      ],
      correct: "a",
      feedback:
        "Con docs-as-code, la documentación vive en el repositorio en Markdown, se versiona con Git y se revisa mediante Pull Requests igual que el código fuente."
    },
    {
      id: 19,
      ref: "1.7 · Forjas",
      stem: [
        "En la línea temporal de las forjas modernas aparecen proyectos autoalojables y comunitarios nacidos tras GitHub (2008) y GitLab (2011)."
      ],
      question: "¿Qué relación histórica correcta une a <strong>Gogs</strong>, <strong>Gitea</strong> y <strong>Forgejo</strong>?",
      options: [
        { key: "a", text: "Gogs (2014) → Gitea (2016, fork de Gogs) → Forgejo (2022, fork de Gitea)." },
        { key: "b", text: "Son tres versiones comerciales de Microsoft Visual SourceSafe.", why: "Son forjas libres ligeras sobre Git, sin relación con SourceSafe." },
        { key: "c", text: "Forgejo (2014) dio origen a GitLab (2016) y después a Bitbucket (2022).", why: "Las fechas y la descendencia son incorrectas." },
        { key: "d", text: "Son tres motores distintos de diagramas Mermaid.", why: "Son forjas web para repositorios Git." }
      ],
      correct: "a",
      feedback:
        "La genealogía de forjas ligeras libres sigue la secuencia: Gogs (2014) → Gitea (fork en 2016) → Forgejo (fork en 2022 por gobernanza comunitaria)."
    },
    {
      id: 20,
      ref: "1.9 · SVN vs Git",
      stem: [
        "En la tabla comparativa de examen <strong>Centralizado (SVN) vs. Distribuido (Git)</strong>, ¿cómo se representa internamente la creación de una rama en Git frente a SVN?"
      ],
      question: "Seleccione la comparación correcta:",
      options: [
        { key: "a", text: "En SVN es un puntero de 41 bytes; en Git es una copia completa de todos los archivos en el servidor.", why: "Es exactamente al revés." },
        { key: "b", text: "En SVN es una copia en servidor («cara» socialmente); en Git es un puntero de 41 bytes, instantáneo." },
        { key: "c", text: "En ambos sistemas crear una rama duplica físicamente todo el disco duro.", why: "En Git una rama es únicamente un puntero de 41 bytes a un commit." },
        { key: "d", text: "Git no permite crear ramas sin conexión a internet.", why: "Las ramas en Git son locales e instantáneas sin red." }
      ],
      correct: "b",
      feedback:
        "En Git una rama es solo un archivo con el hash de un commit (41 bytes), por lo que crearlas es instantáneo y barato; en SVN son copias de directorio en servidor."
    },
    {
      id: 21,
      ref: "1.9 · SVN vs Git",
      stem: [
        "Según la tabla comparativa <strong>SVN vs. Git</strong>, ¿en cuál de estos criterios sale mejor parado <strong>SVN</strong> que Git puro?"
      ],
      question: "Seleccione la opción correcta:",
      options: [
        { key: "a", text: "Commits sin conexión a red e integridad criptográfica verificable.", why: "Esas son ventajas claras de Git." },
        { key: "b", text: "Permisos por subdirectorio nativos y buen soporte de archivos binarios grandes." },
        { key: "c", text: "Ausencia de punto único de fallo.", why: "SVN sí tiene punto único de fallo (el servidor central); Git no." },
        { key: "d", text: "Historia local completa en cada desarrollador.", why: "La historia local completa es propia de Git." }
      ],
      correct: "b",
      feedback:
        "SVN ofrece permisos por subdirectorio de forma natural y un soporte binario más directo; en Git los permisos por subdirectorio no son nativos y los binarios enormes requieren LFS o herramientas como Perforce."
    },
    {
      id: 22,
      ref: "1.9 · Cuándo NO Git",
      stem: [
        "Un estudio va a desarrollar un videojuego con decenas de gigabytes de modelos 3D, texturas y vídeos sin comprimir (activos binarios gigantes)."
      ],
      question: "Según la advertencia del tema («Cuándo NO usar Git puro»), ¿qué alternativa es más adecuada?",
      options: [
        { key: "a", text: "RCS con ficheros <code>,v</code>.", why: "RCS está diseñado para texto plano archivo a archivo." },
        { key: "b", text: "<strong>Perforce</strong>, <strong>Plastic SCM</strong> o <strong>Git + LFS</strong> usado con precaución." },
        { key: "c", text: "Markdown con bloques Mermaid.", why: "Markdown es un formato de documentación, no un VCS para binarios." },
        { key: "d", text: "Git puro sin extensiones porque clona cada binario completo en el historial de todos los desarrolladores muy rápido.", why: "Precisamente guardar binarios gigantes en Git puro infla el repositorio y degrada el rendimiento." }
      ],
      correct: "b",
      feedback:
        "Para activos binarios gigantes (videojuegos, CAD, edición de vídeo) se recomienda Perforce, Plastic SCM o Git + LFS con precaución."
    },
    {
      id: 23,
      ref: "1.9 · Curva aprendizaje",
      stem: [
        "En la comparativa SVN vs. Git se afirma que Git tiene una <strong>curva de aprendizaje empinada</strong>."
      ],
      question: "¿Cuál señala el tema como el verdadero motivo de esa curva de aprendizaje en Git?",
      options: [
        { key: "a", text: "Por el <strong>modelo mental</strong> (fotos, DAG, punteros, staging), más que por los comandos en sí." },
        { key: "b", text: "Porque Git solo funciona en sistemas mainframe de los años 70.", why: "Git es multiplataforma moderno." },
        { key: "c", text: "Porque exige memorizar direcciones IP en hexadecimal para cada commit.", why: "Los hashes identifican objetos de contenido, no direcciones IP." },
        { key: "d", text: "Porque no dispone de documentación oficial.", why: "Existe el libro oficial gratuito Pro Git incluso en español." }
      ],
      correct: "a",
      feedback:
        "La dificultad inicial de Git radica en comprender su modelo mental (instantáneas inmutables, punteros de rama y grafo de commits), no en la cantidad de comandos."
    },
    {
      id: 24,
      ref: "1.10 · Presente",
      stem: [
        "En el apartado «El presente: Git no es el final de la historia» destaca una herramienta nacida en Google (Martin von Zweigbergk) donde <strong>todo es un commit, no existe <em>staging area</em>, el rebase automático es la norma y los conflictos están versionados</strong>, pudiendo usar repositorios Git como backend."
      ],
      question: "¿De qué herramienta se trata?",
      options: [
        { key: "a", text: "<strong>Jujutsu (<code>jj</code>)</strong>" },
        { key: "b", text: "Subversion (<code>svn</code>)", why: "SVN es un sistema centralizado del año 2000." },
        { key: "c", text: "SourceForge", why: "SourceForge fue la primera forja web masiva (1999)." },
        { key: "d", text: "Visual SourceSafe", why: "Sistema centralizado comercial de 1994." }
      ],
      correct: "a",
      feedback:
        "Jujutsu (jj) replantea la ergonomía sobre backend Git: elimina el staging area, trata el árbol de trabajo como un commit y versiona incluso los conflictos."
    },
    {
      id: 25,
      ref: "1.10 · Presente",
      stem: [
        "¿Qué proyecto moderno citado en el tema es una <strong>forja <em>peer-to-peer</em> (P2P) construida sobre Git, sin servidor central</strong>?"
      ],
      question: "Seleccione la opción correcta:",
      options: [
        { key: "a", text: "Bitbucket", why: "Bitbucket es una forja centralizada de Atlassian." },
        { key: "b", text: "<strong>Radicle</strong>" },
        { key: "c", text: "AWS CodeCommit", why: "Servicio comercial en la nube de AWS (cerró nuevas altas en 2024)." },
        { key: "d", text: "ClearCase", why: "Sistema centralizado corporativo de 1992." }
      ],
      correct: "b",
      feedback:
        "Radicle es una forja P2P sobre Git sin servidor central. En el mismo bloque también se citan Sapling (Meta), Pijul (teoría de parches) y capas como GitButler, Gerrit y Phorge."
    },
    {
      id: 26,
      ref: "1.10 · Evolución Git",
      stem: [
        "El propio núcleo de Git sigue evolucionando para escalar mejor y reforzar su seguridad criptográfica."
      ],
      question: "¿Cuál de los siguientes conjuntos corresponde a mejoras modernas del propio Git mencionadas en el tema?",
      options: [
        { key: "a", text: "Transición a <code>SHA-256</code>, <code>scalar</code>, <em>sparse checkout</em>, <em>partial clone</em>, <code>git worktree</code>, <code>commit-graph</code> y <code>reftable</code>." },
        { key: "b", text: "Vuelta a archivos <code>,v</code> de RCS y bloqueo pesimista exclusivo.", why: "Eso pertenece a la Generación 0 de 1982." },
        { key: "c", text: "Eliminación de las ramas y paso a numeración global <code>r1234</code>.", why: "Eso es el modelo de SVN." },
        { key: "d", text: "Sustitución de texto plano por ficheros <code>.docx</code>.", why: "Los VCS de código trabajan sobre texto plano." }
      ],
      correct: "a",
      feedback:
        "Git evoluciona con soporte SHA-256, scalar, sparse checkout, partial clone, git worktree, commit-graph y el formato reftable."
    },
    {
      id: 27,
      ref: "1.7 · Línea temporal",
      stem: [
        "En 2018 ocurrió uno de los hitos empresariales más relevantes del ecosistema de forjas web."
      ],
      question: "¿Qué acontecimiento tuvo lugar en 2018 según la línea temporal del tema?",
      options: [
        { key: "a", text: "Linus Torvalds lanzó Git 1.0.", why: "Git 1.0 se lanzó el 21 de diciembre de 2005." },
        { key: "b", text: "Microsoft compró GitHub por 7.500 millones de dólares (y ese mismo año nació SourceHut)." },
        { key: "c", text: "Se publicó la primera versión de Markdown.", why: "Markdown nació en 2004." },
        { key: "d", text: "Atlassian compró Bitbucket.", why: "Atlassian compró Bitbucket en 2010." }
      ],
      correct: "b",
      feedback:
        "En 2018 Microsoft adquirió GitHub por 7.500 M$, y en 2019 nació Codeberg como alternativa sin ánimo de lucro."
    },
    {
      id: 28,
      ref: "1.2 · Concurrencia",
      stem: [
        "¿Qué diferencia existe entre la concurrencia <strong>pesimista</strong> y la concurrencia <strong>optimista</strong> en control de versiones?"
      ],
      question: "Seleccione la afirmación correcta:",
      options: [
        { key: "a", text: "En la pesimista se usa bloqueo exclusivo (<em>lock</em>: si tú editas, yo espero); en la optimista todos editan libremente y luego se fusionan los cambios (<em>merge</em>)." },
        { key: "b", text: "En la pesimista se fusionan ramas automáticamente; en la optimista se bloquean los archivos.", why: "Es justo al revés." },
        { key: "c", text: "La pesimista solo existe en Git y la optimista solo existía en SCCS.", why: "SCCS/RCS usaban pesimista; CVS/SVN/Git usan concurrencia optimista." },
        { key: "d", text: "La concurrencia optimista garantiza que nunca puedan existir conflictos.", why: "En concurrencia optimista pueden aparecer conflictos cuando dos cambios son incompatibles y los resuelve un humano." }
      ],
      correct: "a",
      feedback:
        "La concurrencia pesimista evita conflictos impidiendo la edición simultánea (lock); la optimista permite editar en paralelo y reconcilia mediante merge."
    },
    {
      id: 29,
      ref: "1.5 · DVCS",
      stem: [
        "En abril de 2005, el mismo mes que Git, Matt Mackall publicó otro DVCS limpio, rápido y multiplataforma que fue el gran competidor histórico de Git."
      ],
      question: "¿Cuál es ese sistema?",
      options: [
        { key: "a", text: "<strong>Mercurial (<code>hg</code>)</strong>" },
        { key: "b", text: "CVS", why: "CVS es centralizado de 1986." },
        { key: "c", text: "Perforce", why: "Perforce es centralizado comercial de 1995." },
        { key: "d", text: "SCCS", why: "SCCS es local de 1972." }
      ],
      correct: "a",
      feedback:
        "Mercurial (comando hg, por el símbolo químico del mercurio) nació en abril de 2005 de la mano de Matt Mackall como alternativa distribuida a BitKeeper."
    },
    {
      id: 30,
      ref: "1.9 · Identidad",
      stem: [
        "¿Cómo se identifica una revisión en <strong>Subversion (SVN)</strong> frente a cómo se identifica un commit en <strong>Git</strong>?"
      ],
      question: "Seleccione la opción correcta:",
      options: [
        { key: "a", text: "En SVN mediante un número global secuencial (p. ej. <code>r1234</code>); en Git mediante un hash criptográfico del contenido (<code>SHA-1</code> / <code>SHA-256</code>)." },
        { key: "b", text: "En ambos mediante la fecha y hora exacta en formato texto.", why: "Ninguno usa la fecha como identidad única de revisión." },
        { key: "c", text: "En SVN mediante <code>SHA-256</code>; en Git mediante un contador autoincremental <code>1, 2, 3...</code>.", why: "Es justo al revés; en un sistema distribuido un contador global secuencial no funciona sin servidor central." },
        { key: "d", text: "En Git mediante el nombre del archivo modificado seguido de <code>,v</code>.", why: "Ese es el formato de RCS." }
      ],
      correct: "a",
      feedback:
        "Un servidor centralizado puede asignar números secuenciales globales (r1234); un sistema distribuido como Git usa hashes criptográficos del contenido para garantizar unicidad e integridad."
    },

    /* ===================== SECCIÓN 2: GIT MODELO MENTAL (31–45) ===================== */
    {
      id: 31,
      ref: "2.1 · Fotos vs Deltas",
      stem: [
        "El apartado 2.1 se titula «La idea que lo explica todo: <strong>fotos, no deltas</strong>»."
      ],
      question: "¿Qué diferencia fundamental describe esa frase respecto al modelo mental de Git?",
      options: [
        { key: "a", text: "Git guarda cada commit como una <strong>instantánea (foto) completa e inmutable</strong> del proyecto identificada por su hash, en lugar de pensarla como una cadena de diferencias (<em>deltas</em>) archivo a archivo." },
        { key: "b", text: "Git solo sirve para versionar fotografías PNG y JPG.", why: "«Fotos» es una metáfora de instantáneas (snapshots) del árbol de archivos del proyecto." },
        { key: "c", text: "Git no puede calcular un <code>diff</code> entre dos commits.", why: "Git calcula diffs comparando dos instantáneas cuando se solicita." },
        { key: "d", text: "En Git los commits se modifican in-place sin cambiar su hash.", why: "Los commits son inmutables: cualquier cambio altera su hash criptográfico." }
      ],
      correct: "a",
      feedback:
        "Pensar en Git como instantáneas completas inmutables (fotos) con ramas como punteros ligeros explica cómo funcionan commit, branch, merge y rebase."
    },
    {
      id: 32,
      ref: "2.1 · COMMIT",
      stem: [
        "Dentro de los 10 conceptos esenciales de Git y GitHub, ¿qué representa exactamente un <code>COMMIT</code> (por ejemplo <code>a3f921a</code>)?"
      ],
      question: "Seleccione la definición correcta:",
      options: [
        { key: "a", text: "Una copia remota del repositorio en otra cuenta de GitHub.", why: "Eso es un Fork." },
        { key: "b", text: "Una instantánea inmutable del estado del proyecto en un momento dado, con autor, fecha y mensaje." },
        { key: "c", text: "Una carpeta temporal donde se guardan cambios sin confirmar.", why: "Eso describe a Stash." },
        { key: "d", text: "Una petición de revisión de código hacia la rama principal.", why: "Eso es un Pull Request." }
      ],
      correct: "b",
      feedback:
        "Un COMMIT registra una foto inmutable del proyecto identificada por su hash (p. ej. a3f921a), junto con sus metadatos de autor, fecha y mensaje."
    },
    {
      id: 33,
      ref: "2.1 · BRANCH",
      stem: [
        "Un equipo necesita desarrollar una nueva funcionalidad de pagos sin desestabilizar la rama <code>main</code> mientras otro compañero corrige un error en paralelo."
      ],
      question: "¿Qué concepto esencial de Git permite ese trabajo en paralelo mediante un puntero ligero a un commit?",
      options: [
        { key: "a", text: "<code>TAG</code>", why: "Un tag es una marca fija/permanente (como v1.0.0), no una línea de desarrollo móvil." },
        { key: "b", text: "<code>BRANCH</code>" },
        { key: "c", text: "<code>STASH</code>", why: "Stash solo aparca temporalmente cambios sin confirmar en el árbol de trabajo." },
        { key: "d", text: "<code>CHERRY-PICK</code>", why: "Cherry-pick copia un commit concreto de una rama a otra." }
      ],
      correct: "b",
      feedback:
        "BRANCH crea una línea de desarrollo independiente mediante un puntero ligero que avanza conforme se registran nuevos commits."
    },
    {
      id: 34,
      ref: "2.1 · MERGE vs REBASE",
      stem: [
        "Comparamos dos operaciones que integran cambios entre una rama de funcionalidad y <code>main</code>: <code>MERGE</code> y <code>REBASE</code>."
      ],
      question: "¿Qué diferencia fundamental existe entre <code>MERGE</code> y <code>REBASE</code> según la tabla de los 10 conceptos?",
      options: [
        { key: "a", text: "<code>MERGE</code> reconcilia los historiales de dos ramas uniéndolas; <code>REBASE</code> reaplica los commits de una rama sobre otra base (p. ej. <code>main</code>) para mantener un historial lineal." },
        { key: "b", text: "<code>REBASE</code> borra todos los cambios de la rama actual y vuelve al primer commit.", why: "Rebase no borra tus cambios: los reaplica sobre la nueva base." },
        { key: "c", text: "<code>MERGE</code> solo funciona en GitHub web y <code>REBASE</code> solo funciona en SVN.", why: "Ambos son comandos fundamentales de Git." },
        { key: "d", text: "<code>MERGE</code> copia únicamente un commit suelto y <code>REBASE</code> aparta cambios sin confirmar.", why: "Copiar un commit suelto es cherry-pick y apartar cambios es stash." }
      ],
      correct: "a",
      feedback:
        "MERGE une dos líneas de desarrollo preservando la bifurcación, mientras que REBASE recoloca/reaplica tus commits sobre la punta de otra rama produciendo un historial lineal."
    },
    {
      id: 35,
      ref: "2.1 · CHERRY-PICK",
      stem: [
        "En una rama experimental hay 8 commits, pero solo necesitamos traer a <code>main</code> un único commit concreto que corrige un fallo urgente de seguridad, sin fusionar los otros 7 commits."
      ],
      question: "¿Qué operación de Git está diseñada exactamente para este caso?",
      options: [
        { key: "a", text: "<code>STASH</code>", why: "Stash guarda cambios locales no confirmados." },
        { key: "b", text: "<code>FORK</code>", why: "Fork clona el repositorio en tu cuenta de la forja." },
        { key: "c", text: "<code>CHERRY-PICK</code>" },
        { key: "d", text: "<code>TAG</code>", why: "Tag solo etiqueta un commit." }
      ],
      correct: "c",
      feedback:
        "CHERRY-PICK aplica los cambios de un commit específico de otra rama directamente sobre la rama actual sin traer el resto de la rama."
    },
    {
      id: 36,
      ref: "2.1 · STASH",
      stem: [
        "Estás a mitad de una edición (cambios todavía sin hacer commit) y necesitas cambiar urgentemente a otra rama con el directorio de trabajo limpio, sin perder lo que llevabas hecho ni crear un commit a medias."
      ],
      question: "¿Qué concepto de Git resuelve esta situación?",
      options: [
        { key: "a", text: "<code>STASH</code> (aparta temporalmente tus cambios sin confirmar para limpiar el directorio de trabajo)." },
        { key: "b", text: "<code>TAG</code>", why: "Tag marca un commit ya existente." },
        { key: "c", text: "<code>FORK</code>", why: "Fork crea una copia remota en la forja." },
        { key: "d", text: "<code>STACKED PRs</code>", why: "Stacked PRs encadena Pull Requests pequeños en la forja." }
      ],
      correct: "a",
      feedback:
        "STASH guarda temporalmente las modificaciones pendientes en una pila local y deja limpio el directorio de trabajo para poder cambiar de rama y recuperarlas después."
    },
    {
      id: 37,
      ref: "2.1 · TAG",
      stem: [
        "El equipo acaba de terminar la primera entrega estable para producción y quiere dejar marcada de forma permanente esa instantánea como <code>v1.0.0</code>."
      ],
      question: "¿Qué concepto esencial se utiliza?",
      options: [
        { key: "a", text: "<code>STASH</code>", why: "Stash es almacenamiento temporal para cambios sin commit." },
        { key: "b", text: "<code>TAG</code>" },
        { key: "c", text: "<code>CHERRY-PICK</code>", why: "Cherry-pick copia un commit de otra rama." },
        { key: "d", text: "<code>REBASE</code>", why: "Rebase reescribe la base de una rama." }
      ],
      correct: "b",
      feedback:
        "Un TAG asigna un nombre permanente (p. ej. v1.0.0) a un commit concreto, habitualmente para señalar lanzamientos (releases)."
    },
    {
      id: 38,
      ref: "2.1 · FORK",
      stem: [
        "Quieres proponer una mejora a un proyecto open source en GitHub donde <strong>no tienes permisos de escritura</strong>."
      ],
      question: "¿Qué concepto te permite crear un clon remoto propio en tu cuenta de la forja para trabajar en los cambios y luego proponerlos?",
      options: [
        { key: "a", text: "<code>FORK</code>" },
        { key: "b", text: "<code>STASH</code>", why: "Stash es estrictamente local." },
        { key: "c", text: "<code>TAG</code>", why: "No puedes subir tags a un repo donde no tienes permisos de escritura." },
        { key: "d", text: "<code>REBASE</code>", why: "Rebase reorganiza commits, no crea una copia remota bajo tu cuenta." }
      ],
      correct: "a",
      feedback:
        "FORK genera una copia remota independiente del repositorio en tu cuenta de la forja, permitiéndote trabajar en tus ramas y luego abrir un Pull Request hacia el proyecto original."
    },
    {
      id: 39,
      ref: "2.1 · PULL REQUEST",
      stem: [
        "Una vez terminados tus cambios en una rama o fork, abres una solicitud en GitHub mostrando el diff (p. ej. <code>+12 -3</code>) para que el equipo revise el código, pasen los checks de CI y se fusione."
      ],
      question: "¿Cómo se denomina ese mecanismo?",
      options: [
        { key: "a", text: "<code>CHECKOUT</code>", why: "Checkout cambia el estado del directorio de trabajo local." },
        { key: "b", text: "<code>PULL REQUEST</code>" },
        { key: "c", text: "<code>COMMIT</code>", why: "Un commit guarda una instantánea local; un PR propone fusionar uno o más commits con revisión." },
        { key: "d", text: "<code>STASH</code>", why: "Stash aparta cambios locales." }
      ],
      correct: "b",
      feedback:
        "El PULL REQUEST (PR) propone fusionar una rama o fork en el destino integrando revisión de diff, comentarios y comprobaciones de CI."
    },
    {
      id: 40,
      ref: "2.1 · STACKED PRs",
      stem: [
        "Una funcionalidad nueva es demasiado grande para revisarla cómodamente en un único Pull Request gigante de 2.000 líneas."
      ],
      question: "¿Qué práctica (el concepto n.º 10 de la infografía de Git y GitHub) consiste en dividir esa funcionalidad en varios Pull Requests pequeños y dependientes en cadena?",
      options: [
        { key: "a", text: "<code>CHERRY-PICK</code>", why: "Cherry-pick copia un commit aislado." },
        { key: "b", text: "<code>STASH</code>", why: "Stash aparta cambios sin confirmar." },
        { key: "c", text: "<code>STACKED PRs</code>" },
        { key: "d", text: "<code>TAGGING</code>", why: "Tagging etiqueta versiones." }
      ],
      correct: "c",
      feedback:
        "Los STACKED PRs encadenan varios Pull Requests pequeños y dependientes entre sí para hacer las revisiones de código mucho más rápidas y seguras."
    },
    {
      id: 41,
      ref: "1.2 · Conflicto",
      stem: [
        "Al ejecutar un <code>MERGE</code> o un <code>REBASE</code>, Git detecta que dos ramas han modificado la misma línea del mismo archivo de forma incompatible."
      ],
      question: "¿Cómo actúa Git ante un <strong>conflicto</strong>?",
      options: [
        { key: "a", text: "Elige siempre la versión más larga y descarta la otra en silencio.", why: "Git nunca descarta cambios incompatibles a ciegas." },
        { key: "b", text: "Detiene la fusión y marca las diferencias para que un <strong>humano</strong> decida cómo reconciliar los cambios antes de confirmar." },
        { key: "c", text: "Borra automáticamente la rama más reciente.", why: "Nunca borra ramas ante un conflicto." },
        { key: "d", text: "Bloquea permanentemente el repositorio hasta reiniciar el servidor.", why: "Los conflictos se resuelven localmente sin bloquear a nadie más." }
      ],
      correct: "b",
      feedback:
        "Un conflicto representa cambios incompatibles que Git no puede reconciliar automáticamente y que requieren decisión humana."
    },
    {
      id: 42,
      ref: "1.2 · Remote",
      stem: [
        "En Git, ¿qué es exactamente un <code>remote</code> (como <code>origin</code>)?"
      ],
      question: "Seleccione la respuesta correcta:",
      options: [
        { key: "a", text: "Un archivo oculto donde se guardan las claves SSH.", why: "Las claves SSH se guardan en ~/.ssh, no es lo que define a un remote." },
        { key: "b", text: "Un repositorio gemelo alojado en otra máquina (por ejemplo en GitHub, GitLab o Codeberg) con el que sincronizas cambios." },
        { key: "c", text: "Una copia local de respaldo creada por <code>git stash</code>.", why: "Stash es local, no un repositorio gemelo en otra máquina." },
        { key: "d", text: "El servidor obligatorio sin el cual <code>git commit</code> falla.", why: "git commit funciona localmente sin conexión al remote." }
      ],
      correct: "b",
      feedback:
        "Un remote es un repositorio gemelo en otra máquina con el que se intercambian commits (push/pull/fetch)."
    },
    {
      id: 43,
      ref: "2.1 · Flujo",
      stem: [
        "En la tabla de ejemplos de Markdown (sección 3.3) aparecen los tres comandos del flujo básico de Git: <code>git add .</code>, <code>git commit -m</code> y <code>git push</code>."
      ],
      question: "¿Qué hace exactamente cada uno en ese orden?",
      options: [
        { key: "a", text: "<code>add</code> añade cambios al <em>staging</em>, <code>commit</code> registra los cambios en el repositorio local y <code>push</code> sube los commits al repositorio remoto." },
        { key: "b", text: "<code>add</code> sube archivos a GitHub, <code>commit</code> crea una rama y <code>push</code> borra los temporales.", why: "El orden y función de cada comando es distinto." },
        { key: "c", text: "<code>add</code> descarga cambios del remoto, <code>commit</code> los fusiona y <code>push</code> los guarda en staging.", why: "Descargar cambios corresponde a fetch/pull." },
        { key: "d", text: "<code>add</code> crea el repositorio, <code>commit</code> abre un Pull Request y <code>push</code> crea un tag.", why: "Ninguna de esas tres correspondencias es correcta." }
      ],
      correct: "a",
      feedback:
        "El flujo básico diario en Git es: añadir cambios al área de preparación (git add), confirmar la instantánea localmente (git commit -m) y subir los commits al remoto (git push)."
    },
    {
      id: 44,
      ref: "1.6 · Integridad",
      stem: [
        "Uno de los requisitos «brutalmente claros» que impuso Linus Torvalds al diseñar Git en abril de 2005 fue la <strong>integridad criptográfica</strong>."
      ],
      question: "¿Qué garantiza en la práctica que cada objeto y commit en Git esté identificado por un hash criptográfico?",
      options: [
        { key: "a", text: "Que es imposible alterar silenciosamente un solo bit de un archivo o commit antiguo sin cambiar su hash y el de toda la historia posterior." },
        { key: "b", text: "Que el código fuente queda cifrado y nadie puede leerlo sin contraseña.", why: "Un hash criptográfico garantiza integridad, no cifrado de confidencialidad." },
        { key: "c", text: "Que Git corrige automáticamente errores de compilación en Java.", why: "No tiene relación con la compilación." },
        { key: "d", text: "Que los repositorios ocupan siempre exactamente 41 bytes.", why: "41 bytes es lo que ocupa un puntero de rama, no el repositorio entero." }
      ],
      correct: "a",
      feedback:
        "Al ser un sistema direccionable por contenido con hashes criptográficos encadenados, cualquier corrupción o manipulación del historial es inmediatamente detectable."
    },
    {
      id: 45,
      ref: "1.5 · Backup",
      stem: [
        "En la comparativa SVN vs. Git, ¿por qué se afirma que Git <strong>no tiene punto único de fallo</strong>?"
      ],
      question: "Seleccione la razón correcta:",
      options: [
        { key: "a", text: "Porque cada clon contiene la historia completa del repositorio y sirve por sí mismo como respaldo completo si cae el servidor." },
        { key: "b", text: "Porque Git nunca utiliza discos duros, solo memoria RAM.", why: "Git guarda los repositorios en disco (.git)." },
        { key: "c", text: "Porque GitHub garantiza legalmente que nunca puede desconectarse.", why: "La resiliencia viene del diseño distribuido de Git, no de un proveedor." },
        { key: "d", text: "Porque bloquea los archivos para que nadie pueda borrarlos.", why: "Git no usa bloqueo pesimista." }
      ],
      correct: "a",
      feedback:
        "Si el servidor remoto se pierde, cualquier copia clonada por un desarrollador contiene la historia completa del proyecto para restaurarlo."
    },

    /* ===================== SECCIÓN 3: MARKDOWN Y GFM (46–60) ===================== */
    {
      id: 46,
      ref: "3.1 · Markdown",
      stem: [
        "Markdown fue creado en <strong>2004</strong> por <strong>John Gruber y Aaron Swartz</strong>."
      ],
      question: "¿Qué tres ventajas clave ofrece Markdown frente a procesadores de texto binarios (como Word) en proyectos software?",
      options: [
        { key: "a", text: "Es <strong>texto plano</strong>, completamente <strong>versionable con Git</strong> (diffs limpios línea a línea) y <strong>legible sin renderizar</strong>." },
        { key: "b", text: "Incluye macros ejecutables, bloqueo pesimista y cifrado automático.", why: "Ninguna de esas características pertenece a Markdown." },
        { key: "c", text: "Solo se puede editar desde GitHub y requiere licencia comercial.", why: "Se puede editar en cualquier editor de texto plano y es abierto." },
        { key: "d", text: "Genera directamente ejecutables binarios sin pasar por HTML.", why: "Markdown está diseñado para convertirse fácilmente a HTML." }
      ],
      correct: "a",
      feedback:
        "Al ser texto plano ligero, Markdown se lee cómodamente tal cual, produce diffs limpios en Git y se convierte sin esfuerzo a HTML."
    },
    {
      id: 47,
      ref: "3.1 · GFM",
      stem: [
        "En el desarrollo software se distingue entre el estándar <strong>CommonMark</strong> (2014) y <strong>GitHub Flavored Markdown (GFM)</strong>."
      ],
      question: "¿Qué relación existe entre ambos?",
      options: [
        { key: "a", text: "GFM es un superconjunto de CommonMark que añade extensiones prácticas como tablas con alineación, bloques de código con resaltado de sintaxis, listas de tareas, tachado y alertas." },
        { key: "b", text: "GFM es incompatible con CommonMark y no admite encabezados con <code>#</code>.", why: "GFM extiende CommonMark manteniendo toda su sintaxis básica." },
        { key: "c", text: "CommonMark solo sirve para diagramas UML y GFM solo sirve para código SQL.", why: "Ambos son especificaciones del lenguaje de marcado Markdown." },
        { key: "d", text: "GFM es un procesador de texto binario propietario de Microsoft Office.", why: "GFM es texto plano Markdown con extensiones de GitHub." }
      ],
      correct: "a",
      feedback:
        "GFM parte de la especificación estándar CommonMark y la amplía con tablas, bloques de código con lenguaje, tachado, listas de tareas y otras utilidades para documentación técnica."
    },
    {
      id: 48,
      ref: "3.2 · Encabezados",
      stem: [
        "¿Cuántos niveles de encabezado soporta Markdown y cuál es la sintaxis correcta para un título de nivel 3?"
      ],
      question: "Seleccione la opción correcta:",
      options: [
        { key: "a", text: "Hasta 3 niveles; nivel 3 es <code>=== Título</code>.", why: "Markdown soporta 6 niveles usando almohadillas #." },
        { key: "b", text: "Hasta 6 niveles; nivel 3 es <code>### Título de nivel 3</code> (tres almohadillas seguidas de un espacio)." },
        { key: "c", text: "Hasta 10 niveles; nivel 3 es <code>*** Título ***</code>.", why: "***texto*** produce negrita y cursiva, no un encabezado." },
        { key: "d", text: "Hasta 6 niveles; nivel 3 es <code>&gt;&gt;&gt; Título</code>.", why: "> crea citas en bloque, no encabezados." }
      ],
      correct: "b",
      feedback:
        "Los encabezados en Markdown van del nivel 1 (#) al nivel 6 (######), siempre seguidos de un espacio antes del texto."
    },
    {
      id: 49,
      ref: "3.2 · Énfasis",
      stem: [
        "Se quiere que un documento Markdown renderice la frase exactamente con <strong>negrita y cursiva a la vez</strong>, y otra palabra <s>tachada</s>."
      ],
      question: "¿Qué combinación de sintaxis Markdown produce esos dos formatos?",
      options: [
        { key: "a", code: `**negrita y cursiva** y --tachado--`, why: "**...** es solo negrita y --...-- no tacha texto en GFM." },
        { key: "b", code: `***negrita y cursiva*** y ~~tachado~~` },
        { key: "c", code: `*negrita y cursiva* y \`tachado\``, why: "*...* es solo cursiva y `...` es código en línea." },
        { key: "d", code: `### negrita y cursiva y __tachado__`, why: "### es encabezado de nivel 3 y __...__ es negrita, no tachado." }
      ],
      correct: "b",
      feedback:
        "En Markdown: **negrita**, *cursiva*, ***negrita y cursiva***, ~~tachado~~ (GFM) y `código en línea`."
    },
    {
      id: 50,
      ref: "3.2 · Listas",
      stem: [
        "En Markdown se desea crear una <strong>lista no ordenada con un subelemento anidado</strong>."
      ],
      question: "¿Qué caracteres se pueden usar como viñeta y cuánta sangría se aplica para anidar?",
      options: [
        { key: "a", text: "Se usa <code>-</code> (también <code>*</code> o <code>+</code>) y para anidar se aplica una sangría de <strong>2 o 4 espacios</strong>." },
        { key: "b", text: "Solo se admite <code>#</code> y para anidar se ponen dos almohadillas.", why: "# crea encabezados, no listas." },
        { key: "c", text: "Se usa <code>&gt;</code> y para anidar se añade una barra invertida <code>\\</code>.", why: "> crea citas en bloque." },
        { key: "d", text: "Markdown no soporta listas anidadas.", why: "Sí soporta varios niveles de anidación mediante sangría de 2 o 4 espacios." }
      ],
      correct: "a",
      feedback:
        "Las listas no ordenadas admiten -, * o +, las ordenadas usan números seguidos de punto (1.), y la anidación se logra con sangría de 2 o 4 espacios."
    },
    {
      id: 51,
      ref: "3.2 · Enlaces",
      stem: [
        "En un archivo <code>README.md</code> existe el encabezado <code>## Uso</code> y se quiere añadir un <strong>enlace interno</strong> que salte a esa sección, además de un enlace externo a la web oficial de Git."
      ],
      question: "¿Qué sintaxis Markdown es la correcta?",
      options: [
        { key: "a", code: `(Documentación)[https://git-scm.com/doc]\n(Ir a Uso)[#Uso]`, why: "Los corchetes y paréntesis están invertidos: el texto va entre [...] y el destino entre (...)." },
        { key: "b", code: `[Documentación oficial de Git](https://git-scm.com/doc)\n[Ir a la sección Uso](#Uso)` },
        { key: "c", code: `![Documentación oficial de Git](https://git-scm.com/doc)\n![Ir a la sección Uso](#Uso)`, why: "Anteponer ! inserta una imagen, no un enlace." },
        { key: "d", code: `[https://git-scm.com/doc](Documentación)\n[#Uso](Ir a Uso)`, why: "Primero va el texto visible en corchetes y después el destino en paréntesis." }
      ],
      correct: "b",
      feedback:
        "Los enlaces siguen el formato [texto visible](destino): una URL para enlaces externos y #Ancla para saltar a un encabezado interno del mismo documento."
    },
    {
      id: 52,
      ref: "3.2 · Imágenes",
      stem: [
        "¿Qué sintaxis inserta correctamente una <strong>imagen</strong> en Markdown y para qué sirve el texto situado entre corchetes?"
      ],
      question: "Seleccione la respuesta correcta:",
      options: [
        { key: "a", text: "<code>![Logotipo de Git](https://git-scm.com/images/logo@2x.png)</code>; el texto entre corchetes es el <strong>texto alternativo</strong> (clave para accesibilidad y se muestra si la imagen no carga)." },
        { key: "b", text: "<code>[Logotipo de Git](https://git-scm.com/images/logo@2x.png)</code>; el texto es obligatorio para redimensionar la imagen.", why: "Sin el signo de exclamación ! delante, Markdown genera un enlace clicable y no incrusta la imagen." },
        { key: "c", text: "<code>!{Logotipo de Git}(https://git-scm.com/images/logo@2x.png)</code>; el texto se ignora siempre.", why: "Se usan corchetes [...], no llaves {...}, y el texto alternativo es importante por accesibilidad." },
        { key: "d", text: "<code>img:https://git-scm.com/images/logo@2x.png</code>.", why: "No es sintaxis Markdown." }
      ],
      correct: "a",
      feedback:
        "Las imágenes usan ![texto alternativo](ruta_o_url): el texto alternativo aporta accesibilidad (lectores de pantalla) y actúa como respaldo si la imagen falla al cargar."
    },
    {
      id: 53,
      ref: "3.2 · Citas y reglas",
      stem: [
        "En Markdown se quiere escribir una <strong>cita en bloque con una cita anidada dentro</strong> y después dibujar una <strong>regla horizontal</strong> separadora."
      ],
      question: "¿Qué fragmento lo consigue correctamente?",
      options: [
        { key: "a", code: `> Esto es una cita.\n>\n> > Y esta es una cita anidada.\n\n---` },
        { key: "b", code: `< Esto es una cita.\n< < Cita anidada.\n\n===`, why: "Las citas usan > (mayor que), no <." },
        { key: "c", code: `| Esto es una cita.\n|| Cita anidada.\n\n~~~`, why: "| se utiliza para construir tablas en GFM." },
        { key: "d", code: `// Esto es una cita.\n//// Cita anidada.\n\n...`, why: "Ni // ni ... son sintaxis de citas o reglas horizontales en Markdown." }
      ],
      correct: "a",
      feedback:
        "Las citas en bloque usan > al inicio de cada línea (> > para anidar), y las reglas horizontales se crean con ---, *** o ___."
    },
    {
      id: 54,
      ref: "3.2 · Saltos de línea",
      stem: [
        "En Markdown, una sola pulsación de Enter entre dos líneas normalmente las junta en el mismo párrafo."
      ],
      question: "¿Cómo se separa un <strong>nuevo párrafo</strong> y cómo se fuerza un <strong>salto de línea</strong> dentro del mismo párrafo?",
      options: [
        { key: "a", text: "Nuevo párrafo con una <strong>línea en blanco</strong>; salto de línea forzado añadiendo <strong>dos espacios</strong> al final de la línea o una <strong>barra invertida (<code>\\</code>)</strong>." },
        { key: "b", text: "Nuevo párrafo con <code>---</code>; salto de línea con <code>#</code>.", why: "--- dibuja una línea horizontal y # crea un título." },
        { key: "c", text: "Nuevo párrafo con un punto y coma <code>;</code>; salto de línea con una coma.", why: "Los signos de puntuación no controlan párrafos ni saltos." },
        { key: "d", text: "En Markdown es imposible forzar un salto de línea sin crear un párrafo nuevo.", why: "Sí se puede con dos espacios finales o \\ al final de la línea." }
      ],
      correct: "a",
      feedback:
        "Una línea en blanco separa párrafos distintos; para forzar un salto de línea dentro del mismo párrafo se escriben dos espacios al final o una barra invertida (\\)."
    },
    {
      id: 55,
      ref: "3.3 · Tablas GFM",
      stem: [
        "Se escribe la siguiente tabla en GitHub Flavored Markdown (GFM):"
      ],
      code:
`| Comando | Descripción              |          Ejemplo |
|:--------|:------------------------:|-----------------:|
| \`add\`   | Añade cambios al staging |      \`git add .\` |`,
      question: "¿Qué alineación tendrá cada columna (1.ª, 2.ª y 3.ª) al renderizarse?",
      options: [
        { key: "a", text: "Derecha, izquierda, centrada.", why: "Observa la posición de los dos puntos (:): izquierda es :---, centro :---: y derecha ---:." },
        { key: "b", text: "Izquierda, centrada, derecha." },
        { key: "c", text: "Centrada, centrada, izquierda.", why: ":--- alinea a la izquierda y ---: a la derecha." },
        { key: "d", text: "Todas a la izquierda porque GFM ignora los dos puntos.", why: "GFM utiliza precisamente los dos puntos en la fila separadora para alinear columnas." }
      ],
      correct: "b",
      feedback:
        "En tablas GFM la fila de guiones marca la alineación: :--- izquierda, :---: centrado y ---: derecha."
    },
    {
      id: 56,
      ref: "3.3 · Bloques de código",
      stem: [
        "En un archivo <code>README.md</code> quieres incluir un bloque de varios comandos de terminal con <strong>resaltado de sintaxis para Bash</strong>."
      ],
      question: "¿Cuál es la sintaxis correcta en GFM?",
      options: [
        { key: "a", code: "```bash\ngit status\ngit add .\ngit commit -m \"docs: actualiza README\"\n```" },
        { key: "b", code: "`bash\ngit status\ngit add .\n`", why: "Una sola comilla invertida es para código en línea, no para bloques multilínea con lenguaje." },
        { key: "c", code: "### bash\ngit status\ngit add .", why: "### crea un encabezado de nivel 3." },
        { key: "d", code: "---bash\ngit status\n---", why: "Los bloques de código vallados usan tres acentos graves (```), no guiones." }
      ],
      correct: "a",
      feedback:
        "Los bloques de código con resaltado se delimitan con tres comillas invertidas (```) indicando el identificador de lenguaje inmediatamente después de las comillas de apertura."
    },
    {
      id: 57,
      ref: "3.2 · Código en línea",
      stem: [
        "Quieres mencionar el nombre de un comando como <code>git status</code> dentro de una frase normal de un párrafo en Markdown para que se muestre con fuente monoespaciada."
      ],
      question: "¿Cómo debes escribirlo?",
      options: [
        { key: "a", code: "Ejecuta `git status` para ver el estado." },
        { key: "b", code: "Ejecuta **git status** para ver el estado.", why: "**...** aplica negrita, no formato de código en línea." },
        { key: "c", code: "Ejecuta >git status> para ver el estado.", why: "> al principio de línea es cita en bloque." },
        { key: "d", code: "Ejecuta ~~git status~~ para ver el estado.", why: "~~...~~ tacha el texto." }
      ],
      correct: "a",
      feedback:
        "Rodeando un fragmento con comillas invertidas simples (`...`) se renderiza como código en línea."
    },
    {
      id: 58,
      ref: "3.2 · Reglas horizontales",
      stem: [
        "¿Cuáles de las siguientes secuencias en una línea independiente generan una <strong>regla horizontal</strong> en Markdown?"
      ],
      question: "Seleccione la opción correcta:",
      options: [
        { key: "a", text: "<code>---</code>, <code>***</code> o <code>___</code>" },
        { key: "b", text: "<code>###</code>, <code>&gt;&gt;&gt;</code> o <code>|||</code>", why: "Esos símbolos corresponden a encabezados, citas y tablas." },
        { key: "c", text: "<code>...</code>, <code>,,,</code> o <code>;;;</code>", why: "No generan reglas horizontales." },
        { key: "d", text: "Únicamente <code>&lt;line&gt;</code>", why: "No existe la etiqueta <line> en Markdown ni HTML." }
      ],
      correct: "a",
      feedback:
        "En Markdown se puede dibujar una regla horizontal usando tres o más guiones (---), asteriscos (***) o guiones bajos (___)."
    },
    {
      id: 59,
      ref: "3.2 · Listas ordenadas",
      stem: [
        "Se quiere escribir una lista numerada de pasos en un tutorial en Markdown:"
      ],
      question: "¿Cuál es la sintaxis correcta para una lista ordenada?",
      options: [
        { key: "a", code: `1. Primer paso\n2. Segundo paso\n3. Tercer paso` },
        { key: "b", code: `- 1 Primer paso\n- 2 Segundo paso`, why: "El guion crea una lista no ordenada con viñetas." },
        { key: "c", code: `# 1 Primer paso\n# 2 Segundo paso`, why: "# crea títulos de nivel 1." },
        { key: "d", code: `> 1. Primer paso\n> 2. Segundo paso`, why: "> envuelve la lista dentro de una cita en bloque." }
      ],
      correct: "a",
      feedback:
        "Las listas ordenadas en Markdown se escriben con números seguidos de punto y espacio (1., 2., 3.)."
    },
    {
      id: 60,
      ref: "3.3 · Tablas GFM",
      stem: [
        "Un compañero intenta crear una tabla en GFM escribiendo solo filas con barras verticales <code>| Col1 | Col2 |</code> pero olvida la segunda línea de guiones (<code>|---|---|</code>)."
      ],
      question: "¿Qué ocurre al renderizar ese documento en GitHub?",
      options: [
        { key: "a", text: "No se renderiza como tabla, sino como texto plano con barras verticales, porque la fila separadora de guiones es obligatoria para definir el encabezado y las columnas." },
        { key: "b", text: "GitHub la renderiza como tabla centrada automáticamente.", why: "Sin la línea separadora de guiones GFM no reconoce la estructura de tabla." },
        { key: "c", text: "GitHub la convierte en un diagrama Mermaid.", why: "Mermaid requiere un bloque ```mermaid." },
        { key: "d", text: "Provoca un error que impide hacer <code>git commit</code>.", why: "Git no valida la sintaxis visual de Markdown al hacer commit." }
      ],
      correct: "a",
      feedback:
        "En GFM toda tabla exige una fila de encabezados seguida obligatoriamente de la línea separadora de guiones (opcionalmente con : para fijar la alineación)."
    },

    /* ===================== SECCIÓN 3 ½: MERMAID (61–75) ===================== */
    {
      id: 61,
      ref: "3 ½.1 · Mermaid",
      stem: [
        "¿Qué es <strong>Mermaid</strong> y por qué encaja tan bien en archivos <code>.md</code> dentro de un repositorio Git?"
      ],
      question: "Seleccione la afirmación correcta:",
      options: [
        { key: "a", text: "Es una herramienta que genera diagramas a partir de <strong>texto plano</strong> directamente dentro de Markdown (versionable con Git), renderizándose en GitHub, GitLab, Obsidian y VS Code (con extensión)." },
        { key: "b", text: "Es un editor de imágenes vectoriales binario que guarda archivos <code>.psd</code>.", why: "Precisamente Mermaid evita depender de binarios y herramientas externas de dibujo." },
        { key: "c", text: "Es un comando de Git para fusionar tres ramas a la vez.", why: "Mermaid es un lenguaje de diagramas en texto plano, no un comando Git." },
        { key: "d", text: "Solo funciona en GitHub y no puede verse en GitLab ni en Obsidian.", why: "Se renderiza en GitHub, GitLab, Obsidian y Visual Studio Code." }
      ],
      correct: "a",
      feedback:
        "Mermaid describe diagramas en texto plano dentro de archivos .md, lo que permite versionarlos con Git igual que el resto de la documentación (docs-as-code)."
    },
    {
      id: 62,
      ref: "3 ½.1 · Sintaxis Mermaid",
      stem: [
        "¿Cómo se incorpora un diagrama Mermaid dentro de un archivo Markdown (<code>.md</code>)?"
      ],
      question: "Seleccione el bloque correcto:",
      options: [
        { key: "a", code: "```mermaid\nflowchart TD\n    A[Inicio] --> B[Proceso]\n    B --> C[Fin]\n```" },
        { key: "b", code: "![mermaid](flowchart TD A-->B)", why: "![...](...) es sintaxis para insertar imágenes externas o locales, no código Mermaid." },
        { key: "c", code: "```diagram\nflowchart TD\n    A --> B\n```", why: "El identificador del lenguaje tras las tres comillas debe ser exactamente mermaid." },
        { key: "d", code: "> mermaid\n> A --> B", why: "> crea una cita de texto, no un bloque de diagrama." }
      ],
      correct: "a",
      feedback:
        "Para incrustar un diagrama Mermaid se abre un bloque vallado de tres acentos graves indicando el lenguaje mermaid (```mermaid ... ```)."
    },
    {
      id: 63,
      ref: "3 ½.2 · Flowchart",
      stem: [
        "En un diagrama de flujo Mermaid del tema aparece la cabecera <code>flowchart TD</code>."
      ],
      question: "¿Qué indica <code>TD</code> en <code>flowchart TD</code>?",
      options: [
        { key: "a", text: "Dirección del flujo de arriba hacia abajo (<em>Top-Down</em>)." },
        { key: "b", text: "Tipo de dato (<em>Type Definition</em>).", why: "TD indica la orientación visual del diagrama." },
        { key: "c", text: "Tabla de datos (<em>Table Diagram</em>).", why: "Es un diagrama de flujo orientado verticalmente." },
        { key: "d", text: "Que el diagrama solo admite dos nodos.", why: "Admite cualquier número de nodos y ramas." }
      ],
      correct: "a",
      feedback:
        "flowchart TD define un diagrama de flujo orientado verticalmente de arriba hacia abajo (Top-Down)."
    },
    {
      id: 64,
      ref: "3 ½.2 · Flowchart nodos",
      stem: [
        "Observa el siguiente diagrama de flujo Mermaid del temario:"
      ],
      code:
`flowchart TD
    A([Inicio]) --> B[/Leer número/]
    B --> C{¿Es par?}
    C -->|Sí| D[Mostrar "Par"]
    C -->|No| E[Mostrar "Impar"]
    D --> F([Fin])
    E --> F`,
      question: "¿Qué forma/función corresponde a cada delimitador de nodo: <code>([...])</code>, <code>[/.../]</code>, <code>{...}</code> y <code>[...]</code>?",
      options: [
        { key: "a", text: "<code>([...])</code> inicio/fin (estadio), <code>[/.../]</code> entrada/salida (paralelogramo), <code>{...}</code> decisión (rombo) y <code>[...]</code> proceso (rectángulo)." },
        { key: "b", text: "<code>{...}</code> es inicio/fin y <code>([...])</code> es decisión.", why: "En Mermaid {...} dibuja el rombo de decisión y ([...]) el nodo redondeado de inicio/fin." },
        { key: "c", text: "<code>[/.../]</code> comenta la línea para que no aparezca en el diagrama.", why: "[/.../] dibuja el paralelogramo de entrada/salida (Leer número)." },
        { key: "d", text: "Todos los delimitadores dibujan exactamente el mismo rectángulo.", why: "Cada delimitador cambia la figura geométrica estándar de diagrama de flujo." }
      ],
      correct: "a",
      feedback:
        "En Mermaid flowchart: ([...]) inicio/fin, [/.../] entrada/salida, {...} decisión condicional y [...] proceso rectangular."
    },
    {
      id: 65,
      ref: "3 ½.2 · Flowchart flechas",
      stem: [
        "En un <code>flowchart</code> de Mermaid quieres conectar un nodo de decisión <code>C</code> con un proceso <code>D</code> colocando la etiqueta <code>Sí</code> sobre la flecha."
      ],
      question: "¿Cuál es la sintaxis utilizada en el temario?",
      options: [
        { key: "a", code: `C -->|Sí| D` },
        { key: "b", code: `C --(Sí)--> D`, why: "Las etiquetas de arista con flecha usan barras verticales |Sí|, no paréntesis." },
        { key: "c", code: `C <|-- Sí D`, why: "<|-- es la flecha de herencia en diagramas de clases." },
        { key: "d", code: `C ||--o{ D : Sí`, why: "||--o{ es cardinalidad de diagramas ER." }
      ],
      correct: "a",
      feedback:
        "En flowcharts de Mermaid, una flecha etiquetada se escribe con -->|Etiqueta|, como C -->|Sí| D."
    },
    {
      id: 66,
      ref: "3 ½.3 · Sequence",
      stem: [
        "Observa el siguiente diagrama de secuencia Mermaid:"
      ],
      code:
`sequenceDiagram
    participant Cliente
    participant Servidor
    participant BD as Base de Datos

    Cliente->>Servidor: GET /usuarios/1
    Servidor->>BD: SELECT * FROM usuarios WHERE id=1
    BD-->>Servidor: Datos del usuario
    Servidor-->>Cliente: 200 OK (JSON)`,
      question: "¿Qué diferencia hay entre la flecha <code>-&gt;&gt;</code> y la flecha <code>--&gt;&gt;</code>?",
      options: [
        { key: "a", text: "<code>-&gt;&gt;</code> dibuja una flecha <strong>sólida</strong> (petición) y <code>--&gt;&gt;</code> dibuja una flecha <strong>discontinua</strong> (respuesta)." },
        { key: "b", text: "<code>-&gt;&gt;</code> borra el participante y <code>--&gt;&gt;</code> lo crea.", why: "Los participantes se declaran con participant." },
        { key: "c", text: "<code>--&gt;&gt;</code> solo sirve para consultas SQL y <code>-&gt;&gt;</code> solo para HTTP.", why: "Indican estilo visual de línea sólida (petición) frente a discontinua (respuesta)." },
        { key: "d", text: "Ambas dibujan exactamente la misma línea continua.", why: "Con doble guion (-->>) la flecha se dibuja discontinua." }
      ],
      correct: "a",
      feedback:
        "En sequenceDiagram, ->> representa mensajes/peticiones con línea sólida y -->> representa respuestas con línea discontinua."
    },
    {
      id: 67,
      ref: "3 ½.3 · Sequence alias",
      stem: [
        "En el diagrama de secuencia del tema aparece la línea:"
      ],
      code: `participant BD as Base de Datos`,
      question: "¿Para qué sirve <code>as Base de Datos</code> en esa declaración?",
      options: [
        { key: "a", text: "Define el identificador corto <code>BD</code> para escribir los mensajes (<code>Servidor-&gt;&gt;BD</code>) mientras en las cajas del diagrama se muestra la etiqueta completa «Base de Datos»." },
        { key: "b", text: "Conecta Mermaid directamente con un servidor MySQL real.", why: "Mermaid es puramente descriptivo/visual, no ejecuta conexiones a BD." },
        { key: "c", text: "Indica que <code>BD</code> hereda de la clase <code>Base de Datos</code>.", why: "No es un diagrama de clases ni herencia." },
        { key: "d", text: "Oculta la caja de <code>BD</code> en la parte inferior del diagrama.", why: "La caja aparece tanto arriba como abajo con el texto «Base de Datos»." }
      ],
      correct: "a",
      feedback:
        "La cláusula as crea un alias legible para la caja visual sin obligar a repetir un nombre largo en cada flecha del diagrama."
    },
    {
      id: 68,
      ref: "3 ½.4 · ER Diagram",
      stem: [
        "En el diagrama entidad-relación (<code>erDiagram</code>) del tema aparecen estas dos relaciones:"
      ],
      code:
`erDiagram
    CLIENTE ||--o{ PEDIDO : realiza
    PEDIDO ||--|{ LINEA_PEDIDO : contiene`,
      question: "¿Qué cardinalidad expresa <code>||--o{</code> frente a <code>||--|{</code>?",
      options: [
        { key: "a", text: "<code>||--o{</code> significa <strong>uno a cero o muchos</strong> (un cliente puede tener 0 o varios pedidos); <code>||--|{</code> significa <strong>uno a uno o muchos</strong> (un pedido contiene al menos una línea)." },
        { key: "b", text: "<code>||--o{</code> significa uno a uno obligatorio y <code>||--|{</code> significa muchos a muchos.", why: "La pata de gallo { indica «muchos»; el círculo o indica «cero» y la barra | indica «uno»." },
        { key: "c", text: "Ambos significan exactamente «cero a uno».", why: "El símbolo { al final representa cardinalidad múltiple (muchos)." },
        { key: "d", text: "<code>||--o{</code> indica herencia y <code>||--|{</code> indica composición UML.", why: "Es notación pata de gallo de diagramas Entidad-Relación." }
      ],
      correct: "a",
      feedback:
        "En notación pata de gallo de Mermaid erDiagram: ||--o{ es 1 a 0..N (opcional) y ||--|{ es 1 a 1..N (al menos uno)."
    },
    {
      id: 69,
      ref: "3 ½.4 · ER Atributos",
      stem: [
        "Observa la definición de la entidad <code>PEDIDO</code> en Mermaid:"
      ],
      code:
`PEDIDO {
    int id_pedido PK
    date fecha
    int id_cliente FK
}`,
      question: "¿Qué indican los marcadores <code>PK</code> y <code>FK</code> al final de los atributos?",
      options: [
        { key: "a", text: "<code>PK</code> marca la <strong>clave primaria</strong> (<em>Primary Key</em>) y <code>FK</code> marca una <strong>clave foránea</strong> (<em>Foreign Key</em>)." },
        { key: "b", text: "<code>PK</code> significa público y <code>FK</code> significa privado.", why: "La visibilidad pública/privada pertenece a diagramas de clases (+ / -)." },
        { key: "c", text: "<code>PK</code> ordena los registros y <code>FK</code> elimina duplicados.", why: "Representan claves del modelo relacional." },
        { key: "d", text: "Indican que el atributo es opcional o nulo.", why: "Indican restricciones de clave primaria y clave foránea." }
      ],
      correct: "a",
      feedback:
        "En erDiagram cada atributo sigue el formato tipo nombre [PK|FK], mostrando visualmente las claves primarias y foráneas de la tabla."
    },
    {
      id: 70,
      ref: "3 ½.5 · Class Diagram",
      stem: [
        "Observa el siguiente diagrama de clases en Mermaid:"
      ],
      code:
`classDiagram
    class Animal {
        +String nombre
        +int edad
        +comer()
        +dormir()
    }
    class Perro {
        +String raza
        +ladrar()
    }
    Animal <|-- Perro`,
      question: "¿Qué significan el símbolo <code>+</code> delante de atributos/métodos y la flecha <code>Animal &lt;|-- Perro</code>?",
      options: [
        { key: "a", text: "<code>+</code> indica visibilidad <strong>pública</strong> y <code>Animal &lt;|-- Perro</code> indica <strong>herencia</strong> (<code>Perro</code> hereda de la superclase <code>Animal</code>)." },
        { key: "b", text: "<code>+</code> indica visibilidad privada y <code>&lt;|--</code> indica que <code>Animal</code> hereda de <code>Perro</code>.", why: "+ es público y el triángulo apunta siempre hacia la superclase (Animal)." },
        { key: "c", text: "<code>+</code> indica clave primaria y <code>&lt;|--</code> indica una petición HTTP.", why: "Es notación UML de diagramas de clases." },
        { key: "d", text: "<code>+</code> suma dos atributos y <code>&lt;|--</code> borra la clase <code>Perro</code>.", why: "En UML + marca miembros públicos y <|-- representa generalización/herencia." }
      ],
      correct: "a",
      feedback:
        "En classDiagram de Mermaid (notación UML), + indica visibilidad pública y Superclase <|-- Subclase representa la relación de herencia apuntando hacia la clase padre."
    },
    {
      id: 71,
      ref: "3 ½ · Elección diagrama",
      stem: [
        "Necesitas documentar en el <code>README.md</code> cómo interactúan cronológicamente un <code>Navegador</code>, una <code>API REST</code> y una <code>Base de Datos</code> al autenticar un usuario."
      ],
      question: "¿Qué tipo de diagrama Mermaid de los vistos en el tema es el más adecuado?",
      options: [
        { key: "a", text: "<code>erDiagram</code>", why: "erDiagram modela tablas y claves PK/FK, no intercambio cronológico de mensajes." },
        { key: "b", text: "<code>sequenceDiagram</code>" },
        { key: "c", text: "<code>classDiagram</code>", why: "classDiagram modela clases, atributos, métodos y herencia." },
        { key: "d", text: "Una tabla GFM sin encabezados.", why: "El intercambio cronológico de peticiones y respuestas se modela con un diagrama de secuencia." }
      ],
      correct: "b",
      feedback:
        "sequenceDiagram está diseñado específicamente para mostrar el intercambio cronológico de peticiones (->>) y respuestas (-->>) entre participantes."
    },
    {
      id: 72,
      ref: "3 ½ · Elección diagrama",
      stem: [
        "Quieres incluir en tu repositorio un esquema de las tablas <code>CLIENTE</code>, <code>PEDIDO</code>, <code>PRODUCTO</code> y <code>LINEA_PEDIDO</code> con sus claves primarias, foráneas y cardinalidades."
      ],
      question: "¿Con qué palabra clave debe empezar el bloque <code>```mermaid</code>?",
      options: [
        { key: "a", code: `flowchart TD`, why: "flowchart TD es para diagramas de flujo de algoritmos." },
        { key: "b", code: `sequenceDiagram`, why: "sequenceDiagram es para intercambio cronológico de mensajes." },
        { key: "c", code: `erDiagram` },
        { key: "d", code: `classDiagram`, why: "classDiagram es para diseño orientado a objetos (clases, métodos y herencia)." }
      ],
      correct: "c",
      feedback:
        "Los esquemas de bases de datos con entidades, claves PK/FK y cardinalidades se definen en Mermaid iniciando el bloque con erDiagram."
    },
    {
      id: 73,
      ref: "3 ½.5 · Class Diagram",
      stem: [
        "En un <code>classDiagram</code> de Mermaid quieres expresar que <code>Gato</code> es una subclase que hereda de <code>Animal</code>."
      ],
      question: "¿Cuál de estas líneas expresa correctamente la dirección de la herencia?",
      options: [
        { key: "a", code: `Animal <|-- Gato` },
        { key: "b", code: `Gato <|-- Animal`, why: "El triángulo <|-- apunta a la clase padre; escribir Gato <|-- Animal diría que Animal hereda de Gato." },
        { key: "c", code: `Animal ->> Gato`, why: "->> es flecha de petición en sequenceDiagram." },
        { key: "d", code: `Animal ||--o{ Gato`, why: "||--o{ es cardinalidad de erDiagram." }
      ],
      correct: "a",
      feedback:
        "En UML y Mermaid, el extremo triangular (<|--) apunta siempre a la superclase: Animal <|-- Gato significa «Gato hereda de Animal»."
    },
    {
      id: 74,
      ref: "3 ½.2 · Flowchart",
      stem: [
        "En un diagrama de flujo Mermaid quieres modelar el paso condicional <code>¿Es par?</code> que divide el flujo en dos caminos (<code>Sí</code> y <code>No</code>)."
      ],
      question: "¿Qué sintaxis de nodo debes usar para que Mermaid dibuje el <strong>rombo de decisión</strong>?",
      options: [
        { key: "a", code: `C[¿Es par?]`, why: "[...] dibuja un rectángulo de proceso." },
        { key: "b", code: `C([¿Es par?])`, why: "([...]) dibuja un nodo redondeado de inicio/fin." },
        { key: "c", code: `C{¿Es par?}` },
        { key: "d", code: `C[/¿Es par?/]`, why: "[/.../] dibuja un paralelogramo de entrada/salida." }
      ],
      correct: "c",
      feedback:
        "Las llaves C{¿Es par?} indican a Mermaid que dibuje un nodo de decisión en forma de rombo."
    },
    {
      id: 75,
      ref: "1.8 · Conexión UT3",
      stem: [
        "El tema resume la conexión entre las tres tecnologías del título (<strong>Control de versiones + Markdown + GitHub</strong>)."
      ],
      question: "¿Qué síntesis refleja fielmente esa conexión explicada en el tema?",
      options: [
        { key: "a", text: "Sin control de versiones no existe historial trazable ni colaboración segura; sin Markdown (y Mermaid) no hay documentación legible y versionable en texto plano; sin Pull Requests en forjas como GitHub no hay revisión colaborativa integrada de código y documentación." },
        { key: "b", text: "Markdown sustituye a Git para gestionar ramas y GitHub sustituye a Mermaid para compilar diagramas.", why: "Cada herramienta cumple un rol complementario, no se sustituyen entre sí." },
        { key: "c", text: "Git solo sirve para código y nunca debe almacenar archivos Markdown.", why: "El enfoque docs-as-code promueve precisamente guardar la documentación Markdown en el mismo repo Git." },
        { key: "d", text: "Mermaid y Markdown solo funcionan en sistemas centralizados como SVN.", why: "Se integran de forma nativa en forjas Git modernas como GitHub y GitLab." }
      ],
      correct: "a",
      feedback:
        "Git aporta el historial distribuido y trazable, Markdown + Mermaid aportan documentación y diagramas en texto plano versionable, y forjas como GitHub añaden el flujo social (Fork + Pull Request + README renderizado)."
    },

    /* ===================== VERDADERO / FALSO (76–90) ===================== */
    {
      id: 76,
      kind: "tf",
      ref: "1.3 · Gen 0",
      stem: [
        "En los sistemas de Generación 0 (SCCS y RCS) existe el concepto de <strong>cambio atómico multi-archivo</strong>, de modo que una refactorización de 12 ficheros se guarda como una única revisión global del proyecto."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: false,
      feedback:
        "Falso. La gran limitación estructural de la Generación 0 (SCCS y RCS) es que trabajan archivo a archivo sin concepto de cambio atómico sobre varios ficheros."
    },
    {
      id: 77,
      kind: "tf",
      ref: "1.3 · RCS",
      stem: [
        "RCS almacena archivos <code>,v</code> junto al fichero fuente empleando <strong>deltas hacia atrás</strong> para que la última versión se lea rápido."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. RCS (1982, Walter Tichy) usa deltas hacia atrás en ficheros ,v, haciendo rápida la lectura de la revisión más reciente."
    },
    {
      id: 78,
      kind: "tf",
      ref: "1.4 · SVN",
      stem: [
        "En Subversion (SVN), las revisiones se identifican mediante un número global secuencial (como <code>r1234</code>) que representa el estado del repositorio entero, y los commits son atómicos."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. SVN (2000/2004) corrigió las carencias de CVS introduciendo commits atómicos y numeración global de revisiones."
    },
    {
      id: 79,
      kind: "tf",
      ref: "1.5 · DVCS",
      stem: [
        "En un sistema de control de versiones distribuido como Git, si pierdes la conexión a internet no puedes consultar el <code>log</code> ni crear nuevos commits locales."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: false,
      feedback:
        "Falso. Precisamente esa es la limitación de los sistemas centralizados (SVN); en Git cada clon tiene la historia completa y permite commits, diffs y ramas sin red."
    },
    {
      id: 80,
      kind: "tf",
      ref: "1.9 · SVN vs Git",
      stem: [
        "En Git puro los permisos nativos por subdirectorio funcionan de manera más natural que en Subversion (SVN)."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: false,
      feedback:
        "Falso. Según la comparativa del tema, los permisos por subdirectorio son naturales en SVN y NO nativos en Git."
    },
    {
      id: 81,
      kind: "tf",
      ref: "1.9 · Binarios",
      stem: [
        "Para proyectos con activos binarios gigantes (como videojuegos, CAD o edición de vídeo), el tema recomienda valorar <strong>Perforce</strong>, <strong>Plastic SCM</strong> o <strong>Git + LFS</strong> en lugar de Git puro."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. Git puro no está optimizado para binarios enormes; por eso en videojuegos y monorepos binarios destacan Perforce, Plastic SCM o Git LFS."
    },
    {
      id: 82,
      kind: "tf",
      ref: "1.10 · Jujutsu",
      stem: [
        "En <strong>Jujutsu (<code>jj</code>)</strong>, nacido en Google, no existe <em>staging area</em>, los conflictos están versionados y puede usar repositorios Git como backend."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. Jujutsu (jj) elimina el staging area, trata todo como commit, versiona los conflictos y es compatible con repositorios Git como backend."
    },
    {
      id: 83,
      kind: "tf",
      ref: "2.1 · Git",
      stem: [
        "En Git, crear una nueva rama (<code>BRANCH</code>) duplica físicamente todos los archivos del repositorio en disco."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: false,
      feedback:
        "Falso. Una rama en Git es un simple puntero de 41 bytes a un commit, por lo que su creación es instantánea y barata."
    },
    {
      id: 84,
      kind: "tf",
      ref: "2.1 · CHERRY-PICK",
      stem: [
        "<code>CHERRY-PICK</code> permite copiar y aplicar en la rama actual los cambios de un único commit concreto de otra rama."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. Cherry-pick aplica un commit específico de otra rama sobre la rama actual sin fusionar el resto de la rama."
    },
    {
      id: 85,
      kind: "tf",
      ref: "2.1 · STASH",
      stem: [
        "<code>STASH</code> sirve para publicar una versión estable permanente (como <code>v1.0.0</code>) en GitHub."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: false,
      feedback:
        "Falso. Etiquetar una versión permanente corresponde a TAG; STASH aparta temporalmente cambios locales sin confirmar."
    },
    {
      id: 86,
      kind: "tf",
      ref: "3.1 · Markdown",
      stem: [
        "GitHub Flavored Markdown (GFM) es un superconjunto de la especificación estándar <strong>CommonMark</strong>."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. GFM parte de CommonMark y añade tablas, bloques de código con lenguaje, tachado, listas de tareas y alertas."
    },
    {
      id: 87,
      kind: "tf",
      ref: "3.2 · Markdown",
      stem: [
        "En Markdown, la única diferencia sintáctica entre insertar un enlace y una imagen es anteponer el signo de exclamación <code>!</code> delante de los corchetes: <code>![alt](url)</code>."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. Los enlaces son [texto](destino) y las imágenes ![texto alternativo](ruta_o_url)."
    },
    {
      id: 88,
      kind: "tf",
      ref: "3.3 · Tablas GFM",
      stem: [
        "En una tabla de GitHub Flavored Markdown, escribir <code>---:</code> en la línea separadora alinea esa columna a la <strong>izquierda</strong>."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: false,
      feedback:
        "Falso. ---: alinea a la derecha; :--- alinea a la izquierda y :---: centra el contenido."
    },
    {
      id: 89,
      kind: "tf",
      ref: "3 ½.3 · Mermaid",
      stem: [
        "En un <code>sequenceDiagram</code> de Mermaid, la flecha <code>-&gt;&gt;</code> representa una línea sólida (petición) y <code>--&gt;&gt;</code> representa una línea discontinua (respuesta)."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. ->> dibuja flecha sólida para peticiones y -->> dibuja flecha discontinua para respuestas."
    },
    {
      id: 90,
      kind: "tf",
      ref: "3 ½.5 · Mermaid",
      stem: [
        "En un <code>classDiagram</code> de Mermaid, la expresión <code>Perro &lt;|-- Animal</code> indica correctamente que <code>Perro</code> hereda de <code>Animal</code>."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: false,
      feedback:
        "Falso. El triángulo de herencia (<|--) apunta siempre hacia la superclase, así que lo correcto es Animal <|-- Perro."
    },

    /* ===================== RESPUESTA MÚLTIPLE (91–100) ===================== */
    {
      id: 91,
      kind: "multi",
      ref: "1.5 · DVCS",
      stem: [
        "¿Cuáles de los siguientes sistemas pertenecen a la <strong>Generación 2 (Distribuidos / DVCS)</strong> según la tabla del tema?"
      ],
      question: "Marca todas las opciones correctas:",
      options: [
        { key: "a", text: "<strong>Git</strong> (Linus Torvalds, 2005)" },
        { key: "b", text: "<strong>Mercurial (<code>hg</code>)</strong> (Matt Mackall, 2005)" },
        { key: "c", text: "<strong>Subversion (SVN)</strong> (CollabNet, 2000)" },
        { key: "d", text: "<strong>Fossil</strong> (D. Richard Hipp, 2007)" }
      ],
      correct: ["a", "b", "d"],
      feedback:
        "Git, Mercurial y Fossil son sistemas distribuidos (Generación 2). Subversion (SVN) pertenece a la Generación 1 (centralizado)."
    },
    {
      id: 92,
      kind: "multi",
      ref: "1.6 · Origen Git",
      stem: [
        "En abril de 2005, Linus Torvalds definió varios requisitos clave para el prototipo inicial de Git."
      ],
      question: "¿Cuáles de los siguientes estaban entre esos requisitos de diseño de Git?",
      options: [
        { key: "a", text: "Velocidad extrema y operaciones locales." },
        { key: "b", text: "Ramas baratas y fusiones frecuentes (desarrollo no lineal)." },
        { key: "c", text: "Bloqueo pesimista obligatorio para evitar que dos personas editen a la vez." },
        { key: "d", text: "Integridad criptográfica y diseño verdaderamente distribuido." }
      ],
      correct: ["a", "b", "d"],
      feedback:
        "Git se diseñó para ser ultrarrápido y local, con ramas baratas, integridad criptográfica y modelo distribuido (concurrencia optimista, nunca bloqueo pesimista)."
    },
    {
      id: 93,
      kind: "multi",
      ref: "1.8 · Forjas",
      stem: [
        "¿Qué innovaciones de la Generación 3 (forja social como GitHub) redujeron el coste de colaborar con desconocidos?"
      ],
      question: "Marca todas las opciones correctas:",
      options: [
        { key: "a", text: "<strong>Fork con un clic</strong> para copiar un repo sin permisos previos." },
        { key: "b", text: "<strong>Pull Request (PR)</strong> unificando conversación, diff, revisión, CI y fusión." },
        { key: "c", text: "<strong>README renderizado</strong> en la portada del proyecto." },
        { key: "d", text: "Obligatoriedad de enviar parches en disquetes físicos." }
      ],
      correct: ["a", "b", "c"],
      feedback:
        "Fork en un clic, Pull Request integrado, mecanismos sociales (estrellas/perfiles) y README renderizado definieron la Generación 3."
    },
    {
      id: 94,
      kind: "multi",
      ref: "1.9 · SVN vs Git",
      stem: [
        "Respecto a la comparativa <strong>Git vs. SVN</strong>, ¿qué afirmaciones son verdaderas para <strong>Git</strong>?"
      ],
      question: "Marca todas las opciones correctas:",
      options: [
        { key: "a", text: "Permite hacer commits sin conexión a la red." },
        { key: "b", text: "Tiene integridad criptográfica verificable (SHA-1 / SHA-256)." },
        { key: "c", text: "No tiene punto único de fallo porque cada clon es un respaldo completo." },
        { key: "d", text: "Identifica las revisiones con un número global secuencial <code>r1234</code>." }
      ],
      correct: ["a", "b", "c"],
      feedback:
        "Git trabaja sin red, verifica integridad criptográficamente y carece de punto único de fallo; la numeración secuencial r1234 es propia de SVN."
    },
    {
      id: 95,
      kind: "multi",
      ref: "1.10 · Evolución Git",
      stem: [
        "¿Cuáles de las siguientes características corresponden a <strong>evoluciones modernas del propio Git</strong> mencionadas en el apartado 1.10?"
      ],
      question: "Marca todas las opciones correctas:",
      options: [
        { key: "a", text: "Transición a <code>SHA-256</code> y formato <code>reftable</code>." },
        { key: "b", text: "<em>Sparse checkout</em>, <em>partial clone</em> y <code>git worktree</code>." },
        { key: "c", text: "<code>scalar</code> y <code>commit-graph</code>." },
        { key: "d", text: "Archivos <code>,v</code> de deltas hacia atrás de RCS." }
      ],
      correct: ["a", "b", "c"],
      feedback:
        "Git sigue evolucionando con SHA-256, scalar, sparse checkout, partial clone, git worktree, commit-graph y reftable."
    },
    {
      id: 96,
      kind: "multi",
      ref: "3.2 · Listas y Reglas",
      stem: [
        "¿Qué símbolos son válidos en Markdown para crear una <strong>lista no ordenada</strong>?"
      ],
      question: "Marca todos los símbolos válidos:",
      options: [
        { key: "a", text: "Guion (<code>-</code>)" },
        { key: "b", text: "Asterisco (<code>*</code>)" },
        { key: "c", text: "Signo más (<code>+</code>)" },
        { key: "d", text: "Almohadilla (<code>#</code>)" }
      ],
      correct: ["a", "b", "c"],
      feedback:
        "En Markdown las listas no ordenadas se pueden escribir con -, * o +; # se reserva para encabezados."
    },
    {
      id: 97,
      kind: "multi",
      ref: "3.2 · Reglas horizontales",
      stem: [
        "¿Qué líneas independientes dibujan una <strong>regla horizontal</strong> en Markdown?"
      ],
      question: "Marca todas las opciones válidas:",
      options: [
        { key: "a", code: "---" },
        { key: "b", code: "***" },
        { key: "c", code: "___" },
        { key: "d", code: ">>>" }
      ],
      correct: ["a", "b", "c"],
      feedback:
        "Las reglas horizontales se crean con ---, *** o ___; >>> crea citas anidadas."
    },
    {
      id: 98,
      kind: "multi",
      ref: "3.2 · Saltos de línea",
      stem: [
        "¿Cuáles de estas formas permiten <strong>forzar un salto de línea</strong> dentro del mismo párrafo en Markdown?"
      ],
      question: "Marca las dos formas correctas:",
      options: [
        { key: "a", text: "Añadir <strong>dos espacios</strong> al final de la línea." },
        { key: "b", text: "Añadir una <strong>barra invertida (<code>\\</code>)</strong> al final de la línea." },
        { key: "c", text: "Poner una almohadilla <code>#</code> al final de la línea." },
        { key: "d", text: "Poner dos puntos <code>:</code> al inicio de la línea." }
      ],
      correct: ["a", "b"],
      feedback:
        "Para forzar un salto de línea sin iniciar nuevo párrafo se añaden dos espacios finales o una barra invertida (\\) al final de la línea."
    },
    {
      id: 99,
      kind: "multi",
      ref: "3 ½.1 · Mermaid",
      stem: [
        "¿En qué plataformas o herramientas mencionadas en el temario se renderizan diagramas <strong>Mermaid</strong>?"
      ],
      question: "Marca todas las correctas:",
      options: [
        { key: "a", text: "<strong>GitHub</strong>" },
        { key: "b", text: "<strong>GitLab</strong>" },
        { key: "c", text: "<strong>Obsidian</strong>" },
        { key: "d", text: "<strong>Visual Studio Code</strong> (con la extensión adecuada)" }
      ],
      correct: ["a", "b", "c", "d"],
      feedback:
        "Las cuatro herramientas (GitHub, GitLab, Obsidian y VS Code con extensión) soportan renderizado de bloques ```mermaid."
    },
    {
      id: 100,
      kind: "multi",
      ref: "3.1 · GFM",
      stem: [
        "¿Qué funcionalidades añade <strong>GitHub Flavored Markdown (GFM)</strong> sobre el Markdown básico?"
      ],
      question: "Marca todas las opciones correctas:",
      options: [
        { key: "a", text: "Tablas con alineación de columnas (<code>:---</code>, <code>:---:</code>, <code>---:</code>)." },
        { key: "b", text: "Bloques de código vallados con resaltado de sintaxis por lenguaje." },
        { key: "c", text: "Texto tachado con <code>~~...~~</code> y listas de tareas." },
        { key: "d", text: "Compilación directa a ejecutables nativos <code>.exe</code>." }
      ],
      correct: ["a", "b", "c"],
      feedback:
        "GFM extiende CommonMark con tablas alineables, bloques de código con lenguaje, tachado, listas de tareas y alertas."
    },

    /* ===================== EMPAREJAMIENTO (101–108) ===================== */
    {
      id: 101,
      kind: "match",
      ref: "1.3–1.5 · Generaciones",
      stem: [
        "Empareja cada sistema de control de versiones histórico con su característica más representativa:"
      ],
      question: "Relaciona cada sistema con su descripción:",
      pairs: [
        { id: "p1", left: "<strong>SCCS (1972)</strong>", right: "Local archivo a archivo, deltas y bloqueo pesimista (Bell Labs)" },
        { id: "p2", left: "<strong>RCS (1982)</strong>", right: "Archivos ,v con deltas hacia atrás y comandos ci / co" },
        { id: "p3", left: "<strong>Subversion / SVN (2000)</strong>", right: "Centralizado con commits atómicos, r1234 y /trunk, /branches, /tags" },
        { id: "p4", left: "<strong>Git (2005)</strong>", right: "Distribuido, fotos con hash criptográfico y ramas de 41 bytes" }
      ],
      feedback:
        "Recorrido completo: Gen 0 (SCCS y RCS) → Gen 1 (SVN centralizado atómico) → Gen 2 (Git distribuido)."
    },
    {
      id: 102,
      kind: "match",
      ref: "1.5 · DVCS",
      stem: [
        "Empareja cada sistema distribuido (DVCS) de la Generación 2 con su aportación distintiva:"
      ],
      question: "Selecciona la aportación de cada DVCS:",
      pairs: [
        { id: "p1", left: "<strong>BitKeeper</strong>", right: "DVCS comercial usado por el kernel Linux entre 2002 y 2005" },
        { id: "p2", left: "<strong>Monotone</strong>", right: "Introdujo la identidad criptográfica de revisiones con SHA-1" },
        { id: "p3", left: "<strong>Darcs</strong>", right: "Basado en teoría de parches (conmutación e interacción)" },
        { id: "p4", left: "<strong>Fossil</strong>", right: "Repo + wiki + tickets + foro en un único fichero SQLite" }
      ],
      feedback:
        "Cada DVCS aportó una idea clave a la Generación 2: BitKeeper (escala Linux), Monotone (SHA-1), Darcs (parches) y Fossil (todo-en-uno SQLite)."
    },
    {
      id: 103,
      kind: "match",
      ref: "2.1 · Conceptos Git",
      stem: [
        "Empareja estos 4 conceptos esenciales de Git con su función en el flujo de trabajo:"
      ],
      question: "Relaciona cada concepto con lo que hace:",
      pairs: [
        { id: "p1", left: "<code>REBASE</code>", right: "Reaplica los commits de una rama sobre otra base para un historial lineal" },
        { id: "p2", left: "<code>CHERRY-PICK</code>", right: "Copia y aplica un commit específico de otra rama en la actual" },
        { id: "p3", left: "<code>STASH</code>", right: "Aparta temporalmente cambios sin confirmar para limpiar el árbol de trabajo" },
        { id: "p4", left: "<code>TAG</code>", right: "Marca de forma permanente un commit de lanzamiento (p. ej. v1.0.0)" }
      ],
      feedback:
        "Dominar la diferencia entre REBASE, CHERRY-PICK, STASH y TAG es fundamental en el flujo diario con Git."
    },
    {
      id: 104,
      kind: "match",
      ref: "2.1 · GitHub y Colaboración",
      stem: [
        "Empareja cada concepto de colaboración en Git y forjas sociales con su definición:"
      ],
      question: "Relaciona cada concepto con su papel:",
      pairs: [
        { id: "p1", left: "<code>COMMIT</code>", right: "Instantánea inmutable del proyecto con autor, fecha y mensaje" },
        { id: "p2", left: "<code>FORK</code>", right: "Copia remota del repositorio en tu cuenta para proponer cambios sin permisos" },
        { id: "p3", left: "<code>PULL REQUEST</code>", right: "Propuesta de fusión con diff, revisión de código, comentarios y CI" },
        { id: "p4", left: "<code>STACKED PRs</code>", right: "Dividir una funcionalidad grande en varios PRs pequeños en cadena" }
      ],
      feedback:
        "Estos 4 conceptos resumen el flujo colaborativo moderno en GitHub/GitLab desde el commit local hasta la revisión escalable."
    },
    {
      id: 105,
      kind: "match",
      ref: "3.2 · Énfasis Markdown",
      stem: [
        "Empareja cada expresión de sintaxis Markdown con el formato renderizado que produce:"
      ],
      question: "Relaciona cada sintaxis con su resultado:",
      pairs: [
        { id: "p1", left: "<code>**texto**</code>", right: "Negrita" },
        { id: "p2", left: "<code>*texto*</code>", right: "Cursiva" },
        { id: "p3", left: "<code>~~texto~~</code>", right: "Texto tachado (GFM)" },
        { id: "p4", left: "<code>`texto`</code>", right: "Código en línea monoespaciado" }
      ],
      feedback:
        "Markdown combina símbolos simples y legibles para dar formato al texto plano: **negrita**, *cursiva*, ~~tachado~~ y `código`."
    },
    {
      id: 106,
      kind: "match",
      ref: "3.3 · Tablas y enlaces",
      stem: [
        "Empareja cada elemento de sintaxis Markdown / GFM con su significado exacto:"
      ],
      question: "Relaciona cada expresión con su función:",
      pairs: [
        { id: "p1", left: "<code>:---</code>", right: "Alineación a la izquierda en tabla GFM" },
        { id: "p2", left: "<code>:---:</code>", right: "Alineación centrada en tabla GFM" },
        { id: "p3", left: "<code>---:</code>", right: "Alineación a la derecha en tabla GFM" },
        { id: "p4", left: "<code>[Ir](#Uso)</code>", right: "Enlace interno hacia el encabezado Uso del mismo documento" }
      ],
      feedback:
        "En tablas GFM la posición de los dos puntos controla la alineación, y [texto](#Seccion) crea enlaces internos al documento."
    },
    {
      id: 107,
      kind: "match",
      ref: "3 ½.2 · Nodos Flowchart",
      stem: [
        "Empareja cada delimitador de nodo en un <strong>Flowchart de Mermaid</strong> con la figura que representa:"
      ],
      question: "Relaciona cada sintaxis con su forma:",
      pairs: [
        { id: "p1", left: "<code>A([Inicio])</code>", right: "Inicio / Fin (estadio redondeado)" },
        { id: "p2", left: "<code>B[/Leer número/]</code>", right: "Entrada / Salida (paralelogramo)" },
        { id: "p3", left: "<code>C{¿Es par?}</code>", right: "Decisión condicional (rombo)" },
        { id: "p4", left: "<code>D[Mostrar Par]</code>", right: "Proceso (rectángulo)" }
      ],
      feedback:
        "Mermaid permite distinguir visualmente inicio/fin ([...]), entrada/salida [/.../], decisión {...} y proceso [...] en diagramas de flujo."
    },
    {
      id: 108,
      kind: "match",
      ref: "3 ½ · Flechas Mermaid",
      stem: [
        "Empareja cada conector de <strong>Mermaid</strong> con el tipo de relación o mensaje que expresa:"
      ],
      question: "Relaciona cada operador con su significado:",
      pairs: [
        { id: "p1", left: "<code>--&gt;&gt;</code>", right: "Respuesta con flecha discontinua (sequenceDiagram)" },
        { id: "p2", left: "<code>||--o{</code>", right: "Cardinalidad uno a cero o muchos (erDiagram)" },
        { id: "p3", left: "<code>||--|{</code>", right: "Cardinalidad uno a uno o muchos (erDiagram)" },
        { id: "p4", left: "<code>&lt;|--</code>", right: "Herencia hacia la superclase (classDiagram)" }
      ],
      feedback:
        "Cada tipo de diagrama Mermaid utiliza conectores específicos inspirados en UML y notación pata de gallo."
    },

    /* ===================== COMPLETAR SINTAXIS / CLOZE (109–120) ===================== */
    {
      id: 109,
      kind: "fill",
      ref: "1.5 · DVCS",
      stem: [
        "El gran competidor de Git nacido también en abril de 2005 (Matt Mackall) se llama Mercurial y se invoca en terminal con un comando de 2 letras (el símbolo químico del mercurio)."
      ],
      question: "¿Cuál es ese comando de dos letras?",
      accepted: ["hg"],
      displayAnswer: "hg",
      placeholder: "Ej.: dos letras minúsculas",
      hint: "Símbolo químico del mercurio en la tabla periódica.",
      feedback:
        "Mercurial se ejecuta mediante el comando hg (símbolo químico del mercurio)."
    },
    {
      id: 110,
      kind: "fill",
      ref: "1.10 · Presente",
      stem: [
        "El nuevo VCS nacido en Google donde todo es un commit, no existe staging area y los conflictos están versionados es <strong>Jujutsu</strong>."
      ],
      question: "¿Cuál es el nombre abreviado de su comando de dos letras?",
      accepted: ["jj"],
      displayAnswer: "jj",
      placeholder: "Dos letras...",
      hint: "Iniciales repetidas de Jujutsu.",
      feedback:
        "El comando de Jujutsu es jj y puede operar directamente sobre repositorios Git como backend."
    },
    {
      id: 111,
      kind: "fill",
      ref: "3.3 · Flujo Git",
      stem: [
        "Según la tabla de ejemplo del tema (sección 3.3), ¿qué comando de Git añade todos los cambios del directorio actual al área de preparación (<em>staging</em>)?"
      ],
      question: "Escribe el comando exacto:",
      accepted: ["git add ."],
      displayAnswer: "git add .",
      placeholder: "git ...",
      hint: "Son tres tokens: git, el subcomando de añadir y un punto.",
      feedback:
        "git add . añade los cambios del directorio actual al área de staging antes de confirmarlos con git commit -m."
    },
    {
      id: 112,
      kind: "fill",
      ref: "3.2 · Encabezados",
      stem: [
        "Escribe en sintaxis Markdown el encabezado de <strong>nivel 2</strong> con el texto exacto <code>Uso</code>:"
      ],
      question: "Sintaxis Markdown:",
      accepted: ["## Uso"],
      displayAnswer: "## Uso",
      placeholder: "Almohadillas + espacio + texto",
      hint: "Nivel 2 lleva dos almohadillas seguidas de un espacio.",
      feedback:
        "Un encabezado de nivel 2 se escribe anteponiendo dos almohadillas y un espacio: ## Uso."
    },
    {
      id: 113,
      kind: "fill",
      ref: "3.2 · Énfasis",
      stem: [
        "Escribe la palabra <code>obsoleto</code> con sintaxis GFM de <strong>texto tachado</strong>:"
      ],
      question: "Sintaxis Markdown (GFM):",
      accepted: ["~~obsoleto~~"],
      displayAnswer: "~~obsoleto~~",
      placeholder: "Rodea la palabra con virgulillas...",
      hint: "Dos virgulillas (~) antes y dos después.",
      feedback:
        "En GFM el texto tachado se escribe rodeando la palabra con dobles virgulillas: ~~obsoleto~~."
    },
    {
      id: 114,
      kind: "fill",
      ref: "3.2 · Enlaces",
      stem: [
        "Escribe el <strong>enlace interno</strong> de Markdown con el texto <code>Ir a Uso</code> que apunta al encabezado <code>## Uso</code>:"
      ],
      question: "Sintaxis Markdown:",
      accepted: ["[Ir a Uso](#Uso)", "[Ir a Uso](#uso)"],
      displayAnswer: "[Ir a Uso](#Uso)",
      placeholder: "[texto](#ancla)",
      hint: "Texto entre corchetes y #Uso entre paréntesis.",
      feedback:
        "Los enlaces internos se construyen con [texto](#Encabezado), como [Ir a Uso](#Uso)."
    },
    {
      id: 115,
      kind: "fill",
      ref: "3.3 · Tablas GFM",
      stem: [
        "En la fila separadora de una tabla GFM, escribe el patrón de tres guiones con dos puntos que indica <strong>alineación centrada</strong>:"
      ],
      question: "Patrón GFM:",
      accepted: [":---:", ":--:", ":----:"],
      displayAnswer: ":---:",
      placeholder: "Con dos puntos a ambos lados...",
      hint: "Lleva dos puntos (:) al principio y al final de los guiones.",
      feedback:
        ":---: centra la columna; :--- alinea a la izquierda y ---: a la derecha."
    },
    {
      id: 116,
      kind: "fill",
      ref: "3 ½.2 · Flowchart",
      stem: [
        "Escribe la <strong>primera línea</strong> (cabecera) con la que comienza un diagrama de flujo vertical de arriba hacia abajo en Mermaid:"
      ],
      question: "Cabecera Mermaid:",
      accepted: ["flowchart TD", "graph TD"],
      displayAnswer: "flowchart TD",
      placeholder: "Dos palabras...",
      hint: "Empieza por flowchart seguido de las siglas de Top-Down.",
      feedback:
        "Los diagramas de flujo verticales en Mermaid comienzan con flowchart TD."
    },
    {
      id: 117,
      kind: "fill",
      ref: "3 ½.3 · Sequence",
      stem: [
        "Escribe la <strong>primera línea</strong> (palabra clave) con la que comienza un diagrama de secuencia en Mermaid:"
      ],
      question: "Palabra clave Mermaid:",
      accepted: ["sequenceDiagram"],
      displayAnswer: "sequenceDiagram",
      placeholder: "Una sola palabra en camelCase...",
      hint: "Combina sequence y Diagram en camelCase.",
      feedback:
        "Un diagrama de secuencia en Mermaid comienza siempre con la cabecera sequenceDiagram."
    },
    {
      id: 118,
      kind: "fill",
      ref: "3 ½.4 · ER Diagram",
      stem: [
        "Escribe la <strong>primera línea</strong> (palabra clave) con la que comienza un diagrama entidad-relación en Mermaid:"
      ],
      question: "Palabra clave Mermaid:",
      accepted: ["erDiagram"],
      displayAnswer: "erDiagram",
      placeholder: "Una sola palabra en camelCase...",
      hint: "Siglas ER en minúscula seguidas de Diagram.",
      feedback:
        "Los diagramas entidad-relación en Mermaid comienzan con erDiagram."
    },
    {
      id: 119,
      kind: "fill",
      ref: "3 ½.5 · Class Diagram",
      stem: [
        "Escribe la <strong>primera línea</strong> (palabra clave) con la que comienza un diagrama de clases UML en Mermaid:"
      ],
      question: "Palabra clave Mermaid:",
      accepted: ["classDiagram"],
      displayAnswer: "classDiagram",
      placeholder: "Una sola palabra en camelCase...",
      hint: "Combina class y Diagram en camelCase.",
      feedback:
        "Los diagramas de clases en Mermaid comienzan con classDiagram."
    },
    {
      id: 120,
      kind: "fill",
      ref: "3 ½.5 · Herencia Mermaid",
      stem: [
        "En un <code>classDiagram</code> de Mermaid, escribe la línea exacta que indica que <code>Perro</code> hereda de <code>Animal</code>:"
      ],
      question: "Línea de herencia Mermaid:",
      accepted: ["Animal <|-- Perro", "Animal<|--Perro"],
      displayAnswer: "Animal <|-- Perro",
      placeholder: "Superclase ... Subclase",
      hint: "El triángulo <|-- apunta hacia Animal.",
      feedback:
        "La herencia en Mermaid classDiagram se escribe Superclase <|-- Subclase, es decir, Animal <|-- Perro."
    }
  ];

  function enrichQuestion(q) {
    const ref = String(q.ref || "");
    let block = "b1";
    if (ref.startsWith("2.")) block = "b2";
    else if (ref.startsWith("3 ½")) block = "b4";
    else if (ref.startsWith("3.")) block = "b3";
    return Object.assign({}, q, {
      kind: q.kind || "single",
      block,
      ref: "Ap. " + q.ref
    });
  }

  const ENRICHED_QUESTIONS = QUESTIONS.map(enrichQuestion);

  window.initQuiz = window.createMoodleQuiz({
    title: "Repaso tipo test · UT 3: Control de versiones, Markdown, Git, GitHub y Mermaid",
    subtitle:
      "Banco rotativo de 120 preguntas en 5 tipos distintos (opción única, Verdadero/Falso, respuesta múltiple, emparejamiento y completar sintaxis) con 6 modos de examen, cronómetro, filtro por bloque y puntuación exacta +1 / −1/3 / 0.",
    storageKey: "optativa_ut3_moodle_bank_v2",
    examSize: 25,
    quickSize: 10,
    strictExamFormat: false,
    typeField: "kind",
    blocks: [
      { id: "all", label: "Todo el tema (UT 3 completo)" },
      { id: "b1", label: "1. Historia del Control de Versiones" },
      { id: "b2", label: "2. Git: Modelo Mental y 10 Conceptos" },
      { id: "b3", label: "3. Markdown y GFM" },
      { id: "b4", label: "3 ½. Mermaid en Markdown" }
    ],
    typeFilters: [
      { id: "all", label: "Todos los tipos mezclados (5 tipos)" },
      { id: "single", label: "Opción única (a/b/c/d)" },
      { id: "tf", label: "Verdadero / Falso" },
      { id: "multi", label: "Respuesta múltiple (checkboxes)" },
      { id: "match", label: "Emparejamiento (desplegables)" },
      { id: "fill", label: "Completar sintaxis (Cloze)" }
    ],
    questions: ENRICHED_QUESTIONS
  });
})();
