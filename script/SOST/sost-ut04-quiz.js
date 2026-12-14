/* ==========================================================================
   Cuestionario de Repaso Tipo Test (Formato Moodle) · SOST UT 4
   Economía verde y circular, las 7R, modelos de negocio, ACV y ecodiseño
   - Banco rotativo de 60 preguntas únicas en 5 tipos (10 por intento)
   - 6 formas de examen + filtros por bloque y tipo de pregunta
   - Sin penalización: Buenas +1 · Malas 0 (no restan) · En blanco 0
   ========================================================================== */
(function () {
  "use strict";

  const QUESTIONS = [
    /* ===================== OPCIÓN ÚNICA (1–30) ===================== */
    {
      id: 1,
      kind: "single",
      block: "b1",
      ref: "Ap. 1 · Economía lineal",
      stem: [
        "La <strong>economía lineal</strong> sigue un flujo unidireccional de producción y consumo que agota los recursos y genera grandes cantidades de residuos."
      ],
      question: "¿Cuál es la secuencia exacta de fases de la economía lineal?",
      options: [
        { key: "a", text: "Extracción → Producción → Distribución y consumo → Desecho." },
        { key: "b", text: "Diseño sostenible → Extracción → Reparación → Reciclaje.", why: "Ese flujo corresponde a estrategias circulares, no a la economía lineal." },
        { key: "c", text: "Recogida → Producción → Reutilización → Extracción.", why: "La economía lineal empieza en la extracción y termina en el desecho." },
        { key: "d", text: "Servitización → Consumo → Suprarreciclaje → Regeneración.", why: "Son estrategias de economía circular." }
      ],
      correct: "a",
      feedback:
        "La economía lineal opera bajo el esquema unidireccional: Extracción → Producción → Distribución y consumo → Desecho."
    },
    {
      id: 2,
      kind: "single",
      block: "b1",
      ref: "Ap. 1 · ODS 12",
      stem: [
        "El <strong>ODS 12 (Producción y consumo responsables)</strong> recoge 11 metas específicas para transformar el modelo económico actual."
      ],
      question: "¿Cuál de las siguientes NO forma parte de las metas del ODS 12 recogidas en el tema?",
      options: [
        { key: "a", text: "Reducir a la mitad el desperdicio mundial de alimentos.", why: "Sí es una de las metas del ODS 12." },
        { key: "b", text: "Promover que las Administraciones públicas realicen compras sostenibles.", why: "Sí está incluida en el ODS 12." },
        { key: "c", text: "Aumentar los subsidios estatales a los combustibles fósiles para abaratar el transporte.", },
        { key: "d", text: "Lograr un turismo sostenible que cree puestos de trabajo y promueva la cultura y productos locales.", why: "Sí es una meta del ODS 12." }
      ],
      correct: "c",
      feedback:
        "El ODS 12 establece exactamente lo contrario: regular y reducir los subsidios a los combustibles fósiles."
    },
    {
      id: 3,
      kind: "single",
      block: "b2",
      ref: "Ap. 2 · Economía verde",
      stem: [
        "El Programa de la ONU para el Medio Ambiente (<strong>PNUMA</strong>) define la economía verde como aquella que mejora el bienestar humano y la equidad social a la vez que reduce los riesgos ambientales y la escasez ecológica."
      ],
      question: "¿Qué tres beneficios busca equilibrar la economía verde?",
      options: [
        { key: "a", text: "Beneficio económico, beneficio social y beneficio medioambiental." },
        { key: "b", text: "Beneficio industrial, beneficio bursátil y beneficio fiscal.", why: "La economía verde integra las tres dimensiones de la sostenibilidad." },
        { key: "c", text: "Extracción rápida, consumo masivo y bajo coste de vertedero.", why: "Eso describe el modelo lineal tradicional." },
        { key: "d", text: "PIB máximo, monopolio empresarial y desregulación ambiental.", why: "La economía verde explícitamente no se mide solo por el PIB." }
      ],
      correct: "a",
      feedback:
        "La economía verde persigue un equilibrio entre el beneficio económico, el beneficio social y el beneficio medioambiental."
    },
    {
      id: 4,
      kind: "single",
      block: "b2",
      ref: "Ap. 2 · Principios verde",
      stem: [
        "Uno de los cinco principios de la economía verde afirma que la prosperidad <strong>no se mide solo con el PIB</strong>, sino también por la calidad de vida (salud, seguridad, educación, calidad medioambiental) y por ofrecer empleos verdes decentes."
      ],
      question: "¿A qué principio de la economía verde corresponde?",
      options: [
        { key: "a", text: "Principio de buena gobernanza.", why: "La buena gobernanza se centra en transparencia, instituciones resilientes y rendición de cuentas." },
        { key: "b", text: "Principio de bienestar." },
        { key: "c", text: "Principio de los límites del planeta.", why: "Ese principio se enfoca en los umbrales de habitabilidad de la Tierra." },
        { key: "d", text: "Principio de eficiencia y suficiencia.", why: "Ese principio regula el consumo excesivo y aplica «quien contamina, paga»." }
      ],
      correct: "b",
      feedback:
        "El Principio de bienestar se centra en las personas, priorizando la calidad de vida y los empleos verdes por encima del PIB como único indicador."
    },
    {
      id: 5,
      kind: "single",
      block: "b2",
      ref: "Ap. 2 · Principios verde",
      stem: [
        "¿Qué principio de la economía verde aplica la regla de <strong>«quien contamina, paga»</strong>, limita el consumo excesivo y establece subsidios para actividades respetuosas con el entorno?"
      ],
      question: "Seleccione el principio correcto:",
      options: [
        { key: "a", text: "Principio de justicia.", why: "El principio de justicia trata la equidad intra e intergeneracional, inclusión y derechos laborales." },
        { key: "b", text: "Principio de bienestar.", why: "El principio de bienestar mide calidad de vida y empleos verdes." },
        { key: "c", text: "Principio de eficiencia y suficiencia." },
        { key: "d", text: "Principio de buena gobernanza.", why: "La buena gobernanza se refiere a transparencia, diálogo social y ausencia de conflictos de intereses." }
      ],
      correct: "c",
      feedback:
        "El Principio de eficiencia y suficiencia promueve una economía baja en carbono y circular, limita el consumo excesivo y aplica «quien contamina, paga»."
    },
    {
      id: 6,
      kind: "single",
      block: "b2",
      ref: "Ap. 2 · Principios verde",
      stem: [
        "¿Qué principio de la economía verde promueve la <strong>equidad dentro y entre generaciones</strong>, el empoderamiento femenino, la protección de grupos vulnerables y el apoyo a pymes y empresas sociales?"
      ],
      question: "Seleccione el principio correcto:",
      options: [
        { key: "a", text: "Principio de justicia." },
        { key: "b", text: "Principio de los límites del planeta.", why: "Se centra en respetar los umbrales ecológicos de la Tierra." },
        { key: "c", text: "Principio de eficiencia y suficiencia.", why: "Se enfoca en consumo responsable y baja huella de carbono." },
        { key: "d", text: "Principio de buena gobernanza.", why: "Se centra en las instituciones y la transparencia." }
      ],
      correct: "a",
      feedback:
        "El Principio de justicia busca equidad intra e intergeneracional, inclusión, defensa de derechos humanos y laborales y apoyo a pymes y empresas sociales."
    },
    {
      id: 7,
      kind: "single",
      block: "b2",
      ref: "Ap. 2 · Buena gobernanza",
      stem: [
        "En la economía verde, ¿qué exige el <strong>principio de buena gobernanza</strong>?"
      ],
      question: "Seleccione la respuesta correcta:",
      options: [
        { key: "a", text: "Instituciones integradas, responsables y resilientes, basadas en evidencia científica y económica, con transparencia, diálogo social, rendición de cuentas y ausencia de conflictos de intereses." },
        { key: "b", text: "Eliminar la participación pública para acelerar la toma de decisiones empresariales.", why: "Al contrario, exige participación pública y diálogo social." },
        { key: "c", text: "Sustituir todas las leyes ambientales por acuerdos privados secretos.", why: "Exige transparencia y rendición de cuentas." },
        { key: "d", text: "Fabricar productos con mezclas de materiales imposibles de separar.", why: "Eso contradice tanto la economía circular como el ecodiseño." }
      ],
      correct: "a",
      feedback:
        "La buena gobernanza garantiza decisiones basadas en evidencia científica y económica con transparencia, participación pública y rendición de cuentas."
    },
    {
      id: 8,
      kind: "single",
      block: "b3",
      ref: "Ap. 3.1 · Economía circular",
      stem: [
        "Dentro del principio de <strong>circulación de los productos y materiales</strong> en la economía circular, ¿qué papel ocupa el <strong>reciclaje</strong>?"
      ],
      question: "Seleccione la afirmación correcta según el tema:",
      options: [
        { key: "a", text: "Es la primera y única opción que debe aplicarse a cualquier producto.", why: "Antes conviene compartir, reutilizar, reparar, renovar o remanufacturar." },
        { key: "b", text: "Es el <strong>último recurso</strong>, aunque vital para evitar que los materiales acaben convertidos en residuos." },
        { key: "c", text: "Está prohibido en la economía circular porque siempre degrada el material.", why: "No está prohibido; es esencial como último recurso para cerrar el ciclo." },
        { key: "d", text: "Solo se aplica a la fase de extracción minera.", why: "Se aplica al final de la vida útil para reintroducir materias primas." }
      ],
      correct: "b",
      feedback:
        "Para conservar el máximo valor se prioriza mantener el producto en uso (reutilizar, reparar, renovar); el reciclaje es el último recurso, pero clave para evitar residuos."
    },
    {
      id: 9,
      kind: "single",
      block: "b3",
      ref: "Ap. 3.2 · Las 7R",
      stem: [
        "Un fabricante rediseña sus electrodomésticos para que sean <strong>desmontables</strong> y permitan sustituir fácilmente sus piezas, además de utilizar envases biodegradables."
      ],
      question: "¿Qué regla de las <strong>7R</strong> está aplicando principalmente?",
      options: [
        { key: "a", text: "<strong>Rediseñar</strong>" },
        { key: "b", text: "<strong>Recuperar</strong>", why: "Recuperar extrae piezas de productos que ya no sirven." },
        { key: "c", text: "<strong>Reciclar</strong>", why: "Reciclar transforma desechos en nuevas materias primas." },
        { key: "d", text: "<strong>Reutilizar</strong>", why: "Reutilizar es volver a usar un bien ya fabricado." }
      ],
      correct: "a",
      feedback:
        "Rediseñar consiste en fabricar productos aplicando ecodiseño y criterios ambientales desde su concepción (como hacerlos desmontables o usar envases reciclables/biodegradables)."
    },
    {
      id: 10,
      kind: "single",
      block: "b3",
      ref: "Ap. 3.2 · Las 7R",
      stem: [
        "En lugar de comprar un ordenador nuevo, un usuario sustituye únicamente la <strong>tarjeta gráfica, el microprocesador o el disco duro</strong> de su equipo antiguo para actualizarlo."
      ],
      question: "¿Qué regla de las <strong>7R</strong> ilustra exactamente ese ejemplo del temario?",
      options: [
        { key: "a", text: "<strong>Reducir</strong>", why: "Reducir disminuye el consumo de materiales/productos (ej. venta a granel o movilidad compartida)." },
        { key: "b", text: "<strong>Renovar</strong>" },
        { key: "c", text: "<strong>Reciclar</strong>", why: "Reciclar convierte desechos en materias primas." },
        { key: "d", text: "<strong>Recuperar</strong>", why: "Recuperar desmonta objetos inservibles para aprovechar sus piezas en nuevos procesos productivos." }
      ],
      correct: "b",
      feedback:
        "Renovar consiste en actualizar objetos antiguos o usados (como mejorar el hardware de un PC) para que vuelvan a cumplir su función original."
    },
    {
      id: 11,
      kind: "single",
      block: "b3",
      ref: "Ap. 3.2 · Las 7R",
      stem: [
        "Una empresa de muebles recoge muebles antiguos de sus clientes para <strong>desmontarlos y extraer sus piezas</strong>, incorporándolas en la fabricación de nuevos muebles."
      ],
      question: "¿A qué regla de las <strong>7R</strong> corresponde este ejemplo?",
      options: [
        { key: "a", text: "<strong>Reparar</strong>", why: "Reparar arregla un objeto estropeado para que vuelva a funcionar como estaba." },
        { key: "b", text: "<strong>Reducir</strong>", why: "Reducir consiste en consumir menos recursos/envases." },
        { key: "c", text: "<strong>Recuperar</strong>" },
        { key: "d", text: "<strong>Reutilizar</strong>", why: "Reutilizar vuelve a usar el objeto tal cual para el mismo fin u otro." }
      ],
      correct: "c",
      feedback:
        "Recuperar consiste en extraer piezas o componentes de productos que ya no sirven para incorporarlos a un nuevo proceso productivo."
    },
    {
      id: 12,
      kind: "single",
      block: "b3",
      ref: "Ap. 3.2 · Las 7R",
      stem: [
        "Ceder un teléfono móvil antiguo a un familiar que no necesita aplicaciones avanzadas o volver a usar bolsas de tela y botes de cristal combate la obsolescencia programada alargando la vida útil del bien."
      ],
      question: "¿Qué regla de las <strong>7R</strong> representa?",
      options: [
        { key: "a", text: "<strong>Reutilizar</strong>" },
        { key: "b", text: "<strong>Rediseñar</strong>", why: "Rediseñar se aplica antes de fabricar el producto." },
        { key: "c", text: "<strong>Reciclar</strong>", why: "Reciclar descompone/transforma el desecho en materia prima." },
        { key: "d", text: "<strong>Recuperar</strong>", why: "Recuperar desmonta un objeto inservible para sacar piezas." }
      ],
      correct: "a",
      feedback:
        "Reutilizar implica volver a dar uso a un bien (para el mismo fin u otro distinto) prolongando su vida útil."
    },
    {
      id: 13,
      kind: "single",
      block: "b3",
      ref: "Ap. 3.2 · Las 7R",
      stem: [
        "Promover la <strong>venta a granel sin envases</strong> o usar movilidad compartida en lugar de tener varios vehículos propios es un ejemplo práctico de:"
      ],
      question: "Seleccione la regla de las 7R correcta:",
      options: [
        { key: "a", text: "<strong>Reducir</strong>" },
        { key: "b", text: "<strong>Reparar</strong>", why: "Reparar arregla un objeto averiado." },
        { key: "c", text: "<strong>Renovar</strong>", why: "Renovar actualiza un equipo antiguo." },
        { key: "d", text: "<strong>Reciclar</strong>", why: "Reciclar actúa sobre el desecho ya generado; reducir evita generarlo." }
      ],
      correct: "a",
      feedback:
        "Reducir disminuye directamente la cantidad de productos, materiales, agua, energía y residuos generados."
    },
    {
      id: 14,
      kind: "single",
      block: "b4",
      ref: "Ap. 4.1 · Refurbishing",
      stem: [
        "Dentro de los modelos de negocio centrados en aumentar la vida útil de los productos, ¿a qué se dedican las empresas de <strong><em>refurbishing</em></strong>?"
      ],
      question: "Seleccione la respuesta correcta:",
      options: [
        { key: "a", text: "A comprar productos usados y renovarlos/reacondicionarlos para volver a venderlos (muy común en teléfonos móviles)." },
        { key: "b", text: "A triturar plástico oceánico para producir combustible fósil.", why: "Eso no es refurbishing." },
        { key: "c", text: "A alquilar ropa por suscripción mensual.", why: "El alquiler por suscripción es un ejemplo de servitización (como ECODICTA)." },
        { key: "d", text: "A organizar viajes en coche compartido entre particulares.", why: "Eso es economía colaborativa P2P (como BlaBlaCar)." }
      ],
      correct: "a",
      feedback:
        "Las empresas de refurbishing compran productos usados, los reacondicionan/renuevan con garantía y los vuelven a comercializar."
    },
    {
      id: 15,
      kind: "single",
      block: "b4",
      ref: "Ap. 4.1 · Alargascencia",
      stem: [
        "¿Qué es <strong>ALARGASCENCIA</strong> según el tema?"
      ],
      question: "Seleccione la opción correcta:",
      options: [
        { key: "a", text: "Una técnica industrial para acortar artificialmente la vida útil de los electrodomésticos.", why: "Eso sería la obsolescencia programada; Alargascencia lucha precisamente contra ella." },
        { key: "b", text: "Una iniciativa de <em>Amigos de la Tierra</em> con un directorio de establecimientos para reparar, alquilar, intercambiar y vender productos de segunda mano." },
        { key: "c", text: "Una norma internacional ISO sobre ecodiseño.", why: "La norma ISO de ecodiseño es la ISO 14006." },
        { key: "d", text: "Una marca catalana de pajitas comestibles.", why: "Esa empresa es SORBOS." }
      ],
      correct: "b",
      feedback:
        "ALARGASCENCIA (impulsada por Amigos de la Tierra) ofrece un directorio para encontrar comercios donde reparar, alquilar, intercambiar o comprar de segunda mano."
    },
    {
      id: 16,
      kind: "single",
      block: "b4",
      ref: "Ap. 4.2 · P2P",
      stem: [
        "Plataformas digitales como <strong>BlaBlaCar</strong>, <strong>Wallapop</strong> o <strong>Vinted</strong> facilitan el intercambio de bienes y servicios directamente entre individuos (<em>peer to peer</em>)."
      ],
      question: "¿Qué modelo de negocio circular ejemplifican?",
      options: [
        { key: "a", text: "Servitización empresarial.", why: "En la servitización una empresa mantiene la propiedad del bien y cobra por su uso." },
        { key: "b", text: "<strong>Economía colaborativa (P2P)</strong>." },
        { key: "c", text: "Suprarreciclaje (upcycling).", why: "El upcycling transforma desechos en productos de igual o mayor valor sin descomponer el material." },
        { key: "d", text: "Análisis gate to gate.", why: "Gate to gate es un tipo de ACV limitado a la fábrica." }
      ],
      correct: "b",
      feedback:
        "La economía colaborativa (P2P) conecta particulares mediante plataformas digitales para compartir o intercambiar recursos, reduciendo la fabricación de nuevos productos."
    },
    {
      id: 17,
      kind: "single",
      block: "b4",
      ref: "Ap. 4.3 · Servitización",
      stem: [
        "Un modelo de negocio ofrece al cliente <strong>pagar por un servicio de uso</strong> en lugar de comprar el bien; la empresa conserva la propiedad y asume mantenimiento, reparación y sustitución (por ejemplo, <strong>ECODICTA</strong> en Madrid con alquiler de ropa)."
      ],
      question: "¿Cómo se denomina este modelo?",
      options: [
        { key: "a", text: "<strong>Servitización</strong>" },
        { key: "b", text: "Economía lineal", why: "La economía lineal se basa en vender y desechar." },
        { key: "c", text: "Comercio de segunda mano P2P", why: "En P2P se transfieren bienes entre particulares; aquí la empresa conserva la propiedad." },
        { key: "d", text: "Cradle to gate", why: "Cradle to gate es un alcance del ACV." }
      ],
      correct: "a",
      feedback:
        "En la servitización se paga por el uso del servicio mientras la empresa mantiene la propiedad y garantiza su mantenimiento y posterior reutilización o reciclaje."
    },
    {
      id: 18,
      kind: "single",
      block: "b4",
      ref: "Ap. 4 · Materiales",
      stem: [
        "¿Qué empresa destacada en el tema fabrica <strong>embalajes biodegradables a partir de hongos y desechos vegetales</strong> para sustituir al plástico?"
      ],
      question: "Seleccione la empresa correcta:",
      options: [
        { key: "a", text: "<strong>ECOVATIVE</strong> (EE. UU.)" },
        { key: "b", text: "<strong>SORBOS</strong> (Cataluña)", why: "SORBOS fabrica las primeras pajitas comestibles y biodegradables." },
        { key: "c", text: "<strong>ECOALF</strong> (España)", why: "ECOALF hace moda sostenible con plásticos del océano, neumáticos reciclados y posos de café." },
        { key: "d", text: "<strong>ECODICTA</strong> (Madrid)", why: "ECODICTA es un servicio de alquiler de ropa (servitización)." }
      ],
      correct: "a",
      feedback:
        "ECOVATIVE (EE. UU.) produce embalajes biodegradables con hongos y residuos vegetales como alternativa al plástico."
    },
    {
      id: 19,
      kind: "single",
      block: "b4",
      ref: "Ap. 4 · Materiales",
      stem: [
        "¿Qué empresa española citada en el tema elabora moda sostenible a partir de <strong>plásticos del océano, neumáticos reciclados y posos de café</strong>?"
      ],
      question: "Seleccione la empresa correcta:",
      options: [
        { key: "a", text: "<strong>ECOALF</strong>" },
        { key: "b", text: "<strong>SORBOS</strong>", why: "SORBOS fabrica pajitas comestibles biodegradables." },
        { key: "c", text: "<strong>ECOVATIVE</strong>", why: "ECOVATIVE fabrica embalajes con hongos y desechos vegetales." },
        { key: "d", text: "<strong>BlaBlaCar</strong>", why: "BlaBlaCar es una plataforma de transporte compartido (P2P)." }
      ],
      correct: "a",
      feedback:
        "ECOALF (España) produce moda sostenible aprovechando plásticos marinos, neumáticos reciclados y posos de café."
    },
    {
      id: 20,
      kind: "single",
      block: "b4",
      ref: "Ap. 4 · Upcycling",
      stem: [
        "¿Qué diferencia al <strong>upcycling o suprarreciclaje</strong> frente al reciclaje convencional?"
      ],
      question: "Seleccione la respuesta correcta:",
      options: [
        { key: "a", text: "Transforma objetos o materiales desechados en productos de <strong>igual o mayor valor sin pasar por un proceso de descomposición</strong>, evitando degradar la calidad del material." },
        { key: "b", text: "Funde y destruye siempre el material para convertirlo en un producto de menor calidad.", why: "Eso sería downcycling o reciclaje degradativo, justo lo contrario del suprarreciclaje." },
        { key: "c", text: "Consiste únicamente en enviar los residuos a incineradoras energéticas.", why: "Incinerar no es suprarreciclaje." },
        { key: "d", text: "Es un término sinónimo de economía lineal.", why: "Es una estrategia creativa de economía circular." }
      ],
      correct: "a",
      feedback:
        "El upcycling (reciclaje creativo) crea productos de igual o mayor valor sin descomponer el material. Ejemplos en España: Tania Marcial, Enneges y Saint Paradis (Claudia Abadía)."
    },
    {
      id: 21,
      kind: "single",
      block: "b5",
      ref: "Ap. 5 · Beneficios",
      stem: [
        "Según la tabla de beneficios de la economía verde y circular, ¿cuál de los siguientes se clasifica como un <strong>beneficio social</strong>?"
      ],
      question: "Seleccione la opción correcta:",
      options: [
        { key: "a", text: "Erradicación de la pobreza y desigualdades (inclusión de colectivos marginados, salarios dignos) y mejora de la salud y calidad de vida." },
        { key: "b", text: "Innovación tecnológica y competitividad empresarial.", why: "Está clasificado dentro de los beneficios económicos." },
        { key: "c", text: "Conservación de la biodiversidad y mitigación del cambio climático.", why: "Son beneficios ambientales." },
        { key: "d", text: "Ahorro de costes en materias primas para las fábricas.", why: "Es un beneficio económico." }
      ],
      correct: "a",
      feedback:
        "Los beneficios sociales engloban la erradicación de pobreza/desigualdades (salarios dignos e inclusión) y la mejora en salud y calidad de vida."
    },
    {
      id: 22,
      kind: "single",
      block: "b6",
      ref: "Ap. 6.1 · Etapas ACV",
      stem: [
        "El <strong>Análisis del Ciclo de Vida (ACV)</strong> divide la vida de un producto en 5 etapas."
      ],
      question: "¿Cuál es el orden cronológico correcto de las 5 etapas del ciclo de vida?",
      options: [
        { key: "a", text: "Obtención de materias primas → Producción → Distribución → Uso y mantenimiento → Final de vida útil." },
        { key: "b", text: "Producción → Obtención de materias primas → Final de vida útil → Distribución → Uso.", why: "La obtención de materias primas siempre precede a la producción y el final de vida útil va al final." },
        { key: "c", text: "Distribución → Producción → Uso → Obtención de materias primas → Desecho.", why: "No puede distribuirse antes de producirse ni obtener materias primas tras el uso." },
        { key: "d", text: "Inventario → Impacto → Distribución → Uso → Reciclaje.", why: "Inventario e impacto son fases metodológicas del ACV, no etapas físicas del producto." }
      ],
      correct: "a",
      feedback:
        "Las 5 etapas del ciclo de vida son: 1) Obtención de materias primas, 2) Producción, 3) Distribución, 4) Uso y mantenimiento y 5) Final de vida útil."
    },
    {
      id: 23,
      kind: "single",
      block: "b6",
      ref: "Ap. 6.2 · Tipos ACV",
      stem: [
        "Una empresa analiza únicamente lo que ocurre <strong>dentro de su fábrica</strong>, desde que llegan las materias primas hasta el final de la fabricación, ignorando el transporte previo, el uso y los residuos finales."
      ],
      question: "¿Qué tipo de ACV está aplicando y cómo lo valora el tema?",
      options: [
        { key: "a", text: "<strong>De puerta a puerta (<em>Gate to gate</em>)</strong>; el tema señala que es un análisis insuficiente." },
        { key: "b", text: "<strong>De la cuna a la cuna (<em>Cradle to cradle</em>)</strong>; es el análisis más completo.", why: "Cradle to cradle abarca todo el ciclo circular desde la extracción hasta la recuperación/reciclaje." },
        { key: "c", text: "<strong>De la cuna a la tumba (<em>Cradle to grave</em>)</strong>.", why: "Cradle to grave incluye desde la extracción hasta el final de vida útil." },
        { key: "d", text: "<strong>De la cuna a la puerta (<em>Cradle to gate</em>)</strong>.", why: "Cradle to gate incluye también la extracción de materias primas previa a la fábrica." }
      ],
      correct: "a",
      feedback:
        "El análisis Gate to gate (puerta a puerta) solo examina el interior de la fábrica y resulta insuficiente para evaluar el impacto real."
    },
    {
      id: 24,
      kind: "single",
      block: "b6",
      ref: "Ap. 6.2 · Tipos ACV",
      stem: [
        "¿Qué tipo de Análisis del Ciclo de Vida (ACV) está basado en la <strong>economía circular</strong>, abarcando desde la extracción hasta que los materiales se recuperan o reciclan y vuelven al proceso productivo?"
      ],
      question: "Seleccione el tipo de ACV correcto:",
      options: [
        { key: "a", text: "De puerta a puerta (<em>Gate to gate</em>).", why: "Solo cubre el proceso interno de la fábrica." },
        { key: "b", text: "De la cuna a la puerta (<em>Cradle to gate</em>).", why: "Se detiene al terminar la fabricación." },
        { key: "c", text: "De la cuna a la tumba (<em>Cradle to grave</em>).", why: "Termina en el final de la vida útil/desecho." },
        { key: "d", text: "<strong>De la cuna a la cuna (<em>Cradle to cradle</em>)</strong>." }
      ],
      correct: "d",
      feedback:
        "Cradle to cradle (de la cuna a la cuna) refleja el enfoque circular al reincorporar los materiales recuperados o reciclados a un nuevo proceso productivo."
    },
    {
      id: 25,
      kind: "single",
      block: "b6",
      ref: "Ap. 6.3 · Fases ACV",
      stem: [
        "La metodología del Análisis del Ciclo de Vida (ACV) se ejecuta siguiendo <strong>4 fases secuenciales</strong>."
      ],
      question: "¿Cuál es la secuencia correcta de las 4 fases metodológicas del ACV?",
      options: [
        { key: "a", text: "Fase 1: Definición de objetivos y alcance → Fase 2: Análisis del inventario → Fase 3: Evaluación del impacto → Fase 4: Interpretación de resultados." },
        { key: "b", text: "Fase 1: Evaluación del impacto → Fase 2: Objetivos → Fase 3: Interpretación → Fase 4: Inventario.", why: "Antes de evaluar impactos hay que definir objetivos/alcance y recopilar el inventario." },
        { key: "c", text: "Fase 1: Extracción → Fase 2: Producción → Fase 3: Distribución → Fase 4: Desecho.", why: "Esas son etapas de la economía lineal, no las fases metodológicas del ACV." },
        { key: "d", text: "Fase 1: Análisis del inventario → Fase 2: Definición de objetivos → Fase 3: Interpretación → Fase 4: Evaluación del impacto.", why: "Primero se definen objetivos y alcance, y la interpretación es la última fase." }
      ],
      correct: "a",
      feedback:
        "Las 4 fases metodológicas del ACV son: 1) Definición de objetivos y alcance, 2) Análisis del inventario, 3) Evaluación del impacto y 4) Interpretación de resultados."
    },
    {
      id: 26,
      kind: "single",
      block: "b7",
      ref: "Ap. 7 · ISO 14006",
      stem: [
        "¿Qué norma internacional define el <strong>ecodiseño</strong> (o diseño verde) como un enfoque que integra aspectos ambientales en el diseño y desarrollo del producto para reducir sus impactos adversos a lo largo de todo su ciclo de vida?"
      ],
      question: "Seleccione la norma correcta:",
      options: [
        { key: "a", text: "<strong>ISO 14006</strong>" },
        { key: "b", text: "ISO 9001", why: "ISO 9001 es la norma de gestión de calidad, no la norma específica de ecodiseño citada en el tema." },
        { key: "c", text: "ISO 27001", why: "ISO 27001 trata de seguridad de la información." },
        { key: "d", text: "ODS 12", why: "El ODS 12 es un Objetivo de Desarrollo Sostenible de la ONU, no una norma ISO." }
      ],
      correct: "a",
      feedback:
        "La norma ISO 14006 establece las directrices para incorporar el ecodiseño dentro de la gestión ambiental del desarrollo de productos."
    },
    {
      id: 27,
      kind: "single",
      block: "b7",
      ref: "Ap. 7.1 · Principios ecodiseño",
      stem: [
        "El apartado 7.1 enumera los <strong>5 principios del ecodiseño</strong>."
      ],
      question: "¿Cuál de estas prácticas se corresponde con un principio del ecodiseño?",
      options: [
        { key: "a", text: "Utilización de un <strong>solo material</strong> (monomaterial) y de materiales biodegradables, junto con diseño modular y desmontable." },
        { key: "b", text: "Mezclar el mayor número posible de plásticos y textiles distintos pegados de forma irreversible.", why: "Precisamente el tema advierte que las mezclas difíciles de separar impiden la circulación futura." },
        { key: "c", text: "Diseñar productos con vida útil mínima para acelerar su sustitución.", why: "El ecodiseño promueve la durabilidad del producto." },
        { key: "d", text: "Aumentar el volumen de los embalajes para que el producto parezca más grande.", why: "El ecodiseño minimiza embalajes y optimiza espacio y peso." }
      ],
      correct: "a",
      feedback:
        "Usar un solo material y diseño modular/desmontable facilita tanto la reparación como el reciclaje posterior."
    },
    {
      id: 28,
      kind: "single",
      block: "b7",
      ref: "Ap. 7.2 · Ecodiseño fases",
      stem: [
        "Optimizar el <strong>espacio y peso</strong> del producto para reducir el consumo energético en transporte, minimizar embalajes usando materiales reciclables, maximizar la eficiencia logística y aplicar <strong>marketing ecológico</strong> corresponde a la aplicación del ecodiseño en la fase de:"
      ],
      question: "Seleccione la fase correcta:",
      options: [
        { key: "a", text: "Fase de obtención de materias primas.", why: "Ahí se analiza toxicidad, biodegradabilidad y distancia de origen." },
        { key: "b", text: "Fase de comercialización y distribución." },
        { key: "c", text: "Fase de uso y consumo.", why: "En uso y consumo se minimiza agua/energía de uso y se facilita la reparación." },
        { key: "d", text: "Fase posterior al uso.", why: "La fase posterior al uso facilita reutilización, recuperación y reciclaje." }
      ],
      correct: "b",
      feedback:
        "La optimización de peso/volumen para el transporte, reducción de embalajes, eficiencia logística y marketing ecológico se aplican en la fase de comercialización y distribución."
    },
    {
      id: 29,
      kind: "single",
      block: "b7",
      ref: "Ap. 7.2 · Ecodiseño fases",
      stem: [
        "En el ecodiseño aplicado a la <strong>fase de obtención de materias primas</strong>, ¿por qué se busca reducir la distancia de transporte de los materiales?"
      ],
      question: "Seleccione el motivo indicado en el temario:",
      options: [
        { key: "a", text: "Para reducir las emisiones de <strong>gases de efecto invernadero (GEI)</strong>." },
        { key: "b", text: "Para evitar tener que realizar un Análisis del Ciclo de Vida.", why: "El ACV sigue siendo necesario." },
        { key: "c", text: "Para impedir que los proveedores cumplan condiciones laborales dignas.", why: "Al contrario, esta fase exige condiciones laborales dignas." },
        { key: "d", text: "Para poder utilizar materiales más tóxicos.", why: "Se analiza precisamente la toxicidad para evitar materiales dañinos." }
      ],
      correct: "a",
      feedback:
        "En la obtención de materias primas se analiza toxicidad, durabilidad, biodegradabilidad y reparabilidad, se exigen condiciones laborales dignas y se acorta el transporte para bajar emisiones de GEI."
    },
    {
      id: 30,
      kind: "single",
      block: "b4",
      ref: "Ap. 4 · Ejemplos España",
      stem: [
        "En la sección de nuevos modelos de negocio se mencionan tres marcas españolas dedicadas al <strong>upcycling o suprarreciclaje textil</strong> a partir de excedentes y materiales en desuso."
      ],
      question: "¿Cuáles son esas marcas?",
      options: [
        { key: "a", text: "<strong>Tania Marcial</strong>, <strong>Enneges</strong> y <strong>Saint Paradis</strong> (Claudia Abadía)." },
        { key: "b", text: "BlaBlaCar, Wallapop y Vinted.", why: "Son plataformas de economía colaborativa P2P." },
        { key: "c", text: "ECOVATIVE, SORBOS y ALARGASCENCIA.", why: "Son embalajes con hongos, pajitas comestibles y directorio de reparación/segunda mano." },
        { key: "d", text: "PNUMA, ISO 14006 y ODS 12.", why: "Son un organismo de la ONU, una norma y un objetivo de desarrollo sostenible." }
      ],
      correct: "a",
      feedback:
        "Tania Marcial, Enneges y Saint Paradis (de Claudia Abadía) son ejemplos de suprarreciclaje textil en España."
    },

    /* ===================== VERDADERO / FALSO (31–40) ===================== */
    {
      id: 31,
      kind: "tf",
      block: "b1",
      ref: "Ap. 1 · ODS 12",
      stem: [
        "Entre las metas del ODS 12 figura reducir a la mitad el desperdicio mundial de alimentos y fomentar compras públicas sostenibles por parte de las Administraciones."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. Ambas están recogidas expresamente entre las 11 metas del ODS 12 (Producción y consumo responsables)."
    },
    {
      id: 32,
      kind: "tf",
      block: "b2",
      ref: "Ap. 2 · Economía verde",
      stem: [
        "Según el principio de bienestar de la economía verde, el único indicador válido para medir el éxito económico es el Producto Interior Bruto (PIB)."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: false,
      feedback:
        "Falso. El principio de bienestar recalca que la prosperidad NO se mide solo con el PIB, sino también por la calidad de vida (salud, seguridad, educación y calidad medioambiental)."
    },
    {
      id: 33,
      kind: "tf",
      block: "b3",
      ref: "Ap. 3.1 · Economía circular",
      stem: [
        "En economía circular conviene evitar mezclas textiles difíciles de separar porque dificultan la circulación futura de los materiales."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. Diseñar pensando en la circulación futura (como evitar mezclas textiles difíciles de separar) es esencial para mantener los materiales en uso."
    },
    {
      id: 34,
      kind: "tf",
      block: "b3",
      ref: "Ap. 3.2 · Las 7R",
      stem: [
        "Cambiar únicamente la pieza averiada de una máquina para que vuelva a funcionar corresponde a la regla <strong>Reparar</strong> de las 7R."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. Reparar consiste en realizar los cambios necesarios en un objeto estropeado para que vuelva a funcionar antes de tirarlo."
    },
    {
      id: 35,
      kind: "tf",
      block: "b4",
      ref: "Ap. 4.3 · Servitización",
      stem: [
        "En el modelo de <strong>servitización</strong>, el consumidor compra y se queda con la propiedad definitiva del producto, haciéndose cargo él mismo de las reparaciones."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: false,
      feedback:
        "Falso. En la servitización el cliente paga por el uso y es la empresa quien conserva la propiedad y asume el mantenimiento, reparación y sustitución."
    },
    {
      id: 36,
      kind: "tf",
      block: "b4",
      ref: "Ap. 4 · Materiales",
      stem: [
        "<strong>SORBOS</strong> (Cataluña) es la empresa creadora de las primeras pajitas comestibles y biodegradables del mundo."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. SORBOS (Cataluña) creó las primeras pajitas comestibles y biodegradables."
    },
    {
      id: 37,
      kind: "tf",
      block: "b4",
      ref: "Ap. 4 · Upcycling",
      stem: [
        "El suprarreciclaje (<em>upcycling</em>) exige descomponer químicamente el material desechado, degradando su calidad original."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: false,
      feedback:
        "Falso. Al contrario: el upcycling transforma objetos en productos de igual o mayor valor SIN pasar por un proceso de descomposición que degrade el material."
    },
    {
      id: 38,
      kind: "tf",
      block: "b6",
      ref: "Ap. 6.2 · ACV",
      stem: [
        "El análisis ACV <strong>de la cuna a la puerta (<em>Cradle to gate</em>)</strong> abarca desde la extracción de materias primas hasta el final del proceso productivo."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. Cradle to gate cubre extracción y producción hasta la salida de fábrica (sin incluir distribución, uso ni fin de vida)."
    },
    {
      id: 39,
      kind: "tf",
      block: "b6",
      ref: "Ap. 6.2 · ACV",
      stem: [
        "El análisis ACV <strong>de puerta a puerta (<em>Gate to gate</em>)</strong> es el más completo de todos porque analiza el ciclo de vida entero del producto."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: false,
      feedback:
        "Falso. Gate to gate solo analiza el interior de la fábrica y el tema lo califica explícitamente como un análisis insuficiente."
    },
    {
      id: 40,
      kind: "tf",
      block: "b7",
      ref: "Ap. 7 · Ecodiseño",
      stem: [
        "La norma <strong>ISO 14006</strong> define el ecodiseño e incluye principios como la durabilidad, el diseño modular y desmontable y el empleo de energías renovables."
      ],
      question: "¿Esta afirmación es Verdadera o Falsa?",
      correct: true,
      feedback:
        "Verdadero. ISO 14006 define el ecodiseño y estos son principios clave del apartado 7.1."
    },

    /* ===================== RESPUESTA MÚLTIPLE (41–46) ===================== */
    {
      id: 41,
      kind: "multi",
      block: "b2",
      ref: "Ap. 2 · Principios verde",
      stem: [
        "¿Cuáles de los siguientes forman parte de los <strong>5 principios de la economía verde</strong> del tema?"
      ],
      question: "Marca todas las opciones correctas:",
      options: [
        { key: "a", text: "Principio de bienestar y Principio de justicia." },
        { key: "b", text: "Principio de los límites del planeta." },
        { key: "c", text: "Principio de eficiencia y suficiencia, y Principio de buena gobernanza." },
        { key: "d", text: "Principio de obsolescencia programada obligatoria." }
      ],
      correct: ["a", "b", "c"],
      feedback:
        "Los 5 principios de la economía verde son: Bienestar, Justicia, Límites del planeta, Eficiencia y suficiencia, y Buena gobernanza."
    },
    {
      id: 42,
      kind: "multi",
      block: "b3",
      ref: "Ap. 3.1 · Economía circular",
      stem: [
        "¿Cuáles son los <strong>3 principios fundamentales de la economía circular</strong> explicados en el apartado 3.1?"
      ],
      question: "Marca las 3 respuestas correctas:",
      options: [
        { key: "a", text: "Eliminación de los residuos y la contaminación." },
        { key: "b", text: "Circulación de los productos y materiales." },
        { key: "c", text: "Regeneración de la naturaleza." },
        { key: "d", text: "Extracción ilimitada de materias primas vírgenes." }
      ],
      correct: ["a", "b", "c"],
      feedback:
        "La economía circular se apoya en tres pilares: eliminar residuos/contaminación, mantener circulando productos y materiales, y regenerar la naturaleza."
    },
    {
      id: 43,
      kind: "multi",
      block: "b4",
      ref: "Ap. 4.1 · Vida útil",
      stem: [
        "¿Qué iniciativas o modelos aparecen en el apartado <strong>4.1. Aumento de la vida útil de los productos</strong>?"
      ],
      question: "Marca todas las correctas:",
      options: [
        { key: "a", text: "Talleres de reparación." },
        { key: "b", text: "Empresas de <em>refurbishing</em> (reacondicionamiento)." },
        { key: "c", text: "Comercio de segunda mano y la iniciativa <strong>ALARGASCENCIA</strong>." },
        { key: "d", text: "Incineración rápida de dispositivos usados." }
      ],
      correct: ["a", "b", "c"],
      feedback:
        "Talleres de reparación, refurbishing, comercio de segunda mano y ALARGASCENCIA (Amigos de la Tierra) alargan la vida útil de los productos."
    },
    {
      id: 44,
      kind: "multi",
      block: "b5",
      ref: "Ap. 5 · Beneficios ambientales",
      stem: [
        "¿Cuáles de los siguientes son <strong>beneficios ambientales</strong> directos de la economía verde y circular?"
      ],
      question: "Marca todos los beneficios ambientales:",
      options: [
        { key: "a", text: "Conservación de recursos naturales y minimización de residuos." },
        { key: "b", text: "Disminución de la contaminación en suelo, agua y aire." },
        { key: "c", text: "Conservación de la biodiversidad y mitigación del cambio climático." },
        { key: "d", text: "Aumento de las emisiones de gases de efecto invernadero." }
      ],
      correct: ["a", "b", "c"],
      feedback:
        "La economía verde y circular conserva recursos y biodiversidad, reduce residuos y contaminación, y mitiga el cambio climático bajando emisiones de GEI."
    },
    {
      id: 45,
      kind: "multi",
      block: "b5",
      ref: "Ap. 5 · Beneficios económicos",
      stem: [
        "¿Cuáles de los siguientes pertenecen a los <strong>beneficios económicos</strong> de la economía verde y circular?"
      ],
      question: "Marca todas las opciones correctas:",
      options: [
        { key: "a", text: "Generación de empleo en gestión de residuos, renovables y ecodiseño." },
        { key: "b", text: "Innovación y competitividad empresarial." },
        { key: "c", text: "Eficiencia, ahorro económico y nuevos modelos de negocio." },
        { key: "d", text: "Aumento del desperdicio de agua y energía." }
      ],
      correct: ["a", "b", "c"],
      feedback:
        "Los 4 beneficios económicos del tema son: generación de empleo, innovación y competitividad, eficiencia y ahorro económico, y nuevos modelos de negocio."
    },
    {
      id: 46,
      kind: "multi",
      block: "b7",
      ref: "Ap. 7.1 · Ecodiseño",
      stem: [
        "¿Cuáles de los siguientes son <strong>principios del ecodiseño</strong> según el apartado 7.1?"
      ],
      question: "Marca todas las opciones correctas:",
      options: [
        { key: "a", text: "Diseño orientado al ciclo de vida y a la economía circular." },
        { key: "b", text: "Eficiencia en el uso de recursos y empleo de energías renovables." },
        { key: "c", text: "Durabilidad del producto y diseño modular y desmontable." },
        { key: "d", text: "Utilización de un solo material y de materiales biodegradables." }
      ],
      correct: ["a", "b", "c", "d"],
      feedback:
        "Las cuatro opciones recogen de forma íntegra los cinco principios del ecodiseño."
    },

    /* ===================== EMPAREJAMIENTO (47–52) ===================== */
    {
      id: 47,
      kind: "match",
      block: "b3",
      ref: "Ap. 3.2 · Las 7R (I)",
      stem: [
        "Empareja estas 4 reglas de las <strong>7R</strong> con su ejemplo práctico del temario:"
      ],
      question: "Relaciona cada regla con su ejemplo:",
      pairs: [
        { id: "p1", left: "<strong>Rediseñar</strong>", right: "Productos desmontables para sustituir piezas o envases biodegradables" },
        { id: "p2", left: "<strong>Reducir</strong>", right: "Movilidad compartida o venta a granel sin envases" },
        { id: "p3", left: "<strong>Reutilizar</strong>", right: "Ceder un móvil antiguo a un familiar o usar botes de cristal" },
        { id: "p4", left: "<strong>Reparar</strong>", right: "Cambiar únicamente la pieza averiada de una máquina" }
      ],
      feedback:
        "Las primeras cuatro R actúan sobre diseño, consumo menor, segundo uso y arreglo de averías."
    },
    {
      id: 48,
      kind: "match",
      block: "b3",
      ref: "Ap. 3.2 · Las 7R (II)",
      stem: [
        "Empareja estas reglas de las <strong>7R</strong> con su definición exacta:"
      ],
      question: "Relaciona cada regla con su definición:",
      pairs: [
        { id: "p1", left: "<strong>Renovar</strong>", right: "Actualizar objetos antiguos (p. ej. gráfica o disco duro de un PC) para que vuelvan a cumplir su función" },
        { id: "p2", left: "<strong>Recuperar</strong>", right: "Extraer piezas de productos que ya no sirven para un nuevo proceso productivo" },
        { id: "p3", left: "<strong>Reciclar</strong>", right: "Transformar desechos (plásticos, vidrio, cartón) en materias primas para nuevos productos" },
        { id: "p4", left: "<strong>Reutilizar</strong>", right: "Volver a usar bienes para el mismo fin u otro distinto alargando su vida útil" }
      ],
      feedback:
        "Distinguir bien entre Reutilizar, Renovar, Recuperar y Reciclar es clave en el examen de la UT4."
    },
    {
      id: 49,
      kind: "match",
      block: "b4",
      ref: "Ap. 4 · Empresas ejemplo",
      stem: [
        "Empareja cada empresa o iniciativa del apartado 4 con su actividad circular:"
      ],
      question: "Relaciona cada ejemplo con lo que hace:",
      pairs: [
        { id: "p1", left: "<strong>ECOVATIVE</strong>", right: "Embalajes biodegradables con hongos y desechos vegetales (EE. UU.)" },
        { id: "p2", left: "<strong>SORBOS</strong>", right: "Primeras pajitas comestibles y biodegradables (Cataluña)" },
        { id: "p3", left: "<strong>ECOALF</strong>", right: "Moda sostenible con plásticos del océano, neumáticos y posos de café" },
        { id: "p4", left: "<strong>ECODICTA</strong>", right: "Servitización: alquiler de ropa de moda sostenible en Madrid" }
      ],
      feedback:
        "Estos cuatro casos reales muestran estrategias de biomateriales, reciclaje avanzado y servitización."
    },
    {
      id: 50,
      kind: "match",
      block: "b4",
      ref: "Ap. 4 · Modelos negocio",
      stem: [
        "Empareja cada modelo de negocio circular con su descripción:"
      ],
      question: "Relaciona cada modelo con su definición:",
      pairs: [
        { id: "p1", left: "<strong>Refurbishing</strong>", right: "Comprar productos usados y reacondicionarlos para revenderlos" },
        { id: "p2", left: "<strong>Economía colaborativa (P2P)</strong>", right: "Intercambio entre particulares vía plataformas digitales (BlaBlaCar, Wallapop, Vinted)" },
        { id: "p3", left: "<strong>Servitización</strong>", right: "Pago por uso mientras la empresa conserva la propiedad y el mantenimiento" },
        { id: "p4", left: "<strong>Upcycling / Suprarreciclaje</strong>", right: "Transformar desechos en productos de igual o mayor valor sin descomposición" }
      ],
      feedback:
        "Cada estrategia circular aporta una vía distinta para conservar el valor y evitar residuos."
    },
    {
      id: 51,
      kind: "match",
      block: "b6",
      ref: "Ap. 6.2 · Tipos ACV",
      stem: [
        "Empareja cada tipo de <strong>Análisis del Ciclo de Vida (ACV)</strong> con su alcance:"
      ],
      question: "Relaciona cada tipo de ACV con su alcance:",
      pairs: [
        { id: "p1", left: "<strong>Gate to gate</strong> (puerta a puerta)", right: "Solo analiza el interior de la fábrica; es insuficiente" },
        { id: "p2", left: "<strong>Cradle to gate</strong> (cuna a puerta)", right: "Desde la extracción de materiales hasta el final de la fabricación" },
        { id: "p3", left: "<strong>Cradle to grave</strong> (cuna a tumba)", right: "Ciclo completo desde la extracción hasta el final de la vida útil" },
        { id: "p4", left: "<strong>Cradle to cradle</strong> (cuna a cuna)", right: "Enfoque circular: al final de vida útil los materiales se recuperan/reciclan y vuelven a producción" }
      ],
      feedback:
        "Los 4 alcances del ACV van de menor a mayor cobertura, culminando en Cradle to cradle."
    },
    {
      id: 52,
      kind: "match",
      block: "b2",
      ref: "Ap. 2 · Principios verde",
      stem: [
        "Empareja cada principio de la <strong>economía verde</strong> con su idea central:"
      ],
      question: "Relaciona cada principio con su enfoque:",
      pairs: [
        { id: "p1", left: "<strong>Bienestar</strong>", right: "No se mide solo con el PIB; calidad de vida y empleos verdes decentes" },
        { id: "p2", left: "<strong>Justicia</strong>", right: "Equidad intra e intergeneracional, inclusión, derechos laborales y apoyo a pymes" },
        { id: "p3", left: "<strong>Límites del planeta</strong>", right: "Respeta umbrales de habitabilidad (clima, agua, deforestación, biodiversidad)" },
        { id: "p4", left: "<strong>Eficiencia y suficiencia</strong>", right: "Baja en carbono, limita consumo excesivo y aplica «quien contamina, paga»" }
      ],
      feedback:
        "Estos cuatro principios, junto a la Buena gobernanza, estructuran la economía verde del PNUMA."
    },

    /* ===================== COMPLETAR CONCEPTO / CLOZE (53–60) ===================== */
    {
      id: 53,
      kind: "fill",
      block: "b1",
      ref: "Ap. 1 · ODS 12",
      stem: [
        "¿Qué número de <strong>ODS</strong> corresponde a <em>«Producción y consumo responsables»</em>?"
      ],
      question: "Escribe el número (o ODS + número):",
      accepted: ["12", "ODS 12", "ODS12"],
      displayAnswer: "ODS 12",
      placeholder: "Ej.: 12 o ODS 12",
      hint: "Está justo en el apartado 1 del tema.",
      feedback:
        "El ODS 12 es el Objetivo de Desarrollo Sostenible dedicado a garantizar modalidades de consumo y producción sostenibles."
    },
    {
      id: 54,
      kind: "fill",
      block: "b2",
      ref: "Ap. 2 · PNUMA",
      stem: [
        "¿Cuáles son las siglas en español del <strong>Programa de la ONU para el Medio Ambiente</strong> que define la economía verde en el tema?"
      ],
      question: "Escribe las siglas:",
      accepted: ["PNUMA"],
      displayAnswer: "PNUMA",
      placeholder: "5 letras en mayúsculas...",
      hint: "Programa de las Naciones Unidas para el Medio Ambiente.",
      feedback:
        "PNUMA son las siglas en español del Programa de las Naciones Unidas para el Medio Ambiente."
    },
    {
      id: 55,
      kind: "fill",
      block: "b4",
      ref: "Ap. 4.3 · Servitización",
      stem: [
        "¿Cómo se llama el modelo de negocio circular en el que el cliente paga por un servicio de uso mientras la empresa conserva la propiedad y asume mantenimiento y reparación?"
      ],
      question: "Escribe el término exacto:",
      accepted: ["servitización", "servitizacion"],
      displayAnswer: "Servitización",
      placeholder: "Una sola palabra...",
      hint: "Deriva de «servicio» (ejemplo: ECODICTA).",
      feedback:
        "La servitización sustituye la compra del bien por el pago por uso del servicio."
    },
    {
      id: 56,
      kind: "fill",
      block: "b4",
      ref: "Ap. 4 · Upcycling",
      stem: [
        "¿Qué término en inglés (o su equivalente en español) designa el reciclaje creativo que transforma materiales desechados en productos de igual o mayor valor sin descomponerlos?"
      ],
      question: "Escribe el término:",
      accepted: ["upcycling", "suprarreciclaje"],
      displayAnswer: "Upcycling (o Suprarreciclaje)",
      placeholder: "Upcycling o Suprarreciclaje",
      hint: "Empieza por up... en inglés o supra... en español.",
      feedback:
        "Upcycling o suprarreciclaje transforma residuos en productos de igual o mayor valor sin degradar el material."
    },
    {
      id: 57,
      kind: "fill",
      block: "b4",
      ref: "Ap. 4.1 · Alargascencia",
      stem: [
        "¿Cómo se llama la iniciativa de <em>Amigos de la Tierra</em> que ofrece un directorio de establecimientos para reparar, alquilar, intercambiar y vender productos de segunda mano?"
      ],
      question: "Escribe el nombre de la iniciativa:",
      accepted: ["ALARGASCENCIA", "alargascencia"],
      displayAnswer: "ALARGASCENCIA",
      placeholder: "Juego de palabras opuesto a obsolescencia...",
      hint: "Contrario a obsolescencia, relacionado con «alargar».",
      feedback:
        "ALARGASCENCIA es la iniciativa de Amigos de la Tierra para alargar la vida útil de los productos."
    },
    {
      id: 58,
      kind: "fill",
      block: "b6",
      ref: "Ap. 6.2 · ACV",
      stem: [
        "Escribe el nombre en inglés del tipo de ACV basado en la economía circular («de la cuna a la cuna»):"
      ],
      question: "Expresión en inglés:",
      accepted: ["cradle to cradle", "de la cuna a la cuna"],
      displayAnswer: "Cradle to cradle",
      placeholder: "Tres palabras en inglés...",
      hint: "Cradle = cuna.",
      feedback:
        "Cradle to cradle (de la cuna a la cuna) reincorpora los materiales recuperados o reciclados al proceso productivo."
    },
    {
      id: 59,
      kind: "fill",
      block: "b7",
      ref: "Ap. 7 · ISO 14006",
      stem: [
        "¿Qué número de norma <strong>ISO</strong> define el ecodiseño en el apartado 7?"
      ],
      question: "Escribe la norma (ej. ISO XXXXX):",
      accepted: ["ISO 14006", "14006", "ISO14006"],
      displayAnswer: "ISO 14006",
      placeholder: "ISO ...",
      hint: "Pertenece a la familia ambiental 14000 (termina en 6).",
      feedback:
        "La norma ISO 14006 define el ecodiseño o diseño verde orientado a reducir impactos en todo el ciclo de vida."
    },
    {
      id: 60,
      kind: "fill",
      block: "b6",
      ref: "Ap. 6 · ACV",
      stem: [
        "¿Cuáles son las siglas en español de la metodología que analiza y evalúa los impactos ambientales de un proceso, producto o servicio en todas sus etapas?"
      ],
      question: "Escribe las 3 siglas:",
      accepted: ["ACV"],
      displayAnswer: "ACV",
      placeholder: "3 letras...",
      hint: "Análisis del Ciclo de Vida.",
      feedback:
        "ACV son las siglas de Análisis del Ciclo de Vida."
    }
  ];

  window.initQuiz = window.createMoodleQuiz({
    title: "Repaso tipo test · UT4: Economía verde y circular",
    subtitle:
      "Banco rotativo de 60 preguntas en 5 tipos distintos (opción única, Verdadero/Falso, respuesta múltiple, emparejamiento y completar términos) con 6 formas de examen. Cada intento trae 10 preguntas y los fallos NO restan.",
    storageKey: "sost_ut04_moodle_bank_v1",
    examSize: 10,
    quickSize: 5,
    penalty: 0,
    strictExamFormat: false,
    typeField: "kind",
    blocks: [
      { id: "all", label: "Todo el tema (UT4 completo)" },
      { id: "b1", label: "1. Economía lineal y ODS 12" },
      { id: "b2", label: "2. Economía verde (PNUMA)" },
      { id: "b3", label: "3. Economía circular y las 7R" },
      { id: "b4", label: "4. Nuevos modelos de negocio y empresas" },
      { id: "b5", label: "5. Beneficios verde y circular" },
      { id: "b6", label: "6. Análisis del Ciclo de Vida (ACV)" },
      { id: "b7", label: "7. Ecodiseño (ISO 14006)" }
    ],
    typeFilters: [
      { id: "all", label: "Todos los tipos mezclados (5 tipos)" },
      { id: "single", label: "Opción única (a/b/c/d)" },
      { id: "tf", label: "Verdadero / Falso" },
      { id: "multi", label: "Respuesta múltiple (checkboxes)" },
      { id: "match", label: "Emparejamiento (desplegables)" },
      { id: "fill", label: "Completar término (Cloze)" }
    ],
    questions: QUESTIONS
  });
})();
