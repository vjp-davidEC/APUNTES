window.TEMA_CONFIG = {
  mode: "tailwind",
  extraLinks: [
    {
      label: "Ejercicios UT4",
      href: "Ejercicios_DI_UT04.html",
      title: "Abrir Ejercicios Resueltos y Guías Paso a Paso de UT 4 (Jaspersoft Studio)"
    },
    {
      label: "Repaso tipo test",
      href: "#/parte2/p2-s3",
      title: "Abrir Repaso tipo test (Formato Moodle · 28 preguntas: 20 múltiple + 8 V/F)"
    }
  ],
  moduloHref: "../index.html",
  subtitulo: "Desarrollo de Interfaces (2º DAM) · Jaspersoft Studio, MySQL Connector/J, Bandas, Parámetros $P{}, Variables $V{}, Agrupaciones y Gráficos",
  defaultLang: "sql",
  moduloNombre: "Desarrollo de Interfaces",
  titulo: "UT4: Creación de Informes con Jaspersoft Studio",
  modulo: "DI",
  tabs: [
    { titulo: "1. Fundamentos de Informes", badge: "Teoría", id: "fundamentos" },
    { titulo: "2. Variables, SQL, Subinformes y Gráficos", badge: "Elementos", id: "elementos" },
    { titulo: "3. Instalación, Connector/J e Interfaz", badge: "Entorno", id: "entorno" },
    { titulo: "4. Bandas del Informe", badge: "Estructura", id: "bandas" },
    { titulo: "5. Prácticas Paso a Paso", badge: "Guía Práctica", id: "pasoapaso" },
    { titulo: "6. Parámetros, Variables, Grupos y Gráficos", badge: "Avanzado", id: "avanzado" },
    { titulo: "7. Repaso tipo test", badge: "Test Moodle", id: "test" }
  ]
};

function copyCode(elementId, btn) {
  var codeEl = document.getElementById(elementId);
  if (!codeEl) return;
  var codeText = codeEl.innerText;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(codeText).catch(function () {});
  } else {
    var ta = document.createElement("textarea");
    ta.value = codeText;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }
  var originalHTML = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-check text-emerald-600"></i> ¡Copiado!';
  setTimeout(function () { btn.innerHTML = originalHTML; }, 1800);
}

var quizAnswers = {
  q1: { correct: "B", exp: "Jaspersoft Studio crea plantillas de diseño XML con extensión .jrxml y las compila a archivos binarios .jasper para ejecutarlas desde Java." },
  q2: { correct: "B", exp: "Los informes incrustados tienen integración total con nuestra aplicación Java (por ejemplo, un ticket impreso desde un TPV al pulsar un botón)." },
  q3: { correct: "C", exp: "Un subinforme NO puede contener más informes, no tiene encabezado ni pie de página y no existe por sí solo." },
  q4: { correct: "B", exp: "La banda Detail actúa como un bucle: todo lo colocado en ella se imprime una vez por cada fila devuelta por la consulta SQL." },
  q5: { correct: "B", exp: "Absolute Path in the filesystem depende de la ruta local de tu equipo; Jaspersoft advierte que solo debe usarse en pruebas rápidas y nunca en informes reales." },
  q6: { correct: "A", exp: "El DataAdapter guarda la ruta del Driver Classpath hacia el .jar; si se borra de Descargas, la conexión con MySQL dejará de funcionar." },
  q7: { correct: "B", exp: "Read Fields inspecciona la consulta SQL y carga las columnas y sus tipos Java en Outline → Fields para poder arrastrarlas al informe." },
  q8: { correct: "B", exp: "Hacer doble clic en una banda con un elemento ajusta automáticamente la altura del sector al espacio que ocupa dicho elemento." },
  q9: { correct: "B", exp: "Los parámetros definidos en Outline → Parameters se referencian en SQL y expresiones mediante la sintaxis $P{nombre}." },
  q10: { correct: "B", exp: "Reset type define cuándo se reinicia a 0 la variable; con el valor Report calcula el acumulado sobre todo el informe." },
  q11: { correct: "A", exp: "Al crear un grupo con Create Group, Jaspersoft Studio genera automáticamente las bandas Group Header (cabecera) y Group Footer (pie de grupo)." },
  q12: { correct: "B", exp: "Un Chart debe colocarse en Summary (nunca en Detail) y con Increment Type: Group apuntando al grupo para añadir una barra única al terminar cada grupo." }
};

function evaluateQuiz() {
  var score = 0;
  var total = Object.keys(quizAnswers).length;
  Object.keys(quizAnswers).forEach(function (key) {
    var data = quizAnswers[key];
    var selected = document.querySelector('input[name="' + key + '"]:checked');
    var card = document.getElementById("card-" + key);
    if (!card) return;
    var expBox = card.querySelector(".exp-box");
    if (expBox) expBox.classList.remove("hidden");
    if (selected && selected.value === data.correct) {
      score++;
      card.style.borderColor = "#10b981";
      if (expBox) expBox.innerHTML = '<strong style="color:#10b981">¡Correcto!</strong> ' + data.exp;
    } else {
      card.style.borderColor = "#f43f5e";
      if (expBox) expBox.innerHTML = '<strong style="color:#f43f5e">Incorrecto.</strong> ' + data.exp;
    }
  });
  var scoreContainer = document.getElementById("quiz-score");
  var scoreVal = document.getElementById("score-val");
  if (scoreContainer) scoreContainer.classList.remove("hidden");
  if (scoreVal) scoreVal.innerText = score + " / " + total;
}

function resetQuiz() {
  document.querySelectorAll('#quiz-container input[type="radio"]').forEach(function (r) { r.checked = false; });
  document.querySelectorAll('#quiz-container .exp-box').forEach(function (box) {
    box.classList.add("hidden");
    box.innerHTML = "";
  });
  document.querySelectorAll('#quiz-container > div').forEach(function (card) {
    card.style.borderColor = "";
  });
  var scoreContainer = document.getElementById("quiz-score");
  if (scoreContainer) scoreContainer.classList.add("hidden");
}
