/* ==========================================================================
   Cuestionario de Repaso Tipo Test (Formato Moodle) · AD RA3 / UT4
   Banco de 90 preguntas basadas en las 15 prácticas de Hibernate 7 / JPA 3.2
   - Cada intento muestra 30 preguntas distintas (rotación sin repetir hasta ver las 90)
   - Puntuación exacta: Acierto +1 · Fallo -1/3 (-0,33) · En blanco 0
   ========================================================================== */
(function () {
  "use strict";

  const EXAM_SIZE = 30;
  const PENALTY = 1 / 3; // Fallo resta 1/3 exacto (-0,33 sobre 1,00)
  const STORAGE_KEY = "ad_ut4_moodle_bank_v2";

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  const QUESTIONS = [
    /* ===================== BLOQUE 1–30 ===================== */
    {
      id: 1,
      ref: "P1 · E1",
      stem: [
        "En <code>JPAUtil</code> se configura el <code>EntityManagerFactory</code> con JPA 3.2 mediante <code>PersistenceConfiguration</code>, pero al ejecutar <code>em.persist(pepe)</code> Hibernate lanza <code>UnknownEntityTypeException: Unable to locate persister: ...Usuario</code>:"
      ],
      code:
`PersistenceConfiguration config = new PersistenceConfiguration("UnidadPersistencia")
        .provider("org.hibernate.jpa.HibernatePersistenceProvider")
        .transactionType(PersistenceUnitTransactionType.RESOURCE_LOCAL)
        .properties(props);

EntityManagerFactory emf = config.createEntityManagerFactory();`,
      question: "¿Qué falta en la configuración antes de crear el <code>EntityManagerFactory</code>?",
      options: [
        { key: "a", code: `.property("hibernate.hbm2ddl.auto", "create")`, why: "Crear tablas no registra las clases entidad en PersistenceConfiguration." },
        { key: "b", code: `em.getTransaction().begin();`, why: "El error indica que Hibernate no conoce la entidad Usuario, no falta de transacción." },
        { key: "c", code: `.managedClass(Usuario.class)` },
        { key: "d", code: `.sharedCacheMode(SharedCacheMode.ALL)`, why: "El modo de caché de segundo nivel no registra las entidades gestionadas." }
      ],
      correct: "c",
      feedback:
        "Al usar PersistenceConfiguration en JPA 3.2 (en lugar de persistence.xml), cada clase anotada con @Entity o @Embeddable debe registrarse explícitamente con .managedClass(...)."
    },
    {
      id: 2,
      ref: "P1 · E1",
      stem: [
        "Se define la entidad <code>Usuario</code> mapeada a la tabla <code>usuarios</code> con el siguiente código:"
      ],
      code:
`@Entity
@Table(name = "usuarios")
public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String nombre;

    public Usuario(String nombre) {
        this.nombre = nombre;
    }
}`,
      question: "Al llamar a <code>em.find(Usuario.class, 1L)</code> Hibernate lanza <code>InstantiationException</code>. ¿Qué cambio lo soluciona?",
      options: [
        { key: "a", text: "Cambiar el tipo de <code>id</code> de <code>Long</code> a <code>int</code>.", why: "Long es un tipo válido y recomendado para claves primarias autogeneradas." },
        { key: "b", text: "Añadir un constructor sin argumentos <code>protected Usuario() {}</code> (o <code>public</code>)." },
        { key: "c", text: "Hacer que la clase <code>Usuario</code> implemente <code>AutoCloseable</code>.", why: "Las entidades JPA no implementan AutoCloseable; el problema es la instanciación por reflexión." },
        { key: "d", text: "Cambiar el nombre de la tabla a <code>user</code>.", why: "user es palabra reservada en muchos SGBD; precisamente por eso se usa usuarios." }
      ],
      correct: "b",
      feedback:
        "JPA e Hibernate instancian las entidades mediante reflexión cuando leen filas de la base de datos, por lo que toda entidad exige un constructor sin parámetros public o protected."
    },
    {
      id: 3,
      ref: "P1 · E2",
      stem: [
        "La entidad <code>Estudiante</code> tiene su clave primaria anotada con <code>@Id @GeneratedValue(strategy = GenerationType.IDENTITY)</code>. Con la tabla <code>estudiantes</code> vacía se ejecuta:"
      ],
      code:
`tx.begin();
Estudiante e1 = new Estudiante("11111111A", "Laura", "Gómez", "600111222", "laura@mail.com");
System.out.println("Antes: " + e1.getId());
em.persist(e1);
System.out.println("Después: " + e1.getId());
tx.commit();`,
      question: "¿Qué se muestra por pantalla?",
      options: [
        { key: "a", code: `Antes: null\nDespués: 1` },
        { key: "b", code: `Antes: null\nDespués: null`, why: "Con GenerationType.IDENTITY Hibernate lanza el INSERT al llamar a persist() para obtener inmediatamente el autoincremental." },
        { key: "c", code: `Antes: 0\nDespués: 1`, why: "El atributo id es Long (objeto), así que sin asignar vale null, no 0." },
        { key: "d", code: `Antes: 1\nDespués: 1`, why: "Antes de persist(), la entidad está en estado transient y aún no tiene identificador asignado." }
      ],
      correct: "a",
      feedback:
        "Antes de persist() el identificador Long es null. Con GenerationType.IDENTITY, Hibernate ejecuta el INSERT al llamar a em.persist(e1) para recuperar inmediatamente el id generado por MySQL (1), antes incluso de tx.commit()."
    },
    {
      id: 4,
      ref: "P1 · E3",
      stem: [
        "En <code>GestorEmpresa.altaVariosEmpleados(List&lt;Empleado&gt; lista)</code> se quieren insertar varios empleados de forma atómica (todo o nada): si alguno hace referencia a un <code>idDepartamento</code> que no existe en <code>departamentos</code>, no debe guardarse ninguno."
      ],
      question: "¿Qué fragmento garantiza la atomicidad y el cierre seguro del <code>EntityManager</code>?",
      options: [
        {
          key: "a",
          code:
`for (Empleado emp : lista) {
    tx.begin();
    if (em.find(Departamento.class, emp.getIdDepartamento()) == null) break;
    em.persist(emp);
    tx.commit();
}`,
          why: "Al hacer commit() en cada iteración, los empleados anteriores ya quedan confirmados y no se deshacen."
        },
        {
          key: "b",
          code:
`tx.begin();
for (Empleado emp : lista) {
    em.persist(emp);
}
tx.commit();
em.close();`,
          why: "No comprueba que el departamento exista ni cierra em en finally ni hace rollback si falla."
        },
        {
          key: "c",
          code:
`try {
    tx.begin();
    for (Empleado emp : lista) {
        if (em.find(Departamento.class, emp.getIdDepartamento()) == null) {
            em.close();
            return;
        }
        em.persist(emp);
    }
    tx.commit();
} catch (RuntimeException ex) {
    tx.rollback();
}`,
          why: "Cerrar el EntityManager sin rollback explícito y sin comprobar tx.isActive() en catch deja la gestión transaccional incompleta."
        },
        {
          key: "d",
          code:
`try {
    tx.begin();
    for (Empleado emp : lista) {
        if (em.find(Departamento.class, emp.getIdDepartamento()) == null) {
            tx.rollback();
            return;
        }
        em.persist(emp);
    }
    tx.commit();
} catch (RuntimeException ex) {
    if (tx.isActive()) tx.rollback();
    throw ex;
} finally {
    em.close();
}`
        }
      ],
      correct: "d",
      feedback:
        "Una operación todo o nada requiere una única transacción que envuelva todo el bucle, llamar a tx.rollback() si falla una validación o salta excepción (comprobando tx.isActive()) y cerrar siempre el EntityManager en finally."
    },
    {
      id: 5,
      ref: "P2 · E1",
      stem: [
        "La clase <code>Direccion</code> está anotada con <code>@Embeddable</code> (atributos <code>via</code>, <code>codigoPostal</code>, <code>poblacion</code>, <code>provincia</code>). La entidad <code>Envio</code> incluye dos direcciones incrustadas:"
      ],
      code:
`@Embedded
private Direccion origen;

@Embedded
private Direccion destino;`,
      question: "Al arrancar, Hibernate falla por columnas duplicadas en la tabla <code>envios</code>. ¿Qué hay que hacer para solucionarlo?",
      options: [
        { key: "a", text: "Añadir <code>@Entity</code> e <code>@Id</code> a <code>Direccion</code> para que cree su propia tabla.", why: "Eso convertiría Direccion en una entidad independiente con tabla propia, dejando de ser embebida." },
        { key: "b", text: "Anotar <code>origen</code> y <code>destino</code> con <code>@AttributeOverride</code> para dar nombres de columna distintos (p. ej. <code>origen_via</code>, <code>destino_via</code>) y registrar también <code>.managedClass(Direccion.class)</code> en <code>JPAUtil</code>." },
        { key: "c", text: "Anotar uno de los dos atributos con <code>@Transient</code> para que no colisionen.", why: "@Transient excluiría esa dirección de la base de datos y no se guardaría." },
        { key: "d", text: "Usar <code>@Column(name = \"origen\")</code> directamente sobre el atributo <code>private Direccion origen;</code>.", why: "@Column no renombra los atributos internos de un @Embeddable; para eso existe @AttributeOverride." }
      ],
      correct: "b",
      feedback:
        "Cuando una entidad incrusta dos atributos del mismo tipo @Embeddable, sus columnas chocarían en la tabla. @AttributeOverride renombra cada columna interna para cada atributo @Embedded."
    },
    {
      id: 6,
      ref: "P2 · E2",
      stem: [
        "En <code>LaboratorioEstados</code> se ejecuta el siguiente fragmento con un único <code>EntityManager em</code> (el envío con <code>id = 1L</code> existe en la tabla):"
      ],
      code:
`Envio a = em.find(Envio.class, 1L);
Envio b = em.find(Envio.class, 1L);
System.out.println(a == b);`,
      question: "¿Cuántas consultas <code>SELECT</code> lanza Hibernate a MySQL y qué muestra por pantalla?",
      options: [
        { key: "a", text: "Dos <code>SELECT</code> y muestra <code>false</code>.", why: "Cada EntityManager mantiene su propia caché de primer nivel (contexto de persistencia)." },
        { key: "b", text: "Dos <code>SELECT</code> y muestra <code>true</code>.", why: "Si el objeto ya está en el contexto de persistencia, em.find() no vuelve a consultar la base de datos." },
        { key: "c", text: "Un único <code>SELECT</code> y muestra <code>true</code>." },
        { key: "d", text: "Un único <code>SELECT</code> y muestra <code>false</code>.", why: "El contexto de persistencia devuelve exactamente la misma referencia en memoria, por lo que a == b es true." }
      ],
      correct: "c",
      feedback:
        "El contexto de persistencia actúa como caché de primer nivel: la primera llamada hace el SELECT y guarda la instancia; la segunda encuentra el id en caché y devuelve exactamente el mismo objeto (a == b es true)."
    },
    {
      id: 7,
      ref: "P2 · E2",
      stem: [
        "El envío con <code>id = 1L</code> tiene originalmente peso <code>2.0</code> y descripción <code>\"Original\"</code>. Se ejecuta el siguiente código:"
      ],
      code:
`EntityManager em = JPAUtil.getEntityManager();
EntityTransaction tx = em.getTransaction();
tx.begin();
Envio e = em.find(Envio.class, 1L);
e.setPeso(10.0);
tx.commit();

e.setDescripcion("Modificado sin transaccion");
em.close();`,
      question: "¿Qué valores quedan guardados en la base de datos al terminar?",
      options: [
        { key: "a", text: "Peso <code>10.0</code> y descripción <code>\"Original\"</code>." },
        { key: "b", text: "Peso <code>2.0</code> y descripción <code>\"Original\"</code>.", why: "Al estar e en estado managed dentro de la transacción, Hibernate detecta el cambio de peso (dirty checking) y lanza UPDATE en commit() sin llamar a merge()." },
        { key: "c", text: "Peso <code>10.0</code> y descripción <code>\"Modificado sin transaccion\"</code>.", why: "El cambio de descripción ocurre después de tx.commit() sin ninguna transacción activa y nunca se vuelca a la BD." },
        { key: "d", text: "Lanza una excepción porque falta llamar a <code>em.merge(e)</code> antes de <code>tx.commit()</code>.", why: "Las entidades gestionadas (managed) no necesitan merge() para persistir sus cambios." }
      ],
      correct: "a",
      feedback:
        "Gracias al dirty checking, Hibernate detecta automáticamente e.setPeso(10.0) al hacer tx.commit() y ejecuta el UPDATE. La modificación posterior queda fuera de toda transacción y se pierde al cerrar em."
    },
    {
      id: 8,
      ref: "P2 · E2",
      stem: [
        "El envío con <code>id = 1L</code> tiene peso <code>10.0</code> en la base de datos. Se ejecuta:"
      ],
      code:
`tx.begin();
Envio e = em.find(Envio.class, 1L);
em.detach(e);
System.out.println(em.contains(e));
e.setPeso(12.5);
tx.commit();`,
      question: "¿Qué muestra por pantalla y qué peso queda en la base de datos?",
      options: [
        { key: "a", text: "Muestra <code>true</code> y en la BD queda <code>12.5</code>.", why: "em.detach(e) saca la entidad del contexto de persistencia inmediatamente." },
        { key: "b", text: "Muestra <code>false</code> y en la BD queda <code>12.5</code>.", why: "Una entidad detached ya no está vigilada por dirty checking, por lo que sus cambios no se vuelcan al hacer commit()." },
        { key: "c", text: "Muestra <code>false</code> y lanza <code>IllegalStateException</code> al hacer <code>tx.commit()</code>.", why: "Modificar una entidad detached en memoria no lanza ninguna excepción; simplemente se ignora en la BD." },
        { key: "d", text: "Muestra <code>false</code> y en la BD sigue siendo <code>10.0</code>." }
      ],
      correct: "d",
      feedback:
        "em.detach(e) pasa la entidad al estado detached: em.contains(e) devuelve false y cualquier cambio posterior (setPeso(12.5)) queda solo en memoria y no se guarda en la BD."
    },
    {
      id: 9,
      ref: "P2 · E2",
      stem: [
        "<code>e4</code> es un objeto <code>Envio</code> en estado <code>detached</code> (su <code>EntityManager</code> anterior se cerró). En un nuevo <code>EntityManager em</code> se ejecuta:"
      ],
      code:
`tx.begin();
e4.setPeso(9.0);
Envio managed = em.merge(e4);
System.out.println(e4 == managed);
e4.setPeso(15.5);
tx.commit();`,
      question: "¿Qué se muestra por pantalla y qué peso se guarda finalmente en la base de datos?",
      options: [
        { key: "a", text: "Muestra <code>true</code> y se guarda <code>15.5</code>.", why: "em.merge(e4) NO convierte e4 en managed; devuelve una copia gestionada distinta." },
        { key: "b", text: "Muestra <code>false</code> y se guarda <code>9.0</code>." },
        { key: "c", text: "Muestra <code>false</code> y se guarda <code>15.5</code>.", why: "Como e4 sigue estando detached tras merge(), e4.setPeso(15.5) no se persiste; habría que haber modificado managed." },
        { key: "d", text: "Muestra <code>true</code> y se guarda <code>9.0</code>.", why: "La referencia devuelta por merge() es una instancia distinta a e4." }
      ],
      correct: "b",
      feedback:
        "em.merge(e4) copia el estado de e4 (peso 9.0) en una instancia gestionada nueva (managed) y la devuelve, dejando e4 separado (e4 == managed es false). Por eso e4.setPeso(15.5) no se guarda en la BD."
    },
    {
      id: 10,
      ref: "P2 · E2",
      stem: [
        "<code>detached</code> es un objeto <code>Envio</code> recuperado previamente con <code>em1</code> (que ya fue cerrado). En un nuevo <code>EntityManager em2</code> se ejecuta:"
      ],
      code:
`EntityTransaction tx = em2.getTransaction();
tx.begin();
em2.remove(detached);
tx.commit();`,
      question: "¿Qué ocurre al ejecutar <code>em2.remove(detached)</code>?",
      options: [
        { key: "a", text: "Borra la fila de la base de datos directamente usando el <code>id</code> del objeto <code>detached</code>.", why: "JPA prohíbe pasar una entidad detached a remove(); debe estar en estado managed." },
        { key: "b", text: "No hace nada y termina sin errores.", why: "Lanza una excepción en tiempo de ejecución." },
        { key: "c", text: "Lanza <code>IllegalArgumentException</code> porque no se puede eliminar una entidad en estado <code>detached</code>." },
        { key: "d", text: "Lanza <code>EntityNotFoundException</code> únicamente en <code>tx.commit()</code>.", why: "El fallo se produce en em2.remove(detached) con IllegalArgumentException." }
      ],
      correct: "c",
      feedback:
        "em.remove() solo acepta entidades en estado managed dentro de ese EntityManager. Para borrar un objeto detached primero hay que recuperarlo con em2.find(...) o reasociarlo con em2.merge(detached)."
    },
    {
      id: 11,
      ref: "P2 · E2",
      stem: [
        "En la tabla <code>envios</code> no existe ningún registro con <code>id = 999L</code>. Se ejecuta este fragmento:"
      ],
      code:
`Envio ref = em.getReference(Envio.class, 999L);
System.out.println("Se ha obtenido la referencia");
System.out.println(ref.getDescripcion());`,
      question: "¿Qué ocurre exactamente al ejecutarlo?",
      options: [
        { key: "a", text: "Imprime <code>Se ha obtenido la referencia</code> y a continuación lanza <code>EntityNotFoundException</code> en <code>ref.getDescripcion()</code>." },
        { key: "b", text: "Imprime <code>Se ha obtenido la referencia</code> y luego lanza <code>NullPointerException</code> porque <code>ref</code> vale <code>null</code>.", why: "A diferencia de em.find(), em.getReference() nunca devuelve null: devuelve un proxy diferido." },
        { key: "c", text: "Lanza <code>EntityNotFoundException</code> inmediatamente en la línea de <code>em.getReference(...)</code>, sin imprimir nada.", why: "getReference() no consulta la BD todavía; el acceso real se difiere hasta leer una propiedad distinta del id." },
        { key: "d", text: "Imprime <code>Se ha obtenido la referencia</code> y luego <code>null</code> sin lanzar ninguna excepción.", why: "Al acceder a getDescripcion() Hibernate lanza el SELECT y, al no encontrar la fila, lanza EntityNotFoundException." }
      ],
      correct: "a",
      feedback:
        "em.find(Envio.class, 999L) consulta la BD al momento y devuelve null. En cambio, em.getReference(Envio.class, 999L) devuelve un proxy sin ir a la BD y solo lanza EntityNotFoundException al acceder a un atributo no-ID."
    },
    {
      id: 12,
      ref: "P2 · E2",
      stem: [
        "En la entidad <code>Envio</code>, <code>codigoSeguimiento</code> tiene <code>unique = true</code> y ya existe <code>\"COD010\"</code> en la BD. Se ejecuta:"
      ],
      code:
`Envio correcto = new Envio("COD050", "Correcto", 1.5, origen, destino);
Envio erroneo  = new Envio("COD010", "Duplicado", 2.0, origen, destino);
try {
    tx.begin();
    em.persist(correcto);   // con IDENTITY recibe un id (p. ej. 5)
    em.persist(erroneo);    // viola UNIQUE
    tx.commit();
} catch (RuntimeException ex) {
    if (tx.isActive()) tx.rollback();
} finally {
    em.close();
}

EntityManager em2 = JPAUtil.getEntityManager();
System.out.println(em2.find(Envio.class, correcto.getId()));
em2.close();`,
      question: "¿Qué muestra el <code>System.out.println</code> final?",
      options: [
        { key: "a", text: "Los datos del envío <code>COD050</code>, porque su <code>INSERT</code> ya se ejecutó antes de fallar <code>erroneo</code>.", why: "Aunque IDENTITY ejecutó el INSERT en la transacción, el rollback() deshace todas las sentencias de esa transacción." },
        { key: "b", text: "Lanza <code>IllegalArgumentException</code> porque <code>correcto.getId()</code> es <code>null</code>.", why: "Con GenerationType.IDENTITY, em.persist(correcto) ya había asignado un id en memoria." },
        { key: "c", text: "Los datos de <code>COD010</code>.", why: "correcto.getId() corresponde al id asignado a COD050, no al de COD010." },
        { key: "d", text: "<code>null</code>, porque el <code>tx.rollback()</code> deshizo la inserción de <code>correcto</code> en la base de datos." }
      ],
      correct: "d",
      feedback:
        "Aunque correcto recibió un id en memoria durante em.persist(correcto), el fallo de restricción UNIQUE en erroneo dispara tx.rollback(), deshaciendo toda la transacción en MySQL; por tanto em2.find(...) devuelve null."
    },
    {
      id: 13,
      ref: "P3 · E1 / E2",
      stem: [
        "En <code>P3_E1</code> la relación 1:N se mapea como <code>@ManyToOne</code> unidireccional en <code>Empleado</code> con <code>@JoinColumn(name = \"departamento_id\")</code>. En <code>P3_E2</code> se mapea como <code>@OneToMany</code> unidireccional en <code>Departamento</code> con <code>@JoinTable(...)</code>."
      ],
      question: "¿Cuántas tablas genera Hibernate en cada proyecto?",
      options: [
        { key: "a", text: "Ambos proyectos generan exactamente 2 tablas (<code>departamentos</code> y <code>empleados</code>).", why: "Un @OneToMany unidireccional con @JoinTable crea una tabla intermedia adicional." },
        { key: "b", text: "<code>P3_E1</code> genera 2 tablas (FK <code>departamento_id</code> en <code>empleados</code>) y <code>P3_E2</code> genera 3 tablas (incluye una tabla intermedia de unión)." },
        { key: "c", text: "<code>P3_E1</code> genera 3 tablas y <code>P3_E2</code> genera 2 tablas.", why: "Es justo al revés: @ManyToOne coloca la FK en la tabla del lado N sin tabla intermedia." },
        { key: "d", text: "Ambos proyectos generan 3 tablas porque toda relación 1:N en JPA usa tabla intermedia.", why: "@ManyToOne y @OneToMany bidireccional con mappedBy usan FK en la tabla del lado N." }
      ],
      correct: "b",
      feedback:
        "@ManyToOne (P3_E1) coloca la clave foránea departamento_id en la tabla empleados (2 tablas). En cambio, @OneToMany unidireccional con @JoinTable (P3_E2) crea una 3ª tabla intermedia."
    },
    {
      id: 14,
      ref: "P3 · E3 / E4",
      stem: [
        "En la relación bidireccional <code>Departamento</code> (1) ↔ <code>Empleado</code> (N), <code>Departamento</code> tiene <code>@OneToMany(mappedBy = \"departamento\", cascade = CascadeType.ALL)</code> y <code>Empleado</code> tiene <code>@ManyToOne @JoinColumn(name = \"departamento_id\")</code>. Se ejecuta:"
      ],
      code:
`tx.begin();
Departamento d1 = new Departamento("Informática");
Empleado e1 = new Empleado("Ana", 1800.0);
d1.getEmpleados().add(e1);   // NO se llama a e1.setDepartamento(d1)
em.persist(d1);
tx.commit();`,
      question: "¿Qué ocurre en la base de datos?",
      options: [
        { key: "a", text: "Hibernate rellena automáticamente <code>departamento_id</code> en <code>empleados</code> porque existe <code>mappedBy</code>.", why: "mappedBy indica que Departamento es el lado inverso y Hibernate lo ignora para actualizar la clave foránea." },
        { key: "b", text: "Se lanza una excepción al hacer <code>tx.commit()</code> indicando que el lado propietario no está sincronizado.", why: "Si departamento_id admite NULL, no se lanza ninguna excepción: el error es silencioso." },
        { key: "c", text: "Se insertan <code>d1</code> y <code>e1</code> sin error, pero <code>departamento_id</code> del empleado queda a <code>NULL</code>." },
        { key: "d", text: "No se inserta <code>e1</code> porque <code>CascadeType.ALL</code> solo funciona si se invoca <code>e1.setDepartamento(d1)</code>.", why: "CascadeType.ALL propaga el persist() a la colección d1.getEmpleados(), pero la FK queda NULL." }
      ],
      correct: "c",
      feedback:
        "En asociaciones bidireccionales, Hibernate solo lee el lado propietario (Empleado.departamento) para escribir la FK. Al actualizar solo el lado inverso, departamento_id queda a NULL sin error."
    },
    {
      id: 15,
      ref: "P3 · E3 / E4",
      stem: [
        "La entidad <code>Departamento</code> tiene <code>@OneToMany(mappedBy = \"departamento\", cascade = CascadeType.ALL, orphanRemoval = true)</code> y el método auxiliar:"
      ],
      code:
`public void removeEmpleado(Empleado e) {
    empleados.remove(e);
    e.setDepartamento(null);
}`,
      question: "Dentro de una transacción se recupera <code>depart</code> y se ejecuta únicamente <code>depart.removeEmpleado(empleQuitar);</code> seguido de <code>tx.commit();</code> (sin llamar a <code>em.remove</code>). ¿Qué hace Hibernate?",
      options: [
        { key: "a", text: "Ejecuta un <code>DELETE</code> sobre <code>empleQuitar</code> en la tabla <code>empleados</code>." },
        { key: "b", text: "Solo pone <code>departamento_id = NULL</code> y conserva la fila del empleado.", why: "Eso ocurriría si orphanRemoval fuera false; al ser true, el hijo huérfano se elimina de la BD." },
        { key: "c", text: "Elimina también el <code>Departamento</code> porque tiene <code>CascadeType.ALL</code>.", why: "Quitar un elemento de la colección no elimina al padre; solo elimina al hijo huérfano." },
        { key: "d", text: "No ejecuta ninguna sentencia SQL porque no se llamó a <code>em.remove()</code>.", why: "orphanRemoval = true detecta la desvinculación en el commit y emite el DELETE automáticamente." }
      ],
      correct: "a",
      feedback:
        "Con orphanRemoval = true, cuando una entidad hija se elimina de la colección del padre (y se rompe su referencia con e.setDepartamento(null)), Hibernate la considera huérfana y ejecuta un DELETE al confirmar la transacción."
    },
    {
      id: 16,
      ref: "P3 · E4",
      stem: [
        "En <code>Empleado</code>, la relación está anotada como <code>@ManyToOne @JoinColumn(name = \"departamento_id\") private Departamento departamento;</code> (sin <code>cascade</code>). Se ejecuta:"
      ],
      code:
`tx.begin();
Departamento d1 = new Departamento("Ventas");
Empleado e1 = new Empleado("Luis", 1700.0);
e1.setDepartamento(d1);
em.persist(e1);
tx.commit();`,
      question: "¿Qué sucede al ejecutar este fragmento?",
      options: [
        { key: "a", text: "Hibernate guarda automáticamente <code>d1</code> primero y luego <code>e1</code>.", why: "Sin cascade = CascadeType.PERSIST (o ALL), Hibernate no persiste automáticamente d1." },
        { key: "b", text: "Se guarda <code>e1</code> con <code>departamento_id = NULL</code> y se ignora <code>d1</code>.", why: "e1 apunta a un objeto no nulo en estado transient; Hibernate no lo ignora, falla." },
        { key: "c", text: "Lanza <code>LazyInitializationException</code>.", why: "LazyInitializationException ocurre al acceder a un proxy o colección con el EntityManager cerrado." },
        { key: "d", text: "Lanza <code>IllegalStateException</code> / <code>TransientPropertyValueException</code> porque <code>d1</code> no está persistido." }
      ],
      correct: "d",
      feedback:
        "No se puede guardar una entidad que referencia a otra entidad en estado transient (sin persistir en la BD) si no hay cascada de persistencia. Hay que ejecutar em.persist(d1) antes."
    },
    {
      id: 17,
      ref: "P3 · E4",
      stem: [
        "En <code>LaboratorioAsociaciones</code> (Paso 6), <code>Departamento</code> tiene <code>@OneToMany(mappedBy = \"departamento\") private List&lt;Empleado&gt; empleados;</code>. Se ejecuta:"
      ],
      code:
`EntityManager em = JPAUtil.getEntityManager();
Departamento depart = em.find(Departamento.class, idDept);
em.close();

System.out.println("Empleados: " + depart.getEmpleados().size());`,
      question: "¿Qué ocurre en la última línea y por qué?",
      options: [
        { key: "a", text: "Muestra <code>Empleados: 0</code> porque al cerrar <code>em</code> la lista se vacía.", why: "No devuelve 0; intenta inicializar el proxy de la colección sin sesión abierta y lanza una excepción." },
        { key: "b", text: "Lanza <code>LazyInitializationException</code> porque <code>@OneToMany</code> usa <code>FetchType.LAZY</code> por defecto y el <code>EntityManager</code> ya está cerrado." },
        { key: "c", text: "Muestra el número correcto de empleados porque <code>em.find()</code> siempre carga todas las colecciones asociadas.", why: "Por defecto @OneToMany y @ManyToMany son LAZY." },
        { key: "d", text: "Lanza <code>NullPointerException</code> porque <code>depart.getEmpleados()</code> devuelve <code>null</code>.", why: "Hibernate inyecta un proxy PersistentBag, no null." }
      ],
      correct: "b",
      feedback:
        "En JPA, @OneToMany tiene FetchType.LAZY por defecto: la colección no se carga en em.find(), sino al acceder a ella. Al hacerlo tras em.close(), Hibernate lanza LazyInitializationException."
    },
    {
      id: 18,
      ref: "P3 · E4",
      stem: [
        "En <code>Empleado</code> existe la asociación <code>@ManyToOne @JoinColumn(name = \"departamento_id\") private Departamento departamento;</code> y además se quiere mapear el identificador numérico en un atributo <code>private Long idDepartamento;</code> apuntando a la misma columna <code>departamento_id</code>."
      ],
      question: "¿Qué anotación evita el error de columna mapeada dos veces al arrancar Hibernate?",
      options: [
        { key: "a", code: `@Column(name = "departamento_id", nullable = true)`, why: "Seguiría mapeando la columna como escribible dos veces y Hibernate lanzaría MappingException." },
        { key: "b", code: `@Transient`, why: "@Transient evita el error, pero el campo nunca se rellenaría con el valor de la columna departamento_id." },
        { key: "c", code: `@Column(name = "departamento_id", insertable = false, updatable = false)` },
        { key: "d", code: `@JoinColumn(name = "departamento_id", unique = false)`, why: "@JoinColumn se usa para asociaciones con entidades, no para un campo escalar Long." }
      ],
      correct: "c",
      feedback:
        "Cuando una misma columna se mapea dos veces en una entidad, una de las dos definiciones debe marcarse de solo lectura con insertable = false, updatable = false."
    },
    {
      id: 19,
      ref: "P3 · E5",
      stem: [
        "En el proyecto de la academia (<code>P3_E5</code>), cada <code>Alumno</code> tiene un único <code>Carnet</code> (1:1 bidireccional). La clave foránea <code>alumno_id</code> reside en la tabla <code>carnets</code>, y al guardar o borrar un <code>Alumno</code> se propaga la operación a su <code>Carnet</code>."
      ],
      question: "¿Qué mapeo corresponde correctamente a <code>Carnet</code> y <code>Alumno</code>?",
      options: [
        {
          key: "a",
          code:
`// En Carnet (lado propietario)
@OneToOne
@JoinColumn(name = "alumno_id")
private Alumno alumno;

// En Alumno (lado inverso)
@OneToOne(mappedBy = "alumno", cascade = CascadeType.ALL, orphanRemoval = true)
private Carnet carnet;`
        },
        {
          key: "b",
          code:
`// En Carnet
@OneToOne(mappedBy = "carnet")
private Alumno alumno;

// En Alumno
@OneToOne(cascade = CascadeType.ALL)
@JoinColumn(name = "alumno_id")
private Carnet carnet;`,
          why: "Eso colocaría la clave foránea en la tabla alumnos en lugar de en la tabla carnets."
        },
        {
          key: "c",
          code:
`// En Carnet
@OneToOne
@JoinColumn(name = "alumno_id")
private Alumno alumno;

// En Alumno
@OneToOne
@JoinColumn(name = "carnet_id")
private Carnet carnet;`,
          why: "Sin mappedBy se crean dos relaciones unidireccionales independientes con dos FK redundantes."
        },
        {
          key: "d",
          code:
`// En Carnet
@ManyToOne
@JoinColumn(name = "alumno_id")
private Alumno alumno;

// En Alumno
@OneToOne(mappedBy = "alumno")
private Carnet carnet;`,
          why: "Una relación 1:1 debe usar @OneToOne en ambos extremos, no @ManyToOne."
        }
      ],
      correct: "a",
      feedback:
        "La tabla que guarda la clave foránea (carnets.alumno_id) corresponde al lado propietario con @JoinColumn(name = \"alumno_id\"), mientras que Alumno es el lado inverso con mappedBy = \"alumno\"."
    },
    {
      id: 20,
      ref: "P3 · E5",
      stem: [
        "En el proyecto de la academia (<code>P3_E5</code>), <code>Curso</code> y <code>Alumno</code> tienen una relación <code>@ManyToMany</code> mediante la tabla intermedia <code>curso_alumno</code>."
      ],
      question: "¿Por qué NO se debe configurar <code>cascade = CascadeType.ALL</code> (ni <code>CascadeType.REMOVE</code>) en esta relación?",
      options: [
        { key: "a", text: "Porque JPA no permite compilar el atributo <code>cascade</code> en la anotación <code>@ManyToMany</code>.", why: "Sí compila, pero es una práctica peligrosa en relaciones N:M." },
        { key: "b", text: "Porque impediría insertar filas en la tabla intermedia <code>curso_alumno</code>.", why: "Las filas de curso_alumno se gestionan desde Curso.alumnos independientemente de CascadeType.REMOVE." },
        { key: "c", text: "Porque obligaría a convertir la relación en <code>FetchType.EAGER</code>.", why: "El tipo de cascada es independiente de FetchType." },
        { key: "d", text: "Porque al eliminar un <code>Curso</code>, Hibernate intentaría borrar en cascada a todos sus <code>Alumno</code> asociados, afectando a otros cursos en los que estén matriculados." }
      ],
      correct: "d",
      feedback:
        "En una relación @ManyToMany las entidades tienen ciclos de vida independientes. Con CascadeType.REMOVE o ALL, borrar un Curso eliminaría también los registros de Alumno."
    },
    {
      id: 21,
      ref: "P4 · E1 / E3",
      stem: [
        "En <code>P4_E1</code> y <code>P4_E3</code> se trabaja contra bases de datos MySQL que ya existen y contienen datos precargados (<code>ra3_competiciones</code> y <code>ra3_ventas</code>)."
      ],
      question: "¿Qué valor debe tener <code>jakarta.persistence.schema-generation.database.action</code> en <code>jpa.properties</code> para NO borrar ni modificar tablas ni datos existentes?",
      options: [
        { key: "a", code: `jakarta.persistence.schema-generation.database.action=drop-and-create`, why: "drop-and-create elimina todas las tablas y las vuelve a crear vacías en cada ejecución." },
        { key: "b", code: `jakarta.persistence.schema-generation.database.action=none` },
        { key: "c", code: `jakarta.persistence.schema-generation.database.action=create`, why: "create intenta crear las tablas desde cero y puede fallar si ya existen." },
        { key: "d", code: `jakarta.persistence.schema-generation.database.action=drop`, why: "drop borraría todas las tablas de la base de datos." }
      ],
      correct: "b",
      feedback:
        "Cuando la base de datos ya está creada y poblada, schema-generation.database.action debe configurarse a none para que Hibernate no ejecute sentencias DDL destructivas."
    },
    {
      id: 22,
      ref: "P4 · E1 / E3",
      stem: [
        "Al configurar la ingeniería inversa con <code>hibernate-maven-plugin</code> (<code>hbm2java</code>) contra MySQL se usan <code>reveng/conexion.properties</code> y <code>reveng/hibernate-reverse-engineering.xml</code>:"
      ],
      code:
`<table-filter match-catalog=".*" match-schema=".*" match-name=".*"
              package="com.iesvjp.orm.modelo" />`,
      question: "¿Cuál de las siguientes afirmaciones sobre esta configuración es correcta?",
      options: [
        { key: "a", text: "Las clases generadas por <code>hbm2java</code> se escriben directamente en <code>src/main/java</code> y no hace falta revisarlas.", why: "Se generan en target/generated-sources/ y deben copiarse a src/main/java y revisarse." },
        { key: "b", text: "En <code>&lt;table-filter&gt;</code> basta con poner <code>match-name=\".*\"</code>; los otros dos atributos son opcionales.", why: "El DTD de hibernate-reverse-engineering exige los tres atributos: match-catalog, match-schema y match-name." },
        { key: "c", text: "Configurar <code>hibernate.default_catalog</code> en <code>conexion.properties</code> evita mezclar tablas de otros esquemas y evita <code>catalog=\"...\"</code> en <code>@Table</code>; y <code>&lt;table-filter&gt;</code> requiere <code>match-catalog</code>, <code>match-schema</code> y <code>match-name</code>." },
        { key: "d", text: "<code>&lt;type-mapping&gt;</code> solo sirve para cambiar el nombre de las tablas, no los tipos Java.", why: "<type-mapping> sirve precisamente para mapear tipos SQL a tipos Java." }
      ],
      correct: "c",
      feedback:
        "En MySQL, hibernate.default_catalog delimita la BD objetivo y genera @Table limpios sin catalog fijo; además <table-filter> exige los tres atributos match-* y hbm2java deposita el código en target/generated-sources/."
    },
    {
      id: 23,
      ref: "P5",
      stem: [
        "En <code>P5</code> (<code>ra3_tierra_media</code>), al ejecutar <code>hbm2java</code> sobre la tabla intermedia <code>personaje_aventura</code>, Hibernate Tools genera <code>@ManyToMany</code> con <code>@JoinTable(name = \"personaje_aventura\", ...)</code> en <strong>ambas</strong> clases: <code>Personajes</code> y <code>Aventuras</code>."
      ],
      question: "¿Qué corrección manual debe aplicarse para que la relación <code>@ManyToMany</code> sea bidireccional válida?",
      options: [
        { key: "a", text: "Mantener <code>@JoinTable</code> en <code>Personajes</code> (lado propietario) y cambiar el getter en <code>Aventuras</code> a <code>@ManyToMany(fetch = FetchType.LAZY, mappedBy = \"aventurases\")</code>." },
        { key: "b", text: "Eliminar <code>@JoinTable</code> en ambas clases y añadir <code>mappedBy</code> en las dos.", why: "Una relación bidireccional necesita exactamente un lado propietario (@JoinTable) y un lado inverso (mappedBy)." },
        { key: "c", text: "Dejar <code>@JoinTable</code> en las dos clases porque en <code>@ManyToMany</code> ambos lados deben ser propietarios.", why: "Dejar @JoinTable en ambos lados provoca dos relaciones independientes y conflictos en personaje_aventura." },
        { key: "d", text: "Cambiar ambas anotaciones a <code>@OneToMany</code>.", why: "Es una relación N:M (@ManyToMany), no 1:N." }
      ],
      correct: "a",
      feedback:
        "hbm2java genera @JoinTable en los dos extremos de una relación N:M. Hay que elegir un propietario (Personajes con @JoinTable) y marcar el inverso (Aventuras) con mappedBy apuntando al atributo colección en Personajes (aventurases)."
    },
    {
      id: 24,
      ref: "P4 · E1",
      stem: [
        "En <code>ra3_competiciones</code>, la tabla <code>pruebas</code> está mapeada por la entidad <code>Prueba</code>. Se desea obtener el número total de pruebas mediante JPQL."
      ],
      question: "¿Qué fragmento devuelve correctamente el total?",
      options: [
        { key: "a", code: `TypedQuery<Integer> q = em.createQuery("SELECT COUNT(*) FROM pruebas", Integer.class);\nInteger total = q.getSingleResult();`, why: "En JPQL se usa el nombre de la entidad (Prueba), no la tabla (pruebas), y COUNT devuelve Long." },
        { key: "b", code: `TypedQuery<Long> q = em.createQuery("SELECT COUNT(p) FROM pruebas p", Long.class);\nLong total = q.getSingleResult();`, why: "pruebas es el nombre de la tabla SQL; en JPQL debe escribirse Prueba." },
        { key: "c", code: `TypedQuery<Long> q = em.createQuery("SELECT COUNT(p) FROM Prueba p", Long.class);\nLong total = q.getResultList();`, why: "getResultList() devuelve List<Long>, no Long; para un resultado único se usa getSingleResult()." },
        { key: "d", code: `TypedQuery<Long> q = em.createQuery("SELECT COUNT(p) FROM Prueba p", Long.class);\nLong total = q.getSingleResult();` }
      ],
      correct: "d",
      feedback:
        "JPQL trabaja con nombres de entidades y atributos Java (Prueba, no pruebas), COUNT siempre devuelve Long y al devolver una única fila escalar se obtiene con getSingleResult()."
    },
    {
      id: 25,
      ref: "P4 · E1",
      stem: [
        "En <code>ConsultasE1</code> (apartado B), <code>Resultado</code> tiene los atributos <code>prueba</code>, <code>deportista</code>, <code>marca</code> y <code>estado</code>. Se quiere obtener nombre de la prueba, apellidos del deportista y marca para los resultados cuyo estado coincide con la variable <code>estado</code>."
      ],
      question: "¿Qué fragmento JPQL obtiene esa proyección usando parámetros con nombre?",
      options: [
        {
          key: "a",
          code:
`TypedQuery<Object[]> q = em.createQuery(
    "SELECT r.prueba_id, r.deportista_id, r.marca " +
    "FROM resultados r WHERE r.estado = :estado", Object[].class);
q.setParameter("estado", estado);
List<Object[]> filas = q.getResultList();`,
          why: "Usa nombres de tabla y columnas SQL en vez de entidad y atributos Java."
        },
        {
          key: "b",
          code:
`TypedQuery<Object[]> q = em.createQuery(
    "SELECT r.prueba.nombre, r.deportista.apellidos, r.marca " +
    "FROM Resultado r WHERE r.estado = :estado", Object[].class);
q.setParameter("estado", estado);
List<Object[]> filas = q.getResultList();`
        },
        {
          key: "c",
          code:
`TypedQuery<Resultado> q = em.createQuery(
    "SELECT r.prueba.nombre, r.deportista.apellidos, r.marca " +
    "FROM Resultado r WHERE r.estado = :estado", Resultado.class);
q.setParameter("estado", estado);
List<Resultado> filas = q.getResultList();`,
          why: "Al seleccionar varios campos sueltos (proyección), cada fila es un Object[], no un Resultado."
        },
        {
          key: "d",
          code:
`TypedQuery<Object[]> q = em.createQuery(
    "SELECT r.prueba.nombre, r.deportista.apellidos, r.marca " +
    "FROM Resultado r WHERE r.estado = :estado", Object[].class);
q.setParameter(":estado", estado);
List<Object[]> filas = q.getResultList();`,
          why: "En setParameter() el nombre del parámetro se pasa sin los dos puntos: \"estado\", no \":estado\"."
        }
      ],
      correct: "b",
      feedback:
        "En JPQL se navegan las relaciones @ManyToOne con punto (r.prueba.nombre), las proyecciones de varios campos se tipan como Object[].class y setParameter() recibe el nombre sin ':'."
    },
    {
      id: 26,
      ref: "P4 · E1",
      stem: [
        "En <code>ConsultasE1</code> (apartado E), se quiere mostrar <code>ciudad</code>, <code>instalacion</code> y el número de torneos de cada <code>Sede</code>, <strong>incluyendo las sedes que tienen 0 torneos</strong>, ordenadas de menor a mayor número de torneos."
      ],
      question: "¿Qué consulta JPQL lo consigue correctamente?",
      options: [
        { key: "a", code: `SELECT s.ciudad, s.instalacion, COUNT(t)\nFROM Sede s JOIN s.torneos t\nGROUP BY s.id, s.ciudad, s.instalacion\nORDER BY COUNT(t)`, why: "JOIN (inner join) descarta las sedes que no tienen ningún torneo asociado." },
        { key: "b", code: `SELECT s.ciudad, s.instalacion, COUNT(s)\nFROM Sede s LEFT JOIN s.torneos t\nGROUP BY s.id, s.ciudad, s.instalacion\nORDER BY COUNT(s)`, why: "COUNT(s) devolvería 1 incluso para las sedes sin torneos; hay que contar t." },
        { key: "c", code: `SELECT s.ciudad, s.instalacion, COUNT(t)\nFROM Sede s LEFT JOIN s.torneos t\nGROUP BY s.id, s.ciudad, s.instalacion\nORDER BY COUNT(t)` },
        { key: "d", code: `SELECT s.ciudad, s.instalacion, COUNT(t)\nFROM Sede s LEFT JOIN Torneo t ON s.id = t.sede_id\nGROUP BY s.id, s.ciudad, s.instalacion\nORDER BY COUNT(t)`, why: "En JPQL se navega la asociación s.torneos, no la columna SQL sede_id." }
      ],
      correct: "c",
      feedback:
        "Para incluir entidades sin registros relacionados hay que usar LEFT JOIN sobre la colección (s.torneos t) y contar la entidad relacionada (COUNT(t)), que ignora los NULL y devuelve 0."
    },
    {
      id: 27,
      ref: "P4 · E1",
      stem: [
        "En <code>ConsultasE1</code> (apartado I), se quieren obtener nombre, apellidos y suma de premios de los deportistas cuyo importe total en torneos de nivel <code>:nivel</code> sea estrictamente superior a <code>:cantidad</code>."
      ],
      question: "¿Qué consulta JPQL aplica correctamente el filtrado de filas y de grupos?",
      options: [
        { key: "a", code: `SELECT p.deportista.nombre, p.deportista.apellidos, SUM(p.importe)\nFROM Premio p\nWHERE p.torneo.nivel = :nivel\nGROUP BY p.deportista.id, p.deportista.nombre, p.deportista.apellidos\nHAVING SUM(p.importe) > :cantidad` },
        { key: "b", code: `SELECT p.deportista.nombre, p.deportista.apellidos, SUM(p.importe)\nFROM Premio p\nWHERE p.torneo.nivel = :nivel AND SUM(p.importe) > :cantidad\nGROUP BY p.deportista.id, p.deportista.nombre, p.deportista.apellidos`, why: "No se pueden usar funciones de agregación como SUM() dentro de WHERE." },
        { key: "c", code: `SELECT p.deportista.nombre, p.deportista.apellidos, SUM(p.importe)\nFROM Premio p\nGROUP BY p.deportista.id, p.deportista.nombre, p.deportista.apellidos\nWHERE p.torneo.nivel = :nivel\nHAVING SUM(p.importe) > :cantidad`, why: "WHERE debe ir siempre antes de GROUP BY." },
        { key: "d", code: `SELECT p.deportista.nombre, p.deportista.apellidos, SUM(p.importe)\nFROM Premio p\nWHERE p.torneo.nivel = :nivel\nHAVING SUM(p.importe) > :cantidad`, why: "Falta la cláusula GROUP BY para agrupar por deportista." }
      ],
      correct: "a",
      feedback:
        "WHERE filtra las filas individuales antes del agrupamiento (p.torneo.nivel = :nivel), GROUP BY agrupa por deportista y HAVING filtra los grupos ya agregados (SUM(p.importe) > :cantidad)."
    },
    {
      id: 28,
      ref: "P4 · E1",
      stem: [
        "En <code>ConsultasE1</code> (apartado L), se quiere incrementar en un 5% (redondeado a 2 decimales) el importe de todos los premios correspondientes a torneos de nivel <code>\"INTERNACIONAL\"</code> mediante una consulta masiva JPQL."
      ],
      question: "¿Qué fragmento realiza correctamente la actualización?",
      options: [
        { key: "a", code: `int filas = em.createQuery(\n    "UPDATE Premio p SET p.importe = ROUND(p.importe * 1.05, 2) " +\n    "WHERE p.torneo IN (SELECT t FROM Torneo t WHERE t.nivel = :nivel)")\n    .setParameter("nivel", "INTERNACIONAL")\n    .executeUpdate();`, why: "Sin transacción activa (tx.begin()/tx.commit()), executeUpdate() lanza TransactionRequiredException." },
        { key: "b", code: `tx.begin();\nint filas = em.createQuery(\n    "UPDATE Premio p JOIN p.torneo t SET p.importe = ROUND(p.importe * 1.05, 2) " +\n    "WHERE t.nivel = :nivel")\n    .setParameter("nivel", "INTERNACIONAL")\n    .executeUpdate();\ntx.commit();`, why: "En JPQL las sentencias UPDATE masivas no admiten JOIN directo en UPDATE; debe usarse una subconsulta en WHERE." },
        { key: "c", code: `tx.begin();\nem.createQuery(\n    "UPDATE Premio p SET p.importe = ROUND(p.importe * 1.05, 2) " +\n    "WHERE p.torneo IN (SELECT t FROM Torneo t WHERE t.nivel = :nivel)")\n    .setParameter("nivel", "INTERNACIONAL")\n    .getResultList();\ntx.commit();`, why: "Para UPDATE o DELETE se debe invocar executeUpdate(), nunca getResultList()." },
        { key: "d", code: `tx.begin();\nint filas = em.createQuery(\n    "UPDATE Premio p SET p.importe = ROUND(p.importe * 1.05, 2) " +\n    "WHERE p.torneo IN (SELECT t FROM Torneo t WHERE t.nivel = :nivel)")\n    .setParameter("nivel", "INTERNACIONAL")\n    .executeUpdate();\ntx.commit();` }
      ],
      correct: "d",
      feedback:
        "Una actualización masiva JPQL exige transacción activa, subconsulta en WHERE en lugar de JOIN directo en UPDATE y llamada a executeUpdate()."
    },
    {
      id: 29,
      ref: "P4 · E2",
      stem: [
        "En <code>P4_E2</code>, la entidad <code>Entrenador</code> declara la siguiente consulta nativa con nombre:"
      ],
      code:
`@Entity
@Table(name = "entrenadores")
@NamedNativeQuery(
    name = "Entrenador.nativeFindAll",
    query = "SELECT * FROM entrenadores",
    resultClass = Entrenador.class
)
public class Entrenador implements Serializable { ... }`,
      question: "¿Qué instrucción ejecuta esa consulta y obtiene directamente una <code>List&lt;Entrenador&gt;</code>?",
      options: [
        { key: "a", code: `List<Entrenador> lista = em.createNativeQuery("Entrenador.nativeFindAll", Entrenador.class).getResultList();`, why: "createNativeQuery() espera SQL literal, no el nombre de una consulta declarada." },
        { key: "b", code: `List<Entrenador> lista = em.createNamedQuery("Entrenador.nativeFindAll", Entrenador.class).getResultList();` },
        { key: "c", code: `List<Entrenador> lista = em.createQuery("Entrenador.nativeFindAll", Entrenador.class).getResultList();`, why: "createQuery() espera una sentencia JPQL literal." },
        { key: "d", code: `List<Entrenador> lista = em.createNamedNativeQuery("Entrenador.nativeFindAll", Entrenador.class).getResultList();`, why: "No existe el método createNamedNativeQuery() en EntityManager." }
      ],
      correct: "b",
      feedback:
        "Tanto @NamedQuery (JPQL) como @NamedNativeQuery (SQL nativo) se ejecutan mediante em.createNamedQuery(nombre, ClaseResultado.class)."
    },
    {
      id: 30,
      ref: "P5",
      stem: [
        "En <code>P5</code> (<code>ra3_tierra_media</code>), la entidad <code>Personajes</code> tiene una asociación <code>@ManyToOne</code> llamada <code>regiones</code> hacia <code>Regiones</code>. Se quiere obtener mediante JPQL las regiones que <strong>no tienen ningún personaje</strong> asignado."
      ],
      question: "¿Qué consulta JPQL lo consigue correctamente?",
      options: [
        { key: "a", code: `SELECT r FROM Regiones r\nWHERE r.personajeses = 0`, why: "Una colección no puede compararse con 0; habría que usar IS EMPTY o SIZE(r.personajeses) = 0." },
        { key: "b", code: `SELECT * FROM regiones r\nWHERE NOT EXISTS (SELECT 1 FROM personajes p WHERE p.region_id = r.id)`, why: "Eso es SQL nativo (SELECT *, nombres de tabla y columna), no JPQL." },
        { key: "c", code: `SELECT r FROM Regiones r\nWHERE NOT EXISTS (SELECT p FROM Personajes p WHERE p.regiones = r)` },
        { key: "d", code: `SELECT r FROM Regiones r JOIN r.personajeses p\nWHERE p IS NULL`, why: "Un JOIN interno descarta las regiones sin personajes antes de evaluar el WHERE; habría que usar LEFT JOIN." }
      ],
      correct: "c",
      feedback:
        "En ConsultasTierraMedia se utiliza la subconsulta correlacionada WHERE NOT EXISTS (SELECT p FROM Personajes p WHERE p.regiones = r) para encontrar regiones sin personajes."
    },

    /* ===================== BLOQUE 31–60 ===================== */
    {
      id: 31,
      ref: "P1 · E1",
      stem: [
        "En todas las prácticas del RA3, la clase <code>JPAUtil</code> guarda un único <code>private static final EntityManagerFactory EMF</code> y ofrece <code>getEntityManager()</code> y <code>cerrar()</code>."
      ],
      question: "¿Cuál es la práctica correcta respecto al ciclo de vida de <code>EntityManagerFactory</code> y <code>EntityManager</code>?",
      options: [
        { key: "a", text: "Crear un <code>EntityManagerFactory</code> nuevo antes de cada consulta y mantener un único <code>EntityManager</code> estático abierto toda la ejecución.", why: "Es justo al revés: crear EMF es muy costoso y EntityManager no es thread-safe ni debe durar toda la aplicación." },
        { key: "b", text: "Mantener un único <code>EntityManagerFactory</code> compartido (cerrándolo al terminar la aplicación) y crear y cerrar un <code>EntityManager</code> distinto por cada unidad de trabajo." },
        { key: "c", text: "No cerrar nunca ni el <code>EntityManager</code> ni el <code>EntityManagerFactory</code> porque Java los libera automáticamente al salir de <code>main</code>.", why: "No cerrar EMF ni los EntityManager provoca fugas de conexiones JDBC y recursos abiertos." },
        { key: "d", text: "Cerrar el <code>EntityManagerFactory</code> justo después del primer <code>em.persist()</code> y seguir llamando a <code>getEntityManager()</code>.", why: "Una vez cerrado el EMF, llamar a createEntityManager() lanza IllegalStateException." }
      ],
      correct: "b",
      feedback:
        "EntityManagerFactory es pesado, thread-safe y se crea una única vez (singleton) cerrándolo al finalizar la aplicación. Cada EntityManager es ligero, no es thread-safe y debe abrirse y cerrarse por operación en un bloque finally."
    },
    {
      id: 32,
      ref: "P1 · E1",
      stem: [
        "En <code>JPAUtil</code> aparece esta declaración para reducir los mensajes informativos de Hibernate en consola:"
      ],
      code:
`private static final Logger HIBERNATE_LOGGER = Logger.getLogger("org.hibernate");
static {
    HIBERNATE_LOGGER.setLevel(Level.WARNING);
}`,
      question: "¿Por qué se guarda el <code>Logger</code> en un atributo <code>private static final</code> en lugar de hacer simplemente <code>Logger.getLogger(\"org.hibernate\").setLevel(Level.WARNING);</code>?",
      options: [
        { key: "a", text: "Porque si no se guarda en una referencia fuerte, el recolector de basura puede eliminar el logger de <code>java.util.logging</code> y se pierde el nivel <code>WARNING</code>." },
        { key: "b", text: "Porque <code>Logger.getLogger(...)</code> no compila si no se asigna a una variable <code>final</code>.", why: "Sí compila sin asignarse, pero su configuración puede perderse tras una recolección de basura." },
        { key: "c", text: "Porque Hibernate exige un campo llamado exactamente <code>HIBERNATE_LOGGER</code> para arrancar.", why: "Es una práctica de java.util.logging, no un requisito de nombre de Hibernate." },
        { key: "d", text: "Porque sin <code>static final</code> desactiva también <code>hibernate.show_sql</code>.", why: "show_sql imprime por salida estándar o logger según configuración, no depende del modificador final." }
      ],
      correct: "a",
      feedback:
        "java.util.logging mantiene referencias débiles (WeakReference) a los loggers creados; guardarlo en un campo static final evita que el GC lo recoja y restablezca su nivel por defecto."
    },
    {
      id: 33,
      ref: "P1 · E1",
      stem: [
        "En <code>src/main/resources/jpa.properties</code> aparecen estas propiedades:"
      ],
      code:
`jakarta.persistence.jdbc.url=jdbc:mysql://localhost:3306/ra3_p1_e1?createDatabaseIfNotExist=true
hibernate.show_sql=true
hibernate.format_sql=true`,
      question: "¿Qué efecto produce esta configuración al ejecutar la aplicación?",
      options: [
        { key: "a", text: "Si la BD <code>ra3_p1_e1</code> no existe, MySQL la crea automáticamente; además Hibernate muestra por consola las sentencias SQL formateadas con saltos de línea e indentación." },
        { key: "b", text: "Borra la base de datos completa al cerrar el programa y guarda el SQL en un fichero <code>sql.log</code>.", why: "createDatabaseIfNotExist solo crea la BD si falta, y show_sql imprime por consola." },
        { key: "c", text: "Traduce automáticamente todas las consultas JPQL a procedimientos almacenados.", why: "show_sql y format_sql solo controlan la visualización del SQL generado en consola." },
        { key: "d", text: "Impide que Hibernate ejecute sentencias <code>INSERT</code>, dejándolo en modo solo lectura.", why: "No activa ningún modo de solo lectura." }
      ],
      correct: "a",
      feedback:
        "El parámetro createDatabaseIfNotExist=true crea el esquema en MySQL si todavía no existe; hibernate.show_sql=true imprime el SQL generado y hibernate.format_sql=true lo indenta para facilitar su lectura."
    },
    {
      id: 34,
      ref: "P1 · E1",
      stem: [
        "En <code>App.java</code> de <code>P1_E1</code>, el método <code>recuperarUsuario(Long id)</code> solo busca un usuario por clave primaria:"
      ],
      code:
`public static Usuario recuperarUsuario(Long id) {
    EntityManager em = JPAUtil.getEntityManager();
    try {
        return em.find(Usuario.class, id);
    } finally {
        em.close();
    }
}`,
      question: "¿Es correcto omitir <code>tx.begin()</code> y <code>tx.commit()</code> en este método?",
      options: [
        { key: "a", text: "No, <code>em.find()</code> lanza <code>TransactionRequiredException</code> si no hay una transacción abierta.", why: "TransactionRequiredException solo se lanza en operaciones de escritura o consultas UPDATE/DELETE." },
        { key: "b", text: "No, sin transacción <code>em.find()</code> siempre devuelve <code>null</code>.", why: "em.find() ejecuta el SELECT y devuelve la entidad normalmente sin transacción." },
        { key: "c", text: "Sí, las lecturas simples con <code>em.find()</code> no requieren abrir transacción, pero sí conviene cerrar <code>em</code> en <code>finally</code>." },
        { key: "d", text: "Sí, pero solo si se cambia <code>em.close()</code> por <code>JPAUtil.cerrar()</code>.", why: "JPAUtil.cerrar() cierra el EntityManagerFactory completo y rompería cualquier operación posterior." }
      ],
      correct: "c",
      feedback:
        "Las operaciones de solo lectura como em.find() o consultas SELECT no requieren transacción explícita; lo imprescindible es cerrar el EntityManager en el bloque finally."
    },
    {
      id: 35,
      ref: "P1 · E2",
      stem: [
        "En la entidad <code>Estudiante</code> de <code>P1_E2</code> se define el siguiente atributo:"
      ],
      code:
`@Column(name = "correo", length = 100)
private String email;`,
      question: "¿Qué nombre debe usarse al escribir una consulta <strong>JPQL</strong> frente a una consulta <strong>SQL nativa</strong>?",
      options: [
        { key: "a", text: "<code>correo</code> en JPQL y <code>email</code> en SQL nativo.", why: "Es justo al revés: JPQL usa el modelo Java y SQL nativo usa las columnas de la tabla." },
        { key: "b", text: "<code>email</code> en JPQL y <code>correo</code> en SQL nativo." },
        { key: "c", text: "<code>correo</code> en ambos lenguajes.", why: "En JPQL e.correo provocaría error porque el atributo Java se llama email." },
        { key: "d", text: "<code>email</code> en ambos lenguajes.", why: "En MySQL la columna real se llama correo, no email." }
      ],
      correct: "b",
      feedback:
        "JPQL siempre referencia nombres de clases y atributos Java (e.email), mientras que SQL nativo referencia nombres reales de tablas y columnas de MySQL (correo)."
    },
    {
      id: 36,
      ref: "P1 · E2",
      stem: [
        "En <code>GestionEstudiantes</code>, la tabla <code>estudiantes</code> solo tiene registros con <code>id</code> 1 y 2. Se ejecuta:"
      ],
      code:
`Estudiante est = em.find(Estudiante.class, 999L);
if (est == null) {
    System.out.println("No encontrado");
} else {
    System.out.println(est.getNombre());
}`,
      question: "¿Qué ocurre al ejecutar este fragmento?",
      options: [
        { key: "a", text: "Se lanza <code>EntityNotFoundException</code> en <code>em.find(...)</code>.", why: "Esa excepción la lanza getReference(), no find()." },
        { key: "b", text: "Se lanza <code>NoResultException</code> en <code>em.find(...)</code>.", why: "NoResultException la lanza getSingleResult() en consultas, no em.find()." },
        { key: "c", text: "Muestra una cadena vacía.", why: "est es null, por lo que entra en la rama if." },
        { key: "d", text: "Muestra <code>No encontrado</code> sin lanzar ninguna excepción." }
      ],
      correct: "d",
      feedback:
        "Cuando no existe ninguna fila con la clave primaria buscada, em.find() devuelve null limpiamente sin lanzar excepciones."
    },
    {
      id: 37,
      ref: "P1 · E1",
      stem: [
        "En <code>PersistenceConfiguration</code> se configura <code>.transactionType(PersistenceUnitTransactionType.RESOURCE_LOCAL)</code>."
      ],
      question: "¿Qué significa <code>RESOURCE_LOCAL</code> en una aplicación Java SE con Hibernate?",
      options: [
        { key: "a", text: "Que la propia aplicación controla manualmente las transacciones mediante <code>EntityTransaction</code> (<code>begin</code>, <code>commit</code>, <code>rollback</code>)." },
        { key: "b", text: "Que Hibernate guarda los datos en un fichero local en vez de conectarse a MySQL.", why: "RESOURCE_LOCAL se refiere al gestor de transacciones, no a dónde está la BD." },
        { key: "c", text: "Que cada sentencia SQL hace <code>commit</code> automático sin poder usar <code>rollback</code>.", why: "Precisamente con RESOURCE_LOCAL agrupamos varias operaciones en una transacción con rollback." },
        { key: "d", text: "Que un servidor de aplicaciones Jakarta EE gestiona las transacciones mediante JTA.", why: "Eso corresponde a PersistenceUnitTransactionType.JTA." }
      ],
      correct: "a",
      feedback:
        "En aplicaciones Java SE independientes se usa RESOURCE_LOCAL, lo que indica que el desarrollador gestiona el ciclo transaccional mediante em.getTransaction()."
    },
    {
      id: 38,
      ref: "P1 · E3",
      stem: [
        "En <code>P1_E3</code>, <code>Empleado</code> almacena el departamento mediante un simple campo <code>private Long idDepartamento;</code> sin anotación <code>@ManyToOne</code>."
      ],
      question: "¿Qué consecuencia tiene este diseño en el esquema generado en MySQL?",
      options: [
        { key: "a", text: "Hibernate deduce automáticamente la relación por el nombre del campo y crea la <code>FOREIGN KEY</code>.", why: "Hibernate nunca crea claves foráneas si el campo no tiene una anotación de asociación como @ManyToOne." },
        { key: "b", text: "No se crea ninguna restricción <code>FOREIGN KEY</code> en MySQL, por lo que la aplicación debe validar manualmente que el departamento exista antes de persistir el empleado." },
        { key: "c", text: "Hibernate impide guardar empleados porque toda entidad debe tener al menos un <code>@ManyToOne</code>.", why: "Las asociaciones son opcionales; una entidad puede mapear solo columnas escalares." },
        { key: "d", text: "Se crea automáticamente una tabla intermedia <code>departamentos_empleados</code>.", why: "Sin anotaciones de asociación no se crea ninguna tabla intermedia." }
      ],
      correct: "b",
      feedback:
        "Sin @ManyToOne, idDepartamento es una simple columna BIGINT sin integridad referencial en BD; por eso en P1_E3 GestorEmpresa comprueba con em.find(Departamento.class, idDept) que el departamento existe."
    },
    {
      id: 39,
      ref: "P1 · E1",
      stem: [
        "En <code>Usuario</code>, el atributo <code>nombre</code> está anotado con <code>@Column(nullable = false, length = 50)</code>. Se intenta persistir <code>new Usuario(null, \"Hola\")</code>."
      ],
      question: "¿Qué ocurre al persistir y confirmar la transacción?",
      options: [
        { key: "a", text: "Hibernate sustituye automáticamente <code>null</code> por la cadena vacía <code>\"\"</code>.", why: "Hibernate no inventa valores por defecto para atributos null." },
        { key: "b", text: "Se guarda el registro con <code>nombre = NULL</code> porque <code>nullable = false</code> solo sirve para documentación.", why: "nullable = false genera NOT NULL en la columna y además Hibernate valida la propiedad no nula." },
        { key: "c", text: "Se lanza una excepción (<code>PropertyValueException</code> / violación de restricción <code>NOT NULL</code>) y la transacción debe deshacerse con <code>rollback</code>." },
        { key: "d", text: "Se trunca el mensaje a 50 caracteres y se guarda en <code>nombre</code>.", why: "length = 50 solo fija VARCHAR(50) en la columna nombre." }
      ],
      correct: "c",
      feedback:
        "@Column(nullable = false) impide valores nulos tanto en la validación de Hibernate (PropertyValueException) como en la columna NOT NULL de MySQL."
    },
    {
      id: 40,
      ref: "P1 · E1",
      stem: [
        "Al migrar código antiguo de JPA 2 / Hibernate 5 a los proyectos del RA3 (Hibernate 7 / JPA 3.2), un alumno escribe <code>import javax.persistence.Entity;</code> en su clase <code>Usuario</code>."
      ],
      question: "¿Qué ocurre al compilar o arrancar el proyecto con JPA 3.2?",
      options: [
        { key: "a", text: "Funciona exactamente igual porque Hibernate 7 usa <code>javax.persistence</code> por defecto.", why: "Desde JPA 3 / Hibernate 6 el paquete oficial cambió a jakarta.persistence." },
        { key: "b", text: "Falla la compilación o Hibernate ignora la anotación porque el paquete correcto en JPA 3.2 / Hibernate 7 es <code>jakarta.persistence.*</code>." },
        { key: "c", text: "Solo hace falta cambiar <code>javax.persistence</code> por <code>org.hibernate.sql</code>.", why: "Las anotaciones estándar de JPA están en jakarta.persistence.*." },
        { key: "d", text: "Funciona solo si se añade <code>@Table</code>.", why: "@Table también pertenece a jakarta.persistence." }
      ],
      correct: "b",
      feedback:
        "En JPA 3.x y Hibernate 6/7 todas las anotaciones e interfaces estándar (Entity, Table, Id, EntityManager, PersistenceConfiguration...) están en el paquete jakarta.persistence."
    },
    {
      id: 41,
      ref: "P1 · E2",
      stem: [
        "En <code>JPAUtil</code> se cargan las propiedades de conexión mediante:"
      ],
      code:
`try (InputStream is = JPAUtil.class.getResourceAsStream("/jpa.properties")) {
    props.load(is);
}`,
      question: "¿En qué ruta de un proyecto Maven estándar debe ubicarse el fichero <code>jpa.properties</code> para que <code>getResourceAsStream(\"/jpa.properties\")</code> no devuelva <code>null</code>?",
      options: [
        { key: "a", code: `src/main/java/jpa.properties`, why: "Maven no copia ficheros .properties de src/main/java al classpath por defecto." },
        { key: "b", code: `META-INF/jpa.properties`, why: "Si estuviera en META-INF, la ruta sería /META-INF/jpa.properties." },
        { key: "c", code: `src/main/resources/jpa.properties` },
        { key: "d", code: `target/generated-sources/jpa.properties`, why: "target/generated-sources es la carpeta donde hbm2java genera código Java, no recursos manuales." }
      ],
      correct: "c",
      feedback:
        "Maven empaqueta el contenido de src/main/resources en la raíz del classpath, por lo que src/main/resources/jpa.properties se lee con getResourceAsStream(\"/jpa.properties\")."
    },
    {
      id: 42,
      ref: "P2 · E1",
      stem: [
        "En <code>P2_E1</code>, <code>Direccion</code> está anotada con <code>@Embeddable</code> y se incluye dentro de la entidad <code>Envio</code>."
      ],
      question: "¿Cuál de las siguientes características define correctamente a una clase <code>@Embeddable</code>?",
      options: [
        { key: "a", text: "Debe llevar obligatoriamente <code>@Entity</code> y su propia clave primaria <code>@Id</code>.", why: "Un @Embeddable no tiene identidad propia ni @Entity ni @Id." },
        { key: "b", text: "No tiene <code>@Id</code> ni tabla propia: sus atributos se almacenan como columnas en la tabla de la entidad que la incrusta." },
        { key: "c", text: "Solo puede usarse una vez por entidad; si se necesitan dos direcciones hay que crear dos tablas.", why: "Se puede reutilizar múltiples veces en la misma entidad resolviendo los nombres de columna con @AttributeOverride." },
        { key: "d", text: "Sus atributos no se guardan en la base de datos.", why: "Sus atributos sí se persisten como columnas de la tabla propietaria." }
      ],
      correct: "b",
      feedback:
        "Un tipo @Embeddable representa un objeto de valor sin identidad propia: sus columnas se incrustan directamente en la tabla de la entidad que lo contiene (@Embedded)."
    },
    {
      id: 43,
      ref: "P2 · E1",
      stem: [
        "En la entidad <code>Envio</code> de <code>P2_E1</code> se declaran:"
      ],
      code:
`@Column(name = "fecha_registro", nullable = false)
private LocalDateTime fechaRegistro;

@Column(name = "fecha_entrega_prevista")
private LocalDate fechaEntregaPrevista;`,
      question: "¿Qué afirmación es correcta respecto a estos atributos en Hibernate 7 / JPA 3.2?",
      options: [
        { key: "a", text: "Es obligatorio añadir <code>@Temporal(TemporalType.DATE)</code> sobre <code>LocalDate</code> o lanzará error.", why: "@Temporal era para java.util.Date/Calendar; los tipos java.time.* se mapean nativamente." },
        { key: "b", text: "Hibernate los mapea directamente a columnas de fecha/hora SQL sin necesidad de <code>@Temporal</code>, y <code>fechaEntregaPrevista</code> admite <code>NULL</code>." },
        { key: "c", text: "JPA no soporta <code>java.time.LocalDateTime</code> y hay que convertirlo a <code>String</code>.", why: "JPA soporta de forma nativa LocalDate, LocalTime y LocalDateTime." },
        { key: "d", text: "Como <code>fechaEntregaPrevista</code> no especifica <code>nullable</code>, es <code>NOT NULL</code> por defecto.", why: "En @Column, nullable vale true por defecto." }
      ],
      correct: "b",
      feedback:
        "JPA soporta de forma nativa java.time.LocalDate y java.time.LocalDateTime sin @Temporal, y el valor por defecto de nullable en @Column es true."
    },
    {
      id: 44,
      ref: "P2 · E2",
      stem: [
        "En el Paso 1 de <code>LaboratorioEstados</code> se ejecuta dentro de una transacción:"
      ],
      code:
`Envio en = new Envio("COD010", "Paquete", 2.0, origen, destino);
boolean antes = em.contains(en);
em.persist(en);
boolean despues = em.contains(en);
System.out.println(antes + " - " + despues);`,
      question: "¿Qué se muestra por pantalla?",
      options: [
        { key: "a", code: `true - true`, why: "Un objeto recién creado con new está en estado transient y em.contains() devuelve false." },
        { key: "b", code: `false - false`, why: "Tras em.persist(en) la entidad pasa a estado managed dentro del contexto de persistencia." },
        { key: "c", code: `true - false`, why: "Ocurre exactamente al revés." },
        { key: "d", code: `false - true` }
      ],
      correct: "d",
      feedback:
        "Antes de persist(), la entidad está en estado transient (em.contains(en) == false). Al llamar a em.persist(en), pasa al contexto de persistencia en estado managed (em.contains(en) == true)."
    },
    {
      id: 45,
      ref: "P2 · E2",
      stem: [
        "En el Paso 7 de <code>LaboratorioEstados</code> se elimina un envío gestionado:"
      ],
      code:
`tx.begin();
Envio e = em.find(Envio.class, 2L);
System.out.println("Antes: " + em.contains(e));
em.remove(e);
System.out.println("Después: " + em.contains(e));
tx.commit();`,
      question: "¿Qué se imprime por pantalla?",
      options: [
        { key: "a", code: `Antes: true\nDespués: false` },
        { key: "b", code: `Antes: true\nDespués: true`, why: "Al invocar em.remove(e), la entidad pasa a estado removed y em.contains(e) devuelve false incluso antes del commit()." },
        { key: "c", code: `Antes: false\nDespués: false`, why: "em.find() deja la entidad en estado managed (contains == true)." },
        { key: "d", code: `Antes: false\nDespués: true`, why: "remove() no añade entidades al contexto, las marca para eliminación." }
      ],
      correct: "a",
      feedback:
        "Tras em.find(), e está managed (contains == true). Al llamar a em.remove(e), pasa a estado removed y em.contains(e) devuelve inmediatamente false; el DELETE se confirma en tx.commit()."
    },
    {
      id: 46,
      ref: "P2 · E2",
      stem: [
        "En el Paso 8.2 de <code>LaboratorioEstados</code>, <code>detached</code> es un <code>Envio</code> recuperado previamente en <code>em1</code> (ya cerrado). En un nuevo <code>em2</code> se intenta reasociar erróneamente así:"
      ],
      code:
`tx.begin();
em2.persist(detached);
tx.commit();`,
      question: "¿Qué ocurre y qué método debía haberse usado en su lugar?",
      options: [
        { key: "a", text: "Actualiza la fila existente en la BD igual que <code>merge()</code>.", why: "persist() está pensado únicamente para entidades nuevas (transient)." },
        { key: "b", text: "Lanza <code>EntityExistsException</code> / <code>PersistentObjectException</code>; para reasociar una entidad <code>detached</code> debe usarse <code>em2.merge(detached)</code>." },
        { key: "c", text: "Inserta una fila duplicada con un nuevo <code>id</code>.", why: "Como detached ya tiene id asignado, Hibernate rechaza pasarlo a persist()." },
        { key: "d", text: "Borra la fila antigua y crea una nueva; debía usarse <code>em2.detach(detached)</code>.", why: "detach() separa entidades, no las guarda ni actualiza." }
      ],
      correct: "b",
      feedback:
        "Pasar una entidad detached a persist() provoca EntityExistsException (o PersistentObjectException en Hibernate). Para volver a gestionar y actualizar una entidad separada se usa em.merge()."
    },
    {
      id: 47,
      ref: "P2 · E2",
      stem: [
        "Se abren dos <code>EntityManager</code> independientes (<code>em1</code> y <code>em2</code>) y ambos buscan el mismo envío existente con <code>id = 1L</code>:"
      ],
      code:
`EntityManager em1 = JPAUtil.getEntityManager();
EntityManager em2 = JPAUtil.getEntityManager();
Envio a = em1.find(Envio.class, 1L);
Envio b = em2.find(Envio.class, 1L);
System.out.println(a == b);`,
      question: "¿Qué se imprime por pantalla y cuántos <code>SELECT</code> se ejecutan?",
      options: [
        { key: "a", text: "Imprime <code>true</code> y se ejecuta 1 <code>SELECT</code> porque comparten caché.", why: "La caché de primer nivel es privada de cada EntityManager, no se comparte entre em1 y em2." },
        { key: "b", text: "Imprime <code>false</code> y se ejecutan 2 <code>SELECT</code>." },
        { key: "c", text: "Imprime <code>true</code> y se ejecutan 2 <code>SELECT</code>.", why: "Cada EntityManager crea su propia instancia en memoria, por lo que a y b son referencias distintas." },
        { key: "d", text: "Lanza una excepción porque no puede haber dos <code>EntityManager</code> abiertos simultáneamente.", why: "Pueden coexistir múltiples EntityManager abiertos a la vez, cada uno con su propio contexto de persistencia." }
      ],
      correct: "b",
      feedback:
        "El contexto de persistencia (caché de primer nivel) pertenece en exclusiva a cada EntityManager. Por eso em1 y em2 ejecutan un SELECT cada uno y devuelven instancias distintas (a == b es false)."
    },
    {
      id: 48,
      ref: "P2 · E3",
      stem: [
        "En <code>GestorEnvios.editarEnvio()</code>, el programa carga un <code>Envio</code> con un primer <code>EntityManager</code> y lo cierra (dejando el envío <code>detached</code>), pide los nuevos datos al usuario por teclado y solo si confirma <code>'S'</code> abre un nuevo <code>EntityManager</code> y llama a <code>em.merge(envio)</code>."
      ],
      question: "¿Cuál es la principal ventaja de este patrón frente a mantener la transacción abierta mientras el usuario escribe en consola?",
      options: [
        { key: "a", text: "Evita mantener abiertas conexiones y bloqueos en la BD durante tiempo indefinido de espera del usuario, y si cancela (<code>'N'</code>) no toca la BD." },
        { key: "b", text: "Permite modificar la base de datos sin abrir ninguna transacción al final.", why: "Para hacer merge() y guardar los cambios sí se abre una transacción corta al confirmar." },
        { key: "c", text: "Hace que <code>em.merge()</code> no necesite ejecutar ningún <code>UPDATE</code>.", why: "merge() sí sincroniza los cambios mediante UPDATE en el commit." },
        { key: "d", text: "Es obligatorio porque JPA prohíbe usar <code>Scanner</code> mientras existe un <code>EntityManager</code> abierto.", why: "No está prohibido técnicamente, pero mantener transacciones abiertas esperando entrada de usuario es una mala práctica." }
      ],
      correct: "a",
      feedback:
        "Las transacciones deben ser cortas. Trabajar con una entidad detached durante la interacción con el usuario y aplicar merge() en una transacción breve solo si confirma evita retener conexiones y bloqueos."
    },
    {
      id: 49,
      ref: "P2 · E2",
      stem: [
        "Durante una transacción con <code>em</code> gestionando 3 envíos (<code>e1</code>, <code>e2</code>, <code>e3</code>), se compara llamar a <code>em.detach(e1)</code> frente a llamar a <code>em.clear()</code>."
      ],
      question: "¿Qué diferencia existe entre ambos métodos?",
      options: [
        { key: "a", text: "<code>em.detach(e1)</code> borra <code>e1</code> de la BD y <code>em.clear()</code> borra toda la tabla.", why: "Ninguno de los dos ejecuta DELETE en la BD; ambos solo afectan al contexto de persistencia en memoria." },
        { key: "b", text: "<code>em.detach(e1)</code> separa solo <code>e1</code> del contexto de persistencia, mientras que <code>em.clear()</code> separa todas las entidades gestionadas por <code>em</code> (<code>e1</code>, <code>e2</code> y <code>e3</code>)." },
        { key: "c", text: "<code>em.clear()</code> cierra el <code>EntityManager</code> definitivamente.", why: "Tras em.clear() el EntityManager sigue abierto y reutilizable, simplemente con la caché vacía." },
        { key: "d", text: "No hay diferencia; ambos separan únicamente la última entidad leída.", why: "clear() vacía todo el contexto de persistencia." }
      ],
      correct: "b",
      feedback:
        "em.detach(entidad) pasa a detached solo esa instancia, mientras que em.clear() vacía el contexto de persistencia completo pasando todas las entidades gestionadas a estado detached sin cerrar el EntityManager."
    },
    {
      id: 50,
      ref: "P2 · E3",
      stem: [
        "En <code>GestorEnvios.registrarDevolucion(Long idOriginal)</code> se recupera el envío original y se desea crear un nuevo envío de vuelta intercambiando <code>origen</code> y <code>destino</code>."
      ],
      question: "¿Por qué hay que instanciar un <code>new Envio(...)</code> con un nuevo <code>codigoSeguimiento</code> en lugar de modificar <code>original</code> y pasar <code>original</code> a <code>em.persist(original)</code>?",
      options: [
        { key: "a", text: "Porque <code>original</code> ya es una entidad existente con <code>id</code> y código único: persistirlo de nuevo no crea un segundo registro (o falla si está detached), mientras que un <code>new Envio(...)</code> en estado <code>transient</code> inserta una fila nueva." },
        { key: "b", text: "Porque los objetos <code>@Embeddable</code> son inmutables y Java no permite leer sus getters.", why: "Direccion tiene getters normales y puede leerse perfectamente." },
        { key: "c", text: "Porque <code>em.persist()</code> solo funciona con entidades que no tengan atributos <code>@Embedded</code>.", why: "persist() funciona con cualquier entidad, tenga o no @Embedded." },
        { key: "d", text: "Porque si modificamos <code>original</code> se borran automáticamente todos los envíos anteriores.", why: "Modificar original actualizaría esa misma fila, no borraría las demás." }
      ],
      correct: "a",
      feedback:
        "Para insertar un nuevo envío de devolución conservando el original hay que crear una instancia nueva (transient) con su propio codigoSeguimiento único y pasarla a em.persist()."
    },
    {
      id: 51,
      ref: "P3 · E1",
      stem: [
        "En <code>P3_E1</code>, la relación en <code>Empleado</code> se anota así:"
      ],
      code:
`@ManyToOne
@JoinColumn(
    name = "departamento_id",
    foreignKey = @ForeignKey(name = "fk_empleado_departamento")
)
private Departamento departamento;`,
      question: "¿Qué efecto produce el atributo <code>foreignKey = @ForeignKey(name = \"fk_empleado_departamento\")</code>?",
      options: [
        { key: "a", text: "Crea una columna adicional llamada <code>fk_empleado_departamento</code> en la tabla <code>empleados</code>.", why: "La columna se llama departamento_id (indicada en name)." },
        { key: "b", text: "Da un nombre explícito y legible a la restricción <code>FOREIGN KEY</code> en MySQL en lugar del nombre aleatorio generado por Hibernate." },
        { key: "c", text: "Activa automáticamente <code>CascadeType.ALL</code> en la relación.", why: "@ForeignKey solo controla el DDL de la restricción en BD, no la cascada JPA." },
        { key: "d", text: "Hace que la columna <code>departamento_id</code> sea la clave primaria de <code>empleados</code>.", why: "La clave primaria sigue siendo @Id." }
      ],
      correct: "b",
      feedback:
        "@ForeignKey(name = \"...\") permite fijar un nombre descriptivo para la constraint FOREIGN KEY en el esquema SQL generado por Hibernate."
    },
    {
      id: 52,
      ref: "P3 · E2",
      stem: [
        "En <code>P3_E2</code> (<code>@OneToMany</code> unidireccional en <code>Departamento</code>), se define la tabla intermedia:"
      ],
      code:
`@OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
@JoinTable(
    name = "departamentos_empleados",
    joinColumns = @JoinColumn(name = "departamento_id"),
    inverseJoinColumns = @JoinColumn(name = "empleado_id")
)
private List<Empleado> empleados = new ArrayList<>();`,
      question: "¿A qué tabla referencia <code>joinColumns</code> y a qué tabla referencia <code>inverseJoinColumns</code>?",
      options: [
        { key: "a", text: "<code>joinColumns</code> apunta a la entidad propietaria (<code>Departamento</code>) e <code>inverseJoinColumns</code> apunta a la entidad destino (<code>Empleado</code>)." },
        { key: "b", text: "<code>joinColumns</code> apunta a <code>Empleado</code> e <code>inverseJoinColumns</code> apunta a <code>Departamento</code>.", why: "Es justo al revés: joinColumns siempre corresponde a la entidad donde está escrita la anotación @JoinTable." },
        { key: "c", text: "Ambos apuntan a la tabla <code>departamentos</code>.", why: "Una tabla intermedia conecta las claves primarias de dos tablas distintas." },
        { key: "d", text: "<code>inverseJoinColumns</code> solo se usa en relaciones <code>@OneToOne</code>.", why: "Se usa en @JoinTable tanto en @OneToMany unidireccional como en @ManyToMany." }
      ],
      correct: "a",
      feedback:
        "En @JoinTable, joinColumns define la columna FK hacia la entidad actual (propietaria de la anotación: Departamento) e inverseJoinColumns hacia la entidad asociada (Empleado)."
    },
    {
      id: 53,
      ref: "P3 · E3",
      stem: [
        "En una relación bidireccional <code>Departamento</code> (1) ↔ <code>Empleado</code> (N), se quiere escribir un método auxiliar <code>addEmpleado(Empleado e)</code> en <code>Departamento</code> para evitar desincronizaciones."
      ],
      question: "¿Cuál es la implementación correcta?",
      options: [
        { key: "a", code: `public void addEmpleado(Empleado e) {\n    empleados.add(e);\n}`, why: "Solo actualiza el lado inverso; la clave foránea en Empleado quedaría a NULL." },
        { key: "b", code: `public void addEmpleado(Empleado e) {\n    e.setDepartamento(this);\n}`, why: "Deja la colección en memoria depart.getEmpleados() desincronizada." },
        { key: "c", code: `public void addEmpleado(Empleado e) {\n    empleados.add(e);\n    e.setDepartamento(this);\n}` },
        { key: "d", code: `public void addEmpleado(Empleado e) {\n    empleados.clear();\n    empleados.add(e);\n}`, why: "Borraría el resto de empleados del departamento y tampoco asigna departamento en Empleado." }
      ],
      correct: "c",
      feedback:
        "El método auxiliar debe mantener sincronizados los dos extremos de la relación bidireccional: añadir el empleado a la lista y asignarle this como su departamento."
    },
    {
      id: 54,
      ref: "P3 · E3",
      stem: [
        "En la entidad <code>Departamento</code> se declara la colección de empleados como:"
      ],
      code:
`@OneToMany(mappedBy = "departamento", cascade = CascadeType.ALL, orphanRemoval = true)
private List<Empleado> empleados = new ArrayList<>();`,
      question: "¿A qué hace referencia exactamente la cadena <code>\"departamento\"</code> en <code>mappedBy = \"departamento\"</code>?",
      options: [
        { key: "a", text: "Al nombre de la tabla <code>departamentos</code> en MySQL.", why: "mappedBy nunca recibe nombres de tablas ni de columnas SQL." },
        { key: "b", text: "Al nombre de la columna <code>departamento_id</code> en la tabla <code>empleados</code>.", why: "La columna SQL se indica con @JoinColumn en el lado propietario, no en mappedBy." },
        { key: "c", text: "Al nombre del atributo Java <code>private Departamento departamento;</code> en la clase <code>Empleado</code>." },
        { key: "d", text: "Al nombre de la clase <code>Departamento</code> en minúsculas.", why: "Debe coincidir exactamente con el nombre del campo (o propiedad) en la clase propietaria, se llame como se llame la clase." }
      ],
      correct: "c",
      feedback:
        "El atributo mappedBy siempre indica el nombre del atributo Java en la entidad propietaria que posee la clave foránea (@JoinColumn)."
    },
    {
      id: 55,
      ref: "P3 · E4",
      stem: [
        "En el Paso 4 de <code>LaboratorioAsociaciones</code>, <code>Departamento</code> tiene <code>@OneToMany(mappedBy = \"departamento\", cascade = CascadeType.ALL, orphanRemoval = true)</code>. Un departamento guardado tiene 3 empleados y se ejecuta:"
      ],
      code:
`tx.begin();
Departamento d = em.find(Departamento.class, idDept);
em.remove(d);
tx.commit();`,
      question: "¿Qué ocurre en la base de datos al hacer <code>tx.commit()</code>?",
      options: [
        { key: "a", text: "Falla por violación de clave foránea porque el departamento tiene 3 empleados.", why: "Con CascadeType.ALL (que incluye REMOVE), Hibernate elimina primero los empleados y luego el departamento." },
        { key: "b", text: "Se elimina el departamento y se eliminan en cascada sus 3 empleados." },
        { key: "c", text: "Se elimina el departamento y sus 3 empleados quedan con <code>departamento_id = NULL</code>.", why: "CascadeType.ALL propaga el remove() a los empleados; no los deja huérfanos." },
        { key: "d", text: "No se elimina nada porque <code>Departamento</code> es el lado inverso (<code>mappedBy</code>).", why: "mappedBy solo determina quién escribe la FK, no impide que CascadeType.ALL propague em.remove()." }
      ],
      correct: "b",
      feedback:
        "CascadeType.ALL incluye CascadeType.REMOVE: al eliminar el Departamento, Hibernate propaga el borrado a todos sus Empleado asociados antes de eliminar la fila del departamento."
    },
    {
      id: 56,
      ref: "P3 · E4",
      stem: [
        "Según la especificación JPA, cada tipo de asociación tiene una estrategia de carga (<code>FetchType</code>) por defecto cuando no se especifica el atributo <code>fetch</code>."
      ],
      question: "¿Cuál es la configuración por defecto correcta en JPA?",
      options: [
        { key: "a", text: "Todas las asociaciones (<code>@OneToOne</code>, <code>@ManyToOne</code>, <code>@OneToMany</code> y <code>@ManyToMany</code>) son <code>LAZY</code> por defecto.", why: "Las asociaciones a un solo objeto (@ManyToOne y @OneToOne) son EAGER por defecto en JPA." },
        { key: "b", text: "Todas las asociaciones son <code>EAGER</code> por defecto.", why: "Las colecciones (@OneToMany y @ManyToMany) son LAZY por defecto." },
        { key: "c", text: "<code>@ManyToOne</code> y <code>@OneToOne</code> son <code>LAZY</code>; <code>@OneToMany</code> y <code>@ManyToMany</code> son <code>EAGER</code>.", why: "Es justo al revés." },
        { key: "d", text: "<code>@ManyToOne</code> y <code>@OneToOne</code> son <code>EAGER</code>; <code>@OneToMany</code> y <code>@ManyToMany</code> son <code>LAZY</code>." }
      ],
      correct: "d",
      feedback:
        "Regla nemotécnica de JPA: las asociaciones terminadas en ToOne (@ManyToOne, @OneToOne) son EAGER por defecto, y las terminadas en ToMany (@OneToMany, @ManyToMany) son LAZY por defecto."
    },
    {
      id: 57,
      ref: "P3 · E4",
      stem: [
        "Se quiere evitar una <code>LazyInitializationException</code> al consultar un <code>Departamento</code> junto con su lista de <code>empleados</code> y devolverlo tras cerrar el <code>EntityManager</code>, <strong>sin cambiar la asociación a <code>FetchType.EAGER</code></strong>."
      ],
      question: "¿Qué consulta JPQL carga el departamento y sus empleados en una sola consulta antes de cerrar <code>em</code>?",
      options: [
        { key: "a", code: `SELECT d FROM Departamento d LEFT JOIN FETCH d.empleados WHERE d.id = :id` },
        { key: "b", code: `SELECT d FROM Departamento d LEFT JOIN d.empleados WHERE d.id = :id`, why: "Un LEFT JOIN normal sin FETCH filtra o une en SQL pero NO inicializa la colección LAZY del objeto Departamento." },
        { key: "c", code: `SELECT d FROM Departamento d WHERE d.id = :id FETCH ALL`, why: "FETCH ALL no es sintaxis válida de JPQL." },
        { key: "d", code: `SELECT d.empleados FROM Departamento d WHERE d.id = :id`, why: "Eso devuelve los empleados sueltos, no el objeto Departamento con su colección inicializada." }
      ],
      correct: "a",
      feedback:
        "LEFT JOIN FETCH indica a Hibernate que traiga e inicialice la colección d.empleados en la misma consulta SELECT, evitando LazyInitializationException al cerrar el EntityManager."
    },
    {
      id: 58,
      ref: "P3 · E5",
      stem: [
        "En el proyecto de la academia (<code>P3_E5</code>), <code>Profesor</code> tiene <code>@OneToMany(mappedBy = \"profesor\")</code> <strong>sin</strong> <code>CascadeType.REMOVE</code>, y <code>Curso</code> tiene <code>@ManyToOne @JoinColumn(name = \"profesor_id\")</code>."
      ],
      question: "¿Qué ocurre si se ejecuta <code>em.remove(profesor)</code> mientras todavía existen cursos en la tabla <code>cursos</code> apuntando a ese profesor?",
      options: [
        { key: "a", text: "Hibernate borra automáticamente todos los cursos de ese profesor.", why: "No hay CascadeType.REMOVE ni orphanRemoval, así que no borra los cursos." },
        { key: "b", text: "Hibernate pone automáticamente <code>profesor_id = NULL</code> en todos sus cursos.", why: "Hibernate no modifica automáticamente los cursos si no se desvinculan en Java antes." },
        { key: "c", text: "Se produce un error de restricción de integridad referencial (<code>FOREIGN KEY</code>) al intentar eliminar el profesor en MySQL." },
        { key: "d", text: "El profesor se marca como inactivo pero no se borra.", why: "em.remove() ejecuta un DELETE físico." }
      ],
      correct: "c",
      feedback:
        "Sin cascada de borrado y sin desvincular previamente sus cursos (curso.setProfesor(null)), MySQL rechaza el DELETE del profesor por integridad referencial en cursos.profesor_id."
    },
    {
      id: 59,
      ref: "P3 · E5",
      stem: [
        "En <code>P3_E5</code>, <code>Curso</code> es el lado propietario de la relación N:M (<code>@ManyToMany @JoinTable(name = \"curso_alumno\", ...)</code>) y <code>Alumno</code> es el lado inverso (<code>@ManyToMany(mappedBy = \"alumnos\")</code>). Dentro de una transacción se ejecuta únicamente:"
      ],
      code:
`alumno.getCursos().add(curso);
tx.commit();`,
      question: "¿Qué ocurre en la tabla intermedia <code>curso_alumno</code>?",
      options: [
        { key: "a", text: "Se inserta correctamente la fila en <code>curso_alumno</code>.", why: "Alumno es el lado inverso (mappedBy) y Hibernate ignora sus cambios para sincronizar la tabla intermedia." },
        { key: "b", text: "No se inserta ninguna fila en <code>curso_alumno</code> porque solo se actualizó el lado inverso; habría que añadir el alumno desde <code>curso.addAlumno(alumno)</code>." },
        { key: "c", text: "Se borra el alumno de todos los demás cursos.", why: "No borra nada; simplemente no inserta la nueva relación." },
        { key: "d", text: "Se lanza <code>UnsupportedOperationException</code>.", why: "La colección es mutable, pero Hibernate no persiste cambios hechos solo en el lado mappedBy." }
      ],
      correct: "b",
      feedback:
        "En @ManyToMany bidireccional, Hibernate solo sincroniza la tabla intermedia @JoinTable a partir de la colección del lado propietario (Curso.alumnos). Siempre conviene usar métodos auxiliares que actualicen ambos lados."
    },
    {
      id: 60,
      ref: "P3 · E5",
      stem: [
        "En <code>P3_E5</code> se comparan los efectos de <code>cascade = CascadeType.REMOVE</code> y <code>orphanRemoval = true</code> en una asociación <code>@OneToMany</code>."
      ],
      question: "¿Cuál es la diferencia fundamental entre ambos?",
      options: [
        { key: "a", text: "<code>CascadeType.REMOVE</code> elimina los hijos solo cuando se llama a <code>em.remove(padre)</code>; <code>orphanRemoval = true</code> elimina además un hijo individual cuando se quita de la colección del padre (sin borrar al padre)." },
        { key: "b", text: "Son exactamente sinónimos y producen el mismo comportamiento en todos los casos.", why: "CascadeType.REMOVE por sí solo NO borra un hijo al quitarlo de la lista del padre." },
        { key: "c", text: "<code>orphanRemoval = true</code> borra al padre cuando se queda sin hijos.", why: "Es al revés: borra al hijo cuando se queda sin padre." },
        { key: "d", text: "<code>CascadeType.REMOVE</code> solo borra en memoria y <code>orphanRemoval = true</code> borra en BD.", why: "Ambos ejecutan sentencias DELETE en la base de datos." }
      ],
      correct: "a",
      feedback:
        "CascadeType.REMOVE actúa al eliminar la entidad padre con em.remove(padre), mientras que orphanRemoval = true también emite un DELETE para el hijo concreto que se desvincula de la colección del padre."
    },

    /* ===================== BLOQUE 61–90 ===================== */
    {
      id: 61,
      ref: "P3 · E5",
      stem: [
        "En <code>P3_E5</code>, la relación <code>Alumno</code> (1) ↔ <code>Carnet</code> (1) tiene la clave foránea en <code>Carnet</code> (<code>@JoinColumn(name = \"alumno_id\")</code>). En <code>Alumno</code> se escribe el método <code>setCarnet(Carnet carnet)</code>."
      ],
      question: "¿Qué debe hacer <code>alumno.setCarnet(carnet)</code> para que al persistir el alumno la FK <code>alumno_id</code> en <code>carnets</code> no quede a <code>NULL</code>?",
      options: [
        { key: "a", code: `public void setCarnet(Carnet carnet) {\n    this.carnet = carnet;\n}`, why: "Si no se invoca carnet.setAlumno(this), el lado propietario (Carnet) mantiene alumno = null y la FK queda NULL." },
        { key: "b", code: `public void setCarnet(Carnet carnet) {\n    this.carnet = carnet;\n    if (carnet != null) {\n        carnet.setAlumno(this);\n    }\n}` },
        { key: "c", code: `public void setCarnet(Carnet carnet) {\n    carnet.setId(this.id);\n}`, why: "El id de Carnet es autogenerado; hay que asignar la referencia alumno en Carnet, no copiar su id." },
        { key: "d", code: `public void setCarnet(Carnet carnet) {\n    this.carnet = null;\n}`, why: "Eso descartaría el carnet asignado." }
      ],
      correct: "b",
      feedback:
        "Como Carnet es el lado propietario de la FK alumno_id, asignar el carnet desde Alumno debe sincronizar el lado propietario llamando a carnet.setAlumno(this)."
    },
    {
      id: 62,
      ref: "P3 · E5",
      stem: [
        "En <code>P3_E5</code> se quiere eliminar un <code>Curso</code> que tiene varios alumnos matriculados (<code>@ManyToMany</code> sin <code>CascadeType.REMOVE</code>)."
      ],
      question: "¿Cuál es la forma correcta de eliminar el curso sin borrar los alumnos ni dejar desincronizado el modelo?",
      options: [
        { key: "a", text: "Añadir <code>cascade = CascadeType.ALL</code> en <code>Curso.alumnos</code> y llamar a <code>em.remove(curso)</code>.", why: "Eso borraría también todos los registros de la tabla alumnos." },
        { key: "b", text: "Desvincular primero el curso de cada alumno (<code>for (Alumno a : new ArrayList&lt;&gt;(curso.getAlumnos())) curso.removeAlumno(a);</code>) y luego ejecutar <code>em.remove(curso)</code>." },
        { key: "c", text: "Llamar a <code>em.detach(curso)</code> y luego a <code>em.remove(curso)</code>.", why: "em.remove() sobre una entidad detached lanza IllegalArgumentException." },
        { key: "d", text: "Borrar primero a todos los alumnos con <code>em.remove(a)</code>.", why: "No queremos borrar los alumnos, solo eliminar el curso y sus matrículas en curso_alumno." }
      ],
      correct: "b",
      feedback:
        "Desvincular ambos lados de la relación N:M limpia las filas de curso_alumno y mantiene el grafo de objetos coherente antes de ejecutar em.remove(curso), preservando los registros de alumnos."
    },
    {
      id: 63,
      ref: "P3 · E3",
      stem: [
        "En la clase <code>Departamento</code> se declara la lista de empleados:"
      ],
      code:
`@OneToMany(mappedBy = "departamento", cascade = CascadeType.ALL)
private List<Empleado> empleados = new ArrayList<>();`,
      question: "¿Por qué es buena práctica inicializar la colección con <code>= new ArrayList&lt;&gt;()</code> en lugar de dejarla sin inicializar?",
      options: [
        { key: "a", text: "Para evitar <code>NullPointerException</code> al invocar <code>d.addEmpleado(e)</code> o recorrer la lista en una entidad recién creada (<code>transient</code>)." },
        { key: "b", text: "Porque Hibernate no compila si un atributo <code>@OneToMany</code> no está inicializado.", why: "Compila perfectamente sin inicializar, pero falla con NullPointerException al usarlo en objetos nuevos." },
        { key: "c", text: "Porque obliga a Hibernate a cargar la colección con <code>FetchType.EAGER</code>.", why: "Cuando Hibernate lee una entidad de BD reemplaza el campo por su proxy LAZY independientemente de la inicialización." },
        { key: "d", text: "Porque impide que existan empleados duplicados en la BD.", why: "Un ArrayList admite duplicados; para colecciones sin duplicados se usa Set." }
      ],
      correct: "a",
      feedback:
        "Inicializar las colecciones en la declaración evita NullPointerException al manipular entidades nuevas antes de que Hibernate las gestione."
    },
    {
      id: 64,
      ref: "P3 · E1",
      stem: [
        "En <code>P3_E1</code> (<code>@ManyToOne</code> unidireccional en <code>Empleado</code> hacia <code>Departamento</code>, sin <code>cascade</code>), se crean un departamento nuevo <code>d1</code> y un empleado nuevo <code>e1</code> asociado a <code>d1</code>."
      ],
      question: "¿Qué fragmento persiste correctamente ambos objetos en una transacción?",
      options: [
        { key: "a", code: `tx.begin();\ne1.setDepartamento(d1);\nem.persist(e1);\ntx.commit();`, why: "d1 queda transient y lanza TransientPropertyValueException." },
        { key: "b", code: `tx.begin();\nem.persist(d1);\ne1.setDepartamento(d1);\nem.persist(e1);\ntx.commit();` },
        { key: "c", code: `tx.begin();\nem.persist(d1);\ntx.commit();`, why: "No persiste e1 en ningún momento." },
        { key: "d", code: `tx.begin();\ne1.setDepartamento(d1);\nem.merge(d1);\ntx.commit();`, why: "merge(d1) devuelve una nueva instancia gestionada y e1 ni siquiera se persiste." }
      ],
      correct: "b",
      feedback:
        "Sin cascada en @ManyToOne, hay que persistir primero el Departamento (d1) y después el Empleado (e1) referenciando a ese departamento ya gestionado."
    },
    {
      id: 65,
      ref: "P4 · E1",
      stem: [
        "En <code>reveng/hibernate-reverse-engineering.xml</code> se incluyen estas reglas:"
      ],
      code:
`<type-mapping>
    <sql-type jdbc-type="BIGINT" hibernate-type="java.lang.Long" />
    <sql-type jdbc-type="DATE" hibernate-type="java.time.LocalDate" />
</type-mapping>`,
      question: "¿Qué efecto produce este bloque al ejecutar <code>hbm2java</code>?",
      options: [
        { key: "a", text: "Cambia el tipo de las columnas directamente en la base de datos MySQL.", why: "hbm2java solo lee el esquema de MySQL para generar código Java; nunca modifica la BD." },
        { key: "b", text: "Hace que las entidades Java generadas usen <code>Long</code> para columnas <code>BIGINT</code> y <code>LocalDate</code> para columnas <code>DATE</code> en lugar de tipos primitivos o <code>java.sql.Date</code>." },
        { key: "c", text: "Excluye todas las columnas <code>BIGINT</code> y <code>DATE</code> de las entidades generadas.", why: "<type-mapping> no excluye columnas, personaliza su tipo Java." },
        { key: "d", text: "Activa el borrado en cascada en todas las tablas.", why: "No tiene ninguna relación con cascadas." }
      ],
      correct: "b",
      feedback:
        "<type-mapping> permite indicar a Hibernate Tools qué tipos Java modernos (como Long o java.time.LocalDate) debe generar al mapear cada tipo SQL de la base de datos."
    },
    {
      id: 66,
      ref: "P4 · E1",
      stem: [
        "En las entidades generadas por <code>hbm2java</code> (como <code>Deportista</code> o <code>Torneo</code>), las anotaciones <code>@Id</code>, <code>@Column</code> y <code>@ManyToOne</code> aparecen sobre los métodos <code>get...()</code> en lugar de sobre los atributos <code>private</code>."
      ],
      question: "¿Qué tipo de acceso JPA utiliza ese código generado?",
      options: [
        { key: "a", text: "Acceso por propiedad (<code>AccessType.PROPERTY</code>), totalmente válido en JPA siempre que no se mezclen anotaciones en campos y getters de forma inconsistente." },
        { key: "b", text: "Es un error de <code>hbm2java</code> y es obligatorio mover todas las anotaciones a los atributos <code>private</code> para que funcione.", why: "JPA soporta perfectamente anotaciones en getters sin necesidad de moverlas." },
        { key: "c", text: "Significa que los atributos son <code>@Transient</code> y no se guardan en BD.", why: "Al contrario, los getters anotados definen las columnas persistentes." },
        { key: "d", text: "Solo funciona con SQL nativo, pero no con JPQL.", why: "JPQL funciona igual tanto con acceso por campo como por propiedad." }
      ],
      correct: "a",
      feedback:
        "JPA admite AccessType.FIELD (anotaciones en atributos) y AccessType.PROPERTY (anotaciones en getters, estilo que genera hbm2java). Lo importante es no mezclar ambos estilos en la misma entidad sin especificar @Access."
    },
    {
      id: 67,
      ref: "P4 · E1",
      stem: [
        "En <code>ConsultasE1</code> (apartado C) se quiere obtener únicamente el resultado con la <strong>marca más alta</strong> de una prueba concreta mediante JPQL."
      ],
      question: "¿Qué fragmento limita correctamente la consulta a una sola fila en JPQL?",
      options: [
        { key: "a", code: `TypedQuery<Object[]> q = em.createQuery(\n    "SELECT r.marca, d.nombre FROM Resultado r JOIN r.deportista d " +\n    "WHERE r.prueba.nombre = :prueba ORDER BY r.marca DESC LIMIT 1", Object[].class);\nList<Object[]> res = q.getResultList();`, why: "LIMIT 1 es sintaxis de MySQL nativo; en JPQL estándar la paginación se hace con setMaxResults(1)." },
        { key: "b", code: `TypedQuery<Object[]> q = em.createQuery(\n    "SELECT TOP 1 r.marca, d.nombre FROM Resultado r JOIN r.deportista d " +\n    "WHERE r.prueba.nombre = :prueba ORDER BY r.marca DESC", Object[].class);\nList<Object[]> res = q.getResultList();`, why: "TOP 1 es sintaxis de SQL Server, no existe en JPQL." },
        { key: "c", code: `TypedQuery<Object[]> q = em.createQuery(\n    "SELECT r.marca, d.nombre FROM Resultado r JOIN r.deportista d " +\n    "WHERE r.prueba.nombre = :prueba ORDER BY r.marca DESC", Object[].class);\nq.setParameter("prueba", nombrePrueba);\nq.setMaxResults(1);\nList<Object[]> res = q.getResultList();` },
        { key: "d", code: `TypedQuery<Object[]> q = em.createQuery(\n    "SELECT r.marca, d.nombre FROM Resultado r JOIN r.deportista d " +\n    "WHERE r.prueba.nombre = :prueba ORDER BY r.marca DESC", Object[].class);\nq.setParameter("prueba", nombrePrueba);\nq.setFirstResult(1);\nList<Object[]> res = q.getResultList();`, why: "setFirstResult(1) salta el primer resultado (el mejor) y devuelve a partir del segundo." }
      ],
      correct: "c",
      feedback:
        "En JPQL el límite de resultados se aplica con el método setMaxResults(1) sobre la TypedQuery para mantener la portabilidad entre SGBD."
    },
    {
      id: 68,
      ref: "P4 · E1",
      stem: [
        "En <code>ConsultasE1</code> (apartado D) se ejecuta:"
      ],
      code:
`TypedQuery<Torneo> q = em.createQuery(
    "SELECT t FROM Torneo t WHERE t.sede.ciudad = :ciudad ORDER BY t.fechaInicio",
    Torneo.class
);
q.setParameter("ciudad", "Madrid");
List<Torneo> torneos = q.getResultList();`,
      question: "¿Qué característica de JPQL se está aprovechando en <code>t.sede.ciudad</code>?",
      options: [
        { key: "a", text: "Un <code>JOIN</code> implícito navegando por el atributo de asociación <code>sede</code> de la entidad <code>Torneo</code>." },
        { key: "b", text: "Una consulta SQL nativa porque utiliza nombres con puntos.", why: "Es JPQL puro; los puntos navegan atributos de objetos." },
        { key: "c", text: "Un <code>LEFT JOIN</code> automático que incluye también torneos sin sede.", why: "La navegación implícita t.sede.ciudad se traduce en un INNER JOIN en SQL." },
        { key: "d", text: "Una consulta con nombre (<code>@NamedQuery</code>).", why: "Se ejecuta con createQuery(), es una consulta JPQL dinámica." }
      ],
      correct: "a",
      feedback:
        "En JPQL se puede navegar directamente por asociaciones @ManyToOne / @OneToOne usando la notación de punto (t.sede.ciudad), lo que genera un INNER JOIN implícito en SQL."
    },
    {
      id: 69,
      ref: "P4 · E1",
      stem: [
        "En <code>ConsultasE1</code> (apartado H) se calcula la suma de premios pagados entre dos fechas:"
      ],
      code:
`TypedQuery<Double> q = em.createQuery(
    "SELECT SUM(p.importe) FROM Premio p WHERE p.fechaPago BETWEEN :inicio AND :fin",
    Double.class
);
q.setParameter("inicio", LocalDate.of(2020, 1, 1));
q.setParameter("fin", LocalDate.of(2020, 12, 31));
Double total = q.getSingleResult();`,
      question: "Si <strong>no existe ningún premio</strong> pagado en 2020, ¿qué devuelve <code>q.getSingleResult()</code>?",
      options: [
        { key: "a", text: "Devuelve <code>0.0</code> automáticamente.", why: "En SQL y JPQL, SUM() sobre un conjunto vacío devuelve NULL, no 0.0." },
        { key: "b", text: "Lanza <code>NoResultException</code>.", why: "Una consulta de agregación sin GROUP BY siempre devuelve 1 fila (con valor null si no hubo coincidencias)." },
        { key: "c", text: "Devuelve <code>null</code> (por lo que conviene comprobar <code>total != null ? total : 0.0</code>)." },
        { key: "d", text: "Lanza <code>ClassCastException</code> porque <code>BETWEEN</code> no admite <code>LocalDate</code>.", why: "BETWEEN funciona perfectamente con parámetros LocalDate." }
      ],
      correct: "c",
      feedback:
        "Una consulta agregada con SUM() sin GROUP BY devuelve siempre una fila; si ninguna fila cumple el WHERE, el valor devuelto es null (a diferencia de COUNT(), que devuelve 0L)."
    },
    {
      id: 70,
      ref: "P4 · E1",
      stem: [
        "En <code>ConsultasE1</code> (apartado G) se piden <strong>todos</strong> los entrenadores con el mayor número de deportistas, teniendo en cuenta que puede haber <strong>empates</strong>."
      ],
      question: "¿Por qué NO basta con ejecutar la consulta ordenada con <code>ORDER BY COUNT(d) DESC</code> y poner <code>q.setMaxResults(1)</code>?",
      options: [
        { key: "a", text: "Porque <code>setMaxResults(1)</code> no se puede usar con <code>GROUP BY</code>.", why: "Sí se puede usar, pero trunca el resultado a una sola fila." },
        { key: "b", text: "Porque si dos o más entrenadores empatan en el máximo, <code>setMaxResults(1)</code> devolvería solo uno de ellos y ocultaría al resto." },
        { key: "c", text: "Porque <code>ORDER BY COUNT(d) DESC</code> ordena de menor a mayor.", why: "DESC ordena de mayor a menor." },
        { key: "d", text: "Porque <code>COUNT(d)</code> siempre devuelve 1 con <code>LEFT JOIN</code>.", why: "COUNT(d) devuelve el número real de deportistas de cada entrenador (0 si no tiene ninguno)." }
      ],
      correct: "b",
      feedback:
        "Cuando puede haber empates en un máximo o mínimo, setMaxResults(1) corta la lista en el primer registro. Hay que recuperar la lista ordenada y mostrar todos los que igualen el conteo del primero (o filtrar con subconsulta)."
    },
    {
      id: 71,
      ref: "P4 · E1",
      stem: [
        "En <code>ConsultasE1</code> (apartado K) se ejecuta esta consulta con <code>em.createNativeQuery(...)</code>:"
      ],
      code:
`String sql = "SELECT d.nombre, d.apellidos, SUM(p.importe) AS total " +
             "FROM premios p JOIN deportistas d ON p.deportista_id = d.id " +
             "GROUP BY d.id, d.nombre, d.apellidos " +
             "ORDER BY total DESC LIMIT 1";
Object[] fila = (Object[]) em.createNativeQuery(sql).getSingleResult();`,
      question: "¿Qué diferencia clave tiene esta consulta frente a su equivalente en JPQL (apartado J)?",
      options: [
        { key: "a", text: "Usa nombres reales de tablas y columnas de MySQL (<code>premios</code>, <code>deportista_id</code>), unión explícita con <code>ON</code> y cláusulas propias del dialecto como <code>LIMIT 1</code>." },
        { key: "b", text: "Es más portable entre distintos SGBD (MySQL, Oracle, PostgreSQL) que JPQL.", why: "Es justo al revés: SQL nativo con LIMIT 1 pierde portabilidad frente a JPQL." },
        { key: "c", text: "Devuelve automáticamente un objeto <code>Deportista</code> gestionado en vez de <code>Object[]</code>.", why: "Sin indicar clase entidad y seleccionando columnas sueltas + SUM, devuelve Object[]." },
        { key: "d", text: "Requiere abrir una transacción obligatoriamente por ser SQL nativo.", why: "Un SELECT nativo no requiere transacción." }
      ],
      correct: "a",
      feedback:
        "createNativeQuery() envía SQL directo al SGBD usando nombres de tablas/columnas reales y características del motor (como LIMIT 1 en MySQL), a costa de perder portabilidad."
    },
    {
      id: 72,
      ref: "P4 · E1",
      stem: [
        "Se ejecuta una consulta JPQL buscando un deportista por nombre exacto:"
      ],
      code:
`Deportista d = em.createQuery(
    "SELECT d FROM Deportista d WHERE d.pais = :pais", Deportista.class)
    .setParameter("pais", pais)
    .getSingleResult();`,
      question: "¿Qué ocurre si existen <strong>0 deportistas</strong> o <strong>3 deportistas</strong> de ese país?",
      options: [
        { key: "a", text: "Devuelve <code>null</code> si hay 0 y el primero si hay 3.", why: "getSingleResult() nunca devuelve null por falta de filas ni elige el primero si hay varios." },
        { key: "b", text: "Lanza <code>NoResultException</code> si hay 0 y <code>NonUniqueResultException</code> si hay 3." },
        { key: "c", text: "Devuelve una lista vacía si hay 0 y una lista de 3 si hay 3.", why: "El tipo de retorno de getSingleResult() es Deportista, no List<Deportista>." },
        { key: "d", text: "Lanza <code>EntityNotFoundException</code> en ambos casos.", why: "EntityNotFoundException es de getReference(), no de getSingleResult()." }
      ],
      correct: "b",
      feedback:
        "getSingleResult() exige exactamente 1 resultado: lanza NoResultException con 0 filas y NonUniqueResultException con más de 1. Cuando puede haber 0 o varias filas conviene usar getResultList()."
    },
    {
      id: 73,
      ref: "P4 · E2",
      stem: [
        "En <code>Deportista.java</code> de <code>P4_E2</code> se define la consulta con nombre <code>Deportista.findSinEntrenador</code> para listar los deportistas que no tienen entrenador asignado."
      ],
      question: "¿Cuál es la cláusula <code>WHERE</code> correcta en JPQL?",
      options: [
        { key: "a", code: `WHERE d.entrenador = NULL`, why: "En SQL/JPQL comparar con = NULL nunca evalúa a verdadero; debe usarse IS NULL." },
        { key: "b", code: `WHERE d.entrenador_id IS NULL`, why: "entrenador_id es la columna SQL; en JPQL se usa el atributo Java d.entrenador." },
        { key: "c", code: `WHERE d.entrenador IS NULL` },
        { key: "d", code: `WHERE d.entrenador IS EMPTY`, why: "IS EMPTY solo se aplica a colecciones, no a una asociación @ManyToOne única." }
      ],
      correct: "c",
      feedback:
        "Para comprobar si una asociación @ManyToOne o @OneToOne no tiene entidad asignada se utiliza IS NULL sobre el atributo Java (d.entrenador IS NULL)."
    },
    {
      id: 74,
      ref: "P4 · E2",
      stem: [
        "En <code>Deportista.java</code> de <code>P4_E2</code> se declara la consulta con nombre <code>Deportista.findMasJoven</code> usando el atributo <code>LocalDate fechaNacimiento</code>."
      ],
      question: "¿Qué consulta JPQL coloca primero al deportista <strong>más joven</strong>?",
      options: [
        { key: "a", code: `SELECT d FROM Deportista d ORDER BY d.fechaNacimiento ASC`, why: "ASC ordena de la fecha más antigua a la más reciente, devolviendo primero al de mayor edad." },
        { key: "b", code: `SELECT d FROM Deportista d ORDER BY d.fechaNacimiento DESC` },
        { key: "c", code: `SELECT MIN(d.fechaNacimiento) FROM Deportista d`, why: "MIN devuelve la fecha más antigua (mayor edad) y además solo devuelve la fecha, no el Deportista." },
        { key: "d", code: `SELECT d FROM Deportista d WHERE d.fechaNacimiento = MIN(d.fechaNacimiento)`, why: "No se puede usar MIN() directamente en WHERE sin subconsulta y además devolvería al mayor." }
      ],
      correct: "b",
      feedback:
        "El deportista más joven es el que nació en la fecha más reciente (la fecha mayor), por lo que se ordena por d.fechaNacimiento DESC y se limita con setMaxResults(1)."
    },
    {
      id: 75,
      ref: "P4 · E2",
      stem: [
        "En <code>Deportista.java</code> de <code>P4_E2</code> se define la siguiente <code>@NamedQuery</code>:"
      ],
      code:
`@NamedQuery(
    name = "Deportista.findMasVictorias",
    query = "SELECT d, COUNT(r) FROM Deportista d JOIN d.resultados r " +
            "WHERE r.posicion = 1 GROUP BY d ORDER BY COUNT(r) DESC"
)`,
      question: "Al ejecutarla con <code>em.createNamedQuery(\"Deportista.findMasVictorias\", Object[].class).getResultList()</code>, ¿qué contiene cada elemento <code>Object[] fila</code>?",
      options: [
        { key: "a", text: "<code>fila[0]</code> es un <code>String</code> con el nombre y <code>fila[1]</code> es un <code>Integer</code>.", why: "Se selecciona la entidad completa d (Deportista) y COUNT(r) devuelve Long." },
        { key: "b", text: "<code>fila[0]</code> es un objeto <code>Deportista</code> y <code>fila[1]</code> es un <code>Long</code> con el número de victorias." },
        { key: "c", text: "<code>fila[0]</code> es una lista de <code>Resultado</code> y <code>fila[1]</code> es un <code>Double</code>.", why: "El SELECT proyecta d y COUNT(r), no una lista ni un Double." },
        { key: "d", text: "Lanza error porque en JPQL no se puede mezclar una entidad <code>d</code> con <code>COUNT(r)</code> en el mismo <code>SELECT</code>.", why: "Es totalmente válido proyectar una entidad junto con una función agregada usando GROUP BY d." }
      ],
      correct: "b",
      feedback:
        "Al proyectar una entidad (d) y un conteo (COUNT(r)), cada fila de Object[] contiene la instancia Deportista en fila[0] y el recuento Long en fila[1]."
    },
    {
      id: 76,
      ref: "P4 · E2",
      stem: [
        "Comparamos declarar una consulta con <code>@NamedQuery</code> en una entidad frente a construirla dinámicamente con <code>em.createQuery(\"...\")</code> dentro de un método."
      ],
      question: "¿Cuál es una ventaja clave de <code>@NamedQuery</code>?",
      options: [
        { key: "a", text: "Hibernate parsea y valida la sintaxis JPQL al arrancar (al crear el <code>EntityManagerFactory</code>), detectando errores antes de llegar a ejecutar ese método." },
        { key: "b", text: "No necesita usar parámetros con nombre; concatena variables directamente sin riesgo de inyección.", why: "Las @NamedQuery también usan parámetros con nombre (:param) y setParameter()." },
        { key: "c", text: "Permite escribir consultas sin especificar ningún <code>FROM</code>.", why: "Sigue exactamente las mismas reglas de sintaxis JPQL." },
        { key: "d", text: "Se ejecuta sin necesidad de tener un <code>EntityManager</code>.", why: "Siempre se invoca a través de em.createNamedQuery(...)." }
      ],
      correct: "a",
      feedback:
        "Las consultas @NamedQuery se compilan y validan al inicializar el EntityManagerFactory, lo que permite detectar errores JPQL al arrancar la aplicación y reutilizar consultas centralizadas."
    },
    {
      id: 77,
      ref: "P4 · E3",
      stem: [
        "En <code>ConsultasE3</code> (<code>ra3_ventas</code>) se calcula el importe total facturado por cliente:"
      ],
      code:
`SELECT v.cliente.nombre, SUM(v.cantidad * v.producto.precio)
FROM Venta v
WHERE v.fecha BETWEEN :inicio AND :fin
GROUP BY v.cliente.id, v.cliente.nombre`,
      question: "¿Por qué al leer <code>fila[1]</code> en Java es más seguro hacer <code>((Number) fila[1]).doubleValue()</code> que hacer <code>(Double) fila[1]</code> directamente?",
      options: [
        { key: "a", text: "Porque dependiendo de los tipos de las columnas y del SGBD, el resultado de <code>SUM(...)</code> puede llegar como <code>Double</code>, <code>BigDecimal</code> o <code>Long</code>, y todos extienden <code>Number</code>." },
        { key: "b", text: "Porque <code>Object[]</code> no permite hacer casting a <code>Double</code>.", why: "Sí permite casting si el objeto real es Double, pero fallaría con ClassCastException si llega BigDecimal o Long." },
        { key: "c", text: "Porque <code>SUM()</code> siempre devuelve un <code>String</code>.", why: "SUM() devuelve un tipo numérico, nunca String." },
        { key: "d", text: "Porque <code>Number</code> convierte automáticamente <code>null</code> en <code>0.0</code>.", why: "Llamar a doubleValue() sobre null lanzaría NullPointerException; hay que comprobar null aparte." }
      ],
      correct: "a",
      feedback:
        "En expresiones aritméticas agregadas (SUM(v.cantidad * v.producto.precio)), Hibernate puede devolver Double, BigDecimal o Long; castear a Number evita ClassCastException."
    },
    {
      id: 78,
      ref: "P4 · E3",
      stem: [
        "En <code>P4_E3</code> (<code>ra3_ventas</code>), las tablas en MySQL se llaman en plural (<code>clientes</code>, <code>productos</code>, <code>ventas</code>), pero en Java se quieren clases en singular (<code>Cliente</code>, <code>Producto</code>, <code>Venta</code>) al ejecutar <code>hbm2java</code>."
      ],
      question: "¿Cómo se configura ese renombrado en <code>reveng/hibernate-reverse-engineering.xml</code>?",
      options: [
        { key: "a", code: `<table name="clientes" class="Cliente" />` },
        { key: "b", code: `<entity table="clientes" rename="Cliente" />`, why: "Esa etiqueta no existe en el DTD de hibernate-reverse-engineering.xml." },
        { key: "c", code: `<table-filter match-name="clientes" class="Cliente" />`, why: "table-filter filtra tablas y asigna package, no renombra clases individuales con class." },
        { key: "d", code: `<type-mapping table="clientes" class="Cliente" />`, why: "type-mapping mapea tipos SQL a tipos Java." }
      ],
      correct: "a",
      feedback:
        "En hibernate-reverse-engineering.xml, la etiqueta <table name=\"nombre_tabla\" class=\"NombreClase\" /> indica a hbm2java el nombre exacto de la clase entidad a generar."
    },
    {
      id: 79,
      ref: "P5",
      stem: [
        "En <code>ConsultasTierraMedia</code> (<code>P5</code>), la entidad <code>Personajes</code> tiene una colección <code>Set&lt;Objetos&gt; objetoses</code>."
      ],
      question: "¿Qué consulta JPQL obtiene los personajes que poseen <strong>más de un objeto</strong>?",
      options: [
        { key: "a", code: `SELECT p FROM Personajes p WHERE p.objetoses.size() > 1`, why: "En JPQL no se invocan métodos Java como .size(); se usa la función JPQL SIZE(...)." },
        { key: "b", code: `SELECT p FROM Personajes p WHERE LENGTH(p.objetoses) > 1`, why: "LENGTH() es para cadenas de texto, no para colecciones." },
        { key: "c", code: `SELECT p FROM Personajes p WHERE SIZE(p.objetoses) > 1` },
        { key: "d", code: `SELECT p FROM Personajes p WHERE COUNT(p.objetoses) > 1`, why: "COUNT() es una función de agregación y no puede usarse directamente en WHERE." }
      ],
      correct: "c",
      feedback:
        "JPQL proporciona la función SIZE(colección) para evaluar el número de elementos de una asociación coleccionada directamente en WHERE o SELECT."
    },
    {
      id: 80,
      ref: "P5",
      stem: [
        "En <code>ConsultasTierraMedia</code> (<code>P5</code>) se quiere listar los personajes cuya región esté dentro de la lista Java <code>List&lt;String&gt; lista = List.of(\"Gondor\", \"Rohan\", \"Erebor\");</code>."
      ],
      question: "¿Qué fragmento JPQL realiza correctamente este filtrado con <code>IN</code>?",
      options: [
        {
          key: "a",
          code:
`TypedQuery<Personajes> q = em.createQuery(
    "SELECT p FROM Personajes p WHERE p.regiones.nombre IN :regiones", Personajes.class);
q.setParameter("regiones", lista);`
        },
        {
          key: "b",
          code:
`TypedQuery<Personajes> q = em.createQuery(
    "SELECT p FROM Personajes p WHERE p.regiones.nombre = :regiones", Personajes.class);
q.setParameter("regiones", lista);`,
          why: "El operador = no compara un String con una List<String>; hay que usar IN."
        },
        {
          key: "c",
          code:
`TypedQuery<Personajes> q = em.createQuery(
    "SELECT p FROM Personajes p WHERE p.regiones.nombre IN :regiones", Personajes.class);
q.setParameter("regiones", lista.toString());`,
          why: "lista.toString() pasa una única cadena \"[Gondor, Rohan, Erebor]\" en lugar de la colección."
        },
        {
          key: "d",
          code:
`TypedQuery<Personajes> q = em.createQuery(
    "SELECT p FROM Personajes p WHERE p.regiones IN :regiones", Personajes.class);
q.setParameter("regiones", lista);`,
          why: "p.regiones es una entidad Regiones, no un String; hay que comparar p.regiones.nombre."
        }
      ],
      correct: "a",
      feedback:
        "JPQL permite pasar directamente una colección Java (List/Set) a setParameter() cuando se usa el operador IN :parametro, comparando tipos compatibles (p.regiones.nombre con String)."
    },
    {
      id: 81,
      ref: "P5",
      stem: [
        "En <code>ConsultasTierraMedia</code> (<code>P5</code>) se desean los personajes que pertenecen a la <strong>misma región</strong> que el personaje cuyo apodo es <code>:apodo</code> (por ejemplo, <code>\"Trancos\"</code>)."
      ],
      question: "¿Qué consulta JPQL con subconsulta escalar lo resuelve correctamente?",
      options: [
        { key: "a", code: `SELECT p FROM Personajes p\nWHERE p.regiones = (SELECT t.regiones FROM Personajes t WHERE t.apodo = :apodo)` },
        { key: "b", code: `SELECT p FROM Personajes p\nWHERE p.region_id = (SELECT t.region_id FROM personajes t WHERE t.apodo = :apodo)`, why: "Usa nombres de tabla y columna SQL (personajes, region_id) en lugar de entidades y atributos JPQL." },
        { key: "c", code: `SELECT p FROM Personajes p\nWHERE p.regiones = (SELECT t FROM Personajes t WHERE t.apodo = :apodo)`, why: "La subconsulta devuelve un Personajes, pero el lado izquierdo es un Regiones: tipos incompatibles." },
        { key: "d", code: `SELECT p FROM Personajes p\nWHERE p.apodo = :apodo`, why: "Eso solo devuelve al personaje con ese apodo, no a todos los de su misma región." }
      ],
      correct: "a",
      feedback:
        "En JPQL se pueden comparar referencias de entidad directamente (p.regiones = (...)) siempre que la subconsulta devuelva el mismo tipo de entidad (t.regiones)."
    },
    {
      id: 82,
      ref: "P5",
      stem: [
        "En <code>ConsultasTierraMedia</code> (<code>P5</code>) se consultan los personajes que han participado en aventuras de dificultad <code>\"Alta\"</code>:"
      ],
      code:
`SELECT DISTINCT p FROM Personajes p
JOIN p.aventurases a
WHERE a.dificultad = :dif`,
      question: "¿Por qué es importante incluir <code>DISTINCT</code> en esta consulta?",
      options: [
        { key: "a", text: "Porque sin <code>DISTINCT</code>, un personaje que haya participado en 3 aventuras de dificultad <code>\"Alta\"</code> aparecería repetido 3 veces en la lista resultante." },
        { key: "b", text: "Porque sin <code>DISTINCT</code> el <code>JOIN</code> lanza una excepción con relaciones <code>@ManyToMany</code>.", why: "No lanza excepción, simplemente devuelve filas duplicadas." },
        { key: "c", text: "Porque <code>DISTINCT</code> ordena alfabéticamente a los personajes.", why: "Para ordenar se usa ORDER BY, no DISTINCT." },
        { key: "d", text: "Porque obliga a hacer un <code>LEFT JOIN</code> en vez de un <code>INNER JOIN</code>.", why: "DISTINCT solo elimina duplicados del resultado." }
      ],
      correct: "a",
      feedback:
        "Al unir una entidad con una colección (1:N o N:M), cada coincidencia en la colección produce una fila; DISTINCT elimina las referencias duplicadas del mismo personaje."
    },
    {
      id: 83,
      ref: "P4 · E1",
      stem: [
        "Se comparan estas dos llamadas con SQL nativo en <code>EntityManager</code>:"
      ],
      code:
`// Opción 1
List<Object[]> r1 = em.createNativeQuery("SELECT * FROM deportistas").getResultList();

// Opción 2
List<Deportista> r2 = em.createNativeQuery("SELECT * FROM deportistas", Deportista.class).getResultList();`,
      question: "¿Cuál es la diferencia entre ambas?",
      options: [
        { key: "a", text: "La opción 1 devuelve filas escalares sin mapear (<code>Object[]</code>); la opción 2 mapea cada fila a una entidad <code>Deportista</code> gestionada por el contexto de persistencia." },
        { key: "b", text: "La opción 2 no permite usar <code>SELECT *</code> en SQL nativo.", why: "Con Deportista.class, SELECT * mapea todas las columnas de la tabla a los atributos de la entidad." },
        { key: "c", text: "La opción 2 convierte la consulta automáticamente en JPQL.", why: "Sigue ejecutando SQL nativo en MySQL, solo que mapea el resultado a la entidad." },
        { key: "d", text: "Las entidades devueltas por la opción 2 siempre están en estado <code>detached</code>.", why: "Mientras em esté abierto, las entidades devueltas por createNativeQuery(..., Clase.class) están en estado managed." }
      ],
      correct: "a",
      feedback:
        "Indicar la clase entidad como segundo argumento de createNativeQuery() hace que Hibernate hidrate cada fila como una entidad gestionada (con acceso a sus asociaciones)."
    },
    {
      id: 84,
      ref: "P4 · E1",
      stem: [
        "En <code>ConsultasE1</code> (apartado F) se quieren obtener todos los deportistas entrenados por un entrenador concreto dado su nombre y apellidos."
      ],
      question: "¿Qué consulta JPQL es correcta y evita concatenar cadenas (inyección)?",
      options: [
        { key: "a", code: `em.createQuery("SELECT d FROM Deportista d WHERE d.entrenador.nombre = '" + nombre + "'", Deportista.class)` , why: "Concatenar variables directamente en la consulta es inseguro (inyección JPQL) y además falta filtrar apellidos." },
        { key: "b", code: `em.createQuery(\n    "SELECT d FROM Deportista d WHERE d.entrenador.nombre = :nombre AND d.entrenador.apellidos = :apellidos",\n    Deportista.class)\n  .setParameter("nombre", nombre)\n  .setParameter("apellidos", apellidos)\n  .getResultList();` },
        { key: "c", code: `em.createQuery(\n    "SELECT d FROM deportistas d WHERE d.entrenador.nombre = :nombre AND d.entrenador.apellidos = :apellidos",\n    Deportista.class)\n  .setParameter("nombre", nombre)\n  .setParameter("apellidos", apellidos)\n  .getResultList();`, why: "deportistas es el nombre de la tabla SQL; en JPQL debe escribirse Deportista." },
        { key: "d", code: `em.createQuery(\n    "SELECT d FROM Deportista d WHERE d.entrenador = :nombre AND d.entrenador = :apellidos",\n    Deportista.class)\n  .setParameter("nombre", nombre)\n  .setParameter("apellidos", apellidos)\n  .getResultList();`, why: "d.entrenador es un objeto Entrenador, no un String." }
      ],
      correct: "b",
      feedback:
        "Usar parámetros con nombre (:nombre, :apellidos) enlazados mediante setParameter() garantiza seguridad frente a inyección y correcta conversión de tipos."
    },
    {
      id: 85,
      ref: "P4 · E3",
      stem: [
        "En <code>ConsultasE3</code> (<code>ra3_ventas</code>) se quiere listar los productos con existencias menores que 2:"
      ],
      code:
`TypedQuery<Producto> q = em.createQuery(
    "SELECT p FROM Producto p WHERE p.existencias < :limite ORDER BY p.existencias ASC",
    Producto.class
);
q.setParameter("limite", 2);`,
      question: "Si la tabla <code>productos</code> no tiene ningún producto con menos de 2 existencias, ¿qué devuelve <code>q.getResultList()</code>?",
      options: [
        { key: "a", text: "Devuelve <code>null</code>.", why: "getResultList() nunca devuelve null; devuelve una lista vacía." },
        { key: "b", text: "Lanza <code>NoResultException</code>.", why: "NoResultException solo la lanza getSingleResult(), no getResultList()." },
        { key: "c", text: "Devuelve una <code>List&lt;Producto&gt;</code> vacía (<code>size() == 0</code>) sin lanzar excepción." },
        { key: "d", text: "Devuelve todos los productos de la tabla ignorando el <code>WHERE</code>.", why: "El WHERE se aplica igualmente; al no cumplir ninguno, el resultado está vacío." }
      ],
      correct: "c",
      feedback:
        "getResultList() siempre devuelve una lista no nula; si no hay coincidencias, devuelve una lista vacía (isEmpty() == true) sin lanzar excepciones."
    },
    {
      id: 86,
      ref: "P5",
      stem: [
        "En <code>ConsultasTierraMedia</code> (<code>P5</code>) se quiere mostrar el nombre de cada raza y el total de objetos que poseen en conjunto sus personajes (solo contando personajes que tengan al menos <code>:minimo</code> objetos):"
      ],
      code:
`SELECT r.nombre, SUM(SIZE(p.objetoses))
FROM Razas r JOIN r.personajeses p
WHERE SIZE(p.objetoses) >= :minimo
GROUP BY r.id, r.nombre`,
      question: "¿Por qué <code>SIZE(p.objetoses) >= :minimo</code> puede escribirse en la cláusula <code>WHERE</code> y no exige <code>HAVING</code>?",
      options: [
        { key: "a", text: "Porque <code>SIZE(p.objetoses)</code> evalúa una propiedad por cada fila individual (cada personaje <code>p</code>) antes de agrupar por raza, mientras que <code>SUM(...)</code> es la agregación del grupo." },
        { key: "b", text: "Porque JPQL no dispone de la cláusula <code>HAVING</code>.", why: "JPQL sí dispone de HAVING para filtrar agregaciones de grupos." },
        { key: "c", text: "Porque <code>WHERE</code> y <code>HAVING</code> son completamente intercambiables en JPQL.", why: "WHERE filtra filas antes de GROUP BY y HAVING filtra grupos después." },
        { key: "d", text: "Porque <code>SIZE()</code> es un operador exclusivo de <code>WHERE</code> y no puede ir en <code>SELECT</code>.", why: "De hecho, en la misma consulta aparece SUM(SIZE(p.objetoses)) en el SELECT." }
      ],
      correct: "a",
      feedback:
        "SIZE(p.objetoses) se calcula por cada entidad Personajes antes de agrupar por raza (por eso va en WHERE), mientras que SUM(SIZE(p.objetoses)) agrega esos valores por grupo."
    },
    {
      id: 87,
      ref: "P4 · E2",
      stem: [
        "En <code>Deportista.java</code> de <code>P4_E2</code> se necesitan declarar 7 consultas con nombre distintas sobre la misma entidad."
      ],
      question: "¿Cuál de estas formas es válida en JPA 3.2 / Java moderno?",
      options: [
        { key: "a", text: "Solo se permite una única <code>@NamedQuery</code> por entidad; el resto deben ir en un archivo XML.", why: "Una entidad puede declarar tantas @NamedQuery como necesite." },
        { key: "b", text: "Apilar varias anotaciones <code>@NamedQuery(...)</code> directamente sobre la clase (anotación repetible) o agruparlas dentro de <code>@NamedQueries({ ... })</code>." },
        { key: "c", text: "Separar las 7 consultas con punto y coma dentro del atributo <code>query</code> de una sola <code>@NamedQuery</code>.", why: "Cada @NamedQuery contiene una única sentencia JPQL con su propio nombre." },
        { key: "d", text: "Colocar las <code>@NamedQuery</code> dentro del método <code>main()</code>.", why: "@NamedQuery es una anotación de clase sobre una @Entity." }
      ],
      correct: "b",
      feedback:
        "@NamedQuery es @Repeatable en JPA moderno, por lo que pueden escribirse varias consecutivas sobre la clase entidad o agruparse dentro de @NamedQueries({...})."
    },
    {
      id: 88,
      ref: "P2 · E1",
      stem: [
        "En <code>Envio</code> se mapea el código de seguimiento así:"
      ],
      code:
`@Column(name = "codigo_seguimiento", nullable = false, unique = true, length = 12)
private String codigoSeguimiento;`,
      question: "¿Qué restricciones impone esta anotación en la columna generada en MySQL?",
      options: [
        { key: "a", text: "Columna <code>codigo_seguimiento</code> de tipo <code>VARCHAR(12)</code>, <code>NOT NULL</code> y con restricción <code>UNIQUE</code>." },
        { key: "b", text: "Convierte <code>codigo_seguimiento</code> en la clave primaria de la tabla.", why: "La clave primaria se indica con @Id, no con unique = true." },
        { key: "c", text: "Exige que el código tenga exactamente 12 dígitos numéricos.", why: "length = 12 fija la longitud máxima VARCHAR(12), no una longitud exacta ni solo dígitos." },
        { key: "d", text: "Permite valores repetidos siempre que no sean <code>null</code>.", why: "unique = true impide valores duplicados." }
      ],
      correct: "a",
      feedback:
        "name fija el nombre SQL, length=12 fija VARCHAR(12), nullable=false añade NOT NULL y unique=true crea un índice/restricción UNIQUE en la tabla."
    },
    {
      id: 89,
      ref: "P1 · E3",
      stem: [
        "En <code>GestorEmpresa.altaEmpleado()</code> se ejecuta este bloque dentro de <code>try</code>:"
      ],
      code:
`tx.begin();
Departamento dept = em.find(Departamento.class, emp.getIdDepartamento());
if (dept == null) {
    tx.rollback();
    return false;
}
em.persist(emp);
tx.commit();
return true;`,
      question: "¿Por qué se llama a <code>tx.rollback()</code> antes de <code>return false;</code> cuando <code>dept == null</code>?",
      options: [
        { key: "a", text: "Para cerrar limpiamente la transacción abierta sin confirmar cambios antes de salir del método y cerrar el <code>EntityManager</code> en <code>finally</code>." },
        { key: "b", text: "Porque si no se llama a <code>tx.rollback()</code>, <code>em.find()</code> inserta el departamento automáticamente.", why: "em.find() nunca inserta registros." },
        { key: "c", text: "Porque <code>tx.rollback()</code> cierra automáticamente el <code>EntityManagerFactory</code>.", why: "rollback() solo finaliza la transacción actual." },
        { key: "d", text: "Para deshacer también todas las transacciones confirmadas previamente en otras llamadas.", why: "Un rollback nunca puede deshacer transacciones ya confirmadas con commit()." }
      ],
      correct: "a",
      feedback:
        "Toda transacción iniciada con tx.begin() debe finalizar explícitamente con tx.commit() o tx.rollback() antes de abandonar el método y cerrar el EntityManager."
    },
    {
      id: 90,
      ref: "P5",
      stem: [
        "Tras ejecutar <code>mvn hibernate:hbm2java</code> en <code>P4_E3</code> o <code>P5</code>, Hibernate Tools crea los archivos <code>.java</code> de las entidades en <code>target/generated-sources/</code>."
      ],
      question: "¿Por qué en las prácticas se copian esos archivos a <code>src/main/java/...</code> en lugar de editarlos directamente dentro de <code>target/</code>?",
      options: [
        { key: "a", text: "Porque la carpeta <code>target/</code> es generada automáticamente y un <code>mvn clean</code> (o una nueva generación) borraría o sobrescribiría cualquier corrección manual (como arreglar <code>@ManyToMany</code> o añadir <code>@NamedQuery</code>)." },
        { key: "b", text: "Porque Java prohíbe compilar clases que provengan de ingeniería inversa.", why: "Son clases Java normales; el problema es que target/ es efímero." },
        { key: "c", text: "Porque Hibernate solo detecta <code>@Entity</code> si el archivo pesa menos de 5 KB.", why: "No existe tal restricción." },
        { key: "d", text: "Porque <code>target/</code> solo puede contener ficheros <code>.xml</code>.", why: "target/ contiene .class, código generado y artefactos compilados." }
      ],
      correct: "a",
      feedback:
        "target/ es el directorio de salida temporal de Maven: copiar las entidades generadas a src/main/java permite versionarlas y aplicar correcciones manuales (@ManyToMany, @NamedQuery, constructores) sin perderlas al limpiar el proyecto."
    }
  ];

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.seenIds)) {
          return {
            seenIds: parsed.seenIds.filter((id) => QUESTIONS.some((q) => q.id === id)),
            attempt: Number(parsed.attempt) || 1
          };
        }
      }
    } catch (e) {}
    return { seenIds: [], attempt: 1 };
  }

  function saveHistory(seenIds, attempt) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ seenIds, attempt }));
    } catch (e) {}
  }

  const history = loadHistory();

  function drawQuestionIds(excludeIds) {
    const allIds = QUESTIONS.map((q) => q.id);
    const seenSet = new Set(history.seenIds);
    const excludeSet = new Set(excludeIds || []);

    let unseen = allIds.filter((id) => !seenSet.has(id));
    let picked = [];

    if (unseen.length >= EXAM_SIZE) {
      picked = shuffleArray(unseen).slice(0, EXAM_SIZE);
    } else {
      picked = shuffleArray(unseen);
      // Completar sin repetir las del intento inmediatamente anterior si es posible
      const pool = allIds.filter((id) => !picked.includes(id) && !excludeSet.has(id));
      const extra = shuffleArray(pool).slice(0, EXAM_SIZE - picked.length);
      picked = picked.concat(extra);
      if (picked.length < EXAM_SIZE) {
        const rest = shuffleArray(allIds.filter((id) => !picked.includes(id)));
        picked = picked.concat(rest.slice(0, EXAM_SIZE - picked.length));
      }
      // Reiniciar ciclo porque ya cubrimos todo el banco
      history.seenIds = [];
    }

    const updatedSeen = new Set(history.seenIds);
    picked.forEach((id) => updatedSeen.add(id));
    history.seenIds = Array.from(updatedSeen);
    saveHistory(history.seenIds, history.attempt);
    return picked;
  }

  const state = {
    order: drawQuestionIds([]),
    attempt: history.attempt,
    answers: {},
    checked: {},
    flagged: {},
    submitted: false,
    reviewMode: false
  };

  function startNewExam() {
    const prevOrder = state.order.slice();
    history.attempt = (history.attempt || 1) + 1;
    state.attempt = history.attempt;
    state.order = drawQuestionIds(prevOrder);
    state.answers = {};
    state.checked = {};
    state.flagged = {};
    state.submitted = false;
    state.reviewMode = false;
  }

  function retrySameExam() {
    state.answers = {};
    state.checked = {};
    state.flagged = {};
    state.submitted = false;
    state.reviewMode = false;
  }

  function getQuestionById(id) {
    return QUESTIONS.find((q) => q.id === id);
  }

  function formatComma(num) {
    return Number(num).toFixed(2).replace(".", ",");
  }

  function isQuestionRevealed(qId) {
    return state.submitted || state.reviewMode || !!state.checked[qId];
  }

  function evaluateQuestion(q) {
    const chosen = state.answers[q.id];
    if (!chosen) {
      return { status: "blank", score: 0, label: "Sin contestar", scoreText: "Se puntúa como 0 sobre 1,00" };
    }
    if (chosen === q.correct) {
      return { status: "correct", score: 1, label: "Correcta", scoreText: "Se puntúa 1,00 sobre 1,00" };
    }
    return { status: "wrong", score: -PENALTY, label: "Incorrecta", scoreText: "Se puntúa -0,33 sobre 1,00" };
  }

  function computeTotals() {
    let correct = 0, wrong = 0, blank = 0, rawScore = 0;
    state.order.forEach((qId) => {
      const q = getQuestionById(qId);
      const r = evaluateQuestion(q);
      if (r.status === "correct") { correct++; rawScore += 1; }
      else if (r.status === "wrong") { wrong++; rawScore -= PENALTY; }
      else { blank++; }
    });
    const clampedScore = Math.max(0, rawScore);
    const grade10 = (clampedScore / state.order.length) * 10;
    const pct = (clampedScore / state.order.length) * 100;
    return { correct, wrong, blank, rawScore, clampedScore, grade10, pct };
  }

  function renderOptionContent(opt) {
    let html = "";
    if (opt.text) html += `<div class="moodle-opt-text">${opt.text}</div>`;
    if (opt.code) html += `<pre class="moodle-opt-code"><code>${esc(opt.code)}</code></pre>`;
    return html;
  }

  function renderCorrectAnswerBlock(q) {
    const opt = q.options.find((o) => o.key === q.correct);
    if (!opt) return "";
    if (opt.code && !opt.text) {
      return `<div class="moodle-rightanswer-label">La respuesta correcta es (${opt.key}):</div><pre class="moodle-code"><code>${esc(opt.code)}</code></pre>`;
    }
    if (opt.text && !opt.code) {
      return `<div class="moodle-rightanswer-label">La respuesta correcta es (${opt.key}):</div><div>${opt.text}</div>`;
    }
    return `<div class="moodle-rightanswer-label">La respuesta correcta es (${opt.key}):</div>${renderOptionContent(opt)}`;
  }

  function renderQuestionCard(q, visualIndex) {
    const revealed = isQuestionRevealed(q.id);
    const chosen = state.answers[q.id] || null;
    const flagged = !!state.flagged[q.id];
    const evalRes = revealed ? evaluateQuestion(q) : null;

    let stateClass = "";
    let stateLabel = chosen ? "Respuesta guardada" : "Sin responder aún";
    let gradeLabel = "Puntúa como 1,00";

    if (revealed) {
      if (state.reviewMode && !state.submitted && !state.checked[q.id] && !chosen) {
        stateClass = "state-review";
        stateLabel = "Modo revisión";
        gradeLabel = "Puntúa como 1,00";
      } else {
        stateClass = evalRes.status === "correct" ? "state-correct" : (evalRes.status === "wrong" ? "state-wrong" : "state-blank");
        stateLabel = evalRes.label;
        gradeLabel = evalRes.scoreText;
      }
    }

    const stemHtml = q.stem.map((p) => `<p>${p}</p>`).join("")
      + (q.code ? `<pre class="moodle-code"><code>${esc(q.code)}</code></pre>` : "")
      + `<p><strong>${q.question}</strong></p>`;

    const optionsHtml = q.options.map((opt) => {
      const isSelected = chosen === opt.key;
      const isCorrect = opt.key === q.correct;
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
          if (opt.why) {
            specificFb = `<div class="moodle-specific-fb">${opt.why}</div>`;
          }
        }
      }

      const disabledAttr = (state.submitted || state.checked[q.id]) ? "disabled" : "";
      return `
        <label class="${optCls}" data-opt="${opt.key}">
          <input type="radio" name="mq_${q.id}" value="${opt.key}" ${isSelected ? "checked" : ""} ${disabledAttr}>
          <span class="moodle-opt-letter">${opt.key}.</span>
          <div class="moodle-opt-body">
            ${renderOptionContent(opt)}
            ${specificFb}
          </div>
          ${mark}
        </label>
      `;
    }).join("");

    let outcomeHtml = "";
    if (revealed) {
      let verdictText = "Solución de repaso.";
      let verdictCls = "moodle-outcome-verdict";
      if (state.submitted || state.checked[q.id] || chosen) {
        if (evalRes.status === "correct") {
          verdictText = "Respuesta correcta (+1,00).";
          verdictCls += " verdict-ok";
        } else if (evalRes.status === "wrong") {
          verdictText = "Respuesta incorrecta (-1/3 = -0,33).";
          verdictCls += " verdict-bad";
        } else {
          verdictText = "Sin contestar (0,00 · ni suma ni resta).";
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

    const locked = state.submitted || !!state.checked[q.id];

    return `
      <article class="moodle-que ${stateClass}" id="moodle-q-${q.id}" data-qid="${q.id}">
        <aside class="moodle-info">
          <h3 class="moodle-info-no">Pregunta <span>${visualIndex}</span></h3>
          <div class="moodle-state">${stateLabel}</div>
          <div class="moodle-grade">${gradeLabel}</div>
          <div class="moodle-ref-pill">Práctica ${esc(q.ref)} · #${q.id}</div>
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
            <div class="moodle-prompt">Pregunta ${visualIndex} Respuesta · Seleccione una:</div>
            <div class="moodle-options">${optionsHtml}</div>
            <div class="moodle-form-actions">
              <button type="button" class="moodle-clear-btn" data-action="clear" data-qid="${q.id}" ${(!chosen || locked) ? "disabled" : ""}>
                Quitar mi elección
              </button>
              <button type="button" class="moodle-btn moodle-btn-sm" data-action="check-one" data-qid="${q.id}" ${locked ? "disabled" : ""}>
                Comprobar pregunta
              </button>
            </div>
          </div>
          ${outcomeHtml}
        </div>
      </article>
    `;
  }

  function renderQuiz(container) {
    if (!container) return;

    const answeredCount = state.order.filter((id) => !!state.answers[id]).length;
    const unseenRemaining = Math.max(0, QUESTIONS.length - history.seenIds.length);
    const totals = computeTotals();

    let summaryHtml = "";
    if (state.submitted) {
      const pass = totals.grade10 >= 5;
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
                <td>
                  <strong>${totals.correct}</strong> buenas (+1) ·
                  <strong>${totals.wrong}</strong> malas (-1/3) ·
                  <strong>${totals.blank}</strong> en blanco (0)
                </td>
              </tr>
              <tr>
                <th>Cálculo y puntos</th>
                <td>
                  <code>${totals.correct} × 1 − ${totals.wrong} × 1/3</code> =
                  <strong>${formatComma(totals.clampedScore)} / ${formatComma(state.order.length)}</strong>${totals.rawScore < 0 ? ` <small>(bruta: ${formatComma(totals.rawScore)})</small>` : ""}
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
                ? `Quedan <strong>${unseenRemaining}</strong> preguntas nuevas sin ver en el banco de ${QUESTIONS.length}.`
                : `Has completado las ${QUESTIONS.length} preguntas del banco: el siguiente intento iniciará una nueva rotación aleatoria.`}
            </span>
            <div class="moodle-toolbar">
              <button type="button" class="moodle-btn moodle-btn-primary" data-action="new-exam">
                Cargar otras 30 preguntas nuevas
              </button>
              <button type="button" class="moodle-btn" data-action="retry-same">
                Repetir estas mismas 30
              </button>
            </div>
          </div>
        </div>
      `;
    }

    const navTilesHtml = state.order.map((qId, idx) => {
      const q = getQuestionById(qId);
      const revealed = isQuestionRevealed(qId);
      const chosen = state.answers[qId];
      const flagged = !!state.flagged[qId];
      let cls = "moodle-nav-btn";
      let icon = "";

      if (flagged) cls += " is-flagged";
      if (revealed && (state.submitted || state.checked[qId] || chosen)) {
        const r = evaluateQuestion(q);
        if (r.status === "correct") { cls += " is-correct"; icon = "✓"; }
        else if (r.status === "wrong") { cls += " is-wrong"; icon = "✗"; }
        else { cls += " is-blank"; icon = "–"; }
      } else if (chosen) {
        cls += " is-answered";
      }

      return `
        <button type="button" class="${cls}" data-action="jump" data-qid="${qId}" title="Ir a la pregunta ${idx + 1} (Banco #${qId})">
          <span class="mn-num">${idx + 1}</span>
          <span class="mn-bar">${icon}</span>
        </button>
      `;
    }).join("");

    const questionsHtml = state.order
      .map((qId, idx) => renderQuestionCard(getQuestionById(qId), idx + 1))
      .join("");

    container.innerHTML = `
      <div class="moodle-header">
        <div class="moodle-header-top">
          <span class="moodle-badge">Formato Moodle · Intento #${state.attempt} · ${state.order.length} de ${QUESTIONS.length} preguntas</span>
          <span class="moodle-rules">Buenas: +1 · Malas: −1/3 (−0,33) · En blanco: 0</span>
        </div>
        <h2 class="moodle-title">Repaso tipo test · RA3: Hibernate 7 y JPA 3.2</h2>
        <p class="moodle-desc">
          Banco rotativo de <strong>${QUESTIONS.length} preguntas únicas</strong> sobre las 15 prácticas (P1 a P5). Al entregar tu intento verás la corrección completa y podrás actualizar al instante con <strong>otras 30 preguntas distintas</strong> sin repetir hasta completar todo el banco.
        </p>
        <div class="moodle-toolbar">
          ${state.submitted
            ? `<button type="button" class="moodle-btn moodle-btn-primary" data-action="new-exam">Cargar otras 30 preguntas nuevas</button>`
            : `<button type="button" class="moodle-btn moodle-btn-primary" data-action="submit">Terminar intento y corregir</button>`
          }
          <button type="button" class="moodle-btn ${state.reviewMode ? "moodle-btn-active" : ""}" data-action="toggle-review">
            ${state.reviewMode ? "Ocultar soluciones (Modo examen)" : "Modo Revisión (Ver soluciones)"}
          </button>
          <button type="button" class="moodle-btn" data-action="new-exam">
            Cambiar a otras 30 preguntas
          </button>
          <button type="button" class="moodle-btn" data-action="retry-same">
            Reiniciar intento actual
          </button>
        </div>
        ${summaryHtml}
      </div>

      <div class="moodle-nav">
        <div class="moodle-nav-head">
          <span class="moodle-nav-title">Navegación por el cuestionario</span>
          <span class="moodle-nav-progress">Respondidas: ${answeredCount} / ${state.order.length} · Pendientes en banco: ${unseenRemaining}</span>
        </div>
        <div class="moodle-nav-grid">${navTilesHtml}</div>
      </div>

      <div class="moodle-questions">
        ${questionsHtml}
      </div>

      <div class="moodle-footer">
        <span class="moodle-nav-progress">Progreso actual: ${answeredCount} de ${state.order.length} preguntas respondidas</span>
        <div class="moodle-toolbar">
          ${state.submitted
            ? `<button type="button" class="moodle-btn moodle-btn-primary" data-action="new-exam">Cargar otras 30 preguntas nuevas</button>`
            : `<button type="button" class="moodle-btn moodle-btn-primary" data-action="submit">Terminar intento y corregir</button>`
          }
          <button type="button" class="moodle-btn" data-action="retry-same">
            Reiniciar intento actual
          </button>
        </div>
      </div>
    `;
  }

  function bindEvents(container) {
    if (container.dataset.mqBound === "1") return;
    container.dataset.mqBound = "1";

    container.addEventListener("change", (e) => {
      const radio = e.target.closest('input[type="radio"]');
      if (!radio || !radio.name.startsWith("mq_")) return;
      const qId = Number(radio.name.slice(3));
      if (state.submitted || state.checked[qId]) return;
      state.answers[qId] = radio.value;
      renderQuiz(container);
    });

    container.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.dataset.action;
      const qId = btn.dataset.qid ? Number(btn.dataset.qid) : null;

      if (action === "jump" && qId) {
        const el = container.querySelector(`#moodle-q-${qId}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      if (action === "flag" && qId) {
        state.flagged[qId] = !state.flagged[qId];
        renderQuiz(container);
        return;
      }

      if (action === "clear" && qId) {
        if (state.submitted || state.checked[qId]) return;
        delete state.answers[qId];
        renderQuiz(container);
        return;
      }

      if (action === "check-one" && qId) {
        state.checked[qId] = true;
        renderQuiz(container);
        const el = container.querySelector(`#moodle-q-${qId}`);
        if (el) el.scrollIntoView({ behavior: "nearest", block: "nearest" });
        return;
      }

      if (action === "submit") {
        state.submitted = true;
        renderQuiz(container);
        const sum = container.querySelector("#moodle-summary-box");
        if (sum) sum.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      if (action === "toggle-review") {
        state.reviewMode = !state.reviewMode;
        renderQuiz(container);
        return;
      }

      if (action === "new-exam") {
        startNewExam();
        renderQuiz(container);
        container.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      if (action === "retry-same") {
        retrySameExam();
        renderQuiz(container);
        container.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  window.initQuiz = function initAdUt4Quiz() {
    const container = document.getElementById("quiz-container");
    if (!container) return;
    bindEvents(container);
    renderQuiz(container);
  };
})();
