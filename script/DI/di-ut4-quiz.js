/* ==========================================================================
   Cuestionario de Repaso Tipo Test (Formato Moodle) · DI UT4: Jaspersoft Studio
   Banco rotativo de 46 preguntas cortas y directas (exámenes de 28: 20 múltiple + 8 V/F)
   - Cubre todo DI-UT04 + prácticas: Catálogo de juegos, Grupos en el catálogo,
     Spotify Wrapped y RepasoCine (peliculas_directores.sql)
   - Puntuación (24 pts): múltiple +1 / −0,05 fallo · V/F +0,5 / sin penalización · blanco 0
   ========================================================================== */
(function () {
  "use strict";

  const QUESTIONS = [
    /* -------------------- BLOQUE 1: TEORÍA Y ENTORNO -------------------- */
    {
      id: 1,
      block: "teoria",
      category: "concepto",
      categoryLabel: "Concepto",
      ref: "UT4 · 1.1 Fundamentos",
      stem: ["¿Qué extensión tienen las plantillas de diseño creadas en Jaspersoft Studio y a cuál se compilan para Java?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Diseño <code>.fxml</code> y compilado <code>.class</code>.", why: "Esas extensiones pertenecen a JavaFX y Java estándar, no a JasperReports." },
        { key: "b", text: "Diseño <code>.jrxml</code> y compilado <code>.jasper</code>." },
        { key: "c", text: "Diseño <code>.xml</code> y compilado <code>.pdf</code>.", why: "PDF es un formato de exportación final, no el binario compilado." },
        { key: "d", text: "Diseño <code>.jrprint</code> y compilado <code>.jar</code>.", why: ".jrprint es un informe ya relleno y .jar es un archivo empaquetado de Java." }
      ],
      correct: "b",
      feedback: "Jaspersoft Studio diseña plantillas XML con extensión .jrxml y las compila a archivos binarios .jasper listos para ejecutarse en Java."
    },
    {
      id: 2,
      block: "teoria",
      category: "concepto",
      categoryLabel: "Concepto",
      ref: "UT4 · 1.2 Tipos de informe",
      stem: ["¿Qué caracteriza a un <strong>informe incrustado</strong> frente a uno no incrustado?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Se ejecuta siempre desde Jaspersoft Studio fuera de la aplicación.", why: "Esa es la definición de un informe no incrustado." },
        { key: "b", text: "Solo puede exportarse a CSV y nunca a PDF.", why: "Puede exportarse a PDF, HTML, Excel o CSV igualmente." },
        { key: "c", text: "Se integra y lanza directamente desde la aplicación Java (ej. botón imprimir de un TPV)." },
        { key: "d", text: "No necesita ninguna fuente de datos para generarse.", why: "Todo informe necesita un origen de datos." }
      ],
      correct: "c",
      feedback: "Los informes incrustados se lanzan directamente desde nuestra app Java (como un ticket o factura en un TPV), mientras que los no incrustados se ejecutan desde una herramienta externa."
    },
    {
      id: 3,
      block: "teoria",
      category: "concepto",
      categoryLabel: "Concepto",
      ref: "UT4 · 2.3 Subinformes",
      stem: ["¿Cuál de estas afirmaciones sobre los <strong>subinformes</strong> es FALSA?"],
      question: "Elige la opción falsa:",
      options: [
        { key: "a", text: "No tienen existencia por sí solos.", why: "Es verdadero: siempre viven dentro de un informe principal." },
        { key: "b", text: "No tienen encabezados ni pie de página propios.", why: "Es verdadero: heredan la estructura del informe padre." },
        { key: "c", text: "Pueden contener otros informes principales independientes dentro.", why: "" },
        { key: "d", text: "Se usan cuando hay relaciones complejas o múltiples orígenes de datos.", why: "Es verdadero." }
      ],
      correct: "c",
      feedback: "Un subinforme no existe por sí solo, no tiene encabezados/pies propios y no puede contener otros informes."
    },
    {
      id: 4,
      block: "teoria",
      category: "entorno",
      categoryLabel: "Entorno y SQL",
      ref: "UT4 · 3.1 MySQL Connector/J",
      stem: ["¿Por qué conviene copiar <code>mysql-connector-j-*.jar</code> en una ruta fija como <code>C:\\Libreria\\</code> en lugar de dejarlo en <em>Descargas</em>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Porque si se borra de Descargas, el DataAdapter pierde la ruta del driver y deja de conectar con MySQL." },
        { key: "b", text: "Porque MySQL solo acepta conectores ubicados en la raíz de C:.", why: "MySQL no impone esa restricción; es por la referencia del Driver Classpath." },
        { key: "c", text: "Porque Jaspersoft Studio no puede leer archivos fuera de C:\\Libreria\\.", why: "Puede leer cualquier ruta existente, el problema es borrar el archivo." },
        { key: "d", text: "Porque así no hace falta pulsar Test en el DataAdapter.", why: "Siempre conviene probar la conexión con Test." }
      ],
      correct: "a",
      feedback: "El DataAdapter guarda la ruta exacta del .jar en Driver Classpath; si se elimina de Descargas, fallará la conexión con MySQL."
    },
    {
      id: 5,
      block: "teoria",
      category: "entorno",
      categoryLabel: "Entorno y SQL",
      ref: "UT4 · 5.1 / RepasoCine / Spotify",
      stem: ["Dentro del diálogo <em>Dataset and Query editor</em>, ¿para qué sirve pulsar <strong>Read Fields</strong> tras pegar una consulta SQL?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Para exportar automáticamente el informe a PDF.", why: "Eso se hace desde Preview o Export." },
        { key: "b", text: "Para cargar en <code>Outline → Fields</code> las columnas devueltas por la consulta y sus tipos Java." },
        { key: "c", text: "Para eliminar las bandas vacías del lienzo.", why: "Las bandas se borran desde Outline o Design." },
        { key: "d", text: "Para crear los grupos automáticamente.", why: "Los grupos se crean con Create Group en Outline." }
      ],
      correct: "b",
      feedback: "Read Fields analiza la consulta SQL y registra cada columna (y alias como AS artista) en Outline → Fields con su tipo Java."
    },
    {
      id: 6,
      block: "teoria",
      category: "entorno",
      categoryLabel: "Entorno y SQL",
      ref: "UT4 · 3.3 Interfaz",
      stem: ["¿En qué panel de Jaspersoft Studio se gestionan <code>Parameters</code>, <code>Fields</code>, <code>Variables</code> y las bandas del informe?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Palette", why: "Palette contiene los elementos arrastrables (Static Text, Text Field, Chart, etc.)." },
        { key: "b", text: "Properties", why: "Properties edita los atributos del elemento seleccionado." },
        { key: "c", text: "Outline" },
        { key: "d", text: "Report State", why: "Report State muestra consola, errores y estadísticas de compilación." }
      ],
      correct: "c",
      feedback: "Outline (izquierda abajo) muestra el árbol jerárquico completo del informe: Styles, Parameters, Fields, Variables y todas las bandas."
    },

    /* -------------------- BLOQUE 2: BANDAS Y DISEÑO -------------------- */
    {
      id: 7,
      block: "bandas",
      category: "bandas",
      categoryLabel: "Bandas y diseño",
      ref: "UT4 · 4. Bandas del informe",
      stem: ["¿Qué banda actúa como un bucle repitiéndose automáticamente una vez por cada fila que devuelve la consulta SQL?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "<code>Title</code>", why: "Title solo aparece una vez al principio de la primera página." },
        { key: "b", text: "<code>Detail</code>" },
        { key: "c", text: "<code>Summary</code>", why: "Summary solo aparece una vez al final del informe." },
        { key: "d", text: "<code>Column Header</code>", why: "Column Header solo muestra los encabezados de columna." }
      ],
      correct: "b",
      feedback: "La banda Detail se imprime una vez por cada registro devuelto por la consulta SQL."
    },
    {
      id: 8,
      block: "bandas",
      category: "bandas",
      categoryLabel: "Bandas y diseño",
      ref: "UT4 · RepasoCine / Catálogo",
      stem: ["¿Por qué se recomienda eliminar bandas que no se usan, como <code>Page Header</code> o <code>Column Footer</code>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Para evitar espacios en blanco innecesarios en el PDF final (y siempre se pueden restaurar luego)." },
        { key: "b", text: "Porque si quedan vacías el informe no compila.", why: "Sí compila, pero dejan huecos en blanco en el diseño." },
        { key: "c", text: "Porque solo se permiten 3 bandas por informe.", why: "Se pueden usar todas las bandas que necesite el informe." },
        { key: "d", text: "Para que la consulta SQL se ejecute más rápido.", why: "Las bandas no afectan a la velocidad de la consulta SQL." }
      ],
      correct: "a",
      feedback: "Eliminar bandas vacías evita huecos innecesarios en el diseño y en Jaspersoft Studio siempre pueden restaurarse más tarde."
    },
    {
      id: 9,
      block: "bandas",
      category: "bandas",
      categoryLabel: "Bandas y diseño",
      ref: "UT4 · RepasoCine / Catálogo / Spotify",
      stem: ["¿En qué banda y con qué elemento compuesto se coloca la numeración <code>\"Página X de Y\"</code>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "En <code>Summary</code> con <code>Static Text</code>.", why: "Summary solo sale al final y Static Text no es dinámico." },
        { key: "b", text: "En <code>Page Footer</code> usando <code>Page X of Y</code> (modificando los textos a <em>Página</em> y <em>de</em>)." },
        { key: "c", text: "En <code>Title</code> usando <code>Current Date</code>.", why: "Current Date muestra la fecha actual, no la numeración de páginas." },
        { key: "d", text: "En <code>Detail</code> usando <code>$V{PAGE_COUNT}</code>.", why: "En Detail se repetiría en cada fila." }
      ],
      correct: "b",
      feedback: "La numeración se añade en Page Footer arrastrando el elemento compuesto Page X of Y desde Palette y traduciendo los textos a 'Página' y 'de'."
    },
    {
      id: 10,
      block: "bandas",
      category: "bandas",
      categoryLabel: "Bandas y diseño",
      ref: "UT4 · 5.2 Imágenes",
      stem: ["Al añadir un logotipo en la cabecera, ¿qué opción de imagen se debe usar SOLO para pruebas rápidas y nunca en informes reales?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "<code>Workspace resource</code>", why: "Workspace resource es la opción recomendada para proyectos." },
        { key: "b", text: "<code>Absolute Path in the filesystem</code>" },
        { key: "c", text: "<code>Custom expression</code>", why: "Custom expression permite rutas dinámicas válidas." },
        { key: "d", text: "<code>URL</code>", why: "Una URL remota no depende de la ruta local de tu disco." }
      ],
      correct: "b",
      feedback: "Absolute Path in the filesystem depende de la ruta local de tu PC; al mover el .jrxml a otro equipo la imagen dejaría de encontrarse."
    },
    {
      id: 11,
      block: "bandas",
      category: "bandas",
      categoryLabel: "Bandas y diseño",
      ref: "UT4 · 5.2 Diseño de bandas",
      stem: ["¿Qué ocurre al hacer doble clic sobre una banda que contiene un elemento (por ejemplo, un título en <code>Title</code>)?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Se elimina la banda del informe.", why: "Para borrarla se usa Delete Band en Outline." },
        { key: "b", text: "La altura de la banda se ajusta automáticamente al espacio que ocupa el elemento." },
        { key: "c", text: "Se abre el editor SQL.", why: "El editor SQL se abre desde Dataset and Query." },
        { key: "d", text: "El elemento se centra horizontalmente.", why: "El doble clic en la banda ajusta la altura de la banda." }
      ],
      correct: "b",
      feedback: "Hacer doble clic en una banda reduce automáticamente su altura hasta ajustarse al contenido que contiene."
    },
    {
      id: 12,
      block: "bandas",
      category: "bandas",
      categoryLabel: "Bandas y diseño",
      ref: "UT4 · Catálogo / RepasoCine",
      stem: ["¿Qué elemento de <em>Palette → Composite Elements</em> se usa para mostrar la fecha actual de forma dinámica en la cabecera?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "<code>Static Text</code>", why: "Un Static Text muestra texto fijo, no la fecha del sistema." },
        { key: "b", text: "<code>Current Date</code>" },
        { key: "c", text: "<code>Percentage</code>", why: "Percentage calcula porcentajes." },
        { key: "d", text: "<code>Break</code>", why: "Break inserta un salto de página o columna." }
      ],
      correct: "b",
      feedback: "Current Date genera automáticamente un Text Field con new java.util.Date() que muestra la fecha actual en cada ejecución."
    },

    /* -------------------- BLOQUE 3: PARÁMETROS Y FILTRADO -------------------- */
    {
      id: 13,
      block: "params",
      category: "sintaxis",
      categoryLabel: "Sintaxis $P / $F / $V",
      ref: "UT4 · 6.1 / RepasoCine / Spotify",
      stem: ["¿Qué sintaxis se usa en la consulta SQL de Jaspersoft Studio para filtrar por un parámetro llamado <code>anioMinimo</code>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "<code>WHERE p.anio &gt;= $V{anioMinimo}</code>", why: "$V{} referencia variables, no parámetros." },
        { key: "b", text: "<code>WHERE p.anio &gt;= $F{anioMinimo}</code>", why: "$F{} referencia campos (columnas) de la consulta." },
        { key: "c", text: "<code>WHERE p.anio &gt;= $P{anioMinimo}</code>" },
        { key: "d", text: "<code>WHERE p.anio &gt;= :anioMinimo</code>", why: ":nombre es sintaxis de JPQL, no de JasperReports." }
      ],
      correct: "c",
      feedback: "En JasperReports los parámetros se referencian con $P{nombre}, los campos con $F{nombre} y las variables con $V{nombre}."
    },
    {
      id: 14,
      block: "params",
      category: "entorno",
      categoryLabel: "Entorno y SQL",
      ref: "UT4 · 6.1 Parámetros",
      stem: ["¿Para qué sirve activar <code>Is For Prompting = true</code> al crear un parámetro como <code>precioMax</code> o <code>anioMinimo</code>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Para que aparezca en el panel <em>Input Parameters</em> de Preview y el usuario pueda cambiar su valor." },
        { key: "b", text: "Para obligar a que el parámetro sea de tipo String.", why: "El tipo lo define la propiedad Class (Integer, Double, BigDecimal...)." },
        { key: "c", text: "Para ordenar automáticamente la consulta SQL.", why: "La ordenación se hace con ORDER BY." },
        { key: "d", text: "Para ocultar el parámetro en el informe.", why: "Hace justo lo contrario: pide el valor al usuario." }
      ],
      correct: "a",
      feedback: "Con Is For Prompting = true, Jaspersoft Studio muestra la casilla en Input Parameters al entrar en Preview para probar distintos valores."
    },
    {
      id: 15,
      block: "params",
      category: "sintaxis",
      categoryLabel: "Sintaxis $P / $F / $V",
      ref: "UT4 · RepasoCine / Spotify",
      stem: ["En <em>RepasoCine</em> y <em>Spotify Wrapped</em>, ¿dónde debe ir el <code>WHERE</code> con <code>$P{anioMinimo}</code> dentro de la consulta SQL?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Después del <code>ORDER BY</code>.", why: "En SQL la cláusula WHERE siempre precede a ORDER BY." },
        { key: "b", text: "Después del <code>JOIN</code> (o <code>FROM</code>) y <strong>antes</strong> del <code>ORDER BY</code>." },
        { key: "c", text: "Antes de la cláusula <code>SELECT</code>.", why: "Es un error de sintaxis SQL." },
        { key: "d", text: "Dentro de la banda <code>Detail</code>.", why: "El filtrado SQL se escribe en el Dataset and Query Dialog." }
      ],
      correct: "b",
      feedback: "El orden válido en SQL es SELECT ... FROM ... JOIN ... WHERE ... ORDER BY ...; colocar WHERE tras ORDER BY produce error SQL."
    },
    {
      id: 16,
      block: "params",
      category: "sintaxis",
      categoryLabel: "Sintaxis $P / $F / $V",
      ref: "UT4 · 6.1 / RepasoCine",
      stem: ["¿Qué expresión en un <code>Text Field</code> muestra correctamente el subtítulo dinámico con el parámetro <code>anioMinimo</code>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "<code>\"Películas a partir del año: \" + $P{anioMinimo}</code>" },
        { key: "b", text: "<code>\"Películas a partir del año: $P{anioMinimo}\"</code>", why: "Dentro de las comillas se imprimiría literal el texto $P{anioMinimo}." },
        { key: "c", text: "<code>\"Películas a partir del año: \" + $F{anioMinimo}</code>", why: "anioMinimo es un parámetro ($P{}), no un campo ($F{})." },
        { key: "d", text: "Usar un <code>Static Text</code> con <code>$P{anioMinimo}</code>.", why: "Static Text no evalúa expresiones dinámicas." }
      ],
      correct: "a",
      feedback: "Las expresiones dinámicas deben ir en un Text Field concatenando el literal entre comillas con $P{anioMinimo}."
    },
    {
      id: 17,
      block: "params",
      category: "entorno",
      categoryLabel: "Entorno y SQL",
      ref: "UT4 · Grupos en el catálogo / RepasoCine",
      stem: ["¿Por qué es imprescindible añadir <code>ORDER BY</code> por el campo de agrupación (ej. <code>ORDER BY a.genero</code> o <code>plataforma</code>) en la consulta SQL?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Porque sin ordenar por ese campo, Jaspersoft rompe el grupo cada vez que cambia el valor y genera grupos repetidos." },
        { key: "b", text: "Porque MySQL no permite <code>JOIN</code> sin <code>ORDER BY</code>.", why: "MySQL permite JOIN sin ORDER BY." },
        { key: "c", text: "Porque si no, no funciona <code>Default Value Expression</code>.", why: "Default Value Expression pertenece a los parámetros." },
        { key: "d", text: "Porque <code>Read Fields</code> falla si falta <code>ORDER BY</code>.", why: "Read Fields funciona aunque no haya ORDER BY." }
      ],
      correct: "a",
      feedback: "JasperReports detecta cambios de grupo secuencialmente fila a fila; si la consulta no viene ordenada por el campo de agrupación, los grupos se fragmentan."
    },
    {
      id: 18,
      block: "params",
      category: "entorno",
      categoryLabel: "Entorno y SQL",
      ref: "UT4 · 6.1 / Grupos en el catálogo",
      stem: ["¿Qué tipo de dato (<code>Class</code>) es el adecuado para el parámetro <code>anioMinimo</code> y cuál para <code>precioMax</code>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "<code>String</code> para ambos.", why: "Las comparaciones numéricas (>=, <=) deben hacerse con tipos numéricos." },
        { key: "b", text: "<code>Integer</code> para <code>anioMinimo</code> y <code>Double</code> (o <code>BigDecimal</code>) para <code>precioMax</code>." },
        { key: "c", text: "<code>Boolean</code> para <code>anioMinimo</code> e <code>Integer</code> para <code>precioMax</code>.", why: "Un año no es booleano y un precio suele tener decimales." },
        { key: "d", text: "<code>Date</code> para ambos.", why: "Ninguno de los dos almacena una fecha completa." }
      ],
      correct: "b",
      feedback: "anioMinimo es un año entero (Integer) y precioMax es un importe decimal (Double o BigDecimal)."
    },

    /* -------------------- BLOQUE 4: AGRUPACIONES Y VARIABLES -------------------- */
    {
      id: 19,
      block: "vars",
      category: "bandas",
      categoryLabel: "Bandas y diseño",
      ref: "UT4 · 6.3 Agrupaciones",
      stem: ["Al crear un grupo con clic derecho en el nodo raíz de <code>Outline → Create Group</code>, ¿qué dos bandas se generan?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "<code>Title</code> y <code>Summary</code>.", why: "Esas bandas ya existen en el informe base." },
        { key: "b", text: "<code>Group Header</code> y <code>Group Footer</code>." },
        { key: "c", text: "<code>Page Header</code> y <code>Page Footer</code>.", why: "Son bandas de página, no de grupo." },
        { key: "d", text: "<code>Detail 1</code> y <code>Detail 2</code>.", why: "Detail es la banda de filas, no de cabecera/pie de grupo." }
      ],
      correct: "b",
      feedback: "Create Group añade Group Header (cabecera de cada grupo) y Group Footer (pie donde suelen ir las estadísticas del grupo)."
    },
    {
      id: 20,
      block: "vars",
      category: "bandas",
      categoryLabel: "Bandas y diseño",
      ref: "UT4 · 6.3 / RepasoCine",
      stem: ["Al arrastrar <code>$F{genero}</code> (o <code>$F{plataforma}</code>) al <code>Group Header</code>, ¿qué función de cálculo debemos asignarle?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Ninguna función de cálculo (solo mostrar el valor del campo destacado)." },
        { key: "b", text: "<code>Count</code>.", why: "Count contaría elementos en lugar de mostrar el nombre del grupo." },
        { key: "c", text: "<code>Sum</code>.", why: "No se suman cadenas de texto." },
        { key: "d", text: "<code>Average</code>.", why: "Average es solo para promedios numéricos." }
      ],
      correct: "a",
      feedback: "En Group Header solo queremos mostrar el nombre del grupo ($F{genero} o $F{plataforma}) con formato destacado, sin cálculo."
    },
    {
      id: 21,
      block: "vars",
      category: "sintaxis",
      categoryLabel: "Sintaxis $P / $F / $V",
      ref: "UT4 · RepasoCine / Grupos",
      stem: ["Para calcular estadísticas <strong>por cada género</strong> en <code>Group Footer</code> (nº películas, duración media, recaudación), ¿cómo deben configurarse <code>Reset Type</code> y <code>Reset Group</code>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "<code>Reset Type = Report</code> y <code>Reset Group = (vacío)</code>.", why: "Con Report acumularía de todo el informe sin reiniciar al cambiar de género." },
        { key: "b", text: "<code>Reset Type = Group</code> y <code>Reset Group = GrupoGenero</code>." },
        { key: "c", text: "<code>Reset Type = Page</code> y <code>Reset Group = Detail</code>.", why: "Reiniciaría en cada cambio de página, rompiendo el cálculo del grupo." },
        { key: "d", text: "<code>Reset Type = None</code>.", why: "None nunca reinicia el acumulador." }
      ],
      correct: "b",
      feedback: "Con Reset Type = Group y Reset Group = GrupoGenero, cada variable vuelve a 0 al terminar cada género."
    },
    {
      id: 22,
      block: "vars",
      category: "sintaxis",
      categoryLabel: "Sintaxis $P / $F / $V",
      ref: "UT4 · 6.2 / RepasoCine",
      stem: ["En las variables de <code>Summary</code> (totales acumulados de todo el informe), ¿qué valor debe tener <code>Reset Type</code>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "<code>Report</code>" },
        { key: "b", text: "<code>Group</code>", why: "Group reinicia la variable al cambiar de grupo." },
        { key: "c", text: "<code>Column</code>", why: "Column reinicia al cambiar de columna." },
        { key: "d", text: "<code>Page</code>", why: "Page reinicia al cambiar de página." }
      ],
      correct: "a",
      feedback: "Reset Type = Report indica que la variable calcula sobre todos los registros del informe completo."
    },
    {
      id: 23,
      block: "vars",
      category: "concepto",
      categoryLabel: "Concepto",
      ref: "UT4 · 6.2 Variables estadísticas",
      stem: ["¿Qué operaciones (<code>Calculation</code>) usamos en <code>Summary</code> sobre el campo <code>precio</code> para obtener media, máximo y mínimo, y cuál sobre <code>id</code> para el total?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "<code>Average</code>, <code>Highest</code>, <code>Lowest</code> sobre <code>precio</code> y <code>Count</code> sobre <code>id</code>." },
        { key: "b", text: "<code>Sum</code>, <code>First</code>, <code>Nothing</code> sobre <code>precio</code> y <code>DistinctCount</code> sobre <code>id</code>.", why: "First no calcula el máximo ni Nothing el mínimo." },
        { key: "c", text: "<code>Count</code> para las cuatro variables.", why: "Count solo cuenta registros, no calcula media, máximo ni mínimo." },
        { key: "d", text: "<code>Average</code>, <code>Max</code>, <code>Min</code> y <code>Total</code>.", why: "En Jaspersoft Studio los nombres exactos son Highest, Lowest y Count." }
      ],
      correct: "a",
      feedback: "En Jaspersoft Studio las operaciones son Average (media), Highest (máximo), Lowest (mínimo) y Count (recuento total)."
    },
    {
      id: 24,
      block: "vars",
      category: "sintaxis",
      categoryLabel: "Sintaxis $P / $F / $V",
      ref: "UT4 · Actividad Spotify Wrapped",
      stem: ["En <em>Spotify Wrapped</em>, ¿para qué sirve configurar la propiedad <code>Pattern</code> como <code>#,##0.0 \"s\"</code> en la duración media de las canciones?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Para convertir los segundos en minutos.", why: "Pattern solo formatea la presentación, no divide el valor." },
        { key: "b", text: "Para mostrar un único decimal seguido de \"s\" y evitar decimales infinitos." },
        { key: "c", text: "Para filtrar canciones de más de 0 segundos.", why: "Pattern no filtra registros." },
        { key: "d", text: "Para cambiar el tipo de la variable a String.", why: "La variable sigue siendo numérica; solo cambia su formato visual." }
      ],
      correct: "b",
      feedback: "Pattern = #,##0.0 \"s\" formatea el promedio con separador de miles, un decimal fijo y la unidad 's', evitando números periódicos largos."
    },

    /* -------------------- BLOQUE 5: GRÁFICOS Y PRÁCTICAS -------------------- */
    {
      id: 25,
      block: "graficos",
      category: "bandas",
      categoryLabel: "Bandas y diseño",
      ref: "UT4 · 6.4 Gráficos",
      stem: ["¿En qué banda debe arrastrarse un <code>Chart</code> desde <em>Palette → Basic Elements</em> y por qué NUNCA en <code>Detail</code>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "En <code>Summary</code>; si se pone en <code>Detail</code> dibujará decenas de gráficos repetidos (uno por fila)." },
        { key: "b", text: "En <code>Page Header</code>; en <code>Detail</code> no se permite soltar elementos.", why: "Sí se puede soltar en Detail, pero se repetiría por cada fila." },
        { key: "c", text: "En <code>Column Header</code>; en <code>Summary</code> no hay acceso a variables.", why: "Summary tiene acceso completo a todas las variables del informe." },
        { key: "d", text: "En <code>Title</code>; es la única banda que admite gráficos.", why: "La banda estándar para gráficos de resumen es Summary." }
      ],
      correct: "a",
      feedback: "El gráfico debe ir en Summary para mostrarse una única vez con el resumen final; en Detail se repetiría por cada registro."
    },
    {
      id: 26,
      block: "graficos",
      category: "entorno",
      categoryLabel: "Entorno y SQL",
      ref: "UT4 · 6.4 / RepasoCine",
      stem: ["En la subpestaña <code>Dataset</code> de un gráfico en <code>Summary</code>, ¿qué consigue configurar <code>Increment Type = Group</code> (ej. <code>GrupoGenero</code>) y <code>Reset On = Report</code>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Dibuja una barra o porción nueva una sola vez al terminar cada grupo, acumulando todos los grupos del informe." },
        { key: "b", text: "Borra el gráfico cada vez que termina un grupo.", why: "Eso ocurriría si Reset On fuera Group." },
        { key: "c", text: "Añade una barra por cada fila individual de la tabla.", why: "Eso ocurre con Increment Type = None." },
        { key: "d", text: "Ordena las barras alfabéticamente.", why: "El orden depende de la consulta SQL." }
      ],
      correct: "a",
      feedback: "Increment On: Group hace que el gráfico registre un único punto/barra al finalizar cada grupo, y Reset On: Report mantiene todos los grupos en el gráfico final."
    },
    {
      id: 27,
      block: "graficos",
      category: "sintaxis",
      categoryLabel: "Sintaxis $P / $F / $V",
      ref: "UT4 · RepasoCine (Bar Chart vs Pie Chart)",
      stem: ["En un <strong>Gráfico circular (Pie Chart)</strong> de <em>RepasoCine</em>, ¿qué dos expresiones se configuran para las etiquetas y los valores?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "<code>Category Expression</code> y <code>Series</code>.", why: "Esos campos pertenecen a Bar Chart, no a Pie Chart." },
        { key: "b", text: "<code>Key Expression</code> (ej. <code>$F{genero}</code>) y <code>Value Expression</code> (ej. <code>$V{titulo1}</code>)." },
        { key: "c", text: "<code>Reset Group</code> y <code>Pattern</code>.", why: "No definen las porciones del gráfico circular." },
        { key: "d", text: "<code>Title</code> y <code>Subtitle</code>.", why: "Son solo textos decorativos." }
      ],
      correct: "b",
      feedback: "En un Bar Chart se configuran Series, Category Expression y Value Expression; en un Pie Chart se configuran Key Expression y Value Expression."
    },
    {
      id: 28,
      block: "graficos",
      category: "concepto",
      categoryLabel: "Concepto",
      ref: "UT4 · Actividad Spotify Wrapped",
      stem: ["En el gráfico de barras de 2 series de <em>Spotify Wrapped</em> (nº canciones y escuchas mensuales), ¿por qué dividimos las escuchas entre <code>1000000</code>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Para expresar las escuchas en millones y que ambas barras sean comparables en la misma escala." },
        { key: "b", text: "Porque Jaspersoft no admite números mayores de 1000.", why: "Jaspersoft admite números grandes sin problema." },
        { key: "c", text: "Para calcular la duración media en segundos.", why: "La duración media es otra variable distinta." },
        { key: "d", text: "Porque un Bar Chart no puede tener 2 series sin dividir.", why: "Sí puede, pero escalas muy dispares aplastarían la barra pequeña." }
      ],
      correct: "a",
      feedback: "Al compartir eje vertical con el número de canciones, dividir las escuchas entre 1.000.000 (millones) hace que ambas series se visualicen proporcionadas."
    },
    {
      id: 29,
      block: "graficos",
      category: "sintaxis",
      categoryLabel: "Sintaxis $P / $F / $V",
      ref: "UT4 · Actividad Spotify Wrapped",
      stem: ["Al añadir <strong>2 series</strong> en un mismo <code>Bar Chart</code> (canciones y millones de escuchas por género), ¿cómo debe ser <code>Category Expression</code> en ambas series?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Distinto en cada serie.", why: "Si fuera distinto no se agruparían juntas por género." },
        { key: "b", text: "El mismo en las dos series (<code>$F{genero}</code>), cambiando solo el nombre de la serie y <code>Value Expression</code>." },
        { key: "c", text: "Vacío en la segunda serie.", why: "Cada serie necesita su Category Expression." },
        { key: "d", text: "Debe usar el parámetro <code>$P{anioMinimo}</code>.", why: "El parámetro filtra en SQL, no agrupa categorías." }
      ],
      correct: "b",
      feedback: "Para comparar dos métricas por género, ambas series comparten la misma Category Expression ($F{genero}) y cada una tiene su propia Value Expression."
    },
    {
      id: 30,
      block: "graficos",
      category: "concepto",
      categoryLabel: "Concepto",
      ref: "UT4 · Entregas de actividades",
      stem: ["En las actividades evaluables (<em>Catálogo</em>, <em>Grupos en el catálogo</em>, <em>Spotify Wrapped</em>), ¿qué archivos se deben entregar en el <code>.zip</code>?"],
      question: "Elige la opción correcta:",
      options: [
        { key: "a", text: "Solo el archivo <code>.sql</code> de la base de datos.", why: "Hay que entregar el diseño del informe y su exportación." },
        { key: "b", text: "El archivo de diseño <code>.jrxml</code> y los PDF exportados (ej. con distintos valores de parámetro para ver los cambios)." },
        { key: "c", text: "Únicamente capturas de pantalla en Word.", why: "Se requiere el .jrxml y los PDFs exportados." },
        { key: "d", text: "El instalador completo de Jaspersoft Studio.", why: "Solo se entregan los archivos del informe." }
      ],
      correct: "b",
      feedback: "Siempre se entrega un .zip con el .jrxml y los PDF exportados (en actividades con parámetros, al menos dos PDF con distintos valores para demostrar el filtrado dinámico)."
    },

    /* -------------------- PREGUNTAS VERDADERO / FALSO (31–46) -------------------- */
    {
      id: 31,
      kind: "tf",
      block: "teoria",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · 1.1 Fundamentos",
      stem: ["Jaspersoft Studio genera plantillas XML con extensión <code>.jrxml</code> que se compilan a archivos binarios <code>.jasper</code> para ejecutarse en Java."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: true,
      feedback: "Verdadero. .jrxml es la plantilla XML editable y .jasper es el archivo compilado que ejecuta JasperReports."
    },
    {
      id: 32,
      kind: "tf",
      block: "teoria",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · 2.3 Subinformes",
      stem: ["Un subinforme puede tener sus propios encabezados y pies de página y ejecutarse de forma completamente independiente sin un informe principal."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: false,
      feedback: "Falso. Un subinforme no tiene encabezados ni pies de página propios, no existe por sí solo y no puede contener otros informes."
    },
    {
      id: 33,
      kind: "tf",
      block: "teoria",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · 3.1 MySQL Connector/J",
      stem: ["Si dejamos <code>mysql-connector-j.jar</code> en la carpeta <em>Descargas</em> y luego lo borramos, Jaspersoft Studio dejará de conectarse con MySQL."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: true,
      feedback: "Verdadero. El DataAdapter apunta a la ruta del .jar; por eso debe guardarse en una carpeta fija como C:\\Libreria\\."
    },
    {
      id: 34,
      kind: "tf",
      block: "bandas",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · 4. Bandas del informe",
      stem: ["La banda <code>Title</code> se repite automáticamente en la parte superior de todas las páginas del informe."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: false,
      feedback: "Falso. Title solo aparece una vez al inicio de la primera página; la banda que se repite en cada página es Page Header."
    },
    {
      id: 35,
      kind: "tf",
      block: "bandas",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · RepasoCine / Catálogo",
      stem: ["Si eliminamos una banda que no vamos a usar (como <code>Page Header</code> o <code>Column Footer</code>), ya nunca podremos volver a restaurarla en ese informe."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: false,
      feedback: "Falso. En Jaspersoft Studio cualquier banda eliminada se puede restaurar más tarde con clic derecho sobre ella en Outline → Add Band."
    },
    {
      id: 36,
      kind: "tf",
      block: "bandas",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · 5.2 Imágenes",
      stem: ["La opción <code>Absolute Path in the filesystem</code> para insertar imágenes solo debe usarse en pruebas rápidas y nunca en informes reales."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: true,
      feedback: "Verdadero. Al guardar una ruta absoluta local, la imagen fallará en cualquier otro ordenador; conviene usar Workspace resource."
    },
    {
      id: 37,
      kind: "tf",
      block: "bandas",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · Catálogo / RepasoCine",
      stem: ["En <code>Page Footer</code>, el elemento compuesto <code>Page X of Y</code> permite editar sus textos por defecto para mostrar <code>\"Página X de Y\"</code>."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: true,
      feedback: "Verdadero. Basta con cambiar los literales 'Page ' y ' of' por 'Página ' y ' de' manteniendo las expresiones de página actual y total."
    },
    {
      id: 38,
      kind: "tf",
      block: "params",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · 6.1 Parámetros",
      stem: ["Al añadir un parámetro como <code>$P{precioMax}</code> en el <code>WHERE</code> de la consulta SQL, siempre es obligatorio volver a pulsar <code>Read Fields</code> aunque las columnas del <code>SELECT</code> no hayan cambiado."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: false,
      feedback: "Falso. Si los campos devueltos por el SELECT siguen siendo los mismos (ej. id, nombre, precio), no hace falta volver a leer los campos."
    },
    {
      id: 39,
      kind: "tf",
      block: "params",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · RepasoCine / Spotify",
      stem: ["En la consulta SQL de <em>RepasoCine</em> y <em>Spotify Wrapped</em>, el filtro <code>WHERE ... &gt;= $P{anioMinimo}</code> debe escribirse antes del <code>ORDER BY</code>."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: true,
      feedback: "Verdadero. En SQL la cláusula WHERE siempre va después del FROM/JOIN y antes del ORDER BY."
    },
    {
      id: 40,
      kind: "tf",
      block: "params",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · 6.1 Parámetros",
      stem: ["Si un parámetro tiene <code>Is For Prompting = false</code>, Jaspersoft Studio mostrará automáticamente su casilla en el panel <em>Input Parameters</em> al entrar en Preview."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: false,
      feedback: "Falso. Para que aparezca en el panel Input Parameters de Preview debe estar configurado con Is For Prompting = true."
    },
    {
      id: 41,
      kind: "tf",
      block: "vars",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · 6.3 Agrupaciones",
      stem: ["Cuando agrupamos un informe por <code>plataforma</code> o <code>genero</code>, podemos borrar la columna repetida de ese campo en la tabla de <code>Detail</code> porque ya aparece en el <code>Group Header</code>."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: true,
      feedback: "Verdadero. Al mostrar el campo destacado en Group Header, repetirlo en cada fila de Detail resulta redundante."
    },
    {
      id: 42,
      kind: "tf",
      block: "vars",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · RepasoCine",
      stem: ["Para que una variable calcule una estadística solo dentro de cada género en <code>Group Footer</code>, su <code>Reset Type</code> debe ser <code>Report</code>."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: false,
      feedback: "Falso. Para estadísticas por grupo debe configurarse Reset Type = Group y Reset Group = GrupoGenero; Report acumula de todo el informe."
    },
    {
      id: 43,
      kind: "tf",
      block: "vars",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · Actividad Spotify Wrapped",
      stem: ["Usar <code>Pattern = #,##0.0 \"s\"</code> en la duración media evita que salgan decimales infinitos en el informe."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: true,
      feedback: "Verdadero. El patrón limita la visualización a un decimal y añade la unidad 's' al final."
    },
    {
      id: 44,
      kind: "tf",
      block: "graficos",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · 6.4 Gráficos",
      stem: ["Un gráfico (<code>Chart</code>) debe colocarse en la banda <code>Detail</code> para que aparezca una sola vez resumiendo todos los grupos."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: false,
      feedback: "Falso. Colocar un Chart en Detail dibuja decenas de gráficos repetidos (uno por fila); debe ir siempre en Summary."
    },
    {
      id: 45,
      kind: "tf",
      block: "graficos",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · 6.4 / RepasoCine",
      stem: ["Configurar <code>Increment On = GrupoGenero</code> (<code>Increment Type = Group</code>) en un gráfico hace que añada una barra nueva una sola vez al terminar cada grupo."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: true,
      feedback: "Verdadero. Así el gráfico representa un único valor consolidado por cada grupo (género o plataforma)."
    },
    {
      id: 46,
      kind: "tf",
      block: "graficos",
      category: "tf",
      categoryLabel: "Verdadero / Falso",
      ref: "UT4 · RepasoCine",
      stem: ["En un <strong>Gráfico circular (Pie Chart)</strong> de Jaspersoft Studio, la etiqueta de cada sector se configura en <code>Category Expression</code> igual que en un gráfico de barras."],
      question: "Indica si la afirmación es Verdadera o Falsa:",
      correct: false,
      feedback: "Falso. En un Pie Chart se usa Key Expression (y Value Expression); Category Expression es propio del Bar Chart."
    }
  ];

  const ENRICHED_QUESTIONS = QUESTIONS.map((q) => Object.assign({ kind: "single" }, q));

  window.initQuiz = window.createMoodleQuiz({
    title: "Repaso tipo test · UT4: Informes con Jaspersoft Studio",
    subtitle:
      "Cuestionario rotativo de 28 preguntas (20 de respuesta múltiple a/b/c/d y 8 de Verdadero/Falso · banco de 46 sin repetir al entregar) sobre toda la UT4 y las prácticas: Catálogo de juegos, Grupos en el catálogo, Spotify Wrapped y RepasoCine. Puntuación sobre 24 puntos: respuesta múltiple +1 / −0,05 fallo; Verdadero/Falso +0,5 / sin penalización; en blanco 0.",
    storageKey: "di_ut4_moodle_bank_v2",
    examSize: 28,
    quickSize: 10,
    penalty: 0.05,
    examModeSub: "20 múltiple + 8 V/F · 24 pts",
    examComposition: [
      { kind: "single", count: 20 },
      { kind: "tf", count: 8 }
    ],
    scoringByKind: {
      single: { points: 1, penalty: 0.05 },
      tf: { points: 0.5, penalty: 0 }
    },
    kindLabels: {
      single: "Respuesta múltiple (a/b/c/d)",
      tf: "Verdadero / Falso"
    },
    rulesText: "Múltiple: +1 / −0,05 · V/F: +0,5 / sin penalización · Blanco: 0",
    strictExamFormat: false,
    typeField: "category",
    blocks: [
      { id: "all", label: "Todo el tema UT4 y prácticas (46 preguntas)" },
      { id: "teoria", label: "Fundamentos, Entorno y Connector/J" },
      { id: "bandas", label: "Bandas, Diseño, Imágenes y Pie de página" },
      { id: "params", label: "Parámetros ($P{}), SQL y Filtrado Dinámico" },
      { id: "vars", label: "Agrupaciones, Variables ($V{}) y Pattern" },
      { id: "graficos", label: "Gráficos (Bar / Pie Chart) y Prácticas" }
    ],
    typeFilters: [
      { id: "all", label: "Todos los tipos" },
      { id: "tf", label: "Verdadero / Falso" },
      { id: "concepto", label: "Conceptos y teoría" },
      { id: "bandas", label: "Bandas y diseño" },
      { id: "sintaxis", label: "Sintaxis $P / $F / $V" },
      { id: "entorno", label: "Entorno y SQL" }
    ],
    questions: ENRICHED_QUESTIONS
  });
})();
