/* ==========================================================================
   Cuestionario de Repaso Tipo Test (Formato Examen Real Moodle) · AD RA3 / UT4
   Banco de 60 preguntas (2 exámenes completos de 30 sin repetir)
   - Basado en TODO el temario de AD-UT4 (secciones 1–29) y las 15 prácticas (P1–P5)
   - Formato idéntico al examen oficial: 4 opciones largas de código Java / JPA /
     XML / properties / JPQL / SQL o salidas exactas por consola
   - 6 formas de examen + filtros por bloque y tipo + cronómetro + barajar opciones
   - Puntuación exacta: Buenas +1 · Malas -1/3 (-0,33) · En blanco 0
   ========================================================================== */
(function () {
  "use strict";

  const QUESTIONS = [
    {
      "id": 1,
      "block": "P1",
      "category": "error",
      "categoryLabel": "Qué falta / Error",
      "ref": "Tema 5.2 · P1 E1",
      "stem": [
        "La clase <code>JPAUtil</code> configura programáticamente Hibernate 7 / JPA 3.2 y el programa intenta persistir un objeto <code>Usuario</code>, pero lanza <code>UnknownEntityTypeException: Unable to locate persister: ...Usuario</code>. ¿Qué implementación de <code>crearEntityManagerFactory()</code> es correcta?"
      ],
      "question": "Seleccione el fragmento correcto:",
      "options": [
        {
          "key": "a",
          "code": "PersistenceConfiguration config = new PersistenceConfiguration(\"UnidadPersistencia\")\n        .provider(\"org.hibernate.jpa.HibernatePersistenceProvider\")\n        .transactionType(PersistenceUnitTransactionType.RESOURCE_LOCAL)\n        .properties(props);\nreturn config.createEntityManagerFactory();",
          "why": "Falta registrar la entidad con .managedClass(Usuario.class); sin eso Hibernate no reconoce la clase Usuario."
        },
        {
          "key": "b",
          "code": "PersistenceConfiguration config = new PersistenceConfiguration(\"UnidadPersistencia\")\n        .provider(\"org.hibernate.jpa.HibernatePersistenceProvider\")\n        .transactionType(PersistenceUnitTransactionType.JTA)\n        .managedClass(Usuario.class)\n        .properties(props);\nreturn config.createEntityManagerFactory();",
          "why": "En aplicaciones Java SE independientes debe usarse RESOURCE_LOCAL, no JTA."
        },
        {
          "key": "c",
          "code": "PersistenceConfiguration config = new PersistenceConfiguration(\"UnidadPersistencia\")\n        .provider(\"org.hibernate.jpa.HibernatePersistenceProvider\")\n        .transactionType(PersistenceUnitTransactionType.RESOURCE_LOCAL)\n        .managedClass(Usuario.class)\n        .properties(props);\nreturn config.createEntityManagerFactory();"
        },
        {
          "key": "d",
          "code": "PersistenceConfiguration config = new PersistenceConfiguration(\"UnidadPersistencia\")\n        .managedClass(Usuario.class)\n        .properties(props);\nreturn config.createEntityManager();",
          "why": "PersistenceConfiguration no tiene createEntityManager(), sino createEntityManagerFactory(), y conviene indicar provider y RESOURCE_LOCAL."
        }
      ],
      "correct": "c",
      "feedback": "En JPA 3.2, PersistenceConfiguration sustituye a persistence.xml: requiere el provider de Hibernate, RESOURCE_LOCAL, registrar cada entidad con .managedClass(...) y cargar las propiedades antes de llamar a createEntityManagerFactory()."
    },
    {
      "id": 2,
      "block": "P1",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 4.1 · P1 E1",
      "stem": [
        "En desarrollo (<code>P1_E1</code>) se quiere que MySQL cree automáticamente la base de datos <code>ra3_p1_e1</code> si no existe, que Hibernate borre y recree las tablas en cada ejecución y que imprima el SQL formateado en consola."
      ],
      "question": "¿Qué contenido de <code>src/main/resources/jpa.properties</code> lo consigue?",
      "options": [
        {
          "key": "a",
          "code": "jakarta.persistence.jdbc.url=jdbc:mysql://localhost:3306/ra3_p1_e1?createDatabaseIfNotExist=true\njakarta.persistence.jdbc.user=root\njakarta.persistence.jdbc.password=\njakarta.persistence.schema-generation.database.action=drop-and-create\nhibernate.show_sql=true\nhibernate.format_sql=true"
        },
        {
          "key": "b",
          "code": "javax.persistence.jdbc.url=jdbc:mysql://localhost:3306/ra3_p1_e1?createDatabaseIfNotExist=true\njavax.persistence.jdbc.user=root\njavax.persistence.jdbc.password=\njavax.persistence.schema-generation.database.action=drop\nhibernate.show_sql=false",
          "why": "Usa el prefijo obsoleto javax.persistence, action=drop solo borra tablas sin crearlas y show_sql está en false."
        },
        {
          "key": "c",
          "code": "jakarta.persistence.jdbc.url=jdbc:mysql://localhost:3306/ra3_p1_e1?createDatabaseIfNotExist=true\njakarta.persistence.jdbc.user=root\njakarta.persistence.jdbc.password=\njakarta.persistence.schema-generation.database.action=drop-and-create\nhibernate.show_sql=false\nhibernate.format_sql=true",
          "why": "Con hibernate.show_sql=false no se mostrará ninguna sentencia SQL en consola."
        },
        {
          "key": "d",
          "code": "jakarta.persistence.jdbc.url=jdbc:mysql://localhost:3306/ra3_p1_e1\njakarta.persistence.jdbc.user=root\njakarta.persistence.jdbc.password=\njakarta.persistence.schema-generation.database.action=none\nhibernate.show_sql=true\nhibernate.format_sql=true",
          "why": "Falta createDatabaseIfNotExist=true en la URL y action=none no crea ni recrea las tablas."
        }
      ],
      "correct": "a",
      "feedback": "En JPA 3.2 las propiedades estándar llevan prefijo jakarta.persistence.*; createDatabaseIfNotExist=true crea la BD en MySQL, drop-and-create recrea el esquema y show_sql + format_sql muestran el SQL indentado."
    },
    {
      "id": 3,
      "block": "P1",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 5.1 · P1 E1",
      "stem": [
        "Se desea definir la entidad <code>Usuario</code> mapeada a la tabla <code>usuarios</code> con clave primaria autoincremental en MySQL, <code>nombre</code> obligatorio de máximo 50 caracteres y <code>mensaje</code> de máximo 255 caracteres."
      ],
      "question": "¿Qué definición de clase funciona correctamente en Hibernate 7 / JPA 3.2?",
      "options": [
        {
          "key": "a",
          "code": "import jakarta.persistence.*;\n\n@Table(name = \"usuarios\")\npublic class Usuario {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    @Column(nullable = false, length = 50)\n    private String nombre;\n    protected Usuario() {}\n}",
          "why": "Falta la anotación @Entity sobre la clase."
        },
        {
          "key": "b",
          "code": "import javax.persistence.*;\n\n@Entity\n@Table(name = \"usuarios\")\npublic class Usuario {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    @Column(nullable = false, length = 50)\n    private String nombre;\n    protected Usuario() {}\n}",
          "why": "Importa javax.persistence.* en lugar de jakarta.persistence.*."
        },
        {
          "key": "c",
          "code": "import jakarta.persistence.*;\n\n@Entity\n@Table(name = \"usuarios\")\npublic class Usuario {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    @Column(nullable = false, length = 50)\n    private String nombre;\n    @Column(length = 255)\n    private String mensaje;\n    public Usuario(String nombre, String mensaje) {\n        this.nombre = nombre; this.mensaje = mensaje;\n    }\n}",
          "why": "Al definir un constructor con parámetros desaparece el constructor vacío obligatorio para JPA (lanzará InstantiationException al leer)."
        },
        {
          "key": "d",
          "code": "import jakarta.persistence.*;\n\n@Entity\n@Table(name = \"usuarios\")\npublic class Usuario {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    @Column(nullable = false, length = 50)\n    private String nombre;\n    @Column(length = 255)\n    private String mensaje;\n    protected Usuario() {}\n    public Usuario(String nombre, String mensaje) {\n        this.nombre = nombre; this.mensaje = mensaje;\n    }\n}"
        }
      ],
      "correct": "d",
      "feedback": "Toda entidad JPA 3.2 debe importar de jakarta.persistence.*, declarar @Entity, @Id (con GenerationType.IDENTITY para AUTO_INCREMENT en MySQL) y disponer de un constructor sin argumentos public o protected."
    },
    {
      "id": 4,
      "block": "P1",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 10.2 · P1 E1",
      "stem": [
        "En <code>App.java</code> de <code>P1_E1</code> se quieren guardar dos objetos <code>Usuario</code> (<code>pepe</code> y <code>juan</code>) en una única transacción, deshaciéndola si ocurre un error y cerrando siempre el <code>EntityManager</code>."
      ],
      "question": "¿Qué bloque implementa correctamente esta operación?",
      "options": [
        {
          "key": "a",
          "code": "EntityManager em = JPAUtil.getEntityManager();\nEntityTransaction tx = em.getTransaction();\ntry {\n    em.persist(pepe);\n    em.persist(juan);\n    tx.commit();\n} catch (RuntimeException e) {\n    tx.rollback();\n} finally {\n    JPAUtil.cerrar();\n}",
          "why": "Falta tx.begin(), no comprueba tx.isActive() antes de rollback() y cierra el EntityManagerFactory entero en vez de em.close()."
        },
        {
          "key": "b",
          "code": "EntityManager em = JPAUtil.getEntityManager();\nEntityTransaction tx = em.getTransaction();\ntry {\n    tx.begin();\n    em.persist(pepe);\n    em.persist(juan);\n    tx.commit();\n} catch (RuntimeException e) {\n    if (tx.isActive()) tx.rollback();\n    throw e;\n} finally {\n    em.close();\n}"
        },
        {
          "key": "c",
          "code": "EntityManager em = JPAUtil.getEntityManager();\nEntityTransaction tx = em.getTransaction();\ntx.begin();\nem.persist(pepe);\nem.persist(juan);\nem.close();\ntx.commit();",
          "why": "Cierra em antes de tx.commit() y no gestiona excepciones ni rollback."
        },
        {
          "key": "d",
          "code": "EntityManager em = JPAUtil.getEntityManager();\ntry {\n    em.persist(pepe);\n    em.persist(juan);\n} finally {\n    em.close();\n}",
          "why": "Sin transacción (tx.begin() / tx.commit()) los cambios no se confirman en la base de datos."
        }
      ],
      "correct": "b",
      "feedback": "El patrón estándar de escritura en JPA RESOURCE_LOCAL abre la transacción con tx.begin(), persiste las entidades, confirma con tx.commit(), hace rollback solo si tx.isActive() en el catch y cierra siempre el EntityManager en finally."
    },
    {
      "id": 5,
      "block": "P1",
      "category": "output",
      "categoryLabel": "Salida / Resultado",
      "ref": "Tema 8.1 · P1 E2",
      "stem": [
        "En <code>GestionEstudiantes</code> (<code>P1_E2</code>), la tabla <code>estudiantes</code> está vacía y <code>Estudiante.id</code> es <code>Long</code> con <code>@GeneratedValue(strategy = GenerationType.IDENTITY)</code>. Se ejecuta:"
      ],
      "code": "tx.begin();\nEstudiante e1 = new Estudiante(\"11111111A\", \"Laura\", \"Gómez\", \"600111222\", \"laura@mail.com\");\nSystem.out.println(\"Antes: \" + e1.getId());\nem.persist(e1);\nSystem.out.println(\"Después: \" + e1.getId());\ntx.commit();\n\nEstudiante inexistente = em.find(Estudiante.class, 999L);\nSystem.out.println(\"Buscado: \" + inexistente);",
      "question": "¿Qué se muestra exactamente por pantalla?",
      "options": [
        {
          "key": "a",
          "code": "Antes: 0\nDespués: 1\nBuscado: EntityNotFoundException",
          "why": "Long sin asignar vale null (no 0) y em.find() devuelve null sin lanzar EntityNotFoundException."
        },
        {
          "key": "b",
          "code": "Antes: 1\nDespués: 1\nBuscado: null",
          "why": "Antes de persist(), la entidad es transient y su id vale null."
        },
        {
          "key": "c",
          "code": "Antes: null\nDespués: 1\nBuscado: null"
        },
        {
          "key": "d",
          "code": "Antes: null\nDespués: null\nBuscado: null",
          "why": "Con GenerationType.IDENTITY Hibernate lanza el INSERT inmediatamente en em.persist(e1) para obtener el id generado antes del commit."
        }
      ],
      "correct": "c",
      "feedback": "Antes de persist() el Long id es null; al usar IDENTITY, em.persist(e1) ejecuta el INSERT al instante y rellena id = 1; finalmente em.find(..., 999L) devuelve null sin lanzar excepción."
    },
    {
      "id": 6,
      "block": "P1",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 5.2 · P1 E1",
      "stem": [
        "En <code>JPAUtil</code> se quiere silenciar los mensajes <code>INFO</code> de Hibernate (dejando solo <code>WARNING</code> o superiores) evitando que el recolector de basura reinicie el nivel del logger de <code>java.util.logging</code>."
      ],
      "question": "¿Qué código logra ese comportamiento de forma fiable?",
      "options": [
        {
          "key": "a",
          "code": "System.setProperty(\"hibernate.show_sql\", \"false\");\nSystem.setProperty(\"org.hibernate.level\", \"WARNING\");",
          "why": "Las propiedades de sistema no configuran el nivel de java.util.logging ni sustituyen a jpa.properties."
        },
        {
          "key": "b",
          "code": "private static final Logger HIBERNATE_LOGGER = Logger.getLogger(\"org.hibernate\");\n\nstatic {\n    HIBERNATE_LOGGER.setLevel(Level.WARNING);\n}"
        },
        {
          "key": "c",
          "code": "public static void configurarLogs() {\n    Logger.getLogger(\"org.hibernate\").setLevel(Level.WARNING);\n}",
          "why": "Sin guardar el Logger en un campo static final, java.util.logging mantiene referencias débiles y el GC puede restablecer su nivel."
        },
        {
          "key": "d",
          "code": "private static final Logger HIBERNATE_LOGGER = Logger.getLogger(\"org.hibernate\");\n\nstatic {\n    HIBERNATE_LOGGER.setLevel(Level.ALL);\n}",
          "why": "Level.ALL muestra todos los mensajes en lugar de filtrarlos a WARNING."
        }
      ],
      "correct": "b",
      "feedback": "Guardar Logger.getLogger(\"org.hibernate\") en un campo private static final mantiene una referencia fuerte para que el GC no descarte el nivel Level.WARNING."
    },
    {
      "id": 7,
      "block": "P1",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "P1 E3 · GestorEmpresa",
      "stem": [
        "En <code>P1_E3</code>, <code>Empleado</code> guarda un <code>Long idDepartamento</code> sin clave foránea en BD. El método <code>altaVariosEmpleados(List&lt;Empleado&gt; lista)</code> debe funcionar en modo <strong>todo o nada</strong>: si algún empleado apunta a un departamento inexistente, no debe guardarse ninguno."
      ],
      "question": "¿Qué implementación lo garantiza correctamente?",
      "options": [
        {
          "key": "a",
          "code": "try {\n    for (Empleado emp : lista) {\n        tx.begin();\n        if (em.find(Departamento.class, emp.getIdDepartamento()) == null) {\n            tx.rollback();\n            return false;\n        }\n        em.persist(emp);\n        tx.commit();\n    }\n    return true;\n} finally {\n    em.close();\n}",
          "why": "Al hacer commit() dentro del bucle, los empleados anteriores ya quedan confirmados en BD si falla el último."
        },
        {
          "key": "b",
          "code": "try {\n    tx.begin();\n    for (Empleado emp : lista) {\n        em.persist(emp);\n    }\n    tx.commit();\n    return true;\n} catch (RuntimeException e) {\n    if (tx.isActive()) tx.rollback();\n    return false;\n} finally {\n    em.close();\n}",
          "why": "Como no existe FK en P1_E3, no saltará ninguna excepción aunque idDepartamento no exista; falta validar con em.find()."
        },
        {
          "key": "c",
          "code": "tx.begin();\nfor (Empleado emp : lista) {\n    if (em.find(Departamento.class, emp.getIdDepartamento()) != null) {\n        em.persist(emp);\n    }\n}\ntx.commit();\nem.close();",
          "why": "Guarda los válidos e ignora los inválidos en lugar de aplicar atomicidad todo o nada."
        },
        {
          "key": "d",
          "code": "try {\n    tx.begin();\n    for (Empleado emp : lista) {\n        if (em.find(Departamento.class, emp.getIdDepartamento()) == null) {\n            tx.rollback();\n            return false;\n        }\n        em.persist(emp);\n    }\n    tx.commit();\n    return true;\n} catch (RuntimeException e) {\n    if (tx.isActive()) tx.rollback();\n    throw e;\n} finally {\n    em.close();\n}"
        }
      ],
      "correct": "d",
      "feedback": "Para garantizar atomicidad todo o nada se abre una sola transacción antes del bucle, se valida cada departamento con em.find(), se llama a tx.rollback() ante el primer inválido y se confirma con tx.commit() solo al terminar todo el bucle."
    },
    {
      "id": 8,
      "block": "P1",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 9.1 · P1 E2",
      "stem": [
        "En la entidad <code>Estudiante</code> de <code>P1_E2</code> se necesita: clave primaria <code>Long id</code> autoincremental, columna <code>correo</code> (máximo 100) mapeada al atributo Java <code>email</code>, <code>dni</code> único obligatorio (máximo 20) y un atributo auxiliar <code>boolean seleccionado</code> que <strong>no</strong> debe guardarse en la tabla."
      ],
      "question": "¿Qué bloque de atributos en <code>Estudiante</code> cumple todos los requisitos?",
      "options": [
        {
          "key": "a",
          "code": "@Id\n@GeneratedValue(strategy = GenerationType.IDENTITY)\nprivate Long id;\n\n@Column(nullable = false, unique = true, length = 20)\nprivate String dni;\n\n@Column(name = \"correo\", length = 100)\nprivate String email;\n\n@Transient\nprivate boolean seleccionado;"
        },
        {
          "key": "b",
          "code": "@Id\nprivate long id;\n\n@Column(unique = true, length = 20)\nprivate String dni;\n\n@Column(name = \"correo\", length = 100)\nprivate String email;\n\n@Embedded\nprivate boolean seleccionado;",
          "why": "Falta @GeneratedValue, falta nullable = false en dni y @Embedded es para objetos @Embeddable, no para excluir un boolean."
        },
        {
          "key": "c",
          "code": "@Id\n@GeneratedValue(strategy = GenerationType.IDENTITY)\nprivate Long id;\n\n@Column(nullable = false, unique = true, length = 20)\nprivate String dni;\n\n@Column(name = \"correo\", length = 100)\nprivate String email;\n\n@Column(insertable = false, updatable = false)\nprivate boolean seleccionado;",
          "why": "insertable = false, updatable = false sigue mapeando una columna en la tabla; para excluir completamente un campo se usa @Transient."
        },
        {
          "key": "d",
          "code": "@Id\n@GeneratedValue(strategy = GenerationType.IDENTITY)\nprivate Long id;\n\n@Column(nullable = false, unique = true, length = 20)\nprivate String dni;\n\n@Column(name = \"email\", length = 100)\nprivate String correo;\n\n@Column(nullable = true)\nprivate boolean seleccionado;",
          "why": "Invierte el nombre de columna y atributo (la columna debe llamarse correo y el atributo email) y además persiste seleccionado en la tabla."
        }
      ],
      "correct": "a",
      "feedback": "@Column(name = \"correo\", length = 100) mapea el atributo email a la columna correo, @Column(nullable = false, unique = true, length = 20) impone NOT NULL + UNIQUE en dni, y @Transient excluye el campo de la BD."
    },
    {
      "id": 9,
      "block": "P1",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 10.2 · P1 E2",
      "stem": [
        "En <code>GestionEstudiantes</code> se quiere escribir el método <code>consultarEstudiante(Long id)</code> que busque por clave primaria, imprima sus datos si existe o <code>\"No encontrado\"</code> si no existe, sin abrir transacciones innecesarias ni cerrar el <code>EntityManagerFactory</code>."
      ],
      "question": "¿Qué implementación es la correcta?",
      "options": [
        {
          "key": "a",
          "code": "EntityManager em = JPAUtil.getEntityManager();\nEstudiante e = em.getReference(Estudiante.class, id);\nem.close();\nSystem.out.println(e.getNombre());",
          "why": "Cerrar em antes de acceder a un proxy devuelto por getReference() lanza LazyInitializationException."
        },
        {
          "key": "b",
          "code": "EntityManager em = JPAUtil.getEntityManager();\ntry {\n    Estudiante e = em.find(Estudiante.class, id);\n    if (e != null) {\n        System.out.println(e.getNombre() + \" - \" + e.getEmail());\n    } else {\n        System.out.println(\"No encontrado\");\n    }\n} finally {\n    em.close();\n}"
        },
        {
          "key": "c",
          "code": "EntityManager em = JPAUtil.getEntityManager();\ntry {\n    Estudiante e = em.find(Estudiante.class, id);\n    System.out.println(e.getNombre() + \" - \" + e.getEmail());\n} catch (EntityNotFoundException ex) {\n    System.out.println(\"No encontrado\");\n} finally {\n    em.close();\n}",
          "why": "em.find() devuelve null cuando no existe, no EntityNotFoundException; llamando a e.getNombre() saltará NullPointerException."
        },
        {
          "key": "d",
          "code": "EntityManager em = JPAUtil.getEntityManager();\ntry {\n    Estudiante e = em.find(Estudiante.class, id);\n    if (e != null) System.out.println(e.getNombre());\n    else System.out.println(\"No encontrado\");\n} finally {\n    JPAUtil.cerrar();\n}",
          "why": "JPAUtil.cerrar() cierra el EntityManagerFactory global e impide seguir usando Hibernate después."
        }
      ],
      "correct": "b",
      "feedback": "Para consultas por clave primaria con em.find() basta con abrir un EntityManager, comprobar si el resultado es null y cerrar únicamente em en el bloque finally."
    },
    {
      "id": 10,
      "block": "P1",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 3 & 5.2 · P1 E1",
      "stem": [
        "En <code>App.java</code> se ejecutan <code>guardarUsuarios()</code> y <code>recuperarUsuario(1L)</code>. Se quiere garantizar que el <code>EntityManagerFactory</code> de <code>JPAUtil</code> se cierre una única vez al finalizar el programa aunque salte una excepción."
      ],
      "question": "¿Qué estructura de <code>main</code> es la correcta?",
      "options": [
        {
          "key": "a",
          "code": "public static void main(String[] args) {\n    guardarUsuarios();\n    JPAUtil.cerrar();\n    Usuario u = recuperarUsuario(1L);\n    System.out.println(u);\n}",
          "why": "Cerrar el EMF antes de recuperarUsuario(1L) hará que JPAUtil.getEntityManager() lance IllegalStateException."
        },
        {
          "key": "b",
          "code": "public static void main(String[] args) {\n    EntityManager em = JPAUtil.getEntityManager();\n    guardarUsuarios();\n    Usuario u = recuperarUsuario(1L);\n    em.close();\n}",
          "why": "Abre un em inútil y nunca llama a JPAUtil.cerrar() para liberar el EntityManagerFactory."
        },
        {
          "key": "c",
          "code": "public static void main(String[] args) {\n    try {\n        guardarUsuarios();\n    } catch (Exception e) {\n        JPAUtil.cerrar();\n    }\n}",
          "why": "Si no ocurre ninguna excepción, el EntityManagerFactory nunca se cerraría."
        },
        {
          "key": "d",
          "code": "public static void main(String[] args) {\n    try {\n        guardarUsuarios();\n        Usuario u = recuperarUsuario(1L);\n        System.out.println(u);\n    } finally {\n        JPAUtil.cerrar();\n    }\n}"
        }
      ],
      "correct": "d",
      "feedback": "El EntityManagerFactory debe vivir durante toda la ejecución de la aplicación y cerrarse una sola vez en el bloque finally del punto de entrada (main)."
    },
    {
      "id": 11,
      "block": "P2",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 9.2 · P2 E1",
      "stem": [
        "La clase <code>@Embeddable Direccion</code> tiene los atributos <code>via</code> y <code>codigoPostal</code>. La entidad <code>Envio</code> necesita incrustar dos direcciones (<code>origen</code> y <code>destino</code>) dentro de la misma tabla <code>envios</code> sin colisión de columnas."
      ],
      "question": "¿Qué mapeo en <code>Envio</code> resuelve correctamente el conflicto de columnas?",
      "options": [
        {
          "key": "a",
          "code": "@ManyToOne\n@JoinColumn(name = \"origen_id\")\nprivate Direccion origen;\n\n@ManyToOne\n@JoinColumn(name = \"destino_id\")\nprivate Direccion destino;",
          "why": "Direccion es @Embeddable (no tiene @Entity ni tabla propia), por lo que no puede mapearse con @ManyToOne."
        },
        {
          "key": "b",
          "code": "@Embedded\n@AttributeOverride(name = \"via\", column = @Column(name = \"origen_via\", nullable = false))\n@AttributeOverride(name = \"codigoPostal\", column = @Column(name = \"origen_cp\", length = 5, nullable = false))\nprivate Direccion origen;\n\n@Embedded\n@AttributeOverride(name = \"via\", column = @Column(name = \"destino_via\", nullable = false))\n@AttributeOverride(name = \"codigoPostal\", column = @Column(name = \"destino_cp\", length = 5, nullable = false))\nprivate Direccion destino;"
        },
        {
          "key": "c",
          "code": "@Embedded\nprivate Direccion origen;\n\n@Transient\nprivate Direccion destino;",
          "why": "@Transient excluiría el destino de la base de datos y no se guardaría."
        },
        {
          "key": "d",
          "code": "@Embedded\n@Column(name = \"origen\")\nprivate Direccion origen;\n\n@Embedded\n@Column(name = \"destino\")\nprivate Direccion destino;",
          "why": "@Column no renombra las columnas internas de un @Embeddable; las columnas via y codigoPostal seguirían duplicadas."
        }
      ],
      "correct": "b",
      "feedback": "Cuando una entidad incluye dos atributos @Embedded del mismo tipo @Embeddable, @AttributeOverride permite renombrar cada atributo interno a columnas diferenciadas dentro de la misma tabla."
    },
    {
      "id": 12,
      "block": "P2",
      "category": "error",
      "categoryLabel": "Qué falta / Error",
      "ref": "Tema 9.2 · P2 E1",
      "stem": [
        "En <code>P2_E1</code> se han anotado <code>@Entity Envio</code> y <code>@Embeddable Direccion</code>, pero al arrancar con <code>PersistenceConfiguration</code> Hibernate no reconoce el tipo embebido."
      ],
      "question": "¿Qué bloque de configuración en <code>JPAUtil</code> registra correctamente ambas clases?",
      "options": [
        {
          "key": "a",
          "code": "PersistenceConfiguration config = new PersistenceConfiguration(\"UnidadPersistencia\")\n        .provider(\"org.hibernate.jpa.HibernatePersistenceProvider\")\n        .transactionType(PersistenceUnitTransactionType.RESOURCE_LOCAL)\n        .managedClass(Envio.class)\n        .managedClass(Direccion.class)\n        .properties(props);"
        },
        {
          "key": "b",
          "code": "PersistenceConfiguration config = new PersistenceConfiguration(\"UnidadPersistencia\")\n        .managedClass(Direccion.class)\n        .properties(props);",
          "why": "Falta registrar la entidad Envio.class (además del provider y RESOURCE_LOCAL)."
        },
        {
          "key": "c",
          "code": "PersistenceConfiguration config = new PersistenceConfiguration(\"UnidadPersistencia\")\n        .provider(\"org.hibernate.jpa.HibernatePersistenceProvider\")\n        .transactionType(PersistenceUnitTransactionType.RESOURCE_LOCAL)\n        .managedClass(Envio.class)\n        .properties(props);",
          "why": "En PersistenceConfiguration también conviene/se registra explícitamente cada clase @Embeddable con .managedClass(Direccion.class)."
        },
        {
          "key": "d",
          "code": "PersistenceConfiguration config = new PersistenceConfiguration(\"UnidadPersistencia\")\n        .provider(\"org.hibernate.jpa.HibernatePersistenceProvider\")\n        .transactionType(PersistenceUnitTransactionType.RESOURCE_LOCAL)\n        .embeddableClass(Direccion.class)\n        .managedClass(Envio.class)\n        .properties(props);",
          "why": "No existe ningún método embeddableClass() en PersistenceConfiguration; se usa managedClass()."
        }
      ],
      "correct": "a",
      "feedback": "En JPA 3.2 con PersistenceConfiguration se registran con .managedClass(...) tanto las clases @Entity como las @Embeddable que forman parte del modelo."
    },
    {
      "id": 13,
      "block": "P2",
      "category": "output",
      "categoryLabel": "Salida / Resultado",
      "ref": "Tema 10 · P2 E2",
      "stem": [
        "En <code>LaboratorioEstados</code> (Paso 2), el envío con <code>id = 1L</code> existe en la tabla <code>envios</code>. Se ejecuta:"
      ],
      "code": "EntityManager em1 = JPAUtil.getEntityManager();\nEnvio a = em1.find(Envio.class, 1L);\nEnvio b = em1.find(Envio.class, 1L);\nSystem.out.println(\"Mismo EM: \" + (a == b));\n\nEntityManager em2 = JPAUtil.getEntityManager();\nEnvio c = em2.find(Envio.class, 1L);\nSystem.out.println(\"Distinto EM: \" + (a == c));\n\nem1.close();\nem2.close();",
      "question": "¿Qué se muestra por pantalla y cuántas consultas <code>SELECT</code> se ejecutan en total?",
      "options": [
        {
          "key": "a",
          "code": "Mismo EM: true\nDistinto EM: true\n(Total: 1 SELECT)",
          "why": "Cada EntityManager tiene su propia caché de primer nivel independiente; em2 ejecuta su propio SELECT y devuelve otra instancia."
        },
        {
          "key": "b",
          "code": "Mismo EM: false\nDistinto EM: false\n(Total: 3 SELECT)",
          "why": "Dentro de em1, la segunda llamada a find(Envio.class, 1L) devuelve el mismo objeto en caché sin repetir el SELECT."
        },
        {
          "key": "c",
          "code": "Mismo EM: true\nDistinto EM: false\n(Total: 2 SELECT)"
        },
        {
          "key": "d",
          "code": "Mismo EM: true\nDistinto EM: false\n(Total: 3 SELECT)",
          "why": "Solo se lanzan 2 SELECT: uno para em1 (a y b comparten caché) y otro para em2 (c)."
        }
      ],
      "correct": "c",
      "feedback": "La caché de primer nivel pertenece a cada EntityManager: a y b son la misma referencia (true, 1 SELECT en em1), mientras que c pertenece a em2 (false, 2º SELECT)."
    },
    {
      "id": 14,
      "block": "P2",
      "category": "output",
      "categoryLabel": "Salida / Resultado",
      "ref": "Tema 10.2 · P2 E2",
      "stem": [
        "El envío con <code>id = 1L</code> tiene inicialmente peso <code>2.0</code> y descripción <code>\"Paquete\"</code>. Se ejecuta:"
      ],
      "code": "EntityManager em1 = JPAUtil.getEntityManager();\nEntityTransaction tx = em1.getTransaction();\ntx.begin();\nEnvio e = em1.find(Envio.class, 1L);\ne.setPeso(10.0);\ntx.commit();\n\ne.setDescripcion(\"Fuera de tx\");\nem1.close();\n\nEntityManager em2 = JPAUtil.getEntityManager();\nEnvio leido = em2.find(Envio.class, 1L);\nSystem.out.println(leido.getPeso() + \" | \" + leido.getDescripcion());\nem2.close();",
      "question": "¿Qué se muestra por pantalla al final?",
      "options": [
        {
          "key": "a",
          "code": "10.0 | Fuera de tx",
          "why": "e.setDescripcion(\"Fuera de tx\") se ejecutó tras tx.commit() y nunca se confirmó en una transacción."
        },
        {
          "key": "b",
          "code": "Lanza TransactionRequiredException en e.setDescripcion(...)",
          "why": "Modificar un atributo Java en memoria fuera de transacción no lanza excepción; simplemente no se sincroniza con la BD."
        },
        {
          "key": "c",
          "code": "2.0 | Paquete",
          "why": "e.setPeso(10.0) se hizo sobre una entidad managed dentro de la transacción, así que dirty checking guarda 10.0 en tx.commit() sin llamar a merge()."
        },
        {
          "key": "d",
          "code": "10.0 | Paquete"
        }
      ],
      "correct": "d",
      "feedback": "Por dirty checking, Hibernate persiste automáticamente e.setPeso(10.0) al confirmar tx.commit(). El cambio posterior de descripción ocurre fuera de transacción y no se guarda."
    },
    {
      "id": 15,
      "block": "P2",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 10.1 · P2 E2",
      "stem": [
        "El envío con <code>id = 1L</code> tiene peso <code>10.0</code>. Se quiere actualizar su peso a <code>12.5</code> en la base de datos aprovechando el contexto de persistencia."
      ],
      "question": "¿Qué fragmento guarda realmente <code>12.5</code> en la base de datos?",
      "options": [
        {
          "key": "a",
          "code": "Envio e = em.find(Envio.class, 1L);\ne.setPeso(12.5);\nem.close();",
          "why": "Sin transacción activa (tx.begin() / tx.commit()) el cambio no se vuelca a la BD."
        },
        {
          "key": "b",
          "code": "tx.begin();\nEnvio e = em.find(Envio.class, 1L);\nem.detach(e);\ne.setPeso(12.5);\ntx.commit();",
          "why": "em.detach(e) saca e del contexto de persistencia antes de modificarlo; el cambio se pierde."
        },
        {
          "key": "c",
          "code": "tx.begin();\nEnvio e = em.find(Envio.class, 1L);\ne.setPeso(12.5);\ntx.commit();"
        },
        {
          "key": "d",
          "code": "tx.begin();\nEnvio e = em.find(Envio.class, 1L);\nem.clear();\ne.setPeso(12.5);\ntx.commit();",
          "why": "em.clear() vacía todo el contexto de persistencia y pasa e a estado detached."
        }
      ],
      "correct": "c",
      "feedback": "Mientras la entidad permanezca en estado managed (sin detach() ni clear()) dentro de una transacción activa, Hibernate detecta la modificación y ejecuta el UPDATE al hacer tx.commit()."
    },
    {
      "id": 16,
      "block": "P2",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 10.2 & 11 · P2 E2",
      "stem": [
        "<code>e4</code> es un <code>Envio</code> en estado <code>detached</code> (su <code>EntityManager</code> original se cerró) con peso <code>5.0</code>. Con un nuevo <code>EntityManager em</code> se quiere reasociarlo y que en la base de datos quede guardado el peso <strong><code>15.5</code></strong>."
      ],
      "question": "¿Qué fragmento guarda realmente <code>15.5</code> en la base de datos?",
      "options": [
        {
          "key": "a",
          "code": "tx.begin();\nem.merge(e4);\ne4.setPeso(15.5);\ntx.commit();",
          "why": "Trampa clásica: merge(e4) NO convierte e4 en managed, sino que devuelve una copia gestionada nueva. Modificar e4 después no se persiste."
        },
        {
          "key": "b",
          "code": "tx.begin();\nEnvio managed = em.merge(e4);\nmanaged.setPeso(15.5);\ntx.commit();"
        },
        {
          "key": "c",
          "code": "tx.begin();\ne4.setPeso(15.5);\nem.persist(e4);\ntx.commit();",
          "why": "Pasar una entidad detached a persist() lanza EntityExistsException / PersistentObjectException."
        },
        {
          "key": "d",
          "code": "Envio managed = em.merge(e4);\nmanaged.setPeso(15.5);\nem.close();",
          "why": "Falta abrir y confirmar la transacción (tx.begin() / tx.commit())."
        }
      ],
      "correct": "b",
      "feedback": "em.merge(e4) devuelve una referencia gestionada distinta (e4 == managed es false) y deja e4 detached. Las modificaciones posteriores deben hacerse siempre sobre la referencia devuelta (managed)."
    },
    {
      "id": 17,
      "block": "P2",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "P2 E3 · GestorEnvios",
      "stem": [
        "En <code>GestorEnvios.editarEnvio()</code> se carga un envío para editarlo en consola y solo si el usuario responde <code>'S'</code> se guardan los cambios en la BD, sin mantener la transacción abierta mientras escribe."
      ],
      "question": "¿Qué secuencia de código implementa correctamente ese patrón?",
      "options": [
        {
          "key": "a",
          "code": "// 1. Cargar y cerrar EM (queda detached)\nEnvio envio = cargarParaEditar(id);\n// 2. Pedir cambios al usuario\nenvio.setDescripcion(nuevaDesc);\nenvio.setPeso(nuevoPeso);\n// 3. Guardar solo si confirma\nif (confirmar.equalsIgnoreCase(\"S\")) {\n    EntityManager em = JPAUtil.getEntityManager();\n    EntityTransaction tx = em.getTransaction();\n    try {\n        tx.begin();\n        em.merge(envio);\n        tx.commit();\n    } catch (RuntimeException e) {\n        if (tx.isActive()) tx.rollback();\n        throw e;\n    } finally {\n        em.close();\n    }\n}"
        },
        {
          "key": "b",
          "code": "Envio envio = cargarParaEditar(id);\nenvio.setDescripcion(nuevaDesc);\nenvio.setPeso(nuevoPeso);\nif (confirmar.equalsIgnoreCase(\"S\")) {\n    EntityManager em = JPAUtil.getEntityManager();\n    em.merge(envio);\n    em.close();\n}",
          "why": "No abre ni confirma ninguna transacción, así que el merge no se guarda en la base de datos."
        },
        {
          "key": "c",
          "code": "Envio envio = cargarParaEditar(id);\nif (confirmar.equalsIgnoreCase(\"S\")) {\n    EntityManager em = JPAUtil.getEntityManager();\n    EntityTransaction tx = em.getTransaction();\n    tx.begin();\n    em.merge(envio);\n    envio.setDescripcion(nuevaDesc);\n    tx.commit();\n    em.close();\n}",
          "why": "Modifica el objeto detached envio DESPUÉS de llamar a em.merge(envio), por lo que nuevaDesc nunca se persiste."
        },
        {
          "key": "d",
          "code": "Envio envio = cargarParaEditar(id);\nenvio.setDescripcion(nuevaDesc);\nenvio.setPeso(nuevoPeso);\nif (confirmar.equalsIgnoreCase(\"S\")) {\n    EntityManager em = JPAUtil.getEntityManager();\n    EntityTransaction tx = em.getTransaction();\n    tx.begin();\n    em.persist(envio);\n    tx.commit();\n    em.close();\n}",
          "why": "envio está detached (ya tiene id), así que em.persist(envio) lanza EntityExistsException en lugar de actualizar."
        }
      ],
      "correct": "a",
      "feedback": "Para editar un objeto detached con confirmación se modifican sus campos en memoria antes de em.merge(envio) y solo si el usuario confirma se abre una transacción breve con merge() y commit()."
    },
    {
      "id": 18,
      "block": "P2",
      "category": "error",
      "categoryLabel": "Qué falta / Error",
      "ref": "Tema 11 · P2 E2",
      "stem": [
        "<code>detached</code> es un <code>Envio</code> recuperado en <code>em1</code> (ya cerrado). Al intentar eliminarlo en <code>em2</code> con <code>em2.remove(detached)</code> salta <code>IllegalArgumentException: Removing a detached instance</code>."
      ],
      "question": "¿Qué bloque en <code>em2</code> elimina correctamente el registro sin lanzar excepciones?",
      "options": [
        {
          "key": "a",
          "code": "Envio gestionado = em2.find(Envio.class, detached.getId());\nem2.remove(gestionado);\nem2.close();",
          "why": "Falta abrir y confirmar la transacción para que el DELETE se ejecute en la BD."
        },
        {
          "key": "b",
          "code": "tx.begin();\nem2.detach(detached);\nem2.remove(detached);\ntx.commit();",
          "why": "detach() lo mantiene separado y remove() volverá a lanzar IllegalArgumentException."
        },
        {
          "key": "c",
          "code": "tx.begin();\nem2.merge(detached);\nem2.remove(detached);\ntx.commit();",
          "why": "merge(detached) devuelve una copia gestionada nueva, pero detached sigue estando separado al pasárselo a remove()."
        },
        {
          "key": "d",
          "code": "tx.begin();\nEnvio gestionado = em2.find(Envio.class, detached.getId());\nif (gestionado != null) {\n    em2.remove(gestionado);\n}\ntx.commit();"
        }
      ],
      "correct": "d",
      "feedback": "em.remove() solo admite entidades en estado managed dentro del mismo EntityManager: hay que recuperarla primero con em2.find(...) (o pasar el objeto devuelto por em2.merge(detached)) dentro de una transacción."
    },
    {
      "id": 19,
      "block": "P2",
      "category": "output",
      "categoryLabel": "Salida / Resultado",
      "ref": "Tema 10.2 & 11 · P2 E2",
      "stem": [
        "No existe ningún <code>Envio</code> con <code>id = 999L</code> en la tabla <code>envios</code>. Se ejecuta este código de <code>LaboratorioEstados</code>:"
      ],
      "code": "Envio f = em.find(Envio.class, 999L);\nSystem.out.println(\"find: \" + f);\n\ntry {\n    Envio ref = em.getReference(Envio.class, 999L);\n    System.out.println(\"Referencia obtenida\");\n    System.out.println(ref.getDescripcion());\n} catch (EntityNotFoundException ex) {\n    System.out.println(\"No existe al acceder\");\n}",
      "question": "¿Qué se muestra exactamente por pantalla?",
      "options": [
        {
          "key": "a",
          "code": "find: null\nNo existe al acceder",
          "why": "getReference() NO lanza excepción al crear el proxy; primero imprime 'Referencia obtenida' y falla en ref.getDescripcion()."
        },
        {
          "key": "b",
          "code": "find: null\nReferencia obtenida\nNo existe al acceder"
        },
        {
          "key": "c",
          "code": "find: null\nReferencia obtenida\nnull",
          "why": "Al invocar getDescripcion() Hibernate consulta la BD y, al no encontrar el id 999L, lanza EntityNotFoundException."
        },
        {
          "key": "d",
          "code": "EntityNotFoundException en em.find(...)",
          "why": "em.find() nunca lanza EntityNotFoundException: devuelve null."
        }
      ],
      "correct": "b",
      "feedback": "em.find() consulta la BD y devuelve null. em.getReference() devuelve un proxy diferido sin lanzar SELECT todavía (imprime 'Referencia obtenida') y dispara EntityNotFoundException al leer getDescripcion()."
    },
    {
      "id": 20,
      "block": "P2",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "P2 E3 · GestorEnvios",
      "stem": [
        "En <code>GestorEnvios.registrarDevolucion(Long idOriginal, String nuevoCodigo)</code> se busca un envío existente y se crea un <strong>nuevo envío</strong> de devolución intercambiando su origen y su destino."
      ],
      "question": "¿Qué fragmento dentro de una transacción activa realiza correctamente la devolución sin modificar el envío original?",
      "options": [
        {
          "key": "a",
          "code": "Envio orig = em.find(Envio.class, idOriginal);\norig.setId(null);\norig.setCodigoSeguimiento(nuevoCodigo);\nem.persist(orig);",
          "why": "Cambiar el @Id de una entidad gestionada provoca un error de Hibernate (identifier of an instance was altered)."
        },
        {
          "key": "b",
          "code": "Envio devolucion = em.getReference(Envio.class, idOriginal);\nem.merge(devolucion);",
          "why": "No crea ningún envío nuevo ni intercambia direcciones."
        },
        {
          "key": "c",
          "code": "Envio orig = em.find(Envio.class, idOriginal);\nif (orig != null) {\n    Direccion nuevoOrigen = new Direccion(\n        orig.getDestino().getVia(), orig.getDestino().getCodigoPostal(),\n        orig.getDestino().getPoblacion(), orig.getDestino().getProvincia());\n    Direccion nuevoDestino = new Direccion(\n        orig.getOrigen().getVia(), orig.getOrigen().getCodigoPostal(),\n        orig.getOrigen().getPoblacion(), orig.getOrigen().getProvincia());\n    Envio devolucion = new Envio(nuevoCodigo, \"Devolución \" + orig.getCodigoSeguimiento(),\n        orig.getPeso(), nuevoOrigen, nuevoDestino);\n    em.persist(devolucion);\n}"
        },
        {
          "key": "d",
          "code": "Envio orig = em.find(Envio.class, idOriginal);\nDireccion aux = orig.getOrigen();\norig.setOrigen(orig.getDestino());\norig.setDestino(aux);\nem.persist(orig);",
          "why": "Modifica el envío original en vez de crear un segundo registro nuevo."
        }
      ],
      "correct": "c",
      "feedback": "Para crear una devolución preservando el envío original hay que instanciar un nuevo objeto Envio (transient) con su propio código único y direcciones intercambiadas, y persistirlo con em.persist()."
    },
    {
      "id": 21,
      "block": "P2",
      "category": "output",
      "categoryLabel": "Salida / Resultado",
      "ref": "Tema 11 · P2 E2",
      "stem": [
        "En <code>envios</code>, <code>codigo_seguimiento</code> es <code>UNIQUE</code> y ya existe <code>\"COD010\"</code>. <code>Envio.id</code> usa <code>GenerationType.IDENTITY</code>. Se ejecuta:"
      ],
      "code": "Envio correcto = new Envio(\"COD050\", \"Valido\", 1.5, origen, destino);\nEnvio erroneo  = new Envio(\"COD010\", \"Duplicado\", 2.0, origen, destino);\ntry {\n    tx.begin();\n    em.persist(correcto);\n    System.out.println(\"ID asignado: \" + (correcto.getId() != null));\n    em.persist(erroneo);\n    tx.commit();\n} catch (RuntimeException ex) {\n    if (tx.isActive()) tx.rollback();\n    System.out.println(\"Rollback ejecutado\");\n} finally {\n    em.close();\n}\n\nEntityManager em2 = JPAUtil.getEntityManager();\nSystem.out.println(\"Existe tras rollback: \" + (em2.find(Envio.class, correcto.getId()) != null));\nem2.close();",
      "question": "¿Qué se muestra por pantalla?",
      "options": [
        {
          "key": "a",
          "code": "ID asignado: true\nRollback ejecutado\nExiste tras rollback: false"
        },
        {
          "key": "b",
          "code": "ID asignado: true\nExiste tras rollback: true",
          "why": "La violación de UNIQUE en erroneo salta al catch y dispara tx.rollback()."
        },
        {
          "key": "c",
          "code": "ID asignado: true\nRollback ejecutado\nExiste tras rollback: true",
          "why": "Aunque IDENTITY asignó un id en memoria en em.persist(correcto), tx.rollback() deshace toda la transacción en MySQL."
        },
        {
          "key": "d",
          "code": "ID asignado: false\nRollback ejecutado\nExiste tras rollback: false",
          "why": "Con IDENTITY, em.persist(correcto) obtiene el id inmediatamente (correcto.getId() != null es true)."
        }
      ],
      "correct": "a",
      "feedback": "IDENTITY asigna id en persist() (true), el código duplicado dispara el catch y tx.rollback(), y el rollback deshace en MySQL también la inserción de correcto (em2.find devuelve null -> false)."
    },
    {
      "id": 22,
      "block": "P2",
      "category": "output",
      "categoryLabel": "Salida / Resultado",
      "ref": "Tema 10.1 · P2 E2",
      "stem": [
        "El envío con <code>id = 2L</code> existe en la tabla <code>envios</code>. Se ejecuta:"
      ],
      "code": "tx.begin();\nEnvio e = em.find(Envio.class, 2L);\nSystem.out.println(\"1: \" + em.contains(e));\nem.remove(e);\nSystem.out.println(\"2: \" + em.contains(e));\ntx.commit();\nem.close();\n\nEntityManager em2 = JPAUtil.getEntityManager();\nSystem.out.println(\"3: \" + (em2.find(Envio.class, 2L) == null));\nem2.close();",
      "question": "¿Qué se muestra por pantalla?",
      "options": [
        {
          "key": "a",
          "code": "1: true\n2: true\n3: true",
          "why": "Nada más invocar em.remove(e), la entidad pasa a estado removed y em.contains(e) devuelve false incluso antes de tx.commit()."
        },
        {
          "key": "b",
          "code": "1: false\n2: false\n3: true",
          "why": "em.find() devuelve la entidad en estado managed, así que 1 es true."
        },
        {
          "key": "c",
          "code": "1: true\n2: false\n3: false",
          "why": "Tras tx.commit(), el DELETE se ha confirmado y em2.find(..., 2L) devuelve null (== null es true)."
        },
        {
          "key": "d",
          "code": "1: true\n2: false\n3: true"
        }
      ],
      "correct": "d",
      "feedback": "Tras find(), e está managed (contains == true); tras remove(), pasa a estado removed (contains == false); tras commit(), el registro desaparece de la BD (find == null -> true)."
    },
    {
      "id": 23,
      "block": "P3",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 13.1 · P3 E1",
      "stem": [
        "En <code>P3_E1</code> se quiere mapear una relación <strong><code>@ManyToOne</code> unidireccional</strong> desde <code>Empleado</code> hacia <code>Departamento</code>, con columna <code>departamento_id</code> y nombre explícito de clave externa <code>fk_empleado_departamento</code>."
      ],
      "question": "¿Qué anotación sobre el atributo en <code>Empleado</code> es correcta?",
      "options": [
        {
          "key": "a",
          "code": "@OneToMany\n@JoinColumn(name = \"fk_empleado_departamento\")\nprivate Departamento departamento;",
          "why": "Desde Empleado hacia un único Departamento la cardinalidad es @ManyToOne, no @OneToMany."
        },
        {
          "key": "b",
          "code": "@ManyToOne\n@Column(name = \"departamento_id\")\nprivate Departamento departamento;",
          "why": "Para columnas de clave foránea se usa @JoinColumn, no @Column."
        },
        {
          "key": "c",
          "code": "@ManyToOne\n@JoinColumn(\n    name = \"departamento_id\",\n    foreignKey = @ForeignKey(name = \"fk_empleado_departamento\")\n)\nprivate Departamento departamento;"
        },
        {
          "key": "d",
          "code": "@ManyToOne(mappedBy = \"empleados\")\n@JoinColumn(name = \"departamento_id\")\nprivate Departamento departamento;",
          "why": "@ManyToOne no admite mappedBy: siempre es el lado propietario de la clave foránea."
        }
      ],
      "correct": "c",
      "feedback": "@ManyToOne siempre es el lado propietario y usa @JoinColumn(name = ..., foreignKey = @ForeignKey(name = ...)) para fijar el nombre de la columna y de la restricción FK."
    },
    {
      "id": 24,
      "block": "P3",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 14.1 · P3 E2",
      "stem": [
        "En <code>P3_E2</code> se mapea una relación <strong><code>@OneToMany</code> unidireccional</strong> en <code>Departamento</code> usando una tabla intermedia <code>departamentos_empleados</code> (con <code>departamento_id</code> hacia <code>Departamento</code> y <code>empleado_id</code> hacia <code>Empleado</code>), propagando todas las operaciones y borrando huérfanos."
      ],
      "question": "¿Qué definición en <code>Departamento</code> lo implementa correctamente?",
      "options": [
        {
          "key": "a",
          "code": "@OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)\n@JoinTable(\n    name = \"departamentos_empleados\",\n    joinColumns = @JoinColumn(name = \"departamento_id\"),\n    inverseJoinColumns = @JoinColumn(name = \"empleado_id\")\n)\nprivate List<Empleado> empleados = new ArrayList<>();"
        },
        {
          "key": "b",
          "code": "@ManyToOne(cascade = CascadeType.ALL)\n@JoinTable(name = \"departamentos_empleados\")\nprivate List<Empleado> empleados = new ArrayList<>();",
          "why": "Una colección de varios empleados en un departamento es @OneToMany, no @ManyToOne."
        },
        {
          "key": "c",
          "code": "@OneToMany(mappedBy = \"departamento\", cascade = CascadeType.ALL, orphanRemoval = true)\n@JoinTable(\n    name = \"departamentos_empleados\",\n    joinColumns = @JoinColumn(name = \"departamento_id\"),\n    inverseJoinColumns = @JoinColumn(name = \"empleado_id\")\n)\nprivate List<Empleado> empleados = new ArrayList<>();",
          "why": "mappedBy es incompatible con @JoinTable (y además en una relación unidireccional Empleado no tiene atributo departamento)."
        },
        {
          "key": "d",
          "code": "@OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)\n@JoinTable(\n    name = \"departamentos_empleados\",\n    joinColumns = @JoinColumn(name = \"empleado_id\"),\n    inverseJoinColumns = @JoinColumn(name = \"departamento_id\")\n)\nprivate List<Empleado> empleados = new ArrayList<>();",
          "why": "joinColumns e inverseJoinColumns están invertidos: joinColumns siempre apunta a la entidad actual (Departamento)."
        }
      ],
      "correct": "a",
      "feedback": "En @OneToMany unidireccional con @JoinTable se generan 3 tablas: joinColumns referencia a la entidad propietaria (Departamento) e inverseJoinColumns a la entidad destino (Empleado)."
    },
    {
      "id": 25,
      "block": "P3",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 14.1 · P3 E3",
      "stem": [
        "En <code>P3_E3</code> se quiere una relación <strong>bidireccional 1:N</strong> entre <code>Departamento</code> y <code>Empleado</code> generando únicamente <strong>2 tablas</strong> (con la clave foránea <code>departamento_id</code> en <code>empleados</code>)."
      ],
      "question": "¿Qué pareja de anotaciones es correcta?",
      "options": [
        {
          "key": "a",
          "code": "// En Departamento\n@OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)\nprivate List<Empleado> empleados = new ArrayList<>();\n\n// En Empleado\n@ManyToOne\n@JoinColumn(name = \"departamento_id\")\nprivate Departamento departamento;",
          "why": "Sin mappedBy, Hibernate interpreta dos relaciones unidireccionales independientes y crea una 3ª tabla intermedia innecesaria."
        },
        {
          "key": "b",
          "code": "// En Departamento\n@OneToMany(mappedBy = \"departamento\", cascade = CascadeType.ALL, orphanRemoval = true)\nprivate List<Empleado> empleados = new ArrayList<>();\n\n// En Empleado\n@ManyToOne\n@JoinColumn(name = \"departamento_id\")\nprivate Departamento departamento;"
        },
        {
          "key": "c",
          "code": "// En Departamento\n@OneToMany(mappedBy = \"departamento_id\", cascade = CascadeType.ALL)\nprivate List<Empleado> empleados = new ArrayList<>();\n\n// En Empleado\n@ManyToOne\n@JoinColumn(name = \"departamento_id\")\nprivate Departamento departamento;",
          "why": "mappedBy debe indicar el nombre del atributo Java (\"departamento\"), no el nombre de la columna SQL (\"departamento_id\")."
        },
        {
          "key": "d",
          "code": "// En Departamento\n@OneToMany(mappedBy = \"departamento\")\nprivate List<Empleado> empleados = new ArrayList<>();\n\n// En Empleado\n@ManyToOne(mappedBy = \"empleados\")\nprivate Departamento departamento;",
          "why": "No puede ponerse mappedBy en ambos lados: @ManyToOne es el propietario y lleva @JoinColumn."
        }
      ],
      "correct": "b",
      "feedback": "En 1:N bidireccional, el lado N (Empleado) es el propietario con @ManyToOne + @JoinColumn, y el lado 1 (Departamento) es el inverso con @OneToMany(mappedBy = \"departamento\"), generando solo 2 tablas."
    },
    {
      "id": 26,
      "block": "P3",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 14.1 · P3 E3",
      "stem": [
        "En la relación bidireccional <code>Departamento</code> ↔ <code>Empleado</code>, se quieren añadir métodos auxiliares <code>addEmpleado</code> y <code>removeEmpleado</code> en <code>Departamento</code> para evitar claves foráneas a <code>NULL</code> o desincronizaciones en memoria."
      ],
      "question": "¿Qué implementación de ambos métodos es correcta?",
      "options": [
        {
          "key": "a",
          "code": "public void addEmpleado(Empleado e) {\n    e.setDepartamento(this);\n}\npublic void removeEmpleado(Empleado e) {\n    e.setDepartamento(null);\n}",
          "why": "No actualiza la lista empleados en memoria, dejando el objeto Departamento desincronizado y anulando cascade/orphanRemoval."
        },
        {
          "key": "b",
          "code": "public void addEmpleado(Empleado e) {\n    empleados.add(e);\n    e.setDepartamento(null);\n}\npublic void removeEmpleado(Empleado e) {\n    empleados.remove(e);\n    e.setDepartamento(this);\n}",
          "why": "Asigna null al añadir y this al quitar (justo al revés)."
        },
        {
          "key": "c",
          "code": "public void addEmpleado(Empleado e) {\n    empleados.add(e);\n}\npublic void removeEmpleado(Empleado e) {\n    empleados.remove(e);\n}",
          "why": "Solo actualiza la colección del lado inverso: al persistir, departamento_id quedará a NULL en BD."
        },
        {
          "key": "d",
          "code": "public void addEmpleado(Empleado e) {\n    empleados.add(e);\n    e.setDepartamento(this);\n}\npublic void removeEmpleado(Empleado e) {\n    empleados.remove(e);\n    e.setDepartamento(null);\n}"
        }
      ],
      "correct": "d",
      "feedback": "Los métodos auxiliares sincronizan siempre ambos extremos: al añadir vinculan lista y propietario (this), y al quitar eliminan de la lista y ponen el propietario a null."
    },
    {
      "id": 27,
      "block": "P3",
      "category": "output",
      "categoryLabel": "Salida / Resultado",
      "ref": "Tema 17 · P3 E4",
      "stem": [
        "En <code>LaboratorioAsociaciones</code> (Paso 1), <code>Departamento</code> tiene <code>@OneToMany(mappedBy = \"departamento\", cascade = CascadeType.ALL)</code> y <code>Empleado</code> tiene <code>@ManyToOne @JoinColumn(name = \"departamento_id\")</code> (admite <code>NULL</code>). Se ejecuta:"
      ],
      "code": "tx.begin();\nDepartamento d1 = new Departamento(\"Informática\");\nEmpleado e1 = new Empleado(\"Ana\", 1800.0);\nd1.getEmpleados().add(e1); // Sin llamar a e1.setDepartamento(d1)\nem.persist(d1);\ntx.commit();",
      "question": "¿Qué estado real queda en las tablas de MySQL tras ejecutar este código?",
      "options": [
        {
          "key": "a",
          "code": "departamentos: (id=1, nombre='Informática')\nempleados:     (vacía, e1 no se inserta)",
          "why": "CascadeType.ALL sí propaga el persist a e1 porque está en d1.getEmpleados(), pero su FK queda NULL."
        },
        {
          "key": "b",
          "code": "departamentos: (id=1, nombre='Informática')\nempleados:     (id=1, nombre='Ana', sueldo=1800.0, departamento_id=NULL)"
        },
        {
          "key": "c",
          "code": "departamentos: (id=1, nombre='Informática')\nempleados:     (id=1, nombre='Ana', sueldo=1800.0, departamento_id=1)",
          "why": "Hibernate ignora el lado inverso (mappedBy) para escribir la clave foránea."
        },
        {
          "key": "d",
          "code": "Lanza TransientPropertyValueException y hace rollback",
          "why": "No lanza ninguna excepción: el fallo es silencioso y deja departamento_id a NULL."
        }
      ],
      "correct": "b",
      "feedback": "Actualizar solo el lado inverso (mappedBy) provoca un error silencioso clásico: ambos registros se insertan (gracias a CascadeType.ALL), pero departamento_id queda a NULL porque solo el lado propietario controla la FK."
    },
    {
      "id": 28,
      "block": "P3",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 14 · P3 E4",
      "stem": [
        "<code>Departamento</code> tiene <code>@OneToMany(mappedBy = \"departamento\", cascade = CascadeType.ALL, orphanRemoval = true)</code> y el método auxiliar <code>removeEmpleado(Empleado e)</code>. Se quiere eliminar únicamente el primer empleado del departamento <code>idDept</code> sin borrar el departamento."
      ],
      "question": "¿Qué fragmento lo consigue correctamente?",
      "options": [
        {
          "key": "a",
          "code": "tx.begin();\nDepartamento d = em.find(Departamento.class, idDept);\nEmpleado quitar = d.getEmpleados().get(0);\nd.removeEmpleado(quitar);\ntx.commit();"
        },
        {
          "key": "b",
          "code": "tx.begin();\nDepartamento d = em.find(Departamento.class, idDept);\nem.remove(d);\ntx.commit();",
          "why": "em.remove(d) borra el departamento entero y todos sus empleados por CascadeType.ALL."
        },
        {
          "key": "c",
          "code": "Departamento d = em.find(Departamento.class, idDept);\nEmpleado quitar = d.getEmpleados().get(0);\nem.close();\nd.removeEmpleado(quitar);",
          "why": "Al cerrar em antes de modificar y sin transacción, el cambio no llega a la BD."
        },
        {
          "key": "d",
          "code": "tx.begin();\nDepartamento d = em.find(Departamento.class, idDept);\nEmpleado quitar = d.getEmpleados().get(0);\nem.detach(quitar);\ntx.commit();",
          "why": "detach() solo saca el objeto del contexto en memoria, nunca ejecuta DELETE en la base de datos."
        }
      ],
      "correct": "a",
      "feedback": "Gracias a orphanRemoval = true, desvincular un empleado con d.removeEmpleado(quitar) dentro de una transacción hace que Hibernate emita un DELETE automático sobre ese empleado en tx.commit()."
    },
    {
      "id": 29,
      "block": "P3",
      "category": "error",
      "categoryLabel": "Qué falta / Error",
      "ref": "Tema 17 · P3 E4",
      "stem": [
        "En <code>Empleado</code>, la asociación <code>@ManyToOne</code> hacia <code>Departamento</code> <strong>no</strong> tiene <code>cascade</code>. Al ejecutar <code>e1.setDepartamento(d1); em.persist(e1);</code> salta <code>TransientPropertyValueException: object references an unsaved transient instance</code>."
      ],
      "question": "¿Qué bloque guarda correctamente tanto <code>d1</code> como <code>e1</code> sin cambiar el mapeo?",
      "options": [
        {
          "key": "a",
          "code": "tx.begin();\nDepartamento d1 = new Departamento(\"Ventas\");\nEmpleado e1 = new Empleado(\"Luis\", 1700.0);\ne1.setDepartamento(d1);\nem.detach(d1);\nem.persist(e1);\ntx.commit();",
          "why": "detach() no persiste d1 en la BD; sigue sin existir."
        },
        {
          "key": "b",
          "code": "Departamento d1 = new Departamento(\"Ventas\");\nem.persist(d1);\ntx.begin();\nEmpleado e1 = new Empleado(\"Luis\", 1700.0);\ne1.setDepartamento(d1);\nem.persist(e1);\ntx.commit();",
          "why": "em.persist(d1) fuera de transacción y con posibles flushes incoherentes es incorrecto; ambos deben persistirse dentro de la transacción."
        },
        {
          "key": "c",
          "code": "tx.begin();\nDepartamento d1 = new Departamento(\"Ventas\");\nEmpleado e1 = new Empleado(\"Luis\", 1700.0);\nem.persist(d1);\ne1.setDepartamento(d1);\nem.persist(e1);\ntx.commit();"
        },
        {
          "key": "d",
          "code": "tx.begin();\nDepartamento d1 = new Departamento(\"Ventas\");\nEmpleado e1 = new Empleado(\"Luis\", 1700.0);\ne1.setDepartamento(d1);\nem.persist(e1);\ntx.commit();",
          "why": "Es exactamente el código que falla: d1 sigue estando transient."
        }
      ],
      "correct": "c",
      "feedback": "Para evitar TransientPropertyValueException sin cascada, primero se persiste la entidad padre (em.persist(d1)) y a continuación la entidad hija (em.persist(e1)) dentro de la misma transacción."
    },
    {
      "id": 30,
      "block": "P3",
      "category": "error",
      "categoryLabel": "Qué falta / Error",
      "ref": "Tema 17 · P3 E4",
      "stem": [
        "En <code>LaboratorioAsociaciones</code> (Paso 6), al ejecutar <code>em.find(Departamento.class, idDept)</code>, cerrar <code>em.close()</code> y llamar después a <code>depart.getEmpleados().size()</code> se lanza <code>LazyInitializationException: failed to lazily initialize a collection ... no Session</code>."
      ],
      "question": "¿Qué bloque permite consultar y devolver el departamento con sus empleados ya cargados (sin cambiar el mapeo a <code>EAGER</code>)?",
      "options": [
        {
          "key": "a",
          "code": "EntityManager em = JPAUtil.getEntityManager();\ntry {\n    return em.getReference(Departamento.class, idDept);\n} finally {\n    em.close();\n}",
          "why": "getReference() devuelve un proxy sin inicializar siquiera el propio Departamento; fallará aún antes."
        },
        {
          "key": "b",
          "code": "EntityManager em = JPAUtil.getEntityManager();\ntry {\n    Departamento d = em.find(Departamento.class, idDept);\n    em.detach(d);\n    return d;\n} finally {\n    em.close();\n}",
          "why": "em.detach(d) no inicializa colecciones LAZY; al acceder fuera seguirá lanzando LazyInitializationException."
        },
        {
          "key": "c",
          "code": "EntityManager em = JPAUtil.getEntityManager();\ntry {\n    return em.createQuery(\n        \"SELECT d FROM Departamento d LEFT JOIN d.empleados WHERE d.id = :id\",\n        Departamento.class\n    ).setParameter(\"id\", idDept).getSingleResult();\n} finally {\n    em.close();\n}",
          "why": "Un LEFT JOIN normal sin FETCH no inicializa la colección LAZY d.empleados."
        },
        {
          "key": "d",
          "code": "EntityManager em = JPAUtil.getEntityManager();\ntry {\n    return em.createQuery(\n        \"SELECT d FROM Departamento d LEFT JOIN FETCH d.empleados WHERE d.id = :id\",\n        Departamento.class\n    ).setParameter(\"id\", idDept).getSingleResult();\n} finally {\n    em.close();\n}"
        }
      ],
      "correct": "d",
      "feedback": "LEFT JOIN FETCH carga e inicializa la colección d.empleados en la misma consulta mientras el EntityManager está abierto (también sería válido recorrer o inicializar d.getEmpleados().size() antes de em.close())."
    },
    {
      "id": 31,
      "block": "P3",
      "category": "error",
      "categoryLabel": "Qué falta / Error",
      "ref": "Tema 17 · P3 E4",
      "stem": [
        "En <code>Empleado</code> se mapea la relación <code>@ManyToOne</code> sobre la columna <code>departamento_id</code> y además se quiere leer ese mismo ID en un campo escalar <code>Long idDepartamento</code>. Al arrancar salta <code>MappingException: Column 'departamento_id' is duplicated in mapping for entity</code>."
      ],
      "question": "¿Qué bloque en <code>Empleado</code> resuelve el error manteniendo ambos atributos funcionales?",
      "options": [
        {
          "key": "a",
          "code": "@ManyToOne\n@JoinColumn(name = \"departamento_id\")\nprivate Departamento departamento;\n\n@Column(name = \"departamento_id\", insertable = false, updatable = false)\nprivate Long idDepartamento;"
        },
        {
          "key": "b",
          "code": "@ManyToOne\n@JoinColumn(name = \"departamento_id\")\nprivate Departamento departamento;\n\n@Column(name = \"departamento_id\", nullable = true)\nprivate Long idDepartamento;",
          "why": "Ambas propiedades siguen intentando escribir la misma columna en INSERT/UPDATE y falla igualmente."
        },
        {
          "key": "c",
          "code": "@ManyToOne\n@JoinColumn(name = \"departamento_id\")\nprivate Departamento departamento;\n\n@Transient\nprivate Long idDepartamento;",
          "why": "@Transient evita el fallo pero idDepartamento siempre será null al leer de la BD."
        },
        {
          "key": "d",
          "code": "@ManyToOne\n@JoinColumn(name = \"departamento_id\", unique = true)\nprivate Departamento departamento;\n\n@Column(name = \"departamento_id\")\nprivate Long idDepartamento;",
          "why": "unique = true no resuelve el mapeo duplicado (y además convertiría la relación en 1:1)."
        }
      ],
      "correct": "a",
      "feedback": "Cuando una misma columna se mapea dos veces en una entidad, una de las definiciones debe marcarse de solo lectura con insertable = false, updatable = false."
    },
    {
      "id": 32,
      "block": "P3",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 15 · P3 E5",
      "stem": [
        "En el proyecto de la academia (<code>P3_E5</code>), <code>Alumno</code> y <code>Carnet</code> tienen una relación <strong>1:1 bidireccional</strong>. La clave foránea <code>alumno_id</code> reside en la tabla <code>carnets</code>, y guardar/borrar un <code>Alumno</code> debe propagarse a su <code>Carnet</code>."
      ],
      "question": "¿Qué bloque mapea ambas entidades y sincroniza la relación correctamente?",
      "options": [
        {
          "key": "a",
          "code": "// En Carnet\n@OneToOne(mappedBy = \"carnet\")\nprivate Alumno alumno;\n\n// En Alumno\n@OneToOne(cascade = CascadeType.ALL)\n@JoinColumn(name = \"carnet_id\")\nprivate Carnet carnet;",
          "why": "Esto coloca la clave foránea en la tabla alumnos en lugar de en la tabla carnets."
        },
        {
          "key": "b",
          "code": "// En Carnet\n@OneToOne\n@JoinColumn(name = \"alumno_id\")\nprivate Alumno alumno;\n\n// En Alumno\n@OneToOne\n@JoinColumn(name = \"carnet_id\")\nprivate Carnet carnet;",
          "why": "Sin mappedBy se crean dos relaciones unidireccionales independientes con dos FK redundantes."
        },
        {
          "key": "c",
          "code": "// En Carnet (lado propietario)\n@OneToOne\n@JoinColumn(name = \"alumno_id\", unique = true)\nprivate Alumno alumno;\n\n// En Alumno (lado inverso)\n@OneToOne(mappedBy = \"alumno\", cascade = CascadeType.ALL, orphanRemoval = true)\nprivate Carnet carnet;\n\npublic void setCarnet(Carnet carnet) {\n    this.carnet = carnet;\n    if (carnet != null) carnet.setAlumno(this);\n}"
        },
        {
          "key": "d",
          "code": "// En Carnet\n@OneToOne\n@JoinColumn(name = \"alumno_id\")\nprivate Alumno alumno;\n\n// En Alumno\n@OneToOne(mappedBy = \"alumno\", cascade = CascadeType.ALL)\nprivate Carnet carnet;\n\npublic void setCarnet(Carnet carnet) {\n    this.carnet = carnet;\n}",
          "why": "setCarnet no llama a carnet.setAlumno(this): al persistir el alumno, alumno_id en carnets quedará a NULL."
        }
      ],
      "correct": "c",
      "feedback": "Carnet es el lado propietario (@JoinColumn(name = \"alumno_id\")), Alumno es el lado inverso (mappedBy = \"alumno\" con cascada y orphanRemoval) y setCarnet() sincroniza carnet.setAlumno(this)."
    },
    {
      "id": 33,
      "block": "P3",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 16 · P3 E5",
      "stem": [
        "En <code>P3_E5</code> (Academia), <code>Curso</code> y <code>Alumno</code> tienen una relación <strong><code>@ManyToMany</code> bidireccional</strong> a través de la tabla intermedia <code>curso_alumno</code> (con columnas <code>curso_id</code> y <code>alumno_id</code>), evitando borrados en cascada peligrosos."
      ],
      "question": "¿Qué mapeo de ambas clases es correcto?",
      "options": [
        {
          "key": "a",
          "code": "// En Curso\n@ManyToMany(mappedBy = \"cursos\")\nprivate Set<Alumno> alumnos = new HashSet<>();\n\n// En Alumno\n@ManyToMany(mappedBy = \"alumnos\")\nprivate Set<Curso> cursos = new HashSet<>();",
          "why": "Debe existir exactamente un lado propietario con @JoinTable y un lado inverso con mappedBy."
        },
        {
          "key": "b",
          "code": "// En Curso (lado propietario)\n@ManyToMany\n@JoinTable(\n    name = \"curso_alumno\",\n    joinColumns = @JoinColumn(name = \"curso_id\"),\n    inverseJoinColumns = @JoinColumn(name = \"alumno_id\")\n)\nprivate Set<Alumno> alumnos = new HashSet<>();\n\n// En Alumno (lado inverso)\n@ManyToMany(mappedBy = \"alumnos\")\nprivate Set<Curso> cursos = new HashSet<>();"
        },
        {
          "key": "c",
          "code": "// En Curso (lado propietario)\n@ManyToMany(cascade = CascadeType.ALL)\n@JoinTable(\n    name = \"curso_alumno\",\n    joinColumns = @JoinColumn(name = \"curso_id\"),\n    inverseJoinColumns = @JoinColumn(name = \"alumno_id\")\n)\nprivate Set<Alumno> alumnos = new HashSet<>();\n\n// En Alumno\n@ManyToMany(mappedBy = \"alumnos\")\nprivate Set<Curso> cursos = new HashSet<>();",
          "why": "CascadeType.ALL incluye CascadeType.REMOVE: al borrar un Curso intentaría borrar todos los Alumno matriculados."
        },
        {
          "key": "d",
          "code": "// En Curso\n@ManyToMany\n@JoinTable(name = \"curso_alumno\",\n    joinColumns = @JoinColumn(name = \"curso_id\"),\n    inverseJoinColumns = @JoinColumn(name = \"alumno_id\"))\nprivate Set<Alumno> alumnos = new HashSet<>();\n\n// En Alumno\n@ManyToMany\n@JoinTable(name = \"curso_alumno\",\n    joinColumns = @JoinColumn(name = \"alumno_id\"),\n    inverseJoinColumns = @JoinColumn(name = \"curso_id\"))\nprivate Set<Curso> cursos = new HashSet<>();",
          "why": "Poner @JoinTable en ambos lados sin mappedBy duplica la relación y puede provocar conflictos en curso_alumno."
        }
      ],
      "correct": "b",
      "feedback": "En @ManyToMany bidireccional un extremo lleva @JoinTable (propietario), el otro lleva mappedBy (inverso), y NO se usa CascadeType.ALL ni REMOVE para no borrar alumnos al eliminar un curso."
    },
    {
      "id": 34,
      "block": "P3",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 16 · P3 E5",
      "stem": [
        "En <code>P3_E5</code> se quiere implementar <code>eliminarCurso(Long idCurso)</code> para borrar un <code>Curso</code> que tiene alumnos matriculados, limpiando la tabla intermedia <code>curso_alumno</code> y manteniendo coherencia en memoria sin borrar ningún <code>Alumno</code>."
      ],
      "question": "¿Qué bloque dentro de la transacción es correcto?",
      "options": [
        {
          "key": "a",
          "code": "Curso c = em.find(Curso.class, idCurso);\nif (c != null) {\n    for (Alumno a : c.getAlumnos()) {\n        em.remove(a);\n    }\n    em.remove(c);\n}",
          "why": "em.remove(a) borra los registros de la tabla alumnos (y además falla con ConcurrentModificationException o errores de FK con otros cursos)."
        },
        {
          "key": "b",
          "code": "Curso c = em.find(Curso.class, idCurso);\nif (c != null) {\n    for (Alumno a : c.getAlumnos()) {\n        c.getAlumnos().remove(a);\n    }\n    em.remove(c);\n}",
          "why": "Modificar c.getAlumnos() mientras se itera sobre la misma colección con for-each lanza ConcurrentModificationException."
        },
        {
          "key": "c",
          "code": "Curso c = em.find(Curso.class, idCurso);\nem.detach(c);\nem.remove(c);",
          "why": "em.remove() sobre una entidad detached lanza IllegalArgumentException."
        },
        {
          "key": "d",
          "code": "Curso c = em.find(Curso.class, idCurso);\nif (c != null) {\n    for (Alumno a : new ArrayList<>(c.getAlumnos())) {\n        c.removeAlumno(a); // quita de c.alumnos y de a.cursos\n    }\n    em.remove(c);\n}"
        }
      ],
      "correct": "d",
      "feedback": "Iterando sobre una copia (new ArrayList<>(c.getAlumnos())) evitamos ConcurrentModificationException, desvinculamos ambos lados con removeAlumno(a) limpiando curso_alumno y eliminamos solo el Curso."
    },
    {
      "id": 35,
      "block": "P3",
      "category": "error",
      "categoryLabel": "Qué falta / Error",
      "ref": "Tema 17 · P3 E5",
      "stem": [
        "En <code>P3_E5</code>, <code>Profesor</code> tiene <code>@OneToMany(mappedBy = \"profesor\")</code> <strong>sin</strong> <code>CascadeType.REMOVE</code>. Si se intenta ejecutar <code>em.remove(profesor)</code> mientras tiene cursos asignados en <code>cursos.profesor_id</code>, MySQL lanza una violación de integridad referencial."
      ],
      "question": "¿Qué fragmento elimina al profesor conservando sus cursos en la BD (dejándolos sin profesor asignado)?",
      "options": [
        {
          "key": "a",
          "code": "tx.begin();\nProfesor p = em.find(Profesor.class, idProf);\nif (p != null) {\n    for (Curso c : new ArrayList<>(p.getCursos())) {\n        c.setProfesor(null);\n    }\n    p.getCursos().clear();\n    em.remove(p);\n}\ntx.commit();"
        },
        {
          "key": "b",
          "code": "tx.begin();\nProfesor p = em.find(Profesor.class, idProf);\nem.detach(p);\nem.remove(p);\ntx.commit();",
          "why": "No se puede hacer remove() de una entidad detached."
        },
        {
          "key": "c",
          "code": "tx.begin();\nem.createQuery(\"DELETE FROM Profesor p WHERE p.id = :id\")\n  .setParameter(\"id\", idProf)\n  .executeUpdate();\ntx.commit();",
          "why": "El DELETE masivo tampoco desasigna los cursos previos y fallará igualmente por restricción de clave foránea."
        },
        {
          "key": "d",
          "code": "tx.begin();\nProfesor p = em.find(Profesor.class, idProf);\np.getCursos().clear();\nem.remove(p);\ntx.commit();",
          "why": "Limpiar solo p.getCursos() (lado inverso mappedBy) NO actualiza profesor_id en la tabla cursos; MySQL seguirá lanzando error de FK."
        }
      ],
      "correct": "a",
      "feedback": "Para borrar al profesor sin eliminar sus cursos hay que poner a null el lado propietario en cada curso (c.setProfesor(null)) para actualizar profesor_id = NULL antes de em.remove(p)."
    },
    {
      "id": 36,
      "block": "P4",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 19.1 · P4 E1",
      "stem": [
        "En <code>pom.xml</code> se quiere declarar el plugin oficial de Hibernate para ejecutar ingeniería inversa (<code>hbm2java</code>) usando <code>reveng/conexion.properties</code> y <code>reveng/hibernate-reverse-engineering.xml</code>."
      ],
      "question": "¿Qué bloque XML de <code>&lt;plugin&gt;</code> es correcto?",
      "options": [
        {
          "key": "a",
          "code": "<plugin>\n    <groupId>org.hibernate.orm</groupId>\n    <artifactId>hibernate-maven-plugin</artifactId>\n    <version>${hibernate.version}</version>\n    <configuration>\n        <revengFile>${project.basedir}/reveng/conexion.properties</revengFile>\n        <propertyFile>${project.basedir}/reveng/hibernate-reverse-engineering.xml</propertyFile>\n    </configuration>\n</plugin>",
          "why": "Están intercambiados propertyFile y revengFile."
        },
        {
          "key": "b",
          "code": "<plugin>\n    <groupId>org.hibernate.orm</groupId>\n    <artifactId>hibernate-core</artifactId>\n    <version>${hibernate.version}</version>\n    <configuration>\n        <propertyFile>src/main/resources/jpa.properties</propertyFile>\n    </configuration>\n</plugin>",
          "why": "hibernate-core es una dependencia, no el plugin de Maven (hibernate-maven-plugin), y falta revengFile."
        },
        {
          "key": "c",
          "code": "<plugin>\n    <groupId>org.hibernate.orm</groupId>\n    <artifactId>hibernate-maven-plugin</artifactId>\n    <version>${hibernate.version}</version>\n    <configuration>\n        <propertyFile>${project.basedir}/reveng/conexion.properties</propertyFile>\n        <revengFile>${project.basedir}/reveng/hibernate-reverse-engineering.xml</revengFile>\n    </configuration>\n</plugin>"
        },
        {
          "key": "d",
          "code": "<plugin>\n    <groupId>jakarta.persistence</groupId>\n    <artifactId>hbm2java-plugin</artifactId>\n    <version>3.2.0</version>\n</plugin>",
          "why": "Ese artefacto no existe; hbm2java es un objetivo dentro de org.hibernate.orm:hibernate-maven-plugin."
        }
      ],
      "correct": "c",
      "feedback": "El plugin oficial es org.hibernate.orm:hibernate-maven-plugin, configurando <propertyFile> con conexion.properties y <revengFile> con hibernate-reverse-engineering.xml."
    },
    {
      "id": 37,
      "block": "P4",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 19.2 · P4 E1",
      "stem": [
        "Al ejecutar <code>hbm2java</code> sobre MySQL contra la base de datos <code>ra3_competiciones</code>, se quiere evitar que mezcle tablas homónimas de otras bases de datos del servidor y evitar que genere <code>catalog=\"ra3_competiciones\"</code> en cada <code>@Table</code>."
      ],
      "question": "¿Qué contenido de <code>reveng/conexion.properties</code> lo consigue?",
      "options": [
        {
          "key": "a",
          "code": "hibernate.connection.driver_class=com.mysql.cj.jdbc.Driver\nhibernate.connection.url=jdbc:mysql://localhost:3306/ra3_competiciones\nhibernate.connection.username=root\nhibernate.connection.password=",
          "why": "Sin hibernate.default_catalog, MySQL puede mezclar tablas de otros esquemas y añade catalog=\"...\" en @Table."
        },
        {
          "key": "b",
          "code": "jakarta.persistence.jdbc.url=jdbc:mysql://localhost:3306/ra3_competiciones\njakarta.persistence.schema-generation.database.action=drop-and-create",
          "why": "conexion.properties de hbm2java usa propiedades hibernate.connection.* y hibernate.default_catalog (y nunca drop-and-create)."
        },
        {
          "key": "c",
          "code": "hibernate.connection.driver_class=com.mysql.cj.jdbc.Driver\nhibernate.connection.url=jdbc:mysql://localhost:3306/\nhibernate.connection.username=root\nhibernate.connection.password=\nhibernate.default_catalog=*",
          "why": "hibernate.default_catalog debe llevar el nombre exacto de la BD (ra3_competiciones), no un asterisco."
        },
        {
          "key": "d",
          "code": "hibernate.connection.driver_class=com.mysql.cj.jdbc.Driver\nhibernate.connection.url=jdbc:mysql://localhost:3306/ra3_competiciones\nhibernate.connection.username=root\nhibernate.connection.password=\nhibernate.default_catalog=ra3_competiciones"
        }
      ],
      "correct": "d",
      "feedback": "Especificar hibernate.default_catalog=ra3_competiciones en reveng/conexion.properties acota la introspección a esa única BD y genera anotaciones @Table limpias sin catalog fijo."
    },
    {
      "id": 38,
      "block": "P4",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 19.3 · P4 E3",
      "stem": [
        "En <code>P4_E3</code> (<code>ra3_ventas</code>) se quiere configurar <code>reveng/hibernate-reverse-engineering.xml</code> para mapear <code>BIGINT</code> a <code>Long</code> y <code>DATE</code> a <code>LocalDate</code>, generar todas las tablas en el paquete <code>com.iesvjp.orm.modelo</code> sin lanzar <code>NullPointerException</code>, y renombrar la tabla <code>clientes</code> a la clase <code>Cliente</code>."
      ],
      "question": "¿Qué bloque XML es correcto?",
      "options": [
        {
          "key": "a",
          "code": "<hibernate-reverse-engineering>\n    <table-filter match-catalog=\".*\" match-schema=\".*\" match-name=\".*\"\n                  package=\"com.iesvjp.orm.modelo\"/>\n    <table name=\"Cliente\" class=\"clientes\"/>\n</hibernate-reverse-engineering>",
          "why": "En <table>, name es la tabla SQL (clientes) y class es la clase Java (Cliente), y además falta <type-mapping>."
        },
        {
          "key": "b",
          "code": "<hibernate-reverse-engineering>\n    <type-mapping>\n        <sql-type jdbc-type=\"BIGINT\" hibernate-type=\"java.lang.Long\"/>\n        <sql-type jdbc-type=\"DATE\" hibernate-type=\"java.time.LocalDate\"/>\n    </type-mapping>\n    <table-filter match-catalog=\".*\" match-schema=\".*\" match-name=\".*\"\n                  package=\"com.iesvjp.orm.modelo\"/>\n    <table name=\"clientes\" class=\"Cliente\"/>\n</hibernate-reverse-engineering>"
        },
        {
          "key": "c",
          "code": "<hibernate-reverse-engineering>\n    <type-mapping>\n        <sql-type jdbc-type=\"BIGINT\" hibernate-type=\"long\"/>\n        <sql-type jdbc-type=\"DATE\" hibernate-type=\"java.util.Date\"/>\n    </type-mapping>\n    <table-filter match-catalog=\".*\" match-schema=\".*\" match-name=\".*\"/>\n</hibernate-reverse-engineering>",
          "why": "Genera primitivos/java.util.Date en lugar de Long/LocalDate, omite package y no renombra clientes."
        },
        {
          "key": "d",
          "code": "<hibernate-reverse-engineering>\n    <type-mapping>\n        <sql-type jdbc-type=\"BIGINT\" hibernate-type=\"java.lang.Long\"/>\n        <sql-type jdbc-type=\"DATE\" hibernate-type=\"java.time.LocalDate\"/>\n    </type-mapping>\n    <table-filter match-name=\".*\" package=\"com.iesvjp.orm.modelo\"/>\n    <table name=\"clientes\" class=\"Cliente\"/>\n</hibernate-reverse-engineering>",
          "why": "Omitir match-catalog o match-schema en <table-filter> provoca NullPointerException al ejecutar hbm2java."
        }
      ],
      "correct": "b",
      "feedback": "hibernate-reverse-engineering.xml combina <type-mapping> (envoltorios + java.time), <table-filter> con los 3 atributos match-* obligatorios + package, y <table name=\"...\" class=\"...\"/> para singularizar nombres."
    },
    {
      "id": 39,
      "block": "P5",
      "category": "error",
      "categoryLabel": "Qué falta / Error",
      "ref": "Tema 20.1 · P5",
      "stem": [
        "Tras ejecutar <code>hbm2java</code> sobre <code>ra3_tierra_media</code> (<code>P5</code>), Hibernate Tools ha generado <code>@ManyToMany</code> con <code>@JoinTable(name = \"personaje_aventura\", ...)</code> en <strong>ambas</strong> clases (<code>Personajes</code> y <code>Aventuras</code>)."
      ],
      "question": "¿Qué corrección manual en las dos clases deja la relación bidireccional válida?",
      "options": [
        {
          "key": "a",
          "code": "// En Personajes (lado propietario)\n@ManyToMany(fetch = FetchType.LAZY)\n@JoinTable(name = \"personaje_aventura\",\n    joinColumns = @JoinColumn(name = \"personaje_id\", nullable = false),\n    inverseJoinColumns = @JoinColumn(name = \"aventura_id\", nullable = false))\npublic Set<Aventuras> getAventurases() { return this.aventurases; }\n\n// En Aventuras (lado inverso)\n@ManyToMany(fetch = FetchType.LAZY, mappedBy = \"aventurases\")\npublic Set<Personajes> getPersonajeses() { return this.personajeses; }"
        },
        {
          "key": "b",
          "code": "// En Personajes\n@OneToMany(fetch = FetchType.LAZY, mappedBy = \"personajes\")\npublic Set<Aventuras> getAventurases() { return this.aventurases; }\n\n// En Aventuras\n@ManyToOne(fetch = FetchType.LAZY)\npublic Set<Personajes> getPersonajeses() { return this.personajeses; }",
          "why": "Es una relación N:M con tabla intermedia, no 1:N."
        },
        {
          "key": "c",
          "code": "// En Personajes\n@ManyToMany(fetch = FetchType.LAZY, mappedBy = \"personajeses\")\npublic Set<Aventuras> getAventurases() { return this.aventurases; }\n\n// En Aventuras\n@ManyToMany(fetch = FetchType.LAZY, mappedBy = \"aventurases\")\npublic Set<Personajes> getPersonajeses() { return this.personajeses; }",
          "why": "No pueden ser ambos lados mappedBy; uno debe conservar @JoinTable."
        },
        {
          "key": "d",
          "code": "// En Personajes\n@ManyToMany(fetch = FetchType.LAZY)\n@JoinTable(name = \"personaje_aventura\",\n    joinColumns = @JoinColumn(name = \"personaje_id\"),\n    inverseJoinColumns = @JoinColumn(name = \"aventura_id\"))\npublic Set<Aventuras> getAventurases() { return this.aventurases; }\n\n// En Aventuras\n@ManyToMany(fetch = FetchType.LAZY, mappedBy = \"personaje_aventura\")\npublic Set<Personajes> getPersonajeses() { return this.personajeses; }",
          "why": "mappedBy debe apuntar al nombre de la propiedad Java en Personajes (\"aventurases\"), no al nombre de la tabla intermedia."
        }
      ],
      "correct": "a",
      "feedback": "hbm2java duplica @JoinTable en ambos extremos de un @ManyToMany: se mantiene @JoinTable en un propietario (Personajes) y se reemplaza el del otro extremo (Aventuras) por mappedBy = \"aventurases\"."
    },
    {
      "id": 40,
      "block": "P4",
      "category": "code",
      "categoryLabel": "Elige el fragmento",
      "ref": "Tema 4.1 & 20 · P4 E1",
      "stem": [
        "En <code>P4_E1</code> se va a consultar la base de datos ya creada y poblada <code>ra3_competiciones</code> con las entidades generadas por <code>hbm2java</code>. Un alumno copia el <code>jpa.properties</code> de <code>P1_E1</code> y al ejecutar el programa se borran todos los datos."
      ],
      "question": "¿Qué bloque de <code>src/main/resources/jpa.properties</code> evita perder los datos existentes?",
      "options": [
        {
          "key": "a",
          "code": "jakarta.persistence.jdbc.url=jdbc:mysql://localhost:3306/ra3_competiciones\njakarta.persistence.jdbc.user=root\njakarta.persistence.jdbc.password=\njakarta.persistence.schema-generation.database.action=drop-and-create\nhibernate.show_sql=false",
          "why": "drop-and-create es precisamente lo que elimina las tablas y borra todos los datos precargados."
        },
        {
          "key": "b",
          "code": "jakarta.persistence.jdbc.url=jdbc:mysql://localhost:3306/ra3_competiciones\njakarta.persistence.jdbc.user=root\njakarta.persistence.jdbc.password=\njakarta.persistence.schema-generation.database.action=drop",
          "why": "drop elimina todas las tablas de la base de datos."
        },
        {
          "key": "c",
          "code": "jakarta.persistence.jdbc.url=jdbc:mysql://localhost:3306/ra3_competiciones\njakarta.persistence.jdbc.user=root\njakarta.persistence.jdbc.password=\njakarta.persistence.schema-generation.database.action=none\nhibernate.show_sql=false"
        },
        {
          "key": "d",
          "code": "jakarta.persistence.jdbc.url=jdbc:mysql://localhost:3306/ra3_competiciones\njakarta.persistence.jdbc.user=root\njakarta.persistence.jdbc.password=\njakarta.persistence.schema-generation.database.action=create",
          "why": "create intenta crear tablas desde cero sobre un esquema que ya existe."
        }
      ],
      "correct": "c",
      "feedback": "Al trabajar sobre bases de datos preexistentes con datos reales (como ra3_competiciones, ra3_ventas o ra3_tierra_media), schema-generation.database.action debe ser siempre none."
    },
    {
      "id": 41,
      "block": "P4",
      "category": "error",
      "categoryLabel": "Qué falta / Error",
      "ref": "Tema 20 & 21 · P4 E3",
      "stem": [
        "En <code>P4_E3</code> (<code>ra3_ventas</code>) se ejecutó <code>mvn hibernate:hbm2java</code>, se copiaron <code>Cliente.java</code>, <code>Producto.java</code> y <code>Venta.java</code> desde <code>target/generated-sources/</code> a <code>src/main/java/com/iesvjp/orm/modelo/</code>, pero al lanzar una consulta JPQL salta <code>IllegalArgumentException: Could not resolve root entity 'Venta'</code>."
      ],
      "question": "¿Qué configuración falta en <code>JPAUtil</code> para solucionarlo?",
      "options": [
        {
          "key": "a",
          "code": "// Volver a mover las clases a target/generated-sources/\n// y ejecutar mvn clean",
          "why": "mvn clean borraría la carpeta target/ por completo."
        },
        {
          "key": "b",
          "code": "// Cambiar en jpa.properties:\njakarta.persistence.schema-generation.database.action=drop-and-create",
          "why": "Eso destruiría los datos de ra3_ventas y no registraría la entidad Venta."
        },
        {
          "key": "c",
          "code": "PersistenceConfiguration config = new PersistenceConfiguration(\"UnidadPersistencia\")\n        .provider(\"org.hibernate.jpa.HibernatePersistenceProvider\")\n        .transactionType(PersistenceUnitTransactionType.RESOURCE_LOCAL)\n        .managedClass(Venta.class)\n        .properties(props);",
          "why": "Venta referencia a Cliente y Producto; deben registrarse todas las entidades relacionadas en PersistenceConfiguration."
        },
        {
          "key": "d",
          "code": "PersistenceConfiguration config = new PersistenceConfiguration(\"UnidadPersistencia\")\n        .provider(\"org.hibernate.jpa.HibernatePersistenceProvider\")\n        .transactionType(PersistenceUnitTransactionType.RESOURCE_LOCAL)\n        .managedClass(Cliente.class)\n        .managedClass(Producto.class)\n        .managedClass(Venta.class)\n        .properties(props);"
        }
      ],
      "correct": "d",
      "feedback": "Copiar las entidades generadas a src/main/java no basta: cada entidad del modelo (Cliente, Producto y Venta) debe registrarse con .managedClass(...) en JPAUtil."
    },
    {
      "id": 42,
      "block": "P4",
      "category": "error",
      "categoryLabel": "Qué falta / Error",
      "ref": "Tema 20 & 21 · P4 E1",
      "stem": [
        "Un alumno edita directamente <code>Deportista.java</code> dentro de <code>target/generated-sources/com/iesvjp/orm/modelo/</code> para añadir sus <code>@NamedQuery</code>, y al día siguiente al compilar con <code>mvn clean compile</code> desaparecen todos sus cambios."
      ],
      "question": "¿Qué flujo de trabajo evita ese problema en los proyectos del RA3?",
      "options": [
        {
          "key": "a",
          "code": "1. Declarar las @NamedQuery dentro de reveng/conexion.properties\n2. Ejecutar mvn clean",
          "why": "conexion.properties solo guarda datos JDBC para hbm2java; las @NamedQuery se anotan sobre las clases @Entity."
        },
        {
          "key": "b",
          "code": "1. Ejecutar mvn hibernate:hbm2java (genera en target/generated-sources/...)\n2. Copiar las clases generadas a src/main/java/com/iesvjp/orm/modelo/\n3. Revisar @ManyToMany, añadir @NamedQuery y editar siempre en src/main/java/\n4. Registrar las clases en JPAUtil con .managedClass(...)"
        },
        {
          "key": "c",
          "code": "1. Ejecutar mvn hibernate:hbm2java\n2. Editar siempre dentro de target/generated-sources/\n3. Poner solo lectura a la carpeta target/ en Windows",
          "why": "target/ es una carpeta de salida efímera de Maven; ponerla de solo lectura romperá las compilaciones de Maven."
        },
        {
          "key": "d",
          "code": "1. Ejecutar mvn hibernate:hbm2java\n2. Copiar las clases a src/main/resources/\n3. Compilar con mvn clean",
          "why": "El código fuente Java debe residir en src/main/java/, no en src/main/resources/."
        }
      ],
      "correct": "b",
      "feedback": "target/ se limpia en cada mvn clean. El flujo correcto es generar con hbm2java en target/generated-sources/, copiar las entidades a src/main/java/, aplicar ahí las correcciones manuales y registrarlas en JPAUtil."
    },
    {
      "id": 43,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 24 · P4 E1 (A)",
      "stem": [
        "En <code>ConsultasE1</code> (<code>ra3_competiciones</code>), la tabla <code>pruebas</code> está mapeada por la entidad <code>Prueba</code>. Se desea obtener el número total de pruebas."
      ],
      "question": "¿Qué fragmento JPQL obtiene correctamente el total?",
      "options": [
        {
          "key": "a",
          "code": "TypedQuery<Integer> q = em.createQuery(\n    \"SELECT COUNT(*) FROM pruebas\", Integer.class);\nInteger total = q.getSingleResult();",
          "why": "En JPQL se usa el nombre de la entidad (Prueba), no la tabla (pruebas), y COUNT devuelve Long."
        },
        {
          "key": "b",
          "code": "TypedQuery<Long> q = em.createQuery(\n    \"SELECT COUNT(p) FROM Prueba p\", Long.class);\nLong total = q.getSingleResult();"
        },
        {
          "key": "c",
          "code": "TypedQuery<Long> q = em.createQuery(\n    \"SELECT COUNT(p) FROM Prueba p\", Long.class);\nLong total = q.getResultList();",
          "why": "getResultList() devuelve List<Long>, no un Long."
        },
        {
          "key": "d",
          "code": "TypedQuery<Prueba> q = em.createQuery(\n    \"SELECT COUNT(p) FROM Prueba p\", Prueba.class);\nPrueba total = q.getSingleResult();",
          "why": "COUNT(p) devuelve un valor escalar Long, no un objeto Prueba."
        }
      ],
      "correct": "b",
      "feedback": "En JPQL se consulta sobre la clase entidad (Prueba), la función COUNT siempre devuelve Long y al ser una única fila agregada se recoge con getSingleResult()."
    },
    {
      "id": 44,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 23.1 & 26.2 · P4 E1 (B)",
      "stem": [
        "En <code>ConsultasE1</code> (apartado B) se quiere mostrar el nombre de la prueba, los apellidos del deportista y la marca para todos los <code>Resultado</code> cuyo <code>estado</code> coincida con la variable <code>estado</code>."
      ],
      "question": "¿Qué fragmento JPQL obtiene y recorre la proyección correctamente?",
      "options": [
        {
          "key": "a",
          "code": "TypedQuery<Object[]> q = em.createQuery(\n    \"SELECT r.prueba.nombre, r.deportista.apellidos, r.marca \" +\n    \"FROM Resultado r WHERE r.estado = :estado\", Object[].class);\nq.setParameter(\"estado\", estado);\nfor (Object[] fila : q.getResultList()) {\n    System.out.println(fila[0] + \" - \" + fila[1] + \": \" + fila[2]);\n}"
        },
        {
          "key": "b",
          "code": "TypedQuery<Resultado> q = em.createQuery(\n    \"SELECT r.prueba.nombre, r.deportista.apellidos, r.marca \" +\n    \"FROM Resultado r WHERE r.estado = :estado\", Resultado.class);\nq.setParameter(\"estado\", estado);\nfor (Resultado r : q.getResultList()) {\n    System.out.println(r.getMarca());\n}",
          "why": "Cuando SELECT proyecta varios campos sueltos, cada fila es un Object[], no una instancia Resultado."
        },
        {
          "key": "c",
          "code": "TypedQuery<Object[]> q = em.createQuery(\n    \"SELECT r.prueba_id, r.deportista_id, r.marca \" +\n    \"FROM resultados r WHERE r.estado = '\" + estado + \"'\", Object[].class);\nfor (Object[] fila : q.getResultList()) {\n    System.out.println(fila[0] + \" - \" + fila[1] + \": \" + fila[2]);\n}",
          "why": "Mezcla nombres SQL (resultados, prueba_id) en JPQL y concatena parámetros abriendo riesgo de inyección."
        },
        {
          "key": "d",
          "code": "TypedQuery<Object[]> q = em.createQuery(\n    \"SELECT r.prueba.nombre, r.deportista.apellidos, r.marca \" +\n    \"FROM Resultado r WHERE r.estado = :estado\", Object[].class);\nq.setParameter(\":estado\", estado);\nfor (Object[] fila : q.getResultList()) {\n    System.out.println(fila[0] + \" - \" + fila[1] + \": \" + fila[2]);\n}",
          "why": "En setParameter() el nombre del parámetro se indica sin los dos puntos: \"estado\", no \":estado\"."
        }
      ],
      "correct": "a",
      "feedback": "JPQL permite navegar asociaciones con puntos (join implícito), proyectar varias columnas como Object[].class y enlazar parámetros seguros con setParameter(\"estado\", estado)."
    },
    {
      "id": 45,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 24.1 & 26.1 · P4 E1 (C)",
      "stem": [
        "En <code>ConsultasE1</code> (apartado C) se quiere obtener <strong>únicamente el mejor resultado</strong> (marca más alta) de la prueba indicada en <code>nombrePrueba</code>, mostrando nombre del deportista, torneo y marca."
      ],
      "question": "¿Qué fragmento JPQL lo implementa correctamente?",
      "options": [
        {
          "key": "a",
          "code": "TypedQuery<Object[]> q = em.createQuery(\n    \"SELECT d.nombre, t.nombre, r.marca \" +\n    \"FROM Resultado r JOIN Prueba p ON r.prueba_id = p.id \" +\n    \"WHERE p.nombre = :prueba ORDER BY r.marca ASC\", Object[].class);\nq.setParameter(\"prueba\", nombrePrueba);\nq.setMaxResults(1);",
          "why": "Usa columna SQL prueba_id y ordena ASC (la marca más baja en vez de la más alta)."
        },
        {
          "key": "b",
          "code": "TypedQuery<Object[]> q = em.createQuery(\n    \"SELECT d.nombre, t.nombre, r.marca \" +\n    \"FROM Resultado r JOIN r.prueba p JOIN r.deportista d JOIN r.torneo t \" +\n    \"WHERE p.nombre = :prueba ORDER BY r.marca DESC LIMIT 1\", Object[].class);\nq.setParameter(\"prueba\", nombrePrueba);\nList<Object[]> res = q.getResultList();",
          "why": "LIMIT 1 es sintaxis de MySQL nativo; en JPQL estándar el límite se aplica con setMaxResults(1)."
        },
        {
          "key": "c",
          "code": "TypedQuery<Object[]> q = em.createQuery(\n    \"SELECT d.nombre, t.nombre, r.marca \" +\n    \"FROM Resultado r JOIN r.prueba p JOIN r.deportista d JOIN r.torneo t \" +\n    \"WHERE p.nombre = :prueba ORDER BY r.marca DESC\", Object[].class);\nq.setParameter(\"prueba\", nombrePrueba);\nq.setFirstResult(1);\nList<Object[]> res = q.getResultList();",
          "why": "setFirstResult(1) salta el primer resultado (índice 0) y devuelve a partir del segundo."
        },
        {
          "key": "d",
          "code": "TypedQuery<Object[]> q = em.createQuery(\n    \"SELECT d.nombre, t.nombre, r.marca \" +\n    \"FROM Resultado r JOIN r.prueba p JOIN r.deportista d JOIN r.torneo t \" +\n    \"WHERE p.nombre = :prueba ORDER BY r.marca DESC\", Object[].class);\nq.setParameter(\"prueba\", nombrePrueba);\nq.setMaxResults(1);\nList<Object[]> res = q.getResultList();"
        }
      ],
      "correct": "d",
      "feedback": "En JPQL los JOIN recorren los atributos de relación (r.prueba p) sin escribir ON, se ordena DESC para la marca más alta y se limita con setMaxResults(1)."
    },
    {
      "id": 46,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 26.1 · P4 E1 (E)",
      "stem": [
        "En <code>ConsultasE1</code> (apartado E) se quiere listar <code>ciudad</code>, <code>instalacion</code> y el número de torneos de cada <code>Sede</code>, <strong>incluyendo las sedes que tienen 0 torneos</strong>, ordenadas de menor a mayor."
      ],
      "question": "¿Qué consulta JPQL devuelve exactamente ese resultado?",
      "options": [
        {
          "key": "a",
          "code": "SELECT s.ciudad, s.instalacion, COUNT(t)\nFROM Sede s JOIN s.torneos t\nGROUP BY s.id, s.ciudad, s.instalacion\nORDER BY COUNT(t)",
          "why": "Un JOIN interno excluye las sedes sin torneos."
        },
        {
          "key": "b",
          "code": "SELECT s.ciudad, s.instalacion, COUNT(s)\nFROM Sede s LEFT JOIN s.torneos t\nGROUP BY s.id, s.ciudad, s.instalacion\nORDER BY COUNT(s)",
          "why": "COUNT(s) devolvería 1 para las sedes sin torneos; hay que contar t."
        },
        {
          "key": "c",
          "code": "SELECT s.ciudad, s.instalacion, COUNT(t)\nFROM Sede s LEFT JOIN s.torneos t\nGROUP BY s.id, s.ciudad, s.instalacion\nORDER BY COUNT(t)"
        },
        {
          "key": "d",
          "code": "SELECT s.ciudad, s.instalacion, COUNT(t)\nFROM Sede s LEFT JOIN Torneo t ON s.id = t.sede_id\nGROUP BY s.id, s.ciudad, s.instalacion\nORDER BY COUNT(t)",
          "why": "En JPQL se navega la asociación s.torneos t, no la columna SQL sede_id."
        }
      ],
      "correct": "c",
      "feedback": "LEFT JOIN s.torneos t conserva las sedes sin torneos (con t a null) y COUNT(t) ignora los valores null devolviendo 0."
    },
    {
      "id": 47,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "P4 E1 (G) · Empates",
      "stem": [
        "En <code>ConsultasE1</code> (apartado G) se ejecuta esta consulta ordenada descendentemente por número de deportistas:"
      ],
      "code": "List<Object[]> filas = em.createQuery(\n    \"SELECT e.nombre, e.apellidos, COUNT(d) \" +\n    \"FROM Entrenador e LEFT JOIN e.deportistas d \" +\n    \"GROUP BY e.id, e.nombre, e.apellidos \" +\n    \"ORDER BY COUNT(d) DESC\", Object[].class\n).getResultList();",
      "question": "Pueden existir <strong>empates</strong> en el máximo. ¿Qué fragmento imprime a <strong>todos</strong> los entrenadores con el mayor número de deportistas?",
      "options": [
        {
          "key": "a",
          "code": "if (!filas.isEmpty()) {\n    Long max = (Long) filas.get(0)[2];\n    for (Object[] fila : filas) {\n        if (max.equals(fila[2])) {\n            System.out.println(fila[0] + \" \" + fila[1] + \" (\" + fila[2] + \")\");\n        } else {\n            break;\n        }\n    }\n}"
        },
        {
          "key": "b",
          "code": "for (Object[] fila : filas) {\n    if ((Long) fila[2] > 0) {\n        System.out.println(fila[0] + \" \" + fila[1] + \" (\" + fila[2] + \")\");\n    }\n}",
          "why": "Muestra todos los entrenadores que tienen al menos 1 deportista, no solo los del máximo."
        },
        {
          "key": "c",
          "code": "Long max = (Long) filas.get(filas.size() - 1)[2];\nfor (Object[] fila : filas) {\n    if (max.equals(fila[2])) {\n        System.out.println(fila[0] + \" \" + fila[1]);\n    }\n}",
          "why": "Como está ordenado DESC, filas.get(filas.size() - 1) tiene el mínimo, no el máximo."
        },
        {
          "key": "d",
          "code": "if (!filas.isEmpty()) {\n    Object[] primero = filas.get(0);\n    System.out.println(primero[0] + \" \" + primero[1] + \" (\" + primero[2] + \")\");\n}",
          "why": "Solo muestra uno e ignora al resto de entrenadores empatados con el mismo máximo."
        }
      ],
      "correct": "a",
      "feedback": "Como la lista está ordenada por COUNT(d) DESC, el máximo está en filas.get(0)[2]; recorriendo desde el principio e imprimiendo mientras max.equals(fila[2]) mostramos todos los empatados."
    },
    {
      "id": 48,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 25.2 · P4 E1 (H)",
      "stem": [
        "En <code>ConsultasE1</code> (apartado H) se quiere calcular el importe total de los premios pagados durante el año 2025, devolviendo <code>0.0</code> si no hubiera ningún premio en ese rango."
      ],
      "question": "¿Qué fragmento lo implementa de forma segura?",
      "options": [
        {
          "key": "a",
          "code": "TypedQuery<Double> q = em.createQuery(\n    \"SELECT SUM(p.importe) FROM Premio p WHERE p.fechaPago >= :inicio OR p.fechaPago <= :fin\",\n    Double.class);\nq.setParameter(\"inicio\", LocalDate.of(2025, 1, 1));\nq.setParameter(\"fin\", LocalDate.of(2025, 12, 31));\nDouble resultado = q.getSingleResult();",
          "why": "Usar OR en vez de AND / BETWEEN selecciona todas las fechas de cualquier año."
        },
        {
          "key": "b",
          "code": "TypedQuery<Double> q = em.createQuery(\n    \"SELECT SUM(p.importe) FROM Premio p WHERE p.fechaPago BETWEEN :inicio AND :fin\",\n    Double.class);\nq.setParameter(\"inicio\", \"2025-01-01\");\nq.setParameter(\"fin\", \"2025-12-31\");\ndouble resultado = q.getSingleResult();",
          "why": "fechaPago es LocalDate (pasar String provoca error de tipo) y además si SUM devuelve null, el unboxing a double primitivo lanza NullPointerException."
        },
        {
          "key": "c",
          "code": "TypedQuery<Long> q = em.createQuery(\n    \"SELECT SUM(p.importe) FROM Premio p WHERE p.fecha_pago BETWEEN :inicio AND :fin\",\n    Long.class);\nq.setParameter(\"inicio\", LocalDate.of(2025, 1, 1));\nq.setParameter(\"fin\", LocalDate.of(2025, 12, 31));\nLong resultado = q.getSingleResult();",
          "why": "fecha_pago es nombre de columna SQL (el atributo Java es fechaPago) y p.importe es Double."
        },
        {
          "key": "d",
          "code": "TypedQuery<Double> q = em.createQuery(\n    \"SELECT SUM(p.importe) FROM Premio p WHERE p.fechaPago BETWEEN :inicio AND :fin\",\n    Double.class);\nq.setParameter(\"inicio\", LocalDate.of(2025, 1, 1));\nq.setParameter(\"fin\", LocalDate.of(2025, 12, 31));\nDouble total = q.getSingleResult();\ndouble resultado = (total != null) ? total : 0.0;"
        }
      ],
      "correct": "d",
      "feedback": "BETWEEN funciona con LocalDate; y como SUM() sobre un conjunto vacío devuelve null, hay que recogerlo en un envoltorio Double y comprobar total != null antes de usarlo."
    },
    {
      "id": 49,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 25.2 · P4 E1 (I)",
      "stem": [
        "En <code>ConsultasE1</code> (apartado I) se quieren obtener nombre, apellidos y suma de premios de los deportistas cuyo total en torneos de nivel <code>:nivel</code> sea superior a <code>:cantidad</code>."
      ],
      "question": "¿Qué consulta JPQL aplica correctamente <code>WHERE</code>, <code>GROUP BY</code> y <code>HAVING</code>?",
      "options": [
        {
          "key": "a",
          "code": "SELECT p.deportista.nombre, p.deportista.apellidos, SUM(p.importe)\nFROM Premio p\nWHERE p.torneo.nivel = :nivel AND SUM(p.importe) > :cantidad\nGROUP BY p.deportista.id, p.deportista.nombre, p.deportista.apellidos",
          "why": "Las funciones de agregación como SUM() no pueden utilizarse en la cláusula WHERE."
        },
        {
          "key": "b",
          "code": "SELECT p.deportista.nombre, p.deportista.apellidos, SUM(p.importe)\nFROM Premio p\nGROUP BY p.deportista.id, p.deportista.nombre, p.deportista.apellidos\nWHERE p.torneo.nivel = :nivel\nHAVING SUM(p.importe) > :cantidad",
          "why": "WHERE debe aparecer siempre antes de GROUP BY."
        },
        {
          "key": "c",
          "code": "SELECT p.deportista.nombre, p.deportista.apellidos, SUM(p.importe)\nFROM Premio p\nWHERE p.torneo.nivel = :nivel\nGROUP BY p.deportista.id, p.deportista.nombre, p.deportista.apellidos\nHAVING SUM(p.importe) > :cantidad"
        },
        {
          "key": "d",
          "code": "SELECT p.deportista.nombre, p.deportista.apellidos, SUM(p.importe)\nFROM Premio p\nWHERE p.torneo.nivel = :nivel\nHAVING SUM(p.importe) > :cantidad",
          "why": "Falta la cláusula GROUP BY para agrupar por deportista."
        }
      ],
      "correct": "c",
      "feedback": "WHERE filtra las filas antes de agrupar (p.torneo.nivel = :nivel), GROUP BY agrupa por deportista y HAVING filtra los grupos ya agregados por SUM(p.importe)."
    },
    {
      "id": 50,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 29.1 · P4 E1 (K)",
      "stem": [
        "En <code>ConsultasE1</code> (apartado K) se pide obtener mediante <strong>SQL nativo de MySQL</strong> el nombre, apellidos e importe total del deportista que más ha ganado en premios."
      ],
      "question": "¿Qué fragmento con <code>createNativeQuery</code> es correcto?",
      "options": [
        {
          "key": "a",
          "code": "String sql = \"SELECT d.nombre, d.apellidos, SUM(p.importe) AS total \" +\n             \"FROM premios p JOIN deportistas d ON p.deportista_id = d.id \" +\n             \"GROUP BY d.id, d.nombre, d.apellidos \" +\n             \"ORDER BY total DESC LIMIT 1\";\nDeportista d = (Deportista) em.createNativeQuery(sql, Deportista.class).getSingleResult();",
          "why": "Al seleccionar solo 3 columnas incluyendo un SUM, no puede mapearse como entidad completa Deportista."
        },
        {
          "key": "b",
          "code": "String sql = \"SELECT d.nombre, d.apellidos, SUM(p.importe) AS total \" +\n             \"FROM premios p JOIN deportistas d ON p.deportista_id = d.id \" +\n             \"GROUP BY d.id, d.nombre, d.apellidos \" +\n             \"ORDER BY total DESC LIMIT 1\";\nObject[] fila = (Object[]) em.createNativeQuery(sql).getSingleResult();"
        },
        {
          "key": "c",
          "code": "String sql = \"SELECT d.nombre, d.apellidos, SUM(p.importe) AS total \" +\n             \"FROM premios p JOIN deportistas d ON p.deportista_id = d.id \" +\n             \"GROUP BY d.id, d.nombre, d.apellidos \" +\n             \"ORDER BY total DESC LIMIT 1\";\nObject[] fila = em.createQuery(sql, Object[].class).getSingleResult();",
          "why": "em.createQuery() espera JPQL, no SQL nativo con tablas reales y LIMIT 1."
        },
        {
          "key": "d",
          "code": "String sql = \"SELECT p.deportista.nombre, p.deportista.apellidos, SUM(p.importe) \" +\n             \"FROM Premio p GROUP BY p.deportista.id ORDER BY SUM(p.importe) DESC LIMIT 1\";\nObject[] fila = (Object[]) em.createNativeQuery(sql).getSingleResult();",
          "why": "En createNativeQuery debe escribirse SQL real (tablas premios/deportistas y JOIN ON), no sintaxis JPQL (Premio, p.deportista.nombre)."
        }
      ],
      "correct": "b",
      "feedback": "createNativeQuery(sql) sin clase ejecuta SQL real del SGBD (tablas premios y deportistas, JOIN ON y LIMIT 1) devolviendo filas escalares Object[]."
    },
    {
      "id": 51,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 29.2 · SQL Nativo",
      "stem": [
        "En el apartado 29.2 del tema se explica cómo ejecutar una consulta <strong>SQL nativa</strong> que devuelva directamente entidades <code>Deportista</code> gestionadas por Hibernate."
      ],
      "question": "¿Qué fragmento obtiene una <code>List&lt;Deportista&gt;</code> de deportistas de España con SQL nativo?",
      "options": [
        {
          "key": "a",
          "code": "List<Deportista> lista = em.createNamedQuery(\n    \"SELECT * FROM deportistas WHERE pais = 'España'\",\n    Deportista.class\n).getResultList();",
          "why": "createNamedQuery() recibe el nombre de una @NamedQuery/@NamedNativeQuery, no una sentencia SQL literal."
        },
        {
          "key": "b",
          "code": "List<Deportista> lista = em.createNativeQuery(\n    \"SELECT * FROM Deportista WHERE pais = :pais\",\n    Deportista.class\n).setParameter(\"pais\", \"España\").getResultList();",
          "why": "En SQL nativo la tabla real de MySQL se llama deportistas (minúsculas y plural), no Deportista."
        },
        {
          "key": "c",
          "code": "List<Deportista> lista = em.createNativeQuery(\n    \"SELECT * FROM deportistas WHERE pais = :pais\",\n    Deportista.class\n).setParameter(\"pais\", \"España\").getResultList();"
        },
        {
          "key": "d",
          "code": "List<Deportista> lista = em.createNativeQuery(\n    \"SELECT nombre, apellidos FROM deportistas WHERE pais = :pais\"\n).setParameter(\"pais\", \"España\").getResultList();",
          "why": "Sin indicar Deportista.class (y sin seleccionar todas las columnas), devuelve List<Object[]>, no List<Deportista>."
        }
      ],
      "correct": "c",
      "feedback": "Pasando la clase entidad como segundo argumento de em.createNativeQuery(\"SELECT * FROM tabla...\", Deportista.class), Hibernate hidrata cada fila en una entidad gestionada."
    },
    {
      "id": 52,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 27 · P4 E1 (L)",
      "stem": [
        "En <code>ConsultasE1</code> (apartado L) se quiere subir un 5% (redondeado a 2 decimales) el importe de todos los premios de torneos de nivel <code>\"INTERNACIONAL\"</code> mediante una consulta <code>UPDATE</code> masiva JPQL."
      ],
      "question": "¿Qué bloque ejecuta correctamente esta actualización?",
      "options": [
        {
          "key": "a",
          "code": "tx.begin();\nint filas = em.createQuery(\n    \"UPDATE Premio p JOIN p.torneo t SET p.importe = ROUND(p.importe * 1.05, 2) \" +\n    \"WHERE t.nivel = :nivel\")\n    .setParameter(\"nivel\", \"INTERNACIONAL\")\n    .executeUpdate();\ntx.commit();",
          "why": "JPQL no admite JOIN en la cláusula UPDATE; hay que usar una subconsulta en WHERE."
        },
        {
          "key": "b",
          "code": "int filas = em.createQuery(\n    \"UPDATE Premio p SET p.importe = ROUND(p.importe * 1.05, 2) \" +\n    \"WHERE p.torneo IN (SELECT t FROM Torneo t WHERE t.nivel = :nivel)\")\n    .setParameter(\"nivel\", \"INTERNACIONAL\")\n    .executeUpdate();",
          "why": "Sin transacción activa (tx.begin()/tx.commit()), executeUpdate() lanza TransactionRequiredException."
        },
        {
          "key": "c",
          "code": "tx.begin();\nList<Premio> res = em.createQuery(\n    \"UPDATE Premio p SET p.importe = ROUND(p.importe * 1.05, 2) \" +\n    \"WHERE p.torneo IN (SELECT t FROM Torneo t WHERE t.nivel = :nivel)\",\n    Premio.class)\n    .setParameter(\"nivel\", \"INTERNACIONAL\")\n    .getResultList();\ntx.commit();",
          "why": "Las sentencias UPDATE/DELETE se ejecutan con executeUpdate() y no se tipan con Premio.class ni getResultList()."
        },
        {
          "key": "d",
          "code": "tx.begin();\nint filas = em.createQuery(\n    \"UPDATE Premio p SET p.importe = ROUND(p.importe * 1.05, 2) \" +\n    \"WHERE p.torneo IN (SELECT t FROM Torneo t WHERE t.nivel = :nivel)\")\n    .setParameter(\"nivel\", \"INTERNACIONAL\")\n    .executeUpdate();\ntx.commit();"
        }
      ],
      "correct": "d",
      "feedback": "Un UPDATE masivo JPQL exige transacción activa, subconsulta en WHERE (sin JOIN en UPDATE) e invocar executeUpdate()."
    },
    {
      "id": 53,
      "block": "P4",
      "category": "output",
      "categoryLabel": "Salida / Resultado",
      "ref": "Tema 27 · Contexto vs UPDATE",
      "stem": [
        "El premio con <code>id = 1L</code> tiene originalmente un <code>importe</code> de <code>1000.0</code>. Dentro de una transacción con el mismo <code>EntityManager em</code> se ejecuta:"
      ],
      "code": "tx.begin();\nPremio p = em.find(Premio.class, 1L);\nem.createQuery(\"UPDATE Premio pr SET pr.importe = pr.importe * 1.1\")\n  .executeUpdate();\ntx.commit();\n\nSystem.out.println(\"En memoria: \" + p.getImporte());\nEntityManager em2 = JPAUtil.getEntityManager();\nSystem.out.println(\"En BD: \" + em2.find(Premio.class, 1L).getImporte());\nem2.close();",
      "question": "Teniendo en cuenta las restricciones de <code>UPDATE</code> masivo explicadas en la Sección 27 del tema, ¿qué se muestra por pantalla?",
      "options": [
        {
          "key": "a",
          "code": "En memoria: 1000.0\nEn BD: 1100.0"
        },
        {
          "key": "b",
          "code": "En memoria: 1000.0\nEn BD: 1000.0",
          "why": "El UPDATE sí modifica la fila en la BD a 1100.0."
        },
        {
          "key": "c",
          "code": "En memoria: 1100.0\nEn BD: 1000.0",
          "why": "Es exactamente lo contrario: cambia en BD pero no en el objeto ya cargado en memoria."
        },
        {
          "key": "d",
          "code": "En memoria: 1100.0\nEn BD: 1100.0",
          "why": "Las consultas UPDATE masivas se ejecutan directamente en BD sin pasar por el contexto de persistencia, por lo que p en memoria conserva el valor antiguo 1000.0 (salvo que se haga em.refresh(p))."
        }
      ],
      "correct": "a",
      "feedback": "Las operaciones masivas UPDATE/DELETE no pasan por el contexto de persistencia: la BD queda en 1100.0, pero el objeto Premio ya cargado antes en em mantiene en memoria 1000.0."
    },
    {
      "id": 54,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 27 · DELETE e INSERT",
      "stem": [
        "En la Sección 27 del tema se explican las sentencias <code>DELETE</code> masivo en JPQL y la diferencia entre JPQL y HQL respecto a <code>INSERT</code>. Se desea borrar todos los premios pagados antes del 1 de enero de 2024 y mostrar cuántos se eliminaron."
      ],
      "question": "¿Qué bloque lo realiza correctamente?",
      "options": [
        {
          "key": "a",
          "code": "tx.begin();\nem.remove(em.createQuery(\n    \"SELECT p FROM Premio p WHERE p.fechaPago < :fecha\", Premio.class)\n    .setParameter(\"fecha\", LocalDate.of(2024, 1, 1))\n    .getResultList());\ntx.commit();",
          "why": "em.remove() acepta una sola entidad, no una List<Premio>."
        },
        {
          "key": "b",
          "code": "EntityTransaction tx = em.getTransaction();\ntry {\n    tx.begin();\n    int borrados = em.createQuery(\n        \"DELETE FROM Premio p WHERE p.fechaPago < :fecha\")\n        .setParameter(\"fecha\", LocalDate.of(2024, 1, 1))\n        .executeUpdate();\n    System.out.println(\"Premios borrados: \" + borrados);\n    tx.commit();\n} catch (RuntimeException e) {\n    if (tx.isActive()) tx.rollback();\n    throw e;\n}"
        },
        {
          "key": "c",
          "code": "int borrados = em.createQuery(\n    \"DELETE FROM premios WHERE fecha_pago < '2024-01-01'\")\n    .executeUpdate();\nSystem.out.println(\"Premios borrados: \" + borrados);",
          "why": "Usa nombres SQL en createQuery() y carece de transacción activa."
        },
        {
          "key": "d",
          "code": "tx.begin();\nint borrados = em.createQuery(\n    \"DELETE Premio p WHERE p.fechaPago < :fecha\", Premio.class)\n    .setParameter(\"fecha\", LocalDate.of(2024, 1, 1))\n    .getResultList().size();\ntx.commit();",
          "why": "DELETE masivo se ejecuta con executeUpdate() sin pasar Premio.class ni getResultList()."
        }
      ],
      "correct": "b",
      "feedback": "El borrado masivo JPQL usa DELETE FROM Entidad alias WHERE ... con executeUpdate() dentro de una transacción (recordando además que no dispara cascadas del mapeo y que INSERT solo existe en HQL, no en JPQL estándar)."
    },
    {
      "id": 55,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 28 · P4 E2",
      "stem": [
        "En <code>P4_E2</code> se quiere declarar una consulta con nombre en <code>Deportista</code> para obtener los deportistas que <strong>no tienen entrenador asignado</strong> y ejecutarla desde <code>ConsultasE2</code>."
      ],
      "question": "¿Qué bloque (anotación + invocación) es completamente correcto?",
      "options": [
        {
          "key": "a",
          "code": "// En Deportista.java\n@NamedQuery(\n    name = \"Deportista.findSinEntrenador\",\n    query = \"SELECT d FROM Deportista d WHERE d.entrenador = NULL\"\n)\n\n// En ConsultasE2.java\nList<Deportista> lista = em.createNamedQuery(\n    \"Deportista.findSinEntrenador\", Deportista.class\n).getResultList();",
          "why": "En JPQL/SQL nunca se compara con = NULL; debe utilizarse IS NULL."
        },
        {
          "key": "b",
          "code": "// En Deportista.java\n@NamedQuery(\n    name = \"Deportista.findSinEntrenador\",\n    query = \"SELECT d FROM Deportista d WHERE d.entrenador IS NULL\"\n)\n\n// En ConsultasE2.java\nList<Deportista> lista = em.createQuery(\n    \"Deportista.findSinEntrenador\", Deportista.class\n).getResultList();",
          "why": "Para invocar una consulta con nombre se usa em.createNamedQuery(), no em.createQuery()."
        },
        {
          "key": "c",
          "code": "// En Deportista.java\n@NamedQuery(\n    name = \"Deportista.findSinEntrenador\",\n    query = \"SELECT * FROM deportistas WHERE entrenador_id IS NULL\"\n)\n\n// En ConsultasE2.java\nList<Deportista> lista = em.createNamedQuery(\n    \"Deportista.findSinEntrenador\", Deportista.class\n).getResultList();",
          "why": "@NamedQuery espera JPQL, no SQL nativo (para SQL nativo existe @NamedNativeQuery)."
        },
        {
          "key": "d",
          "code": "// En Deportista.java\n@NamedQuery(\n    name = \"Deportista.findSinEntrenador\",\n    query = \"SELECT d FROM Deportista d WHERE d.entrenador IS NULL\"\n)\n\n// En ConsultasE2.java\nList<Deportista> lista = em.createNamedQuery(\n    \"Deportista.findSinEntrenador\", Deportista.class\n).getResultList();"
        }
      ],
      "correct": "d",
      "feedback": "@NamedQuery declara JPQL validado al arrancar (usando IS NULL sobre el atributo d.entrenador) y se ejecuta con em.createNamedQuery(nombre, Deportista.class)."
    },
    {
      "id": 56,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 29.3 · P4 E2",
      "stem": [
        "En <code>P4_E2</code> se quiere declarar una consulta <strong>SQL nativa con nombre</strong> en <code>Entrenador</code> que devuelva todos los entrenadores como entidades gestionadas e invocarla desde Java."
      ],
      "question": "¿Qué bloque es completamente correcto?",
      "options": [
        {
          "key": "a",
          "code": "// En Entrenador.java\n@NamedNativeQuery(\n    name = \"Entrenador.nativeFindAll\",\n    query = \"SELECT e FROM Entrenador e\"\n)\n\n// Invocación\nList<Entrenador> lista = em.createNamedQuery(\n    \"Entrenador.nativeFindAll\", Entrenador.class\n).getResultList();",
          "why": "@NamedNativeQuery debe contener SQL nativo (tabla entrenadores) e indicar resultClass = Entrenador.class."
        },
        {
          "key": "b",
          "code": "// En Entrenador.java\n@NamedNativeQuery(\n    name = \"Entrenador.nativeFindAll\",\n    query = \"SELECT * FROM entrenadores\",\n    resultClass = Entrenador.class\n)\n\n// Invocación\nList<Entrenador> lista = em.createNamedNativeQuery(\n    \"Entrenador.nativeFindAll\", Entrenador.class\n).getResultList();",
          "why": "No existe el método createNamedNativeQuery() en EntityManager."
        },
        {
          "key": "c",
          "code": "// En Entrenador.java\n@NamedNativeQuery(\n    name = \"Entrenador.nativeFindAll\",\n    query = \"SELECT * FROM entrenadores\",\n    resultClass = Entrenador.class\n)\n\n// Invocación\nList<Entrenador> lista = em.createNamedQuery(\n    \"Entrenador.nativeFindAll\", Entrenador.class\n).getResultList();"
        },
        {
          "key": "d",
          "code": "// En Entrenador.java\n@NamedNativeQuery(\n    name = \"Entrenador.nativeFindAll\",\n    query = \"SELECT * FROM entrenadores\",\n    resultClass = Entrenador.class\n)\n\n// Invocación\nList<Entrenador> lista = em.createNativeQuery(\n    \"Entrenador.nativeFindAll\", Entrenador.class\n).getResultList();",
          "why": "createNativeQuery() espera SQL literal; tanto @NamedQuery como @NamedNativeQuery se invocan con em.createNamedQuery()."
        }
      ],
      "correct": "c",
      "feedback": "@NamedNativeQuery lleva SQL nativo + resultClass = Entrenador.class y se invoca igual que @NamedQuery mediante em.createNamedQuery(...)."
    },
    {
      "id": 57,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "P4 E3 · ra3_ventas",
      "stem": [
        "En <code>ConsultasE3</code> (<code>ra3_ventas</code>), <code>Venta</code> tiene <code>cliente</code>, <code>producto</code> (con <code>precio</code>), <code>cantidad</code> y <code>fecha</code>. Se quiere mostrar el nombre de cada cliente y el total gastado entre dos fechas evitando posibles <code>ClassCastException</code> al leer el valor agregado."
      ],
      "question": "¿Qué fragmento lo consigue correctamente?",
      "options": [
        {
          "key": "a",
          "code": "List<Object[]> filas = em.createQuery(\n    \"SELECT v.cliente.nombre, SUM(v.cantidad * v.producto.precio) \" +\n    \"FROM Venta v WHERE v.fecha BETWEEN :inicio AND :fin \" +\n    \"GROUP BY v.cliente.id, v.cliente.nombre\", Object[].class)\n    .setParameter(\"inicio\", inicio)\n    .setParameter(\"fin\", fin)\n    .getResultList();\n\nfor (Object[] fila : filas) {\n    double total = ((Number) fila[1]).doubleValue();\n    System.out.println(fila[0] + \": \" + total + \" €\");\n}"
        },
        {
          "key": "b",
          "code": "List<Object[]> filas = em.createQuery(\n    \"SELECT v.cliente_id, SUM(v.cantidad * p.precio) \" +\n    \"FROM ventas v JOIN productos p ON v.producto_id = p.id \" +\n    \"WHERE v.fecha BETWEEN :inicio AND :fin GROUP BY v.cliente_id\", Object[].class)\n    .setParameter(\"inicio\", inicio)\n    .setParameter(\"fin\", fin)\n    .getResultList();",
          "why": "Usa sintaxis de tablas y columnas SQL dentro de em.createQuery() (que es JPQL)."
        },
        {
          "key": "c",
          "code": "List<Object[]> filas = em.createQuery(\n    \"SELECT v.cliente.nombre, SUM(v.cantidad * v.producto.precio) \" +\n    \"FROM Venta v WHERE v.fecha BETWEEN :inicio AND :fin\", Object[].class)\n    .setParameter(\"inicio\", inicio)\n    .setParameter(\"fin\", fin)\n    .getResultList();",
          "why": "Falta GROUP BY v.cliente.id, v.cliente.nombre al mezclar columna normal con SUM()."
        },
        {
          "key": "d",
          "code": "List<Venta> filas = em.createQuery(\n    \"SELECT v.cliente.nombre, SUM(v.cantidad * v.producto.precio) \" +\n    \"FROM Venta v GROUP BY v.cliente.id, v.cliente.nombre\", Venta.class)\n    .getResultList();",
          "why": "Una proyección de dos campos devuelve Object[], no Venta, y falta el filtro BETWEEN."
        }
      ],
      "correct": "a",
      "feedback": "JPQL admite expresiones aritméticas dentro de SUM(v.cantidad * v.producto.precio); agrupar por id y nombre del cliente y convertir fila[1] mediante ((Number) fila[1]).doubleValue() evita errores de casting entre Double y BigDecimal."
    },
    {
      "id": 58,
      "block": "P5",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 25.2 · P5",
      "stem": [
        "En <code>ConsultasTierraMedia</code> (<code>P5</code>), <code>Personajes</code> tiene una asociación <code>@ManyToOne</code> llamada <code>regiones</code> hacia <code>Regiones</code>. Se quiere obtener con JPQL las regiones que <strong>no tienen ningún personaje</strong> asignado."
      ],
      "question": "¿Qué fragmento JPQL obtiene esa lista correctamente?",
      "options": [
        {
          "key": "a",
          "code": "TypedQuery<Regiones> q = em.createQuery(\n    \"SELECT r FROM Regiones r JOIN r.personajeses p WHERE p IS NULL\",\n    Regiones.class);\nList<Regiones> vacias = q.getResultList();",
          "why": "Un JOIN interno descarta las regiones sin personajes antes de evaluar p IS NULL (habría que usar LEFT JOIN)."
        },
        {
          "key": "b",
          "code": "TypedQuery<Regiones> q = em.createQuery(\n    \"SELECT r FROM Regiones r \" +\n    \"WHERE NOT EXISTS (SELECT p FROM Personajes p WHERE p.regiones = r)\",\n    Regiones.class);\nList<Regiones> vacias = q.getResultList();"
        },
        {
          "key": "c",
          "code": "TypedQuery<Regiones> q = em.createQuery(\n    \"SELECT r FROM Regiones r WHERE r.personajeses = 0\",\n    Regiones.class);\nList<Regiones> vacias = q.getResultList();",
          "why": "Una colección no puede compararse con 0; en JPQL se usa IS EMPTY, SIZE(r.personajeses) = 0 o NOT EXISTS."
        },
        {
          "key": "d",
          "code": "TypedQuery<Regiones> q = em.createQuery(\n    \"SELECT * FROM regiones r \" +\n    \"WHERE NOT EXISTS (SELECT 1 FROM personajes p WHERE p.region_id = r.id)\",\n    Regiones.class);\nList<Regiones> vacias = q.getResultList();",
          "why": "Eso es SQL nativo dentro de em.createQuery()."
        }
      ],
      "correct": "b",
      "feedback": "La subconsulta correlacionada WHERE NOT EXISTS (SELECT p FROM Personajes p WHERE p.regiones = r) usa el alias exterior r para devolver exactamente las regiones sin personajes."
    },
    {
      "id": 59,
      "block": "P5",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 25.2 · P5",
      "stem": [
        "En <code>ConsultasTierraMedia</code> (<code>P5</code>) se quieren obtener los personajes cuya región esté en <code>List.of(\"Gondor\", \"Rohan\", \"Erebor\")</code> y que además posean <strong>más de un objeto</strong> en su colección <code>objetoses</code>."
      ],
      "question": "¿Qué fragmento JPQL realiza correctamente ambos filtros?",
      "options": [
        {
          "key": "a",
          "code": "List<String> regiones = List.of(\"Gondor\", \"Rohan\", \"Erebor\");\nTypedQuery<Personajes> q = em.createQuery(\n    \"SELECT p FROM Personajes p \" +\n    \"WHERE p.regiones IN :regiones AND COUNT(p.objetoses) > 1\",\n    Personajes.class);\nq.setParameter(\"regiones\", regiones);\nList<Personajes> res = q.getResultList();",
          "why": "p.regiones es una entidad Regiones (no un String) y COUNT() no se puede usar en WHERE."
        },
        {
          "key": "b",
          "code": "List<String> regiones = List.of(\"Gondor\", \"Rohan\", \"Erebor\");\nTypedQuery<Personajes> q = em.createQuery(\n    \"SELECT p FROM Personajes p \" +\n    \"WHERE p.regiones.nombre IN :regiones AND SIZE(p.objetoses) > 1\",\n    Personajes.class);\nq.setParameter(\"regiones\", regiones.toString());\nList<Personajes> res = q.getResultList();",
          "why": "regiones.toString() pasa un único String \"[Gondor, Rohan, Erebor]\" en lugar de la colección List<String>."
        },
        {
          "key": "c",
          "code": "List<String> regiones = List.of(\"Gondor\", \"Rohan\", \"Erebor\");\nTypedQuery<Personajes> q = em.createQuery(\n    \"SELECT p FROM Personajes p \" +\n    \"WHERE p.regiones.nombre = :regiones AND p.objetoses.size() > 1\",\n    Personajes.class);\nq.setParameter(\"regiones\", regiones);\nList<Personajes> res = q.getResultList();",
          "why": "Para listas se usa IN (no =) y en JPQL no se invoca el método Java .size() sino la función SIZE(p.objetoses)."
        },
        {
          "key": "d",
          "code": "List<String> regiones = List.of(\"Gondor\", \"Rohan\", \"Erebor\");\nTypedQuery<Personajes> q = em.createQuery(\n    \"SELECT p FROM Personajes p \" +\n    \"WHERE p.regiones.nombre IN :regiones AND SIZE(p.objetoses) > 1\",\n    Personajes.class);\nq.setParameter(\"regiones\", regiones);\nList<Personajes> res = q.getResultList();"
        }
      ],
      "correct": "d",
      "feedback": "JPQL admite pasar directamente una List<String> a IN :regiones y evaluar el tamaño de una colección en WHERE con la función SIZE(p.objetoses)."
    },
    {
      "id": 60,
      "block": "P4",
      "category": "query",
      "categoryLabel": "Consultas JPQL / SQL",
      "ref": "Tema 25.2 & 26.1",
      "stem": [
        "En la Sección 26.1 del tema se pide listar, <strong>sin duplicados</strong>, el nombre y apellidos del entrenador y de cada deportista ganadora (<code>posicion = 1</code>) en la prueba <code>'100 m'</code> de categoría <code>'Femenina'</code>, encadenando los <code>JOIN</code> explícitos desde <code>Resultado</code>."
      ],
      "question": "¿Qué fragmento JPQL lo resuelve correctamente?",
      "options": [
        {
          "key": "a",
          "code": "Object[] fila = em.createQuery(\n      \"SELECT DISTINCT e.nombre, e.apellidos, d.nombre, d.apellidos \"\n    + \"FROM Resultado r JOIN r.prueba p JOIN r.deportista d JOIN d.entrenador e \"\n    + \"WHERE p.nombre = '100 m' AND p.categoria = 'Femenina' AND r.posicion = 1\",\n    Object[].class\n).getSingleResult();",
          "why": "Si hay varias ganadoras (o 0), getSingleResult() lanzará NonUniqueResultException o NoResultException; debe usarse getResultList()."
        },
        {
          "key": "b",
          "code": "List<Object[]> filas = em.createQuery(\n      \"SELECT e.nombre, e.apellidos, d.nombre, d.apellidos \"\n    + \"FROM Resultado r \"\n    + \"JOIN Prueba p ON r.prueba_id = p.id \"\n    + \"JOIN Deportista d ON r.deportista_id = d.id \"\n    + \"JOIN Entrenador e ON d.entrenador_id = e.id \"\n    + \"WHERE p.nombre = '100 m' AND p.categoria = 'Femenina' AND r.posicion = 1\",\n    Object[].class\n).getResultList();",
          "why": "En JPQL no se usan columnas SQL (prueba_id, deportista_id) en JOIN ON, y falta DISTINCT para evitar duplicados."
        },
        {
          "key": "c",
          "code": "List<Object[]> filas = em.createQuery(\n      \"SELECT DISTINCT e.nombre, e.apellidos, d.nombre, d.apellidos \"\n    + \"FROM Resultado r \"\n    + \"JOIN r.prueba p \"\n    + \"JOIN r.deportista d \"\n    + \"JOIN d.entrenador e \"\n    + \"WHERE p.nombre = '100 m' AND p.categoria = 'Femenina' AND r.posicion = 1\",\n    Object[].class\n).getResultList();"
        },
        {
          "key": "d",
          "code": "List<Entrenador> filas = em.createQuery(\n      \"SELECT DISTINCT e.nombre, e.apellidos, d.nombre, d.apellidos \"\n    + \"FROM Resultado r JOIN r.prueba p JOIN r.deportista d JOIN d.entrenador e \"\n    + \"WHERE p.nombre = '100 m' AND p.categoria = 'Femenina' AND r.posicion = 1\",\n    Entrenador.class\n).getResultList();",
          "why": "La consulta proyecta 4 cadenas (Object[]), no entidades Entrenador."
        }
      ],
      "correct": "c",
      "feedback": "En JPQL se encadenan los JOIN navegando los atributos de asociación (r.prueba p, r.deportista d, d.entrenador e), se usa DISTINCT para eliminar duplicados y se recoge la proyección con Object[].class y getResultList()."
    }
  ];

  const ENRICHED_QUESTIONS = QUESTIONS.map((q) => Object.assign({}, q, { kind: "single" }));

  window.initQuiz = window.createMoodleQuiz({
    title: "Repaso tipo test · RA3: Hibernate 7 y JPA 3.2 (Formato Examen Real)",
    subtitle:
      "Banco rotativo de 60 preguntas en el formato exacto de tu examen Moodle (todas con 4 opciones largas de código Java/JPA/XML/JPQL/SQL o salidas reales) sobre las 29 secciones del tema y las 15 prácticas (P1–P5). Incluye 6 formas de examen, cronómetro, barajar opciones y penalización +1 / −1/3 / 0.",
    storageKey: "ad_ut4_moodle_bank_v4",
    examSize: 30,
    quickSize: 10,
    penalty: 1 / 3,
    strictExamFormat: true,
    typeField: "category",
    blocks: [
      { id: "all", label: "Todo el tema y prácticas (P1–P5)" },
      { id: "P1", label: "P1 · Config, Maven, JPAUtil y Entidades (T1–T8)" },
      { id: "P2", label: "P2 · @Embeddable, Estados y Ciclo de Vida (T9–T11)" },
      { id: "P3", label: "P3 · Asociaciones 1:1, 1:N, N:M y Errores (T12–T17)" },
      { id: "P4", label: "P4 · hbm2java, JPQL, NamedQuery y SQL Nativo (T18–T29)" },
      { id: "P5", label: "P5 · Tierra Media (@ManyToMany y JPQL avanzado)" }
    ],
    typeFilters: [
      { id: "all", label: "Todos los tipos de enunciado" },
      { id: "code", label: "Elige el fragmento de código correcto" },
      { id: "query", label: "Consultas JPQL / HQL / SQL Nativo" },
      { id: "error", label: "¿Qué falta / qué error ocurre?" },
      { id: "output", label: "¿Qué se muestra por pantalla / BD?" }
    ],
    questions: ENRICHED_QUESTIONS
  });
})();
