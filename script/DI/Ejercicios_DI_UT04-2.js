// =========================================================================
// 1. BASE DE DATOS COMPLETA DE EJERCICIOS DI - UT 04 (JASPERSOFT STUDIO)
//    Actividades 01, 02 y 03 (UNIDAD04.rar + Enunciados PDF)
// =========================================================================
const FILES_DATA = [
    {
        "exercise":  "DavidEscuderoCoca_EJ01",
        "summary":  "Cómo crear desde cero CatalogoGaming_David.jrxml conectado a MySQL (tienda_gaming.videojuegos) con cabecera, tabla formateada y paginación.",
        "id":  "act-01-guia",
        "filename":  "Guía paso a paso — Catálogo de juegos",
        "type":  "guide",
        "code":  "",
        "topic":  "Actividad 01",
        "lang":  "guide",
        "tips":  [
                     "En Jaspersoft Studio, un Static Text NO muestra su color de fondo (Backcolor) si no marcas la casilla \u0027Opaque\u0027 (mode=\u0027Opaque\u0027) en Properties → Appearance.",
                     "Para que no aparezcan espacios en blanco entre filas de la tabla, haz doble clic sobre la banda Detail 1: ajustará su altura automáticamente a la altura exacta de tus Text Fields (30px)."
                 ],
        "path":  "UNIDAD04/DavidEscuderoCoca_EJ01/ (PDF: Actividad Catálogo de juegos)",
        "checklist":  [
                          "Importar tienda_gaming.sql en MySQL Workbench y conectar a tabla videojuegos.",
                          "Cabecera en Title con color de fondo, logotipo/imagen al lado y fecha actual dinámica.",
                          "Eliminar bandas no usadas (Page Header, Column Footer, Summary) para evitar huecos.",
                          "Tabla con columnas en orden: título, plataforma, género, stock y precio, con bordes y cabeceras en negrita.",
                          "Alinear título y stock al centro; precio a la derecha con formato de moneda.",
                          "Pie de página (Page Footer) con numeración \u0027Página X de Y\u0027.",
                          "Entregar .zip con el .jrxml y el PDF exportado."
                      ],
        "steps":  [
                      {
                          "detail":  "Abre MySQL Workbench y ejecuta el script \u003ccode\u003etienda_gaming.sql\u003c/code\u003e para crear el esquema \u003ccode\u003etienda_gaming\u003c/code\u003e y la tabla \u003ccode\u003evideojuegos\u003c/code\u003e. En Jaspersoft Studio, crea un Data Adapter (\u003ccode\u003eDatabase JDBC Connection\u003c/code\u003e) con el driver MySQL Connector/J apuntando a \u003ccode\u003ejdbc:mysql://localhost:3306/tienda_gaming\u003c/code\u003e.",
                          "title":  "1. Importar la base de datos y crear el Data Adapter"
                      },
                      {
                          "detail":  "Ve a \u003ccode\u003eFile → New → Jasper Report\u003c/code\u003e, elige plantilla \u003cstrong\u003eBlank A4\u003c/strong\u003e y nómbralo \u003ccode\u003eCatalogoGaming_David.jrxml\u003c/code\u003e. Selecciona tu Data Adapter, escribe \u003ccode\u003eSELECT * FROM tienda_gaming.videojuegos\u003c/code\u003e y pulsa \u003cstrong\u003eRead Fields\u003c/strong\u003e para cargar los 6 campos (\u003ccode\u003eid\u003c/code\u003e, \u003ccode\u003etitulo\u003c/code\u003e, \u003ccode\u003eplataforma\u003c/code\u003e, \u003ccode\u003egenero\u003c/code\u003e, \u003ccode\u003eprecio\u003c/code\u003e, \u003ccode\u003estock\u003c/code\u003e).",
                          "title":  "2. Crear el informe y leer los campos SQL"
                      },
                      {
                          "detail":  "En el panel \u003ccode\u003eOutline\u003c/code\u003e, haz clic derecho → \u003cstrong\u003eDelete\u003c/strong\u003e sobre \u003ccode\u003ePage Header\u003c/code\u003e, \u003ccode\u003eColumn Footer\u003c/code\u003e y \u003ccode\u003eSummary\u003c/code\u003e. Así evitas espacios en blanco vacíos y dejas solo \u003ccode\u003eTitle\u003c/code\u003e, \u003ccode\u003eColumn Header\u003c/code\u003e, \u003ccode\u003eDetail 1\u003c/code\u003e y \u003ccode\u003ePage Footer\u003c/code\u003e.",
                          "title":  "3. Limpiar bandas innecesarias"
                      },
                      {
                          "detail":  "Arrastra un \u003ccode\u003eStatic Text\u003c/code\u003e con \u003ccode\u003eCATÁLOGO DE JUEGOS\u003c/code\u003e, activa la propiedad \u003cstrong\u003eOpaque\u003c/strong\u003e (\u003ccode\u003emode=\"Opaque\"\u003c/code\u003e) para que se vea el color de fondo (\u003ccode\u003e#0C14F5\u003c/code\u003e), pon tamaño \u003ccode\u003e25pt\u003c/code\u003e en negrita y céntralo. Coloca al lado un componente \u003ccode\u003eImage\u003c/code\u003e con la URL del logo y, debajo, un \u003ccode\u003eText Field\u003c/code\u003e con expresión \u003ccode\u003enew java.util.Date()\u003c/code\u003e y patrón \u003ccode\u003eM/d/yy h:mm a\u003c/code\u003e.",
                          "title":  "4. Diseñar la cabecera en Title"
                      },
                      {
                          "detail":  "Arrastra a \u003ccode\u003eDetail 1\u003c/code\u003e los campos en el orden pedido: \u003ccode\u003etitulo\u003c/code\u003e, \u003ccode\u003eplataforma\u003c/code\u003e, \u003ccode\u003egenero\u003c/code\u003e, \u003ccode\u003estock\u003c/code\u003e y \u003ccode\u003eprecio\u003c/code\u003e (100px de ancho y 30px de alto cada uno). En \u003ccode\u003eColumn Header\u003c/code\u003e pon las cabeceras en negrita a \u003ccode\u003e15pt\u003c/code\u003e. Selecciona todas las celdas y añade bordes sólidos de \u003ccode\u003e1px\u003c/code\u003e en \u003ccode\u003eProperties → Borders\u003c/code\u003e. Centra \u003ccode\u003etitulo\u003c/code\u003e y \u003ccode\u003estock\u003c/code\u003e, alinea \u003ccode\u003eprecio\u003c/code\u003e a la derecha y asigna el patrón moneda \u003ccode\u003e#,##0.##¤;(#,##0.##) ¤\u003c/code\u003e. Haz doble clic en la banda \u003ccode\u003eDetail 1\u003c/code\u003e para ajustarla a 30px exactos.",
                          "title":  "5. Montar la tabla en Column Header y Detail"
                      },
                      {
                          "detail":  "Arrastra desde la Palette el elemento compuesto \u003cstrong\u003ePage X of Y\u003c/strong\u003e a \u003ccode\u003ePage Footer\u003c/code\u003e. Crea dos \u003ccode\u003eText Field\u003c/code\u003e: el primero evalúa en tiempo \u003ccode\u003eNow\u003c/code\u003e (\u003ccode\u003e\"Page \" + $V{PAGE_NUMBER}\u003c/code\u003e) y el segundo en tiempo \u003ccode\u003eReport\u003c/code\u003e (\u003ccode\u003e\" of \" + $V{PAGE_NUMBER}\u003c/code\u003e) para obtener el número total de páginas.",
                          "title":  "6. Paginación \u0027Página X de Y\u0027 en Page Footer"
                      },
                      {
                          "detail":  "Pulsa la pestaña \u003cstrong\u003ePreview\u003c/strong\u003e, verifica que no se cortan textos ni hay solapamientos, y exporta a PDF (icono guardar → \u003cem\u003eExport As PDF\u003c/em\u003e). Empaqueta \u003ccode\u003eCatalogoGaming_David.jrxml\u003c/code\u003e y \u003ccode\u003eCatalogoGaming_David.pdf\u003c/code\u003e en un archivo \u003ccode\u003e.zip\u003c/code\u003e.",
                          "title":  "7. Comprobar en Preview y exportar entrega"
                      }
                  ]
    },
    {
        "exercise":  "DavidEscuderoCoca_EJ01",
        "summary":  "Consulta SQL base sobre tienda_gaming.videojuegos y tipos Java generados por Read Fields.",
        "id":  "act-01-sql",
        "filename":  "consulta_catalogo.sql",
        "type":  "sql",
        "topic":  "Actividad 01",
        "lang":  "sql",
        "code":  "-- 1. Importar previamente el script tienda_gaming.sql en MySQL Workbench\n-- 2. En Jaspersoft Studio -\u003e Dataset and Query Dialog:\nSELECT * FROM tienda_gaming.videojuegos\n\n-- Campos obtenidos al pulsar \"Read Fields\":\n--   id         (java.lang.Integer)\n--   titulo     (java.lang.String)\n--   plataforma (java.lang.String)\n--   genero     (java.lang.String)\n--   precio     (java.math.BigDecimal)\n--   stock      (java.lang.Integer)",
        "path":  "UNIDAD04/DavidEscuderoCoca_EJ01/CatalogoGaming_David.jrxml → \u003cquery\u003e"
    },
    {
        "exercise":  "DavidEscuderoCoca_EJ01",
        "summary":  "Fecha dinámica con new java.util.Date(), formato moneda en $F{precio} y paginación con $V{PAGE_NUMBER}.",
        "id":  "act-01-expr",
        "filename":  "expresiones_catalogo.java",
        "type":  "expr",
        "topic":  "Actividad 01",
        "lang":  "java",
        "code":  "// ==================== BANDA TITLE ====================\n// Título estático con fondo #0C14F5 (mode=\"Opaque\", fontSize=25, bold=true)\n\"CATÁLOGO DE JUEGOS\"\n\n// Logotipo / Imagen junto al título\n\"https://i.blogs.es/d51c5b/ubisoft-plus/1366_2000.webp\"\n\n// Fecha y hora actual dinámica (Text Field con Pattern: M/d/yy h:mm a)\nnew java.util.Date()\n\n// ==================== BANDA DETAIL ====================\n// Columnas en orden: Título | Plataforma | Género | Stock | Precio\n$F{titulo}       // hTextAlign=\"Center\"\n$F{plataforma}   // leftPadding=\"10\"\n$F{genero}       // leftPadding=\"10\"\n$F{stock}        // hTextAlign=\"Center\"\n$F{precio}       // Pattern moneda: #,##0.##¤;(#,##0.##) ¤  (alineado a la derecha)\n\n// ==================== BANDA PAGE FOOTER ====================\n// Izquierda (Evaluation Time: Now -\u003e página actual)\n\"Page \" + $V{PAGE_NUMBER}\n\n// Derecha (Evaluation Time: Report -\u003e total de páginas)\n\" of \" + $V{PAGE_NUMBER}",
        "path":  "UNIDAD04/DavidEscuderoCoca_EJ01/CatalogoGaming_David.jrxml → Expresiones Jasper"
    },
    {
        "exercise":  "DavidEscuderoCoca_EJ01",
        "summary":  "Plantilla XML completa de Jaspersoft Studio 7.0.8 para la Actividad 01 (incluye título, imagen, tabla con bordes y Page Footer).",
        "id":  "act-01-jrxml",
        "filename":  "CatalogoGaming_David.jrxml",
        "swatches":  [
                         {
                             "name":  "Fondo Título",
                             "hex":  "#0C14F5"
                         },
                         {
                             "name":  "Bordes Tabla",
                             "hex":  "#000000"
                         }
                     ],
        "type":  "jrxml",
        "topic":  "Actividad 01",
        "lang":  "xml",
        "code":  "\u003c!-- Created with Jaspersoft Studio version 7.0.8.final using JasperReports Library version 7.0.8-6f896111  --\u003e\r\n\u003cjasperReport name=\"CatalogoGaming_David\" language=\"java\" pageWidth=\"595\" pageHeight=\"842\" columnWidth=\"555\" leftMargin=\"20\" rightMargin=\"20\" topMargin=\"20\" bottomMargin=\"20\" uuid=\"414312c9-12f1-4e1a-809d-2313a63c526a\"\u003e\r\n\t\u003cproperty name=\"com.jaspersoft.studio.data.defaultdataadapter\" value=\"DavidEscuderoCoca_EJ01\"/\u003e\r\n\t\u003cproperty name=\"com.jaspersoft.studio.data.sql.tables\" value=\"\"/\u003e\r\n\t\u003cquery language=\"sql\"\u003e\u003c![CDATA[SELECT * FROM  tienda_gaming.videojuegos]]\u003e\u003c/query\u003e\r\n\t\u003cfield name=\"id\" class=\"java.lang.Integer\"\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"id\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"id\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"videojuegos\"/\u003e\r\n\t\u003c/field\u003e\r\n\t\u003cfield name=\"titulo\" class=\"java.lang.String\"\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"titulo\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"titulo\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"videojuegos\"/\u003e\r\n\t\u003c/field\u003e\r\n\t\u003cfield name=\"plataforma\" class=\"java.lang.String\"\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"plataforma\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"plataforma\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"videojuegos\"/\u003e\r\n\t\u003c/field\u003e\r\n\t\u003cfield name=\"genero\" class=\"java.lang.String\"\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"genero\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"genero\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"videojuegos\"/\u003e\r\n\t\u003c/field\u003e\r\n\t\u003cfield name=\"precio\" class=\"java.math.BigDecimal\"\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"precio\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"precio\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"videojuegos\"/\u003e\r\n\t\u003c/field\u003e\r\n\t\u003cfield name=\"stock\" class=\"java.lang.Integer\"\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"stock\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"stock\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"videojuegos\"/\u003e\r\n\t\u003c/field\u003e\r\n\t\u003cbackground splitType=\"Stretch\"/\u003e\r\n\t\u003ctitle height=\"114\" splitType=\"Stretch\"\u003e\r\n\t\t\u003celement kind=\"staticText\" uuid=\"3b0841ba-7292-4925-8606-34ae962a93a2\" x=\"10\" y=\"10\" width=\"439\" height=\"50\" backcolor=\"#0C14F5\" mode=\"Opaque\" fontSize=\"25.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003ctext\u003e\u003c![CDATA[CATÁLOGO DE JUEGOS]]\u003e\u003c/text\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"image\" uuid=\"1f86d196-ddac-4370-b2ca-34ef28c328a8\" x=\"460\" y=\"10\" width=\"93\" height=\"50\"\u003e\r\n\t\t\t\u003cexpression\u003e\u003c![CDATA[\"https://i.blogs.es/d51c5b/ubisoft-plus/1366_2000.webp\"]]\u003e\u003c/expression\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"textField\" uuid=\"4b072e2d-1a31-4cf6-92fc-3739f7685812\" x=\"190\" y=\"70\" width=\"170\" height=\"30\" fontSize=\"15.0\" pattern=\"M/d/yy h:mm a\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cexpression\u003e\u003c![CDATA[new java.util.Date()]]\u003e\u003c/expression\u003e\r\n\t\t\u003c/element\u003e\r\n\t\u003c/title\u003e\r\n\t\u003ccolumnHeader height=\"30\" splitType=\"Stretch\"\u003e\r\n\t\t\u003celement kind=\"staticText\" uuid=\"0116f7be-5526-4839-a127-5df3ddec98b0\" x=\"30\" y=\"0\" width=\"100\" height=\"30\" fontSize=\"15.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"ce36951b-0c74-401e-b5c0-e9375f466a1d\"/\u003e\r\n\t\t\t\u003cbox\u003e\r\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\u003c/box\u003e\r\n\t\t\t\u003ctext\u003e\u003c![CDATA[Título]]\u003e\u003c/text\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"staticText\" uuid=\"41717b10-01b2-4fbc-8077-027caa720745\" x=\"130\" y=\"0\" width=\"100\" height=\"30\" fontSize=\"15.0\" bold=\"true\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"9b4f3a3b-0935-4d9d-a76a-dd7829b86ceb\"/\u003e\r\n\t\t\t\u003cbox leftPadding=\"10\"\u003e\r\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\u003c/box\u003e\r\n\t\t\t\u003ctext\u003e\u003c![CDATA[Plataforma]]\u003e\u003c/text\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"staticText\" uuid=\"e8587e80-b87e-456b-b902-0288f9d4e0dd\" x=\"230\" y=\"0\" width=\"100\" height=\"30\" fontSize=\"15.0\" bold=\"true\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"4c82592d-3818-4cae-a3eb-7b80cfe0d2ee\"/\u003e\r\n\t\t\t\u003cbox leftPadding=\"10\"\u003e\r\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\u003c/box\u003e\r\n\t\t\t\u003ctext\u003e\u003c![CDATA[Género]]\u003e\u003c/text\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"staticText\" uuid=\"7abda2f1-f4b8-4a49-9fdf-0b568aef577f\" x=\"430\" y=\"0\" width=\"100\" height=\"30\" fontSize=\"15.0\" bold=\"true\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"5169a60b-8d8c-4db0-a862-50528682aa84\"/\u003e\r\n\t\t\t\u003cbox leftPadding=\"43\"\u003e\r\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\u003c/box\u003e\r\n\t\t\t\u003ctext\u003e\u003c![CDATA[Precio]]\u003e\u003c/text\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"staticText\" uuid=\"e0d3319c-b321-4924-836e-92c6a155dcd5\" x=\"330\" y=\"0\" width=\"100\" height=\"30\" fontSize=\"15.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"25e087e5-3e24-4ce7-b90e-e87c7f3dcfe9\"/\u003e\r\n\t\t\t\u003cbox\u003e\r\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\u003c/box\u003e\r\n\t\t\t\u003ctext\u003e\u003c![CDATA[Stock]]\u003e\u003c/text\u003e\r\n\t\t\u003c/element\u003e\r\n\t\u003c/columnHeader\u003e\r\n\t\u003cdetail\u003e\r\n\t\t\u003cband height=\"30\" splitType=\"Stretch\"\u003e\r\n\t\t\t\u003celement kind=\"textField\" uuid=\"2c9b3452-cc25-4a4f-bb62-a8ba98f963de\" x=\"30\" y=\"0\" width=\"100\" height=\"30\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"ce36951b-0c74-401e-b5c0-e9375f466a1d\"/\u003e\r\n\t\t\t\t\u003cbox\u003e\r\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003c/box\u003e\r\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{titulo}]]\u003e\u003c/expression\u003e\r\n\t\t\t\u003c/element\u003e\r\n\t\t\t\u003celement kind=\"textField\" uuid=\"4712893c-caff-4934-b1ec-58dde8a3ccb3\" x=\"130\" y=\"0\" width=\"100\" height=\"30\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"9b4f3a3b-0935-4d9d-a76a-dd7829b86ceb\"/\u003e\r\n\t\t\t\t\u003cbox leftPadding=\"10\"\u003e\r\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003c/box\u003e\r\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{plataforma}]]\u003e\u003c/expression\u003e\r\n\t\t\t\u003c/element\u003e\r\n\t\t\t\u003celement kind=\"textField\" uuid=\"1b235102-a524-404b-a097-50a5144df5c7\" x=\"230\" y=\"0\" width=\"100\" height=\"30\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"4c82592d-3818-4cae-a3eb-7b80cfe0d2ee\"/\u003e\r\n\t\t\t\t\u003cbox leftPadding=\"10\"\u003e\r\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003c/box\u003e\r\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{genero}]]\u003e\u003c/expression\u003e\r\n\t\t\t\u003c/element\u003e\r\n\t\t\t\u003celement kind=\"textField\" uuid=\"6d9d06c0-04b6-4211-9ae3-878f6b8c9f6a\" x=\"430\" y=\"0\" width=\"100\" height=\"30\" pattern=\"#,##0.##¤;(#,##0.##) ¤\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"5169a60b-8d8c-4db0-a862-50528682aa84\"/\u003e\r\n\t\t\t\t\u003cbox leftPadding=\"45\"\u003e\r\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003c/box\u003e\r\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{precio}]]\u003e\u003c/expression\u003e\r\n\t\t\t\u003c/element\u003e\r\n\t\t\t\u003celement kind=\"textField\" uuid=\"271b8e67-ee27-4a77-88a1-3d12a8c394ee\" x=\"330\" y=\"0\" width=\"100\" height=\"30\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"25e087e5-3e24-4ce7-b90e-e87c7f3dcfe9\"/\u003e\r\n\t\t\t\t\u003cbox\u003e\r\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003c/box\u003e\r\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{stock}]]\u003e\u003c/expression\u003e\r\n\t\t\t\u003c/element\u003e\r\n\t\t\u003c/band\u003e\r\n\t\u003c/detail\u003e\r\n\t\u003cpageFooter height=\"58\" splitType=\"Stretch\"\u003e\r\n\t\t\u003celement kind=\"textField\" uuid=\"95e232e1-6316-4347-864a-2abb54bd432d\" x=\"370\" y=\"20\" width=\"110\" height=\"38\" hTextAlign=\"Right\"\u003e\r\n\t\t\t\u003cexpression\u003e\u003c![CDATA[\"Page \" + $V{PAGE_NUMBER}]]\u003e\u003c/expression\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"textField\" uuid=\"8d89b071-c9d5-4425-86af-accdbee4f818\" x=\"480\" y=\"20\" width=\"110\" height=\"38\" evaluationTime=\"Report\" hTextAlign=\"Left\"\u003e\r\n\t\t\t\u003cexpression\u003e\u003c![CDATA[\" of \" + $V{PAGE_NUMBER}]]\u003e\u003c/expression\u003e\r\n\t\t\u003c/element\u003e\r\n\t\u003c/pageFooter\u003e\r\n\u003c/jasperReport\u003e\r\n",
        "path":  "UNIDAD04/DavidEscuderoCoca_EJ01/CatalogoGaming_David.jrxml"
    },
    {
        "exercise":  "DavidEscuderoCoca_EJ02",
        "summary":  "Cómo duplicar el catálogo, filtrar con $P{precioMax}, agrupar por plataforma, calcular variables estadísticas $V{} y añadir gráfico en Summary.",
        "id":  "act-02-guia",
        "filename":  "Guía paso a paso — Grupos en el catálogo",
        "type":  "guide",
        "code":  "",
        "topic":  "Actividad 02",
        "lang":  "guide",
        "tips":  [
                     "Consejo clave de revisión en el .jrxml entregado: en el gráfico de barras (línea 216), asegúrate de que Category Expression sea $F{plataforma} (en el archivo original apareció $F{precio}) para que cada barra del eje X muestre el nombre de la plataforma.",
                     "También es recomendable rellenar Default Value Expression en el parámetro precioMax (por ejemplo 50.0) y añadir en Summary las variables totales con Reset Type = Report (y suma de $F{stock}) para completar al 100% todos los puntos del enunciado."
                 ],
        "path":  "UNIDAD04/DavidEscuderoCoca_EJ02/ (PDF: Actividad Grupos en el catálogo)",
        "checklist":  [
                          "Duplicar CatalogoGaming_TuNombre.jrxml y renombrar a AnalisisCatalogo_TuNombre.jrxml.",
                          "Crear parámetro precioMax (Double/BigDecimal) con valor por defecto, filtrar SQL y ordenar por plataforma y título.",
                          "Mostrar en cabecera el filtro aplicado (\u0027Precio topado hasta: ...\u0027).",
                          "Crear grupo GroupPlataforma con Group Header (nombre plataforma) y Group Footer.",
                          "Calcular variables por grupo ($V{}: cantidad, precio medio, máximo, mínimo, stock) y resumen global en Summary.",
                          "Añadir gráfico en Summary agrupado por plataforma y verificar que cambia al modificar precioMax.",
                          "Entregar .zip con el .jrxml y dos PDFs con distintos precioMax."
                      ],
        "steps":  [
                      {
                          "detail":  "En el \u003cem\u003eProject Explorer\u003c/em\u003e, copia \u003ccode\u003eCatalogoGaming_David.jrxml\u003c/code\u003e y pégalo renombrándolo a \u003ccode\u003eAnalisisCatalogo_David.jrxml\u003c/code\u003e. Así reutilizas la cabecera, estilos de tabla y pie de página sin empezar de cero.",
                          "title":  "1. Duplicar el informe anterior"
                      },
                      {
                          "detail":  "En \u003ccode\u003eOutline → Parameters\u003c/code\u003e, clic derecho → \u003cstrong\u003eCreate Parameter\u003c/strong\u003e. Configura \u003ccode\u003eName: precioMax\u003c/code\u003e, \u003ccode\u003eClass: java.lang.Double\u003c/code\u003e (o \u003ccode\u003eBigDecimal\u003c/code\u003e), \u003ccode\u003eIs For Prompting: true\u003c/code\u003e y añade un \u003ccode\u003eDefault Value Expression\u003c/code\u003e (ej. \u003ccode\u003e50.0\u003c/code\u003e).",
                          "title":  "2. Crear el parámetro precioMax ($P{})"
                      },
                      {
                          "detail":  "Abre \u003cstrong\u003eDataset and Query Dialog\u003c/strong\u003e y actualiza la consulta a:\u003cbr\u003e\u003ccode\u003eSELECT * FROM tienda_gaming.videojuegos WHERE precio \u0026lt;= $P{precioMax} ORDER BY plataforma, titulo\u003c/code\u003e.\u003cbr\u003eEl \u003ccode\u003eORDER BY plataforma, titulo\u003c/code\u003e es imprescindible: JasperReports solo agrupa registros consecutivos.",
                          "title":  "3. Filtrar y ordenar la consulta SQL"
                      },
                      {
                          "detail":  "En la banda \u003ccode\u003eTitle\u003c/code\u003e, junto a la fecha dinámica, añade un \u003ccode\u003eText Field\u003c/code\u003e con la expresión \u003ccode\u003e\"Precio topado hasta: \" + $P{precioMax} + \" €\"\u003c/code\u003e en negrita y cursiva para que el PDF refleje claramente el tope aplicado.",
                          "title":  "4. Mostrar el filtro en la cabecera"
                      },
                      {
                          "detail":  "En \u003ccode\u003eOutline\u003c/code\u003e, clic derecho sobre el nodo raíz del informe → \u003cstrong\u003eCreate Group\u003c/strong\u003e, nómbralo \u003ccode\u003eGroupPlataforma\u003c/code\u003e y selecciona agrupar por el campo \u003ccode\u003eplataforma\u003c/code\u003e marcando tanto \u003cstrong\u003eAdd the Group Header\u003c/strong\u003e como \u003cstrong\u003eAdd the Group Footer\u003c/strong\u003e. En \u003ccode\u003eGroup Header\u003c/code\u003e coloca \u003ccode\u003e$F{plataforma}\u003c/code\u003e a lo ancho (500px, fondo \u003ccode\u003e#246FD1\u003c/code\u003e, 25pt). Elimina la columna redundante \u003ccode\u003ePlataforma\u003c/code\u003e de la tabla y amplía \u003ccode\u003eTítulo\u003c/code\u003e a 200px.",
                          "title":  "5. Crear el grupo GroupPlataforma"
                      },
                      {
                          "detail":  "Arrastra campos desde \u003ccode\u003eOutline → Fields\u003c/code\u003e hasta \u003ccode\u003eGroup Footer\u003c/code\u003e (Jaspersoft preguntará el tipo de cálculo y pondrá automáticamente \u003ccode\u003eReset Type: Group\u003c/code\u003e y \u003ccode\u003eReset Group: GroupPlataforma\u003c/code\u003e): \u003ccode\u003eid\u003c/code\u003e → \u003cstrong\u003eCount\u003c/strong\u003e (\u003ccode\u003e$V{id1}\u003c/code\u003e), \u003ccode\u003eprecio\u003c/code\u003e → \u003cstrong\u003eAverage\u003c/strong\u003e (\u003ccode\u003e$V{precio1}\u003c/code\u003e), \u003cstrong\u003eHighest\u003c/strong\u003e (\u003ccode\u003e$V{precio2}\u003c/code\u003e) y \u003cstrong\u003eLowest\u003c/strong\u003e (\u003ccode\u003e$V{precio3}\u003c/code\u003e). Acompaña cada uno con su \u003ccode\u003eStatic Text\u003c/code\u003e.",
                          "title":  "6. Calcular estadísticas por grupo ($V{})"
                      },
                      {
                          "detail":  "Si eliminaste \u003ccode\u003eSummary\u003c/code\u003e en el EJ01, recupérala con clic derecho → \u003cstrong\u003eAdd Band\u003c/strong\u003e. Arrastra un componente \u003ccode\u003eChart → Bar\u003c/code\u003e con \u003ccode\u003eEvaluation Time: Report\u003c/code\u003e, \u003ccode\u003eReset Type: Report\u003c/code\u003e y \u003ccode\u003eIncrement Type: Group (GroupPlataforma)\u003c/code\u003e. Añade la serie \u003ccode\u003e\"Precio medio\"\u003c/code\u003e con valor \u003ccode\u003e$V{precio1}\u003c/code\u003e. Exporta dos PDFs probando distintos valores de \u003ccode\u003eprecioMax\u003c/code\u003e (ej. \u003ccode\u003e30\u003c/code\u003e y \u003ccode\u003e70\u003c/code\u003e) en el panel \u003cem\u003eInput Parameters\u003c/em\u003e.",
                          "title":  "7. Añadir Summary con gráfico y resumen general"
                      }
                  ]
    },
    {
        "exercise":  "DavidEscuderoCoca_EJ02",
        "summary":  "Consulta SQL filtrada dinámicamente por $P{precioMax} y ordenada por plataforma y título para habilitar la agrupación.",
        "id":  "act-02-sql",
        "filename":  "consulta_analisis.sql",
        "type":  "sql",
        "topic":  "Actividad 02",
        "lang":  "sql",
        "code":  "-- Consulta parametrizada y ordenada (OBLIGATORIO ordenar por plataforma\n-- para que GroupPlataforma agrupe todas las filas de cada consola juntas):\nSELECT * FROM tienda_gaming.videojuegos\nWHERE precio \u003c= $P{precioMax}\nORDER BY plataforma, titulo",
        "path":  "UNIDAD04/DavidEscuderoCoca_EJ02/AnalisisCatalogo_David.jrxml → \u003cquery\u003e"
    },
    {
        "exercise":  "DavidEscuderoCoca_EJ02",
        "summary":  "Resumen técnico de $P{precioMax}, GroupPlataforma, variables $V{id1}/$V{precio1..3} y dataset del gráfico de barras.",
        "id":  "act-02-expr",
        "filename":  "variables_y_grafico_ej02.java",
        "type":  "expr",
        "topic":  "Actividad 02",
        "lang":  "java",
        "code":  "// ==================== PARÁMETRO ($P{}) ====================\n// Name: precioMax | Class: java.lang.Double | Is For Prompting: true\n// Recomendado -\u003e Default Value Expression: 50.0\n\n// Cabecera dinámica en Title mostrando el tope del filtro:\n\"Precio topado hasta: \" + $P{precioMax} + \" €\"\n\n// ==================== GRUPO (GroupPlataforma) ====================\n// Expression del grupo:\n$F{plataforma}\n// -\u003e Group Header: Text Field con $F{plataforma}, fondo #246FD1, fontSize=25, bold\n\n// ==================== VARIABLES POR GRUPO ($V{}) ====================\n// Todas con Reset Type = Group | Reset Group = GroupPlataforma\n$V{id1}      // Calculation: Count   | Expression: $F{id}      | Class: Integer\n$V{precio1}  // Calculation: Average | Expression: $F{precio}  | Class: BigDecimal\n$V{precio2}  // Calculation: Highest | Expression: $F{precio}  | Class: BigDecimal\n$V{precio3}  // Calculation: Lowest  | Expression: $F{precio}  | Class: BigDecimal\n// (Opcional/Recomendado en Summary: repetir estas variables con Reset Type = Report\n//  y añadir Sum de $F{stock} para el stock total)\n\n// ==================== GRÁFICO EN SUMMARY (Bar Chart) ====================\n// Evaluation Time: Report\n// Dataset -\u003e Reset Type: Report | Increment Type: Group | Increment Group: GroupPlataforma\n// Series Expression:   \"Precio medio\"\n// Category Expression: $F{plataforma}   // (Nota: en el .jrxml original se puso $F{precio})\n// Value Expression:    $V{precio1}",
        "path":  "UNIDAD04/DavidEscuderoCoca_EJ02/AnalisisCatalogo_David.jrxml → Parámetro, Variables y Chart"
    },
    {
        "exercise":  "DavidEscuderoCoca_EJ02",
        "summary":  "Plantilla XML completa de Jaspersoft Studio 7.0.8 para la Actividad 02 (parámetro, grupo por plataforma, variables y Bar Chart).",
        "id":  "act-02-jrxml",
        "filename":  "AnalisisCatalogo_David.jrxml",
        "swatches":  [
                         {
                             "name":  "Fondo Título",
                             "hex":  "#0C14F5"
                         },
                         {
                             "name":  "Group Header",
                             "hex":  "#246FD1"
                         }
                     ],
        "type":  "jrxml",
        "topic":  "Actividad 02",
        "lang":  "xml",
        "code":  "\u003c!-- Created with Jaspersoft Studio version 7.0.8.final using JasperReports Library version 7.0.8-6f896111  --\u003e\r\n\u003cjasperReport name=\"CatalogoGaming_David\" language=\"java\" pageWidth=\"595\" pageHeight=\"842\" columnWidth=\"555\" leftMargin=\"20\" rightMargin=\"20\" topMargin=\"20\" bottomMargin=\"20\" uuid=\"414312c9-12f1-4e1a-809d-2313a63c526a\"\u003e\r\n\t\u003cproperty name=\"com.jaspersoft.studio.data.defaultdataadapter\" value=\"DavidEscuderoCoca_EJ01\"/\u003e\r\n\t\u003cproperty name=\"com.jaspersoft.studio.data.sql.tables\" value=\"\"/\u003e\r\n\t\u003cparameter name=\"precioMax\" class=\"java.lang.Double\"/\u003e\r\n\t\u003cquery language=\"sql\"\u003e\u003c![CDATA[SELECT * FROM  tienda_gaming.videojuegos\r\nWHERE precio \u003c= $P{precioMax}\r\nORDER BY plataforma, titulo]]\u003e\u003c/query\u003e\r\n\t\u003cfield name=\"id\" class=\"java.lang.Integer\"\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"id\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"id\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"videojuegos\"/\u003e\r\n\t\u003c/field\u003e\r\n\t\u003cfield name=\"titulo\" class=\"java.lang.String\"\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"titulo\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"titulo\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"videojuegos\"/\u003e\r\n\t\u003c/field\u003e\r\n\t\u003cfield name=\"plataforma\" class=\"java.lang.String\"\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"plataforma\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"plataforma\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"videojuegos\"/\u003e\r\n\t\u003c/field\u003e\r\n\t\u003cfield name=\"genero\" class=\"java.lang.String\"\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"genero\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"genero\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"videojuegos\"/\u003e\r\n\t\u003c/field\u003e\r\n\t\u003cfield name=\"precio\" class=\"java.math.BigDecimal\"\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"precio\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"precio\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"videojuegos\"/\u003e\r\n\t\u003c/field\u003e\r\n\t\u003cfield name=\"stock\" class=\"java.lang.Integer\"\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"stock\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"stock\"/\u003e\r\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"videojuegos\"/\u003e\r\n\t\u003c/field\u003e\r\n\t\u003cvariable name=\"id1\" resetType=\"Group\" calculation=\"Count\" resetGroup=\"GroupPlataforma\" class=\"java.lang.Integer\"\u003e\r\n\t\t\u003cexpression\u003e\u003c![CDATA[$F{id}]]\u003e\u003c/expression\u003e\r\n\t\u003c/variable\u003e\r\n\t\u003cvariable name=\"precio1\" resetType=\"Group\" calculation=\"Average\" resetGroup=\"GroupPlataforma\" class=\"java.math.BigDecimal\"\u003e\r\n\t\t\u003cexpression\u003e\u003c![CDATA[$F{precio}]]\u003e\u003c/expression\u003e\r\n\t\u003c/variable\u003e\r\n\t\u003cvariable name=\"precio2\" resetType=\"Group\" calculation=\"Highest\" resetGroup=\"GroupPlataforma\" class=\"java.math.BigDecimal\"\u003e\r\n\t\t\u003cexpression\u003e\u003c![CDATA[$F{precio}]]\u003e\u003c/expression\u003e\r\n\t\u003c/variable\u003e\r\n\t\u003cvariable name=\"precio3\" resetType=\"Group\" calculation=\"Lowest\" resetGroup=\"GroupPlataforma\" class=\"java.math.BigDecimal\"\u003e\r\n\t\t\u003cexpression\u003e\u003c![CDATA[$F{precio}]]\u003e\u003c/expression\u003e\r\n\t\u003c/variable\u003e\r\n\t\u003cvariable name=\"Variable_1\" class=\"java.lang.String\"/\u003e\r\n\t\u003cgroup name=\"GroupPlataforma\"\u003e\r\n\t\t\u003cexpression\u003e\u003c![CDATA[$F{plataforma}]]\u003e\u003c/expression\u003e\r\n\t\t\u003cgroupHeader\u003e\r\n\t\t\t\u003cband height=\"39\"\u003e\r\n\t\t\t\t\u003celement kind=\"textField\" uuid=\"121f932a-773b-452d-9ee6-840dfed8a6ec\" x=\"30\" y=\"0\" width=\"500\" height=\"39\" backcolor=\"#246FD1\" mode=\"Opaque\" fontSize=\"25.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\t\u003cbox\u003e\r\n\t\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003c/box\u003e\r\n\t\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{plataforma}]]\u003e\u003c/expression\u003e\r\n\t\t\t\t\u003c/element\u003e\r\n\t\t\t\u003c/band\u003e\r\n\t\t\u003c/groupHeader\u003e\r\n\t\t\u003cgroupFooter\u003e\r\n\t\t\t\u003cband height=\"65\"\u003e\r\n\t\t\t\t\u003celement kind=\"staticText\" uuid=\"a0679a67-380c-4483-8d70-c75855f1fba6\" x=\"170\" y=\"10\" width=\"100\" height=\"19\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\t\u003ctext\u003e\u003c![CDATA[Cantidad de juego]]\u003e\u003c/text\u003e\r\n\t\t\t\t\u003c/element\u003e\r\n\t\t\t\t\u003celement kind=\"textField\" uuid=\"f0f6ec6e-aa60-44b8-b368-2874d895ee56\" x=\"250\" y=\"10\" width=\"60\" height=\"18\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$V{id1}]]\u003e\u003c/expression\u003e\r\n\t\t\t\t\u003c/element\u003e\r\n\t\t\t\t\u003celement kind=\"staticText\" uuid=\"584f14ab-243a-483c-bda5-29b66760f760\" x=\"10\" y=\"40\" width=\"100\" height=\"18\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\t\u003ctext\u003e\u003c![CDATA[Precio medio]]\u003e\u003c/text\u003e\r\n\t\t\t\t\u003c/element\u003e\r\n\t\t\t\t\u003celement kind=\"textField\" uuid=\"d9afa1b5-2c06-40df-837e-aee09f43aca0\" x=\"90\" y=\"40\" width=\"59\" height=\"18\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$V{precio1}]]\u003e\u003c/expression\u003e\r\n\t\t\t\t\u003c/element\u003e\r\n\t\t\t\t\u003celement kind=\"staticText\" uuid=\"90efc14f-57e5-40f3-95c5-b50768accb28\" x=\"200\" y=\"40\" width=\"100\" height=\"18\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\t\u003ctext\u003e\u003c![CDATA[Precio más alto]]\u003e\u003c/text\u003e\r\n\t\t\t\t\u003c/element\u003e\r\n\t\t\t\t\u003celement kind=\"textField\" uuid=\"f0228298-41ea-4751-a039-79d3888ceb50\" x=\"279\" y=\"40\" width=\"70\" height=\"18\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$V{precio2}]]\u003e\u003c/expression\u003e\r\n\t\t\t\t\u003c/element\u003e\r\n\t\t\t\t\u003celement kind=\"staticText\" uuid=\"60f9645f-d4da-49ea-9597-3db27e684e0f\" x=\"390\" y=\"40\" width=\"100\" height=\"18\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\t\u003ctext\u003e\u003c![CDATA[Precio más bajo]]\u003e\u003c/text\u003e\r\n\t\t\t\t\u003c/element\u003e\r\n\t\t\t\t\u003celement kind=\"textField\" uuid=\"17062ae6-082e-4d4f-9e6f-9bc8b9c6d4c1\" x=\"473\" y=\"40\" width=\"63\" height=\"18\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$V{precio3}]]\u003e\u003c/expression\u003e\r\n\t\t\t\t\u003c/element\u003e\r\n\t\t\t\u003c/band\u003e\r\n\t\t\u003c/groupFooter\u003e\r\n\t\u003c/group\u003e\r\n\t\u003cbackground splitType=\"Stretch\"/\u003e\r\n\t\u003ctitle height=\"114\" splitType=\"Stretch\"\u003e\r\n\t\t\u003celement kind=\"staticText\" uuid=\"3b0841ba-7292-4925-8606-34ae962a93a2\" x=\"10\" y=\"10\" width=\"439\" height=\"50\" backcolor=\"#0C14F5\" mode=\"Opaque\" fontSize=\"25.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003ctext\u003e\u003c![CDATA[CATÁLOGO DE JUEGOS]]\u003e\u003c/text\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"image\" uuid=\"1f86d196-ddac-4370-b2ca-34ef28c328a8\" x=\"460\" y=\"10\" width=\"93\" height=\"50\"\u003e\r\n\t\t\t\u003cexpression\u003e\u003c![CDATA[\"https://i.blogs.es/d51c5b/ubisoft-plus/1366_2000.webp\"]]\u003e\u003c/expression\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"textField\" uuid=\"4b072e2d-1a31-4cf6-92fc-3739f7685812\" x=\"80\" y=\"70\" width=\"170\" height=\"30\" fontSize=\"15.0\" pattern=\"M/d/yy h:mm a\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cexpression\u003e\u003c![CDATA[new java.util.Date()]]\u003e\u003c/expression\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"textField\" uuid=\"5f907014-b18f-481c-9304-d800f93ddbc6\" x=\"270\" y=\"76\" width=\"274\" height=\"19\" fontSize=\"12.0\" bold=\"true\" italic=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cexpression\u003e\u003c![CDATA[\"Precio topado hasta: \" + $P{precioMax} + \" €\"]]\u003e\u003c/expression\u003e\r\n\t\t\u003c/element\u003e\r\n\t\u003c/title\u003e\r\n\t\u003ccolumnHeader height=\"30\" splitType=\"Stretch\"\u003e\r\n\t\t\u003celement kind=\"staticText\" uuid=\"0116f7be-5526-4839-a127-5df3ddec98b0\" x=\"30\" y=\"0\" width=\"200\" height=\"30\" fontSize=\"15.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"ce36951b-0c74-401e-b5c0-e9375f466a1d\"/\u003e\r\n\t\t\t\u003cbox\u003e\r\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\u003c/box\u003e\r\n\t\t\t\u003ctext\u003e\u003c![CDATA[Título]]\u003e\u003c/text\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"staticText\" uuid=\"e8587e80-b87e-456b-b902-0288f9d4e0dd\" x=\"230\" y=\"0\" width=\"100\" height=\"30\" fontSize=\"15.0\" bold=\"true\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"4c82592d-3818-4cae-a3eb-7b80cfe0d2ee\"/\u003e\r\n\t\t\t\u003cbox leftPadding=\"10\"\u003e\r\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\u003c/box\u003e\r\n\t\t\t\u003ctext\u003e\u003c![CDATA[Género]]\u003e\u003c/text\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"staticText\" uuid=\"7abda2f1-f4b8-4a49-9fdf-0b568aef577f\" x=\"430\" y=\"0\" width=\"100\" height=\"30\" fontSize=\"15.0\" bold=\"true\" hTextAlign=\"Right\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"5169a60b-8d8c-4db0-a862-50528682aa84\"/\u003e\r\n\t\t\t\u003cbox leftPadding=\"0\"\u003e\r\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\u003c/box\u003e\r\n\t\t\t\u003ctext\u003e\u003c![CDATA[Precio]]\u003e\u003c/text\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"staticText\" uuid=\"e0d3319c-b321-4924-836e-92c6a155dcd5\" x=\"330\" y=\"0\" width=\"100\" height=\"30\" fontSize=\"15.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"25e087e5-3e24-4ce7-b90e-e87c7f3dcfe9\"/\u003e\r\n\t\t\t\u003cbox\u003e\r\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\u003c/box\u003e\r\n\t\t\t\u003ctext\u003e\u003c![CDATA[Stock]]\u003e\u003c/text\u003e\r\n\t\t\u003c/element\u003e\r\n\t\u003c/columnHeader\u003e\r\n\t\u003cdetail\u003e\r\n\t\t\u003cband height=\"30\" splitType=\"Stretch\"\u003e\r\n\t\t\t\u003celement kind=\"textField\" uuid=\"2c9b3452-cc25-4a4f-bb62-a8ba98f963de\" x=\"30\" y=\"0\" width=\"200\" height=\"30\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"ce36951b-0c74-401e-b5c0-e9375f466a1d\"/\u003e\r\n\t\t\t\t\u003cbox\u003e\r\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003c/box\u003e\r\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{titulo}]]\u003e\u003c/expression\u003e\r\n\t\t\t\u003c/element\u003e\r\n\t\t\t\u003celement kind=\"textField\" uuid=\"1b235102-a524-404b-a097-50a5144df5c7\" x=\"230\" y=\"0\" width=\"100\" height=\"30\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"4c82592d-3818-4cae-a3eb-7b80cfe0d2ee\"/\u003e\r\n\t\t\t\t\u003cbox leftPadding=\"10\"\u003e\r\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003c/box\u003e\r\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{genero}]]\u003e\u003c/expression\u003e\r\n\t\t\t\u003c/element\u003e\r\n\t\t\t\u003celement kind=\"textField\" uuid=\"6d9d06c0-04b6-4211-9ae3-878f6b8c9f6a\" x=\"430\" y=\"0\" width=\"100\" height=\"30\" pattern=\"#,##0.##¤;(#,##0.##) ¤\" hTextAlign=\"Right\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"5169a60b-8d8c-4db0-a862-50528682aa84\"/\u003e\r\n\t\t\t\t\u003cbox leftPadding=\"0\"\u003e\r\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003c/box\u003e\r\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{precio}]]\u003e\u003c/expression\u003e\r\n\t\t\t\u003c/element\u003e\r\n\t\t\t\u003celement kind=\"textField\" uuid=\"271b8e67-ee27-4a77-88a1-3d12a8c394ee\" x=\"330\" y=\"0\" width=\"100\" height=\"30\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"25e087e5-3e24-4ce7-b90e-e87c7f3dcfe9\"/\u003e\r\n\t\t\t\t\u003cbox\u003e\r\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003c/box\u003e\r\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{stock}]]\u003e\u003c/expression\u003e\r\n\t\t\t\u003c/element\u003e\r\n\t\t\u003c/band\u003e\r\n\t\u003c/detail\u003e\r\n\t\u003cpageFooter height=\"48\" splitType=\"Stretch\"\u003e\r\n\t\t\u003celement kind=\"textField\" uuid=\"95e232e1-6316-4347-864a-2abb54bd432d\" x=\"160\" y=\"10\" width=\"110\" height=\"38\" bold=\"true\" hTextAlign=\"Right\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cexpression\u003e\u003c![CDATA[\"Page \" + $V{PAGE_NUMBER}]]\u003e\u003c/expression\u003e\r\n\t\t\u003c/element\u003e\r\n\t\t\u003celement kind=\"textField\" uuid=\"8d89b071-c9d5-4425-86af-accdbee4f818\" x=\"270\" y=\"10\" width=\"110\" height=\"38\" evaluationTime=\"Report\" bold=\"true\" hTextAlign=\"Left\" vTextAlign=\"Middle\"\u003e\r\n\t\t\t\u003cexpression\u003e\u003c![CDATA[\" of \" + $V{PAGE_NUMBER}]]\u003e\u003c/expression\u003e\r\n\t\t\u003c/element\u003e\r\n\t\u003c/pageFooter\u003e\r\n\t\u003csummary height=\"203\"\u003e\r\n\t\t\u003celement kind=\"chart\" uuid=\"96bef975-edbc-4dbb-ab22-cf43ecec09ed\" x=\"20\" y=\"3\" width=\"523\" height=\"200\" evaluationTime=\"Report\" chartType=\"bar\"\u003e\r\n\t\t\t\u003cbox\u003e\r\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\r\n\t\t\t\u003c/box\u003e\r\n\t\t\t\u003cdataset kind=\"category\" resetType=\"Report\" incrementType=\"Group\" incrementGroup=\"GroupPlataforma\"\u003e\r\n\t\t\t\t\u003cseries\u003e\r\n\t\t\t\t\t\u003cseriesExpression\u003e\u003c![CDATA[\"Precio medio\"]]\u003e\u003c/seriesExpression\u003e\r\n\t\t\t\t\t\u003ccategoryExpression\u003e\u003c![CDATA[$F{precio}]]\u003e\u003c/categoryExpression\u003e\r\n\t\t\t\t\t\u003cvalueExpression\u003e\u003c![CDATA[$V{precio1}]]\u003e\u003c/valueExpression\u003e\r\n\t\t\t\t\u003c/series\u003e\r\n\t\t\t\u003c/dataset\u003e\r\n\t\t\t\u003cplot categoryAxisLabelColor=\"#000000\" categoryAxisTickLabelColor=\"#000000\" categoryAxisLineColor=\"#000000\" valueAxisLabelColor=\"#000000\" valueAxisTickLabelColor=\"#000000\" valueAxisLineColor=\"#000000\"\u003e\r\n\t\t\t\t\u003citemLabel/\u003e\r\n\t\t\t\u003c/plot\u003e\r\n\t\t\u003c/element\u003e\r\n\t\u003c/summary\u003e\r\n\u003c/jasperReport\u003e\r\n",
        "path":  "UNIDAD04/DavidEscuderoCoca_EJ02/AnalisisCatalogo_David.jrxml"
    },
    {
        "exercise":  "SpotifyWrapped_DavidEscuderoCoca",
        "summary":  "Cómo crear SpotifyWrapped_David.jrxml con JOIN entre canciones y artistas, filtro por año, GrupoGenero, 6 variables y 2 gráficos (Pie + Bar de 2 series).",
        "id":  "act-03-guia",
        "filename":  "Guía paso a paso — Spotify Wrapped",
        "type":  "guide",
        "code":  "",
        "topic":  "Actividad 03",
        "lang":  "guide",
        "tips":  [
                     "En el PDF del enunciado el parámetro se llama anioMinimo y en tu .jrxml se nombró anioMaximo (ambos funcionan exactamente igual con WHERE c.anio_lanzamiento \u003e= $P{...} y valor por defecto 1990).",
                     "Detalle útil de formato: en el Pattern de duración media (#,##0.0 \"s\"), en Java DecimalFormat los literales de texto van entre comillas simples (#,##0.0 \u0027s\u0027) si no quieres que se impriman las comillas dobles en el PDF.",
                     "En el gráfico de barras con 2 series es obligatorio que ambas compartan exactamente la misma Category Expression ($F{genero}) y que Increment Type sea Group (GrupoGenero); si lo dejas en None, dibujará barras duplicadas por cada canción."
                 ],
        "path":  "UNIDAD04/SpotifyWrapped_DavidEscuderoCoca/ (PDF: Actividad Spotify Wrapped)",
        "checklist":  [
                          "Conectar a artistas_canciones.sql (esquema prueba_informes) y ejecutar la consulta JOIN ordenada por género, artista y título.",
                          "Añadir parámetro de año (Integer) y filtrar con WHERE c.anio_lanzamiento \u003e= $P{...}.",
                          "Crear grupo GrupoGenero sobre el campo genero con cabecera visual y pie de estadísticas.",
                          "Calcular variables por género: nº de canciones, duración media (patrón #,##0.0 \u0027s\u0027), suma de escuchas y media de oyentes.",
                          "Añadir en Summary resumen global (total canciones y artistas distintos) + Gráfico Circular (Pie) por género.",
                          "Añadir en Summary Gráfico de Barras con 2 series: número de canciones y escuchas en millones ($V{sumaTotal} / 1000000).",
                          "Entregar .zip con .jrxml y 2 PDFs con años mínimos distintos (1990 → 100 canciones vs. 2018 → 42 canciones)."
                      ],
        "steps":  [
                      {
                          "detail":  "Importa \u003ccode\u003eartistas_canciones.sql\u003c/code\u003e en MySQL (esquema \u003ccode\u003eprueba_informes\u003c/code\u003e con tablas \u003ccode\u003eartistas\u003c/code\u003e y \u003ccode\u003ecanciones\u003c/code\u003e). Crea un nuevo informe \u003ccode\u003eSpotifyWrapped_David.jrxml\u003c/code\u003e, abre \u003cstrong\u003eDataset and Query Dialog\u003c/strong\u003e, pega la consulta \u003ccode\u003eSELECT ... FROM prueba_informes.canciones c JOIN prueba_informes.artistas a ON a.id = c.id_artista ORDER BY a.genero, a.nombre, c.titulo\u003c/code\u003e y pulsa \u003cstrong\u003eRead Fields\u003c/strong\u003e para cargar los 11 campos.",
                          "title":  "1. Preparar la BD artistas_canciones.sql y consulta JOIN"
                      },
                      {
                          "detail":  "En \u003ccode\u003eOutline → Parameters\u003c/code\u003e, crea un parámetro \u003ccode\u003eInteger\u003c/code\u003e (\u003ccode\u003eanioMinimo\u003c/code\u003e según el enunciado; \u003ccode\u003eanioMaximo\u003c/code\u003e en el archivo entregado) con valor por defecto \u003ccode\u003e1990\u003c/code\u003e. Vuelve a abrir el editor SQL y añade \u003ccode\u003eWHERE c.anio_lanzamiento \u0026gt;= $P{anioMaximo}\u003c/code\u003e justo entre el \u003ccode\u003eJOIN\u003c/code\u003e y el \u003ccode\u003eORDER BY\u003c/code\u003e.",
                          "title":  "2. Crear el parámetro de año y filtrar la consulta"
                      },
                      {
                          "detail":  "En \u003ccode\u003eTitle\u003c/code\u003e coloca el título \u003ccode\u003eSPOTIFY WRAPPED\u003c/code\u003e con fondo verde Spotify (\u003ccode\u003e#1ED760\u003c/code\u003e), texto blanco \u003ccode\u003e37pt\u003c/code\u003e, dos logos a los lados y subtítulo dinámico \u003ccode\u003e\"Canciones a partir del año \" + $P{anioMaximo}\u003c/code\u003e. En \u003ccode\u003eColumn Header\u003c/code\u003e usa azul (\u003ccode\u003e#199CFA\u003c/code\u003e) para columnas de canción (\u003cem\u003eTítulo, Álbum, Año, Escuchas\u003c/em\u003e) y verde (\u003ccode\u003e#419170\u003c/code\u003e) para columnas de artista (\u003cem\u003eArtista, País\u003c/em\u003e), manteniendo los mismos anchos en \u003ccode\u003eDetail\u003c/code\u003e.",
                          "title":  "3. Cabecera temática Spotify y tabla diferenciada"
                      },
                      {
                          "detail":  "Crea el grupo \u003ccode\u003eGrupoGenero\u003c/code\u003e sobre \u003ccode\u003e$F{genero}\u003c/code\u003e con cabecera y pie. En \u003ccode\u003eGroup Header\u003c/code\u003e pon \u003ccode\u003e$F{genero}\u003c/code\u003e con fondo amarillo (\u003ccode\u003e#DBDB48\u003c/code\u003e), borde sólido y ancho completo (\u003ccode\u003e555px\u003c/code\u003e) para separar visualmente \u003cem\u003eAlternativa, Electrónica, Pop, Rock y Urbano\u003c/em\u003e.",
                          "title":  "4. Crear el grupo GrupoGenero"
                      },
                      {
                          "detail":  "Crea 4 variables con \u003ccode\u003eReset Type: Group (GrupoGenero)\u003c/code\u003e: \u003ccode\u003ecancionesGenero\u003c/code\u003e (\u003ccode\u003eCount\u003c/code\u003e de \u003ccode\u003etitulo\u003c/code\u003e), \u003ccode\u003eduracionMediaGenero\u003c/code\u003e (\u003ccode\u003eAverage\u003c/code\u003e de \u003ccode\u003eduracion_seg\u003c/code\u003e), \u003ccode\u003esumaTotal\u003c/code\u003e (\u003ccode\u003eSum\u003c/code\u003e de \u003ccode\u003eescuchas_mensuales\u003c/code\u003e) y \u003ccode\u003eoyentes\u003c/code\u003e (\u003ccode\u003eAverage\u003c/code\u003e de \u003ccode\u003eoyentes_mensuales\u003c/code\u003e). Para \u003ccode\u003eduracionMediaGenero\u003c/code\u003e, ponlo en su propio \u003ccode\u003eText Field\u003c/code\u003e con \u003cstrong\u003ePattern\u003c/strong\u003e \u003ccode\u003e#,##0.0 \"s\"\u003c/code\u003e para limitar a 1 decimal y evitar decimales infinitos.",
                          "title":  "5. Variables por género y formato de decimales"
                      },
                      {
                          "detail":  "Añade 2 variables con \u003ccode\u003eReset Type: Report\u003c/code\u003e: \u003ccode\u003etotalCanciones\u003c/code\u003e (\u003ccode\u003eCount\u003c/code\u003e de \u003ccode\u003etitulo\u003c/code\u003e) y \u003ccode\u003enumeroArtistas\u003c/code\u003e (\u003ccode\u003eDistinctCount\u003c/code\u003e de \u003ccode\u003eartista\u003c/code\u003e) y muéstralas bajo el banner verde \u003ccode\u003eRESUMEN - ESTADÍSTICAS\u003c/code\u003e. Debajo inserta un \u003cstrong\u003ePie Chart\u003c/strong\u003e con \u003ccode\u003eEvaluation Time: Report\u003c/code\u003e, \u003ccode\u003eIncrement Type: Group (GrupoGenero)\u003c/code\u003e, \u003ccode\u003eKey: $F{genero}\u003c/code\u003e, \u003ccode\u003eValue: $V{cancionesGenero}\u003c/code\u003e y \u003ccode\u003eLabel: $F{genero} + \" (\" + $V{cancionesGenero} + \")\"\u003c/code\u003e.",
                          "title":  "6. Resumen global y Gráfico Circular (Pie) en Summary"
                      },
                      {
                          "detail":  "Inserta un \u003cstrong\u003eBar Chart\u003c/strong\u003e en \u003ccode\u003eSummary\u003c/code\u003e con \u003ccode\u003eIncrement Type: Group (GrupoGenero)\u003c/code\u003e y \u003cstrong\u003e2 series\u003c/strong\u003e que compartan la misma \u003ccode\u003eCategory Expression: $F{genero}\u003c/code\u003e:\u003cbr\u003e\u0026bull; \u003cstrong\u003eSerie 1:\u003c/strong\u003e \u003ccode\u003e\"Número de canciones\"\u003c/code\u003e → \u003ccode\u003e$V{cancionesGenero}\u003c/code\u003e\u003cbr\u003e\u0026bull; \u003cstrong\u003eSerie 2:\u003c/strong\u003e \u003ccode\u003e\"Escuchas (millones)\"\u003c/code\u003e → \u003ccode\u003e$V{sumaTotal} / 1000000\u003c/code\u003e (dividir entre 1 millón permite comparar ambas barras en el mismo eje).",
                          "title":  "7. Gráfico de Barras con 2 series comparables"
                      },
                      {
                          "detail":  "Elimina \u003ccode\u003ePage Header\u003c/code\u003e y \u003ccode\u003eColumn Footer\u003c/code\u003e, añade \u003ccode\u003e\"Página \" + $V{PAGE_NUMBER}\u003c/code\u003e y \u003ccode\u003e\" de \" + $V{PAGE_NUMBER}\u003c/code\u003e (\u003ccode\u003eReport\u003c/code\u003e) en \u003ccode\u003ePage Footer\u003c/code\u003e y exporta dos PDFs variando el parámetro: con \u003cstrong\u003e1990\u003c/strong\u003e salen \u003cem\u003e100 canciones / 26 artistas\u003c/em\u003e (6 págs.) y con \u003cstrong\u003e2018\u003c/strong\u003e salen \u003cem\u003e42 canciones / 16 artistas\u003c/em\u003e (4 págs.).",
                          "title":  "8. Limpiar bandas y exportar dos PDFs comparativos"
                      }
                  ]
    },
    {
        "exercise":  "SpotifyWrapped_DavidEscuderoCoca",
        "summary":  "Consulta SQL con JOIN entre prueba_informes.canciones y artistas, filtro \u003e= $P{anioMaximo} y ORDER BY género, artista y título.",
        "id":  "act-03-sql",
        "filename":  "consulta_spotify.sql",
        "type":  "sql",
        "topic":  "Actividad 03",
        "lang":  "sql",
        "code":  "-- Base de datos: artistas_canciones.sql (esquema prueba_informes)\n-- Consulta JOIN con filtro dinámico por año y ordenación para agrupar por género:\nSELECT\n    c.titulo,\n    c.album,\n    c.anio_lanzamiento,\n    c.duracion_seg,\n    c.escuchas_mensuales,\n    c.explicita,\n    a.nombre AS artista,\n    a.tipo,\n    a.genero,\n    a.pais,\n    a.oyentes_mensuales\nFROM prueba_informes.canciones c\nJOIN prueba_informes.artistas a ON a.id = c.id_artista\nWHERE c.anio_lanzamiento \u003e= $P{anioMaximo}\nORDER BY a.genero, a.nombre, c.titulo",
        "path":  "UNIDAD04/SpotifyWrapped_DavidEscuderoCoca/SpotifyWrapped_David.jrxml → \u003cquery\u003e"
    },
    {
        "exercise":  "SpotifyWrapped_DavidEscuderoCoca",
        "summary":  "Las 6 variables ($V{} por grupo y globales con DistinctCount) junto con las expresiones exactas del Pie Chart y Bar Chart de 2 series.",
        "id":  "act-03-expr",
        "filename":  "variables_y_graficos_spotify.java",
        "type":  "expr",
        "topic":  "Actividad 03",
        "lang":  "java",
        "code":  "// ==================== PARÁMETRO ($P{}) ====================\n// En el .jrxml: anioMaximo (en el enunciado: anioMinimo)\n// Class: java.lang.Integer | Default Value Expression: 1990\n// Subtítulo dinámico en Title:\n\"Canciones a partir del año \" + $P{anioMaximo}\n\n// ==================== VARIABLES POR GÉNERO (Reset Type: Group / GrupoGenero) ====================\n$V{cancionesGenero}     // Count   | $F{titulo}            | Integer\n$V{duracionMediaGenero} // Average | $F{duracion_seg}      | Double  (Pattern: #,##0.0 \"s\")\n$V{sumaTotal}           // Sum     | $F{escuchas_mensuales}| Long\n$V{oyentes}             // Average | $F{oyentes_mensuales} | Long\n\n// Text Fields en Group Footer:\n\"Números de canciones: \" + $V{cancionesGenero}\n\"Total: \" + $V{sumaTotal}\n\"Media de oyentes: \" + $V{oyentes}\n\n// ==================== VARIABLES GLOBALES EN SUMMARY (Reset Type: Report) ====================\n$V{totalCanciones}      // Count         | $F{titulo}  | Long\n$V{numeroArtistas}      // DistinctCount | $F{artista} | Long\n\n// ==================== GRÁFICO CIRCULAR (Pie Chart en Summary) ====================\n// Evaluation Time: Report | Increment Type: Group (GrupoGenero)\n// Key Expression:   $F{genero}\n// Value Expression: $V{cancionesGenero}\n// Label Expression: $F{genero} + \" (\" + $V{cancionesGenero} + \")\"\n\n// ==================== GRÁFICO DE BARRAS (2 Series en Summary) ====================\n// Evaluation Time: Report | Increment Type: Group (GrupoGenero)\n// Serie 1 -\u003e Series: \"Número de canciones\"  | Category: $F{genero} | Value: $V{cancionesGenero}\n// Serie 2 -\u003e Series: \"Escuchas (millones)\"  | Category: $F{genero} | Value: $V{sumaTotal} / 1000000",
        "path":  "UNIDAD04/SpotifyWrapped_DavidEscuderoCoca/SpotifyWrapped_David.jrxml → Variables y Gráficos"
    },
    {
        "exercise":  "SpotifyWrapped_DavidEscuderoCoca",
        "summary":  "Plantilla XML completa de Jaspersoft Studio 7.0.8 para Spotify Wrapped (JOIN, parámetro, GrupoGenero, 6 variables, Pie Chart y Bar Chart).",
        "id":  "act-03-jrxml",
        "filename":  "SpotifyWrapped_David.jrxml",
        "swatches":  [
                         {
                             "name":  "Verde Spotify",
                             "hex":  "#1ED760"
                         },
                         {
                             "name":  "Grupo Género",
                             "hex":  "#DBDB48"
                         },
                         {
                             "name":  "Col. Canciones",
                             "hex":  "#199CFA"
                         },
                         {
                             "name":  "Col. Artistas",
                             "hex":  "#419170"
                         }
                     ],
        "type":  "jrxml",
        "topic":  "Actividad 03",
        "lang":  "xml",
        "code":  "\u003c!-- Created with Jaspersoft Studio version 7.0.8.final using JasperReports Library version 7.0.8-6f896111  --\u003e\n\u003cjasperReport name=\"SpotifyWrapped_David\" language=\"java\" pageWidth=\"595\" pageHeight=\"842\" columnWidth=\"555\" leftMargin=\"20\" rightMargin=\"20\" topMargin=\"20\" bottomMargin=\"20\" uuid=\"8ce9c447-2b99-4b2a-b92b-5d8d6d04bedb\"\u003e\n\t\u003cproperty name=\"com.jaspersoft.studio.data.sql.tables\" value=\"\"/\u003e\n\t\u003cproperty name=\"com.jaspersoft.studio.data.defaultdataadapter\" value=\"SpotifyWrapped\"/\u003e\n\t\u003cparameter name=\"anioMaximo\" class=\"java.lang.Integer\"\u003e\n\t\t\u003cdefaultValueExpression\u003e\u003c![CDATA[1990]]\u003e\u003c/defaultValueExpression\u003e\n\t\u003c/parameter\u003e\n\t\u003cquery language=\"SQL\"\u003e\u003c![CDATA[SELECT\n    c.titulo,\n    c.album,\n    c.anio_lanzamiento,\n    c.duracion_seg,\n    c.escuchas_mensuales,\n    c.explicita,\n    a.nombre AS artista,\n    a.tipo,\n    a.genero,\n    a.pais,\n    a.oyentes_mensuales\nFROM prueba_informes.canciones c\nJOIN prueba_informes.artistas a ON a.id = c.id_artista\nWHERE c.anio_lanzamiento \u003e= $P{anioMaximo}\nORDER BY a.genero, a.nombre, c.titulo]]\u003e\u003c/query\u003e\n\t\u003cfield name=\"titulo\" class=\"java.lang.String\"\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"titulo\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"titulo\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"canciones\"/\u003e\n\t\u003c/field\u003e\n\t\u003cfield name=\"album\" class=\"java.lang.String\"\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"album\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"album\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"canciones\"/\u003e\n\t\u003c/field\u003e\n\t\u003cfield name=\"anio_lanzamiento\" class=\"java.lang.Integer\"\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"anio_lanzamiento\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"anio_lanzamiento\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"canciones\"/\u003e\n\t\u003c/field\u003e\n\t\u003cfield name=\"duracion_seg\" class=\"java.lang.Integer\"\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"duracion_seg\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"duracion_seg\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"canciones\"/\u003e\n\t\u003c/field\u003e\n\t\u003cfield name=\"escuchas_mensuales\" class=\"java.lang.Long\"\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"escuchas_mensuales\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"escuchas_mensuales\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"canciones\"/\u003e\n\t\u003c/field\u003e\n\t\u003cfield name=\"explicita\" class=\"java.lang.String\"\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"explicita\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"explicita\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"canciones\"/\u003e\n\t\u003c/field\u003e\n\t\u003cfield name=\"artista\" class=\"java.lang.String\"\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"nombre\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"artista\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"artistas\"/\u003e\n\t\u003c/field\u003e\n\t\u003cfield name=\"tipo\" class=\"java.lang.String\"\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"tipo\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"tipo\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"artistas\"/\u003e\n\t\u003c/field\u003e\n\t\u003cfield name=\"genero\" class=\"java.lang.String\"\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"genero\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"genero\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"artistas\"/\u003e\n\t\u003c/field\u003e\n\t\u003cfield name=\"pais\" class=\"java.lang.String\"\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"pais\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"pais\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"artistas\"/\u003e\n\t\u003c/field\u003e\n\t\u003cfield name=\"oyentes_mensuales\" class=\"java.lang.Long\"\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.name\" value=\"oyentes_mensuales\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.label\" value=\"oyentes_mensuales\"/\u003e\n\t\t\u003cproperty name=\"com.jaspersoft.studio.field.tree.path\" value=\"artistas\"/\u003e\n\t\u003c/field\u003e\n\t\u003cvariable name=\"cancionesGenero\" resetType=\"Group\" calculation=\"Count\" resetGroup=\"GrupoGenero\" class=\"java.lang.Integer\"\u003e\n\t\t\u003cexpression\u003e\u003c![CDATA[$F{titulo}]]\u003e\u003c/expression\u003e\n\t\u003c/variable\u003e\n\t\u003cvariable name=\"duracionMediaGenero\" resetType=\"Group\" calculation=\"Average\" resetGroup=\"GrupoGenero\" class=\"java.lang.Double\"\u003e\n\t\t\u003cexpression\u003e\u003c![CDATA[$F{duracion_seg}]]\u003e\u003c/expression\u003e\n\t\u003c/variable\u003e\n\t\u003cvariable name=\"oyentes\" resetType=\"Group\" calculation=\"Average\" resetGroup=\"GrupoGenero\" class=\"java.lang.Long\"\u003e\n\t\t\u003cexpression\u003e\u003c![CDATA[$F{oyentes_mensuales}]]\u003e\u003c/expression\u003e\n\t\u003c/variable\u003e\n\t\u003cvariable name=\"sumaTotal\" resetType=\"Group\" calculation=\"Sum\" resetGroup=\"GrupoGenero\" class=\"java.lang.Long\"\u003e\n\t\t\u003cexpression\u003e\u003c![CDATA[$F{escuchas_mensuales}]]\u003e\u003c/expression\u003e\n\t\u003c/variable\u003e\n\t\u003cvariable name=\"totalCanciones\" calculation=\"Count\" class=\"java.lang.Long\"\u003e\n\t\t\u003cexpression\u003e\u003c![CDATA[$F{titulo}]]\u003e\u003c/expression\u003e\n\t\u003c/variable\u003e\n\t\u003cvariable name=\"numeroArtistas\" calculation=\"DistinctCount\" class=\"java.lang.Long\"\u003e\n\t\t\u003cexpression\u003e\u003c![CDATA[$F{artista}]]\u003e\u003c/expression\u003e\n\t\u003c/variable\u003e\n\t\u003cgroup name=\"GrupoGenero\"\u003e\n\t\t\u003cexpression\u003e\u003c![CDATA[$F{genero}]]\u003e\u003c/expression\u003e\n\t\t\u003cgroupHeader\u003e\n\t\t\t\u003cband height=\"40\"\u003e\n\t\t\t\t\u003celement kind=\"textField\" uuid=\"58f21f2c-d9a7-4edb-90c1-bcf515c92a75\" x=\"0\" y=\"0\" width=\"555\" height=\"40\" backcolor=\"#DBDB48\" mode=\"Opaque\" fontSize=\"22.0\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\t\t\u003cbox\u003e\n\t\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003c/box\u003e\n\t\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{genero}]]\u003e\u003c/expression\u003e\n\t\t\t\t\u003c/element\u003e\n\t\t\t\u003c/band\u003e\n\t\t\u003c/groupHeader\u003e\n\t\t\u003cgroupFooter\u003e\n\t\t\t\u003cband height=\"51\"\u003e\n\t\t\t\t\u003celement kind=\"textField\" uuid=\"b2c3aa8d-1c21-4ed1-aa45-464a16bc7ea3\" x=\"0\" y=\"0\" width=\"126\" height=\"30\" fontSize=\"9.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\t\t\u003cexpression\u003e\u003c![CDATA[\"Números de canciones: \" + $V{cancionesGenero}]]\u003e\u003c/expression\u003e\n\t\t\t\t\u003c/element\u003e\n\t\t\t\t\u003celement kind=\"textField\" uuid=\"87ded984-217f-49d8-ad34-5998d7686f60\" x=\"126\" y=\"0\" width=\"117\" height=\"30\" fontSize=\"9.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\t\t\u003cexpression\u003e\u003c![CDATA[\"Duración media en seg: \"]]\u003e\u003c/expression\u003e\n\t\t\t\t\u003c/element\u003e\n\t\t\t\t\u003celement kind=\"textField\" uuid=\"860988c3-8e05-4cde-b2fd-4e18c2770be2\" x=\"243\" y=\"0\" width=\"107\" height=\"30\" fontSize=\"13.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\t\t\u003cbox\u003e\n\t\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003c/box\u003e\n\t\t\t\t\t\u003cexpression\u003e\u003c![CDATA[\"Total: \" + $V{sumaTotal}]]\u003e\u003c/expression\u003e\n\t\t\t\t\u003c/element\u003e\n\t\t\t\t\u003celement kind=\"textField\" uuid=\"d8731f3e-ed02-455e-b201-e4c931c12a66\" x=\"350\" y=\"0\" width=\"204\" height=\"30\" fontSize=\"13.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\t\t\u003cexpression\u003e\u003c![CDATA[\"Media de oyentes: \" + $V{oyentes}]]\u003e\u003c/expression\u003e\n\t\t\t\t\u003c/element\u003e\n\t\t\t\t\u003celement kind=\"textField\" uuid=\"dad79cc0-8440-4260-8fc0-f052d5efc33d\" x=\"126\" y=\"24\" width=\"117\" height=\"20\" fontSize=\"9.0\" pattern=\"#,##0.0 \u0026quot;s\u0026quot;\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Top\"\u003e\n\t\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$V{duracionMediaGenero}]]\u003e\u003c/expression\u003e\n\t\t\t\t\u003c/element\u003e\n\t\t\t\u003c/band\u003e\n\t\t\u003c/groupFooter\u003e\n\t\u003c/group\u003e\n\t\u003cbackground splitType=\"Stretch\"/\u003e\n\t\u003ctitle height=\"116\" splitType=\"Stretch\"\u003e\n\t\t\u003celement kind=\"image\" uuid=\"57173124-7e19-42a9-82f0-2b7a1a520039\" x=\"1\" y=\"10\" width=\"88\" height=\"60\"\u003e\n\t\t\t\u003cexpression\u003e\u003c![CDATA[\"https://m.media-amazon.com/images/I/31B2Nyzd8XL.png\"]]\u003e\u003c/expression\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"staticText\" uuid=\"70edc7ef-f8b7-4167-8ac6-45791cb4b7af\" x=\"60\" y=\"10\" width=\"436\" height=\"60\" forecolor=\"#FFFFFF\" backcolor=\"#1ED760\" mode=\"Opaque\" fontName=\"Candara\" fontSize=\"37.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003ctext\u003e\u003c![CDATA[SPOTIFY WRAPPED]]\u003e\u003c/text\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"image\" uuid=\"d2247bb9-9a98-4c18-8faa-fd4a3016687e\" x=\"496\" y=\"10\" width=\"88\" height=\"60\"\u003e\n\t\t\t\u003cexpression\u003e\u003c![CDATA[\"https://m.media-amazon.com/images/I/31B2Nyzd8XL.png\"]]\u003e\u003c/expression\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"textField\" uuid=\"59df3e14-b7d5-4ad9-ab5d-ff2b030cc0f3\" x=\"123\" y=\"76\" width=\"310\" height=\"30\" fontSize=\"13.0\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003cexpression\u003e\u003c![CDATA[\"Canciones a partir del año \" + $P{anioMaximo}]]\u003e\u003c/expression\u003e\n\t\t\u003c/element\u003e\n\t\u003c/title\u003e\n\t\u003ccolumnHeader height=\"30\" splitType=\"Stretch\"\u003e\n\t\t\u003celement kind=\"staticText\" uuid=\"0934e72c-8a71-4fab-ad50-61aa733779d5\" x=\"0\" y=\"0\" width=\"126\" height=\"30\" backcolor=\"#199CFA\" mode=\"Opaque\" fontSize=\"15.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"ac72efe2-8f83-4a28-96e4-99e4be3d06e8\"/\u003e\n\t\t\t\u003cbox\u003e\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\u003c/box\u003e\n\t\t\t\u003ctext\u003e\u003c![CDATA[Título]]\u003e\u003c/text\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"staticText\" uuid=\"44e6e31d-a95e-4bfa-8dfc-b575bf8734ea\" x=\"126\" y=\"0\" width=\"70\" height=\"30\" backcolor=\"#199CFA\" mode=\"Opaque\" fontSize=\"15.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"934120cf-afbc-4351-ac80-143d86f1b161\"/\u003e\n\t\t\t\u003cbox\u003e\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\u003c/box\u003e\n\t\t\t\u003ctext\u003e\u003c![CDATA[Álbum]]\u003e\u003c/text\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"staticText\" uuid=\"86a2ce2e-ca26-4edd-ac7c-eebef7bda6ca\" x=\"196\" y=\"0\" width=\"47\" height=\"30\" backcolor=\"#199CFA\" mode=\"Opaque\" fontSize=\"15.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"09578c77-ddad-4c2b-adf8-4a41a8c7fbef\"/\u003e\n\t\t\t\u003cbox\u003e\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\u003c/box\u003e\n\t\t\t\u003ctext\u003e\u003c![CDATA[Año]]\u003e\u003c/text\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"staticText\" uuid=\"a9624e13-963d-4e1d-aad7-c77c562de974\" x=\"243\" y=\"0\" width=\"107\" height=\"30\" backcolor=\"#199CFA\" mode=\"Opaque\" fontSize=\"15.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"474aff39-bd32-48f0-b209-2269741adf57\"/\u003e\n\t\t\t\u003cbox\u003e\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\u003c/box\u003e\n\t\t\t\u003ctext\u003e\u003c![CDATA[Escuchas]]\u003e\u003c/text\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"staticText\" uuid=\"fc1fa4d4-db38-4810-a2c1-7da540fe9726\" x=\"350\" y=\"0\" width=\"135\" height=\"30\" backcolor=\"#419170\" mode=\"Opaque\" fontSize=\"15.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"42eb55f6-40a2-46c7-87b1-dcc50e8814c2\"/\u003e\n\t\t\t\u003cbox\u003e\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\u003c/box\u003e\n\t\t\t\u003ctext\u003e\u003c![CDATA[Artista]]\u003e\u003c/text\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"staticText\" uuid=\"23e12ca4-6d8d-4384-acfe-4802612f751e\" x=\"485\" y=\"0\" width=\"70\" height=\"30\" backcolor=\"#419170\" mode=\"Opaque\" fontSize=\"15.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"1c899bd2-78de-4562-a67e-b15e3c4de09a\"/\u003e\n\t\t\t\u003cbox\u003e\n\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\u003c/box\u003e\n\t\t\t\u003ctext\u003e\u003c![CDATA[País]]\u003e\u003c/text\u003e\n\t\t\u003c/element\u003e\n\t\u003c/columnHeader\u003e\n\t\u003cdetail\u003e\n\t\t\u003cband height=\"30\" splitType=\"Stretch\"\u003e\n\t\t\t\u003celement kind=\"textField\" uuid=\"e8d8a71c-9db6-48d1-9267-df5f2c548178\" x=\"0\" y=\"0\" width=\"126\" height=\"30\" fontSize=\"10.0\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"ac72efe2-8f83-4a28-96e4-99e4be3d06e8\"/\u003e\n\t\t\t\t\u003cbox\u003e\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003c/box\u003e\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{titulo}]]\u003e\u003c/expression\u003e\n\t\t\t\u003c/element\u003e\n\t\t\t\u003celement kind=\"textField\" uuid=\"373e59f9-b21c-4779-9622-039838144bdd\" x=\"126\" y=\"0\" width=\"70\" height=\"30\" fontSize=\"10.0\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"934120cf-afbc-4351-ac80-143d86f1b161\"/\u003e\n\t\t\t\t\u003cbox\u003e\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003c/box\u003e\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{album}]]\u003e\u003c/expression\u003e\n\t\t\t\u003c/element\u003e\n\t\t\t\u003celement kind=\"textField\" uuid=\"83a34f78-cd37-49eb-b779-1468cc0bcd85\" x=\"196\" y=\"0\" width=\"47\" height=\"30\" fontSize=\"10.0\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"09578c77-ddad-4c2b-adf8-4a41a8c7fbef\"/\u003e\n\t\t\t\t\u003cbox\u003e\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003c/box\u003e\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{anio_lanzamiento}]]\u003e\u003c/expression\u003e\n\t\t\t\u003c/element\u003e\n\t\t\t\u003celement kind=\"textField\" uuid=\"3d73b4e4-151b-4da5-8cc7-33dd51266534\" x=\"243\" y=\"0\" width=\"107\" height=\"30\" fontSize=\"10.0\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"474aff39-bd32-48f0-b209-2269741adf57\"/\u003e\n\t\t\t\t\u003cbox\u003e\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003c/box\u003e\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{escuchas_mensuales}]]\u003e\u003c/expression\u003e\n\t\t\t\u003c/element\u003e\n\t\t\t\u003celement kind=\"textField\" uuid=\"f1aaee18-e621-4bbd-8568-5fd51629c136\" x=\"350\" y=\"0\" width=\"135\" height=\"30\" fontSize=\"10.0\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"42eb55f6-40a2-46c7-87b1-dcc50e8814c2\"/\u003e\n\t\t\t\t\u003cbox\u003e\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003c/box\u003e\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{artista}]]\u003e\u003c/expression\u003e\n\t\t\t\u003c/element\u003e\n\t\t\t\u003celement kind=\"textField\" uuid=\"7a5d71be-8491-4eb5-8c88-aaa96d9a6a47\" x=\"485\" y=\"0\" width=\"70\" height=\"30\" fontSize=\"10.0\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\t\u003cproperty name=\"com.jaspersoft.studio.spreadsheet.connectionID\" value=\"1c899bd2-78de-4562-a67e-b15e3c4de09a\"/\u003e\n\t\t\t\t\u003cbox\u003e\n\t\t\t\t\t\u003ctopPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003cleftPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003cbottomPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\t\u003crightPen lineWidth=\"1.0\" lineStyle=\"Solid\" lineColor=\"#000000\"/\u003e\n\t\t\t\t\u003c/box\u003e\n\t\t\t\t\u003cexpression\u003e\u003c![CDATA[$F{pais}]]\u003e\u003c/expression\u003e\n\t\t\t\u003c/element\u003e\n\t\t\u003c/band\u003e\n\t\u003c/detail\u003e\n\t\u003cpageFooter height=\"30\" splitType=\"Stretch\"\u003e\n\t\t\u003celement kind=\"textField\" uuid=\"9d89ea6e-b261-4fa9-a443-a2fb325531d5\" x=\"182\" y=\"0\" width=\"100\" height=\"30\" fontSize=\"15.0\" bold=\"true\" hTextAlign=\"Right\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003cexpression\u003e\u003c![CDATA[\"Página \" + $V{PAGE_NUMBER}]]\u003e\u003c/expression\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"textField\" uuid=\"c3bce63b-c2a9-4655-bbee-6f9bd31ac045\" x=\"282\" y=\"0\" width=\"100\" height=\"30\" fontSize=\"15.0\" evaluationTime=\"Report\" bold=\"true\" hTextAlign=\"Left\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003cexpression\u003e\u003c![CDATA[\" de \" + $V{PAGE_NUMBER}]]\u003e\u003c/expression\u003e\n\t\t\u003c/element\u003e\n\t\u003c/pageFooter\u003e\n\t\u003csummary height=\"493\" splitType=\"Stretch\"\u003e\n\t\t\u003celement kind=\"chart\" uuid=\"cd189455-c5db-46f8-a831-600b57ae4b27\" x=\"60\" y=\"303\" width=\"470\" height=\"190\" evaluationTime=\"Report\" chartType=\"bar\"\u003e\n\t\t\t\u003cdataset kind=\"category\" resetType=\"Report\" incrementType=\"Group\" incrementGroup=\"GrupoGenero\"\u003e\n\t\t\t\t\u003cseries\u003e\n\t\t\t\t\t\u003cseriesExpression\u003e\u003c![CDATA[\"Número de canciones\"]]\u003e\u003c/seriesExpression\u003e\n\t\t\t\t\t\u003ccategoryExpression\u003e\u003c![CDATA[$F{genero}]]\u003e\u003c/categoryExpression\u003e\n\t\t\t\t\t\u003cvalueExpression\u003e\u003c![CDATA[$V{cancionesGenero}]]\u003e\u003c/valueExpression\u003e\n\t\t\t\t\u003c/series\u003e\n\t\t\t\t\u003cseries\u003e\n\t\t\t\t\t\u003cseriesExpression\u003e\u003c![CDATA[\"Escuchas (millones)\"]]\u003e\u003c/seriesExpression\u003e\n\t\t\t\t\t\u003ccategoryExpression\u003e\u003c![CDATA[$F{genero}]]\u003e\u003c/categoryExpression\u003e\n\t\t\t\t\t\u003cvalueExpression\u003e\u003c![CDATA[$V{sumaTotal} / 1000000]]\u003e\u003c/valueExpression\u003e\n\t\t\t\t\u003c/series\u003e\n\t\t\t\u003c/dataset\u003e\n\t\t\t\u003cplot categoryAxisLabelColor=\"#000000\" categoryAxisTickLabelColor=\"#000000\" categoryAxisLineColor=\"#000000\" valueAxisLabelColor=\"#000000\" valueAxisTickLabelColor=\"#000000\" valueAxisLineColor=\"#000000\"\u003e\n\t\t\t\t\u003citemLabel/\u003e\n\t\t\t\u003c/plot\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"chart\" uuid=\"78142e29-8f82-4bf7-a385-227a66710f83\" x=\"60\" y=\"102\" width=\"470\" height=\"188\" evaluationTime=\"Report\" chartType=\"pie\"\u003e\n\t\t\t\u003cdataset kind=\"pie\" resetType=\"Report\" incrementType=\"Group\" incrementGroup=\"GrupoGenero\"\u003e\n\t\t\t\t\u003cseries\u003e\n\t\t\t\t\t\u003ckeyExpression\u003e\u003c![CDATA[$F{genero}]]\u003e\u003c/keyExpression\u003e\n\t\t\t\t\t\u003cvalueExpression\u003e\u003c![CDATA[$V{cancionesGenero}]]\u003e\u003c/valueExpression\u003e\n\t\t\t\t\t\u003clabelExpression\u003e\u003c![CDATA[$F{genero} + \" (\" + $V{cancionesGenero} + \")\"]]\u003e\u003c/labelExpression\u003e\n\t\t\t\t\u003c/series\u003e\n\t\t\t\u003c/dataset\u003e\n\t\t\t\u003cplot\u003e\n\t\t\t\t\u003citemLabel/\u003e\n\t\t\t\u003c/plot\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"staticText\" uuid=\"2ba372c7-5a2d-43c6-95cb-fe3618896cd2\" x=\"0\" y=\"10\" width=\"554\" height=\"30\" backcolor=\"#1ED760\" mode=\"Opaque\" fontSize=\"21.0\" bold=\"true\" hTextAlign=\"Center\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003ctext\u003e\u003c![CDATA[RESUMEN - ESTADÍSITCAS]]\u003e\u003c/text\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"staticText\" uuid=\"c4243c99-3815-4e48-8f60-f740e611d87c\" x=\"60\" y=\"60\" width=\"178\" height=\"30\" fontSize=\"13.0\" bold=\"true\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003ctext\u003e\u003c![CDATA[Número de canciones:]]\u003e\u003c/text\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"staticText\" uuid=\"d03c9f15-4b0f-4eb2-9bf2-6f248e15f0ca\" x=\"352\" y=\"60\" width=\"178\" height=\"30\" fontSize=\"13.0\" bold=\"true\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003ctext\u003e\u003c![CDATA[Número de artistas:]]\u003e\u003c/text\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"textField\" uuid=\"41971ab7-0c12-4df2-b4e8-bc9bc2b59325\" x=\"202\" y=\"60\" width=\"50\" height=\"30\" fontSize=\"13.0\" bold=\"true\" hTextAlign=\"Left\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003cexpression\u003e\u003c![CDATA[$V{totalCanciones}]]\u003e\u003c/expression\u003e\n\t\t\u003c/element\u003e\n\t\t\u003celement kind=\"textField\" uuid=\"7dca418d-bbdf-47f5-a911-3735ad2d0cf3\" x=\"479\" y=\"60\" width=\"36\" height=\"30\" fontSize=\"13.0\" bold=\"true\" hTextAlign=\"Left\" vTextAlign=\"Middle\"\u003e\n\t\t\t\u003cexpression\u003e\u003c![CDATA[$V{numeroArtistas}]]\u003e\u003c/expression\u003e\n\t\t\u003c/element\u003e\n\t\u003c/summary\u003e\n\u003c/jasperReport\u003e\r\n",
        "path":  "UNIDAD04/SpotifyWrapped_DavidEscuderoCoca/SpotifyWrapped_David.jrxml"
    }
];

// =========================================================================
// 2. ESTADO DE LA APLICACIÓN Y METADATOS
// =========================================================================
const TOPICS_META = {
  "Actividad 01": {
    desc: "Catálogo de juegos (MySQL, cabecera dinámica, tabla con bordes y paginación)",
    accent: "text-android border-android/30 bg-android/10"
  },
  "Actividad 02": {
    desc: "Grupos en el catálogo (Parámetro $P{precioMax}, GroupPlataforma, $V{} y gráfico)",
    accent: "text-compose border-compose/30 bg-compose/10"
  },
  "Actividad 03": {
    desc: "Spotify Wrapped (JOIN SQL, $P{anio}, GrupoGenero, 6 variables y 2 gráficos)",
    accent: "text-diPink border-diPink/30 bg-diPink/10"
  }
};

let activeTypeFilter = "all";
let activeTopicFilter = "all";
let searchQuery = "";
let allCollapsed = false;
let collapsedIds = new Set();

// =========================================================================
// 3. ICONOS SVG POR TIPO DE RECURSO / ARCHIVO
// =========================================================================
function getTypeMeta(type) {
  if (type === "guide") {
    return {
      label: "Guía paso a paso",
      badgeClass: "bg-emerald-500/15 text-emerald-700 dark:text-android border-emerald-500/30",
      dotClass: "bg-android",
      iconBg: "bg-android/15 text-emerald-600 dark:text-android border-android/30",
      svg: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`
    };
  }
  if (type === "sql") {
    return {
      label: "Consulta SQL",
      badgeClass: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
      dotClass: "bg-compose",
      iconBg: "bg-compose/15 text-blue-600 dark:text-blue-300 border-compose/30",
      svg: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`
    };
  }
  if (type === "expr") {
    return {
      label: "Expresiones $P/$V",
      badgeClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
      dotClass: "bg-amberData",
      iconBg: "bg-amberData/15 text-amber-600 dark:text-amber-300 border-amberData/30",
      svg: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>`
    };
  }
  return {
    label: "Plantilla .jrxml",
    badgeClass: "bg-fuchsia-500/15 text-fuchsia-700 dark:text-diPink border-fuchsia-500/30",
    dotClass: "bg-diPink",
    iconBg: "bg-diPink/15 text-fuchsia-600 dark:text-diPink border-diPink/30",
    svg: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`
  };
}

// =========================================================================
// 4. RESALTADOR DE SINTAXIS XML (.jrxml), SQL Y EXPRESIONES JASPER/JAVA
// =========================================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function highlightSql(code) {
  const escaped = escapeHtml(code);
  const sqlRegex = /(--[^\n]*)|(\$[PFV]\{[^}]+\})|\b(SELECT|FROM|JOIN|INNER|LEFT|RIGHT|ON|WHERE|ORDER|BY|GROUP|AS|AND|OR|ASC|DESC|LIMIT)\b|\b(\d+(?:\.\d+)?)\b/gi;
  return escaped.replace(sqlRegex, (match, comment, jasperVar, kw, num) => {
    if (comment) return `<span class="text-[#7e7a9e] italic">${comment}</span>`;
    if (jasperVar) return `<span class="text-amber-600 dark:text-[#ffd866] font-semibold">${jasperVar}</span>`;
    if (kw) return `<span class="text-[#C711E1] dark:text-[#ff79c6] font-semibold">${kw}</span>`;
    if (num) return `<span class="text-[#F88909] dark:text-[#ffb86c]">${num}</span>`;
    return match;
  });
}

function highlightJavaExpr(code) {
  const escaped = escapeHtml(code);
  const exprRegex = /(\/\/[^\n]*)|(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;)|(\$[PFV]\{[^}]+\})|\b(new|true|false|null|Double|Integer|Long|BigDecimal|String|Date|Count|Average|Sum|Highest|Lowest|DistinctCount|Report|Group|Now)\b|\b(\d+(?:\.\d+)?)\b/g;
  return escaped.replace(exprRegex, (match, comment, str, jasperVar, kw, num) => {
    if (comment) return `<span class="text-[#7e7a9e] italic">${comment}</span>`;
    if (str) return `<span class="text-emerald-700 dark:text-[#a9dc76]">${str}</span>`;
    if (jasperVar) return `<span class="text-amber-600 dark:text-[#ffd866] font-semibold">${jasperVar}</span>`;
    if (kw) return `<span class="text-[#7F52FF] dark:text-[#8be9fd] font-semibold">${kw}</span>`;
    if (num) return `<span class="text-[#F88909] dark:text-[#ffb86c]">${num}</span>`;
    return match;
  });
}

function highlightXml(code) {
  const escaped = escapeHtml(code);
  const xmlRegex = /(&lt;!--[\s\S]*?--&gt;)|(&lt;!\[CDATA\[[\s\S]*?\]\]&gt;)|(&lt;\/?[\w:.-]+|\/?&gt;)|(\b[\w:.-]+(?==))|(&quot;[^&]*?&quot;)/g;
  return escaped.replace(xmlRegex, (match, comment, cdata, tag, attr, str) => {
    if (comment) return `<span class="text-[#7e7a9e] italic">${comment}</span>`;
    if (cdata) {
      const inner = cdata.replace(/(\$[PFV]\{[^}]+\})/g, `<span class="text-amber-600 dark:text-[#ffd866] font-semibold">$1</span>`);
      return `<span class="text-emerald-700 dark:text-[#a9dc76]">${inner}</span>`;
    }
    if (tag) return `<span class="text-[#7F52FF] dark:text-[#38bdf8] font-semibold">${tag}</span>`;
    if (attr) return `<span class="text-amber-600 dark:text-[#ffd866]">${attr}</span>`;
    if (str) return `<span class="text-emerald-700 dark:text-[#a9dc76]">${str}</span>`;
    return match;
  });
}

function highlightCode(file) {
  if (file.lang === "xml") return highlightXml(file.code);
  if (file.lang === "sql") return highlightSql(file.code);
  return highlightJavaExpr(file.code);
}

// =========================================================================
// 5. RENDERIZADO DE ESTADÍSTICAS Y SIDEBAR
// =========================================================================
function renderStats() {
  const total = FILES_DATA.length;
  const projectsCount = new Set(FILES_DATA.map(f => `${f.topic}/${f.exercise}`)).size;
  const guideCount = FILES_DATA.filter(f => f.type === "guide").length;
  const sqlCount = FILES_DATA.filter(f => f.type === "sql").length;
  const exprCount = FILES_DATA.filter(f => f.type === "expr").length;
  const jrxmlCount = FILES_DATA.filter(f => f.type === "jrxml").length;

  const stats = [
    { label: "Actividades UT 04", value: projectsCount, color: "text-slate-900 dark:text-white", border: "border-slate-200 dark:border-ideBorder", dot: "bg-diPink" },
    { label: "Recursos totales", value: total, color: "text-blue-600 dark:text-compose", border: "border-compose/25", dot: "bg-compose" },
    { label: "Guías paso a paso", value: guideCount, color: "text-emerald-600 dark:text-android", border: "border-android/25", dot: "bg-android" },
    { label: "Consultas SQL", value: sqlCount, color: "text-blue-600 dark:text-compose", border: "border-compose/25", dot: "bg-compose" },
    { label: "Expresiones $P/$V", value: exprCount, color: "text-amber-600 dark:text-amberData", border: "border-amberData/25", dot: "bg-amberData" },
    { label: "Plantillas .jrxml", value: jrxmlCount, color: "text-fuchsia-600 dark:text-diPink", border: "border-diPink/25", dot: "bg-diPink" }
  ];

  document.getElementById("stats-grid").innerHTML = stats.map(s => `
    <div class="p-3.5 rounded-xl bg-white/90 dark:bg-ideCard/90 border ${s.border} shadow-xs flex flex-col justify-between">
      <div class="flex items-center justify-between">
        <span class="text-xs font-medium text-slate-500 dark:text-slate-400">${s.label}</span>
        <span class="w-2 h-2 rounded-full ${s.dot}"></span>
      </div>
      <div class="mt-2 text-2xl font-extrabold ${s.color}">${s.value}</div>
    </div>
  `).join("");

  const sidebarSub = document.getElementById("sidebar-subtitle");
  if (sidebarSub) sidebarSub.textContent = `${projectsCount} actividades · ${total} recursos`;
  const footerCount = document.getElementById("footer-count");
  if (footerCount) footerCount.textContent = `${projectsCount} actividades · ${total} recursos (Guías, SQL, $P/$V y .jrxml)`;
}

function groupByTopic(list) {
  return list.reduce((acc, item) => {
    if (!acc[item.topic]) acc[item.topic] = [];
    acc[item.topic].push(item);
    return acc;
  }, {});
}

function groupByExercise(list) {
  return list.reduce((acc, item) => {
    if (!acc[item.exercise]) acc[item.exercise] = [];
    acc[item.exercise].push(item);
    return acc;
  }, {});
}

function renderSidebar() {
  const nav = document.getElementById("sidebar-nav");
  const grouped = groupByTopic(FILES_DATA);

  nav.innerHTML = Object.entries(grouped).map(([topic, files]) => {
    const byProject = groupByExercise(files);
    return `
    <div>
      <div class="px-2 py-1 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        <a href="#sec-${topic.replace(/\s+/g, '-')}" onclick="toggleMobileSidebar(false)" class="hover:text-diPink transition">${topic}</a>
        <span class="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-ideCard text-[10px] font-mono">${files.length} items</span>
      </div>
      <div class="mt-1 space-y-1.5">
        ${Object.entries(byProject).map(([exercise, pFiles]) => `
          <details class="group/proj" open>
            <summary class="list-none cursor-pointer flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-ideCard transition">
              <span class="flex items-center gap-1.5 truncate">
                <svg class="w-3.5 h-3.5 text-slate-400 transition-transform group-open/proj:rotate-90 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="9 18 15 12 9 6"/></svg>
                <span class="truncate">${exercise}</span>
              </span>
              <span class="text-[10px] font-mono text-slate-400 shrink-0">${pFiles.length}</span>
            </summary>
            <ul class="mt-0.5 ml-3 pl-2 border-l border-slate-200 dark:border-ideBorder space-y-0.5">
              ${pFiles.map(file => {
                const meta = getTypeMeta(file.type);
                return `
                  <li>
                    <a href="#card-${file.id}" onclick="jumpToFile('${file.id}')" class="flex items-center gap-2 px-2 py-1 rounded-md text-[11px] font-mono text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-ideCard hover:text-slate-900 dark:hover:text-white transition truncate">
                      <span class="w-1.5 h-1.5 rounded-full shrink-0 ${meta.dotClass}"></span>
                      <span class="truncate">${file.filename}</span>
                    </a>
                  </li>
                `;
              }).join("")}
            </ul>
          </details>
        `).join("")}
      </div>
    </div>
  `;
  }).join("");
}

// =========================================================================
// 6. RENDERIZADO DE TARJETAS (GUÍAS PASO A PASO + CÓDIGO)
// =========================================================================
function getSearchableText(file) {
  const stepsText = (file.steps || []).map(s => `${s.title} ${s.detail}`).join(" ");
  const checkText = (file.checklist || []).join(" ");
  const tipsText = (file.tips || []).join(" ");
  return `${file.exercise} ${file.filename} ${file.topic} ${file.path} ${file.summary} ${file.code || ""} ${stepsText} ${checkText} ${tipsText}`.toLowerCase();
}

function getFilteredFiles() {
  const q = searchQuery.trim().toLowerCase();
  return FILES_DATA.filter(file => {
    const matchType = activeTypeFilter === "all" || file.type === activeTypeFilter;
    const matchTopic = activeTopicFilter === "all" || file.topic === activeTopicFilter;
    const matchQuery = !q || getSearchableText(file).includes(q);
    return matchType && matchTopic && matchQuery;
  });
}

function renderFiles() {
  const container = document.getElementById("files-container");
  const emptyState = document.getElementById("empty-state");
  const counter = document.getElementById("results-counter");
  const filtered = getFilteredFiles();

  counter.textContent = `Mostrando ${filtered.length} de ${FILES_DATA.length}`;

  if (filtered.length === 0) {
    container.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  const grouped = groupByTopic(filtered);

  container.innerHTML = Object.entries(grouped).map(([topic, files]) => {
    const tMeta = TOPICS_META[topic] || { desc: "", accent: "" };
    return `
      <div id="sec-${topic.replace(/\s+/g, '-')}" class="scroll-mt-36">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200 dark:border-ideBorder">
          <div class="flex items-center gap-3">
            <span class="px-3 py-1 rounded-xl text-xs font-bold border ${tMeta.accent}">${topic}</span>
            <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">${tMeta.desc}</h2>
          </div>
          <span class="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-ideCard border border-slate-200 dark:border-ideBorder text-slate-600 dark:text-slate-300">
            ${files.length} ${files.length === 1 ? 'recurso' : 'recursos'}
          </span>
        </div>

        <div class="space-y-4">
          ${files.map(file => renderFileCard(file)).join("")}
        </div>
      </div>
    `;
  }).join("");
}

function renderGuideBody(file) {
  const checklistHtml = (file.checklist && file.checklist.length) ? `
    <div class="p-4 rounded-xl bg-slate-50 dark:bg-ideSurface/70 border border-slate-200 dark:border-ideBorder">
      <div class="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 mb-2.5 flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-compose"></span>
        Requisitos del enunciado (PDF)
      </div>
      <ul class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
        ${file.checklist.map(item => `
          <li class="flex items-start gap-2">
            <svg class="w-4 h-4 text-emerald-600 dark:text-android shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            <span>${item}</span>
          </li>
        `).join("")}
      </ul>
    </div>
  ` : "";

  const stepsHtml = (file.steps && file.steps.length) ? `
    <div class="space-y-2.5">
      <div class="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-android"></span>
        Cómo hacerlo paso a paso en Jaspersoft Studio
      </div>
      <div class="grid grid-cols-1 gap-2.5">
        ${file.steps.map(step => `
          <div class="p-3.5 rounded-xl bg-white dark:bg-ideBg/80 border border-slate-200 dark:border-ideBorder">
            <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-1">${step.title}</div>
            <p class="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">${step.detail}</p>
          </div>
        `).join("")}
      </div>
    </div>
  ` : "";

  const tipsHtml = (file.tips && file.tips.length) ? `
    <div class="p-4 rounded-xl bg-amber-50/90 dark:bg-amber-950/25 border border-amber-300/70 dark:border-amberData/35 space-y-2">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amberData flex items-center gap-2">
        <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        Consejos clave y detalles a vigilar
      </div>
      <ul class="space-y-1.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
        ${file.tips.map(t => `<li>&bull; ${t}</li>`).join("")}
      </ul>
    </div>
  ` : "";

  return `<div class="p-4 sm:p-5 space-y-4 bg-white dark:bg-ideCard">${checklistHtml}${stepsHtml}${tipsHtml}</div>`;
}

function renderFileCard(file) {
  const meta = getTypeMeta(file.type);
  const isCollapsed = collapsedIds.has(file.id);
  const isGuide = file.type === "guide";
  const lineCount = isGuide ? (file.steps ? file.steps.length : 0) : file.code.split("\n").length;
  const counterLabel = isGuide ? `${lineCount} pasos` : `${lineCount} líneas`;

  const swatchesHtml = file.swatches && file.swatches.length > 0 ? `
    <div class="px-4 py-3 bg-slate-50 dark:bg-[#0f131b] border-b border-slate-200 dark:border-ideBorder flex flex-wrap items-center gap-2.5">
      <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">Colores del informe:</span>
      ${file.swatches.map(sw => `
        <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white dark:bg-ideCard border border-slate-200 dark:border-ideBorder shadow-2xs">
          <span class="w-4 h-4 rounded-md border border-black/15 dark:border-white/20 shrink-0" style="background-color: ${sw.hex};"></span>
          <span class="text-xs font-semibold text-slate-800 dark:text-slate-200">${sw.name}</span>
          <span class="text-[11px] font-mono text-slate-500 dark:text-slate-400">${sw.hex}</span>
        </div>
      `).join("")}
    </div>
  ` : "";

  const bodyHtml = isCollapsed ? "" : (
    isGuide
      ? renderGuideBody(file)
      : `
        <div class="block">
          ${swatchesHtml}
          <div class="relative bg-[#eef0f8] dark:bg-[#090910] overflow-x-auto">
            <pre class="p-4 text-xs sm:text-[13px] leading-relaxed font-mono text-[#171625] dark:text-[#eae8f5]"><code>${highlightCode(file)}</code></pre>
          </div>
        </div>
      `
  );

  const copyBtnHtml = isGuide ? "" : `
    <button
      onclick="copyCode('${file.id}', this)"
      class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-ideBg border border-slate-200 dark:border-ideBorder hover:border-android/60 hover:text-emerald-600 dark:hover:text-android text-xs font-semibold text-slate-700 dark:text-slate-200 transition"
    >
      <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
      </svg>
      <span>Copiar</span>
    </button>
  `;

  return `
    <article id="card-${file.id}" class="scroll-mt-36 rounded-2xl bg-white dark:bg-ideCard border border-slate-200 dark:border-ideBorder shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition overflow-hidden">
      <div class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${isCollapsed ? '' : 'border-b border-slate-200 dark:border-ideBorder'} bg-slate-50/70 dark:bg-ideSurface/60">
        <div class="flex items-start gap-3 min-w-0 cursor-pointer flex-1" onclick="toggleCard('${file.id}')">
          <div class="w-10 h-10 rounded-xl border ${meta.iconBg} flex items-center justify-center shrink-0 mt-0.5">
            ${meta.svg}
          </div>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">${file.exercise}</h3>
              <span class="text-slate-400">·</span>
              <code class="text-xs sm:text-sm font-mono font-semibold text-compose">${file.filename}</code>
              <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border ${meta.badgeClass}">
                ${meta.label}
              </span>
            </div>
            <p class="mt-1 text-xs text-slate-600 dark:text-slate-400">${file.summary}</p>
            <div class="mt-1.5 flex items-center gap-1.5 text-[11px] font-mono text-slate-400 dark:text-slate-500 truncate">
              <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
              <span class="truncate" title="${file.path}">${file.path}</span>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2 shrink-0 self-end sm:self-center">
          <span class="hidden md:inline-block text-[11px] font-mono text-slate-400 mr-1">${counterLabel}</span>
          ${copyBtnHtml}
          <button
            onclick="toggleCard('${file.id}')"
            class="p-2 rounded-xl bg-white dark:bg-ideBg border border-slate-200 dark:border-ideBorder hover:border-compose/60 text-slate-600 dark:text-slate-300 transition"
            aria-label="Colapsar o expandir contenido"
          >
            <svg class="w-4 h-4 transition-transform duration-200 ${isCollapsed ? '-rotate-90' : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
        </div>
      </div>

      ${bodyHtml}
    </article>
  `;
}

// =========================================================================
// 7. INTERACTIVIDAD (FILTROS, COPIADO, TEMA, COLAPSO, NAVEGACIÓN)
// =========================================================================
function updateFilterButtonStyles() {
  document.querySelectorAll(".type-btn").forEach(btn => {
    const active = btn.dataset.type === activeTypeFilter;
    btn.className = active
      ? "type-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition bg-android text-slate-950 shadow-xs"
      : "type-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition bg-slate-100 dark:bg-ideCard text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-ideBorder hover:border-android/50";
  });
  document.querySelectorAll(".topic-btn").forEach(btn => {
    const active = btn.dataset.topic === activeTopicFilter;
    btn.className = active
      ? "topic-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition bg-compose text-white shadow-xs"
      : "topic-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition bg-slate-100 dark:bg-ideCard text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-ideBorder hover:border-compose/50";
  });
}

function setTypeFilter(type) {
  activeTypeFilter = type;
  updateFilterButtonStyles();
  renderFiles();
}

function setTopicFilter(topic) {
  activeTopicFilter = topic;
  updateFilterButtonStyles();
  renderFiles();
}

function clearSearch() {
  searchQuery = "";
  const input = document.getElementById("search-input");
  input.value = "";
  document.getElementById("clear-search").classList.add("hidden");
  renderFiles();
}

function resetAllFilters() {
  activeTypeFilter = "all";
  activeTopicFilter = "all";
  clearSearch();
  updateFilterButtonStyles();
  renderFiles();
}

function toggleCard(id) {
  if (collapsedIds.has(id)) {
    collapsedIds.delete(id);
  } else {
    collapsedIds.add(id);
  }
  const file = FILES_DATA.find(f => f.id === id);
  const cardEl = document.getElementById("card-" + id);
  if (file && cardEl) {
    cardEl.outerHTML = renderFileCard(file);
  } else {
    renderFiles();
  }
}

function toggleAllCards() {
  allCollapsed = !allCollapsed;
  if (allCollapsed) {
    FILES_DATA.forEach(f => collapsedIds.add(f.id));
    document.getElementById("toggle-all-text").textContent = "Expandir todo";
  } else {
    collapsedIds.clear();
    document.getElementById("toggle-all-text").textContent = "Colapsar todo";
  }
  renderFiles();
}

function jumpToFile(id) {
  toggleMobileSidebar(false);
  const visible = getFilteredFiles().some(f => f.id === id);
  if (!visible) {
    activeTypeFilter = "all";
    activeTopicFilter = "all";
    searchQuery = "";
    document.getElementById("search-input").value = "";
    document.getElementById("clear-search").classList.add("hidden");
    updateFilterButtonStyles();
  }
  if (collapsedIds.has(id)) {
    collapsedIds.delete(id);
  }
  renderFiles();
  setTimeout(() => {
    const el = document.getElementById("card-" + id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 40);
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast-notification");
  document.getElementById("toast-text").textContent = message;
  toast.classList.remove("opacity-0", "translate-y-4");
  toast.classList.add("opacity-100", "translate-y-0");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-4");
    toast.classList.remove("opacity-100", "translate-y-0");
  }, 2200);
}

function copyCode(id, btnEl) {
  const file = FILES_DATA.find(f => f.id === id);
  if (!file || !file.code) return;

  const done = () => {
    const labelSpan = btnEl.querySelector("span");
    const originalText = labelSpan.textContent;
    labelSpan.textContent = "¡Copiado!";
    btnEl.classList.add("border-android", "text-emerald-600", "dark:text-android");
    showToast(`${file.exercise} — ${file.filename} copiado`);
    setTimeout(() => {
      labelSpan.textContent = originalText;
      btnEl.classList.remove("border-android", "text-emerald-600", "dark:text-android");
    }, 1600);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(file.code).then(done, () => fallbackCopyCode(file.code, done));
  } else {
    fallbackCopyCode(file.code, done);
  }
}

function fallbackCopyCode(text, done) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    done();
  } catch (err) {
    showToast("No se pudo copiar automáticamente");
  } finally {
    document.body.removeChild(textarea);
  }
}

// Tema claro / oscuro sincronizado con el repositorio
function applyTheme(t) {
  const isLight = t === "light";
  if (isLight) {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
    document.documentElement.setAttribute("data-theme", "light");
    document.documentElement.dataset.theme = "light";
  } else {
    document.documentElement.classList.add("dark");
    document.documentElement.classList.remove("light");
    document.documentElement.setAttribute("data-theme", "dark");
    document.documentElement.dataset.theme = "dark";
  }
  try { localStorage.setItem("tema_apuntes", isLight ? "light" : "dark"); } catch (e) {}
}
window.applyTheme = applyTheme;

function toggleTheme() {
  const isDark = document.documentElement.classList.contains("dark");
  applyTheme(isDark ? "light" : "dark");
}

// Sidebar móvil
function toggleMobileSidebar(open) {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("mobile-overlay");
  if (open) {
    sidebar.classList.remove("-translate-x-full");
    overlay.classList.remove("hidden");
  } else {
    sidebar.classList.add("-translate-x-full");
    overlay.classList.add("hidden");
  }
}

// Sidebar en escritorio: escondido por defecto y se despliega al pasar el ratón por el gatillo
let desktopSidebarHidden = true;
let desktopHoverOpen = false;

function updateDesktopSidebarUI() {
  const sidebar = document.getElementById("sidebar");
  const trigger = document.getElementById("sidebar-di-trigger");
  if (!sidebar || !trigger) return;

  if (desktopSidebarHidden) {
    if (desktopHoverOpen) {
      sidebar.classList.remove("desktop-collapsed");
      sidebar.classList.add("desktop-hover-open");
      trigger.classList.add("hidden");
      trigger.classList.remove("lg:flex");
    } else {
      sidebar.classList.add("desktop-collapsed");
      sidebar.classList.remove("desktop-hover-open");
      trigger.classList.remove("hidden");
      trigger.classList.add("lg:flex");
    }
  } else {
    sidebar.classList.remove("desktop-collapsed", "desktop-hover-open");
    trigger.classList.add("hidden");
    trigger.classList.remove("lg:flex");
  }
}

function toggleDesktopSidebar(forceState) {
  if (typeof forceState === "boolean") {
    desktopSidebarHidden = forceState;
  } else {
    desktopSidebarHidden = !desktopSidebarHidden;
  }
  desktopHoverOpen = false;
  updateDesktopSidebarUI();
}

function showSidebarFromHover() {
  desktopSidebarHidden = true;
  desktopHoverOpen = true;
  updateDesktopSidebarUI();
}

function handleSidebarMouseLeave() {
  desktopSidebarHidden = true;
  desktopHoverOpen = false;
  updateDesktopSidebarUI();
}

// =========================================================================
// 8. INICIALIZACIÓN
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("tema_apuntes") || "dark";
  applyTheme(savedTheme);

  if (window.self !== window.top) {
    document.querySelectorAll('button[onclick*="toggleTheme"]').forEach(b => {
      b.style.setProperty("display", "none", "important");
    });
  }

  updateDesktopSidebarUI();
  renderStats();
  renderSidebar();
  updateFilterButtonStyles();
  renderFiles();

  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("clear-search");
  let searchTimer = null;
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    clearBtn.classList.toggle("hidden", searchQuery.length === 0);
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderFiles, 120);
  });

  const backToTop = document.getElementById("back-to-top");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 380) {
      backToTop.classList.remove("opacity-0", "pointer-events-none", "translate-y-4");
      backToTop.classList.add("opacity-100", "translate-y-0");
    } else {
      backToTop.classList.add("opacity-0", "pointer-events-none", "translate-y-4");
      backToTop.classList.remove("opacity-100", "translate-y-0");
    }
  });
});