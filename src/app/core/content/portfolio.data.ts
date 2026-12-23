import { PortfolioContent } from '../models/portfolio';

/**
 * Contenido del portafolio. Fuentes: CV (nov 2026), constancia de prácticas, documentación
 * de BUSKA, certificados en PDF y los README de los repositorios públicos de GitHub. La trazabilidad de cada dato está en un documento de trabajo local, fuera del repositorio.
 *
 * Para añadir un proyecto: agrega un objeto a `projects`. No hace falta tocar componentes.
 * Reglas: nada de DNI, teléfono ni dirección; ningún enlace que no exista.
 */
export const PORTFOLIO_CONTENT: PortfolioContent = {
  profile: {
    fullName: 'Mauro Alberto Contreras San Miguel',
    displayName: 'Mauro Contreras',
    role: 'Desarrollador de Software Junior · Python · C# (.NET) · Angular · IA aplicada',
    location: 'Lima, Perú',
    headline:
      'Desarrollo aplicaciones web con Python, C# y Angular.',
    summary: [
      'Soy estudiante de últimos ciclos de Ingeniería de Sistemas Computacionales en la Universidad Privada del Norte (UPN). Durante un intercambio académico en la Universidade do Estado do Rio de Janeiro (UERJ) aprobé Ingeniería de Software con 10/10.',
      'Desarrollo backend con Python (FastAPI) y C# (ASP.NET Core) sobre bases de datos SQL, frontend con Angular y TypeScript, e IA aplicada: RAG con embeddings, LLM (Gemini) y automatización con n8n. Escribo pruebas automatizadas, uso Git y CI/CD, y documento lo que construyo.',
      'Antes de mis proyectos personales hice 320 horas de prácticas desarrollando el módulo de comprador de una plataforma web de comercio exterior.',
    ],
    lookingFor:
      'Busco prácticas preprofesionales o un primer puesto como desarrollador junior, presencial en Lima o remoto.',
    highlights: [
      '320 h de prácticas en desarrollo web',
      'Intercambio en la UERJ (Brasil)',
      '2.° puesto en la Feria de Proyectos UPN 2025-1',
    ],
    email: 'mauroalberto080405@gmail.com',
    links: [
      { kind: 'github', label: 'GitHub', url: 'https://github.com/mauroalberto080405-create' },
      {
        kind: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/mauro-alberto-contreras-san-miguel-297164343',
      },
    ],
    cv: {
      url: 'cv/CV_Mauro_Contreras_San_Miguel.pdf',
      fileName: 'CV_Mauro_Contreras_San_Miguel.pdf',
    },
  },

  projects: [
    {
      id: 'manualia',
      name: 'ManualIA',
      summary:
        'Convierte notas o un audio en un manual de procesos, y un chat responde citando de qué manual salió la respuesta.',
      featured: true,
      tone: '#5b4fe0',
      screenshots: [
        { src: 'proyectos/manualia-chat.webp', width: 1200, height: 750, alt: 'Chat de ManualIA: alguien pregunta cómo anular una venta y la respuesta cita el manual del que sale.' },
        { src: 'proyectos/manualia-manual.webp', width: 1200, height: 960, alt: 'Manual publicado en ManualIA, con alcance, responsables y pasos numerados.' },
        { src: 'proyectos/manualia-audio.webp', width: 1200, height: 750, alt: 'Pantalla de ManualIA para crear un manual a partir de un audio.' },
      ],
      context: 'Proyecto personal · full stack',
      category: 'personal',
      status: 'en-desarrollo',
      period: { start: '2026-11' },
      problem:
        'En muchas empresas los procesos viven en la cabeza de una sola persona: documentarlos toma tiempo y, cuando esa persona falta, nadie sabe cómo hacerlos.',
      contribution: [
        'Desarrollé la API en FastAPI: convierte notas o un audio en un manual de procesos (SOP) estructurado con Gemini, que una persona revisa antes de publicar.',
        'Implementé una base de conocimiento con búsqueda semántica (pgvector): el chat responde solo con manuales publicados y cita su fuente.',
        'Hice la autenticación a mano: JWT en cookies HttpOnly con refresh rotativo, verificación por correo, roles y Cloudflare Turnstile.',
        'Publico cada manual en Google Docs y aviso al equipo por correo mediante Google Apps Script.',
      ],
      features: [
        'Manual desde texto o audio, con editor de borradores y pasos reordenables',
        'Chat RAG con citas verificadas',
        'Frontend en Angular 22 con modo oscuro y diseño responsive',
        '106 pruebas de backend (pytest) y 25 de frontend (Vitest) en GitHub Actions',
      ],
      tech: ['Angular 22', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL + pgvector', 'Gemini', 'Google Apps Script', 'Docker'],
      links: [
        { kind: 'demo', label: 'Ver demo', url: 'https://manualia.onrender.com' },
        { kind: 'repo', label: 'Código en GitHub', url: 'https://github.com/mauroalberto080405-create/manualia' },
      ],
      note: 'Datos de ejemplo ficticios. La demo usa el plan gratuito de Render: si nadie la abrió en 15 min, la primera carga tarda cerca de un minuto.',
    },
    {
      id: 'enviaya',
      name: 'EnvíaYa',
      summary:
        'Un courier registra y reparte sus envíos, y el cliente rastrea su paquete con un código.',
      featured: true,
      tone: '#e8741a',
      screenshots: [
        { src: 'proyectos/enviaya-panel.webp', width: 1280, height: 800, alt: 'Panel de EnvíaYa con los envíos del día, un gráfico por día y otro por estado.' },
        { src: 'proyectos/enviaya-rastreo.webp', width: 1280, height: 800, alt: 'Rastreo público de un envío entregado, con su línea de tiempo.' },
        { src: 'proyectos/enviaya-movil.webp', width: 440, height: 952, alt: 'Vista móvil del repartidor con sus entregas pendientes.' },
      ],
      context: 'Proyecto personal · full stack .NET',
      category: 'personal',
      status: 'terminado',
      period: { start: '2026-12' },
      problem:
        'Una empresa de courier necesita registrar envíos, calcular su costo, asignarlos a repartidores y que el cliente pueda rastrear su paquete sin llamar a nadie.',
      contribution: [
        'Desarrollé el sistema web en ASP.NET Core MVC con una arquitectura en capas: las reglas de negocio (costo, máquina de estados, código del envío) viven en un proyecto Core sin dependencias de infraestructura.',
        'Implementé roles con ASP.NET Core Identity (Admin, Operador, Repartidor) y autorización por recurso en el servidor: un repartidor solo ve y modifica sus envíos.',
        'Construí el rastreo público (web y API JSON) que nunca expone datos personales, con límite de consultas por IP.',
        'Generé la guía de envío en PDF con código QR y avisos por correo en una cola en segundo plano.',
        'Escribí 163 pruebas con xUnit (reglas, servicios e integración HTTP) y desplegué con Docker y GitHub Actions.',
      ],
      features: [
        'Rastreo público con línea de tiempo, en claro y oscuro',
        'Gestión de envíos con costo calculado en vivo, filtros y exportación a CSV',
        'Vista móvil del repartidor y dashboard con gráficos (Chart.js)',
        'Historial auditable de cada cambio de estado',
      ],
      tech: ['C#', 'ASP.NET Core MVC', '.NET 10', 'Entity Framework Core', 'SQL Server', 'Identity', 'xUnit', 'Docker'],
      links: [
        { kind: 'demo', label: 'Ver demo', url: 'https://enviaya.runasp.net' },
        { kind: 'repo', label: 'Código en GitHub', url: 'https://github.com/mauroalberto080405-create/enviaya' },
      ],
      note: 'Courier ficticio con datos de ejemplo. Prueba el rastreo con el código EY-2026-000001. La demo usa un plan gratuito: la primera visita puede tardar unos segundos.',
    },
    {
      id: 'intranet',
      name: 'Mini Intranet',
      summary:
        'Los empleados reportan problemas internos y el área de TI los asigna, comenta y resuelve.',
      featured: true,
      tone: '#0b57b8',
      screenshots: [
        { src: 'proyectos/intranet-lista.webp', width: 981, height: 613, alt: 'Lista de incidencias con filtros por estado, prioridad y responsable.' },
        { src: 'proyectos/intranet-detalle.webp', width: 995, height: 622, alt: 'Detalle de una incidencia en proceso, con sus comentarios y su responsable.' },
        { src: 'proyectos/intranet-panel.webp', width: 995, height: 622, alt: 'Panel de TI con el total de incidencias por estado y prioridad.' },
      ],
      context: 'Proyecto personal · full stack',
      category: 'personal',
      status: 'terminado',
      period: { start: '2026-12', end: '2026-12' },
      problem:
        'Cuando algo falla en una oficina, el aviso se pierde entre mensajes y nadie sabe quién lo está atendiendo ni en qué estado va.',
      contribution: [
        'Desarrollé la API REST con Node.js, Express y TypeScript, separada en rutas, controladores, servicios y repositorios.',
        'Escribí procedimientos almacenados en SQL Server: el cambio de estado valida, actualiza y deja un comentario en una sola transacción.',
        'Protegí la API con JWT, contraseñas con bcrypt y permisos por rol: un empleado solo ve lo que reportó.',
        'Hice la web en Angular 22 con Angular Material, y documenté la API con OpenAPI y Swagger.',
      ],
      features: [
        'Filtros guardados en la URL y paginación',
        'Panel de TI con totales por estado y prioridad',
        '83 pruebas de la API con Jest contra un SQL Server real y 18 de la web con Vitest',
        'Pruebas automáticas en cada cambio con GitHub Actions',
      ],
      tech: ['Node.js', 'Express', 'TypeScript', 'SQL Server', 'Angular 22', 'JWT', 'Jest', 'Docker'],
      links: [
        { kind: 'repo', label: 'Código en GitHub', url: 'https://github.com/mauroalberto080405-create/mini-intranet-incidencias' },
      ],
      note: 'Proyecto de aprendizaje con datos ficticios. Se ejecuta en local; no tiene demo pública.',
    },
    {
      id: 'lector-facturas',
      name: 'Lector de facturas',
      summary:
        'Lee facturas en PDF con IA y revisa que cumplan las reglas de SUNAT antes de guardarlas.',
      featured: false,
      tone: '#1d4ed8',
      screenshots: [
        { src: 'proyectos/lector-facturas.webp', width: 1200, height: 750, alt: 'Lista de facturas del lector: dos observadas por errores y una válida.' },
      ],
      context: 'Proyecto personal · full stack',
      category: 'personal',
      status: 'prototipo',
      period: { start: '2026-11' },
      problem:
        'Registrar facturas de proveedores a mano es lento y propenso a errores: un IGV mal calculado o un RUC mal escrito pasan desapercibidos.',
      contribution: [
        'Desarrollé la API en FastAPI: recibe facturas electrónicas peruanas en PDF, extrae sus datos con un modelo de IA y los guarda en PostgreSQL.',
        'Separé la extracción (IA) de la validación (código): las reglas contables son funciones puras con pruebas, y una factura con errores queda OBSERVADA para revisión humana.',
        'Construí el frontend en Angular con signals, formularios reactivos y un único servicio HTTP tipado.',
        'Escribí pruebas con pytest y Jasmine que no dependen de la IA ni de la base de datos, y se ejecutan en GitHub Actions.',
      ],
      features: [
        'Validaciones SUNAT: dígito verificador del RUC, IGV del 18 %, totales y suma de ítems',
        'Detección de facturas duplicadas (RUC + serie-número)',
        'Listado con filtros por RUC, estado y fechas, y resumen por mes y proveedor',
        'Proveedor de IA intercambiable (Ollama local u OpenAI)',
      ],
      tech: ['Angular 20', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker Compose', 'pytest'],
      links: [
        { kind: 'repo', label: 'Código en GitHub', url: 'https://github.com/mauroalberto080405-create/lector-facturas-ia' },
      ],
      note: 'Demostración local con facturas ficticias: se ejecuta con Docker y Ollama, sin demo pública. No hace OCR de facturas escaneadas.',
    },
    {
      id: 'leadflow',
      name: 'LeadFlow IA',
      summary:
        'Clasifica con IA a los interesados en un terreno, les responde y avisa al vendedor.',
      featured: false,
      tone: '#1f6b45',
      screenshots: [
        { src: 'proyectos/leadflow-panel.webp', width: 979, height: 612, alt: 'Panel de LeadFlow con leads del día, calientes, por contactar y tasa de conversión.' },
        { src: 'proyectos/leadflow-landing.webp', width: 1200, height: 750, alt: 'Landing de un proyecto inmobiliario ficticio, Altos del Valle.' },
      ],
      context: 'Proyecto personal · automatización',
      category: 'personal',
      status: 'prototipo',
      period: { start: '2026-11' },
      problem:
        'Una inmobiliaria pierde clientes cuando tarda en responder: hay que clasificar a cada interesado y avisar rápido al vendedor si está listo para comprar.',
      contribution: [
        'Construí la landing y el panel del equipo en Angular 22, con login por correo o Google y un dashboard de métricas.',
        'Diseñé el flujo en n8n: verifica el captcha, valida los datos, Gemini clasifica el lead y le responde por correo, y si es "caliente" alerta al vendedor por Telegram.',
        'Protegí los datos en PostgreSQL (Supabase) con RLS y un historial de estados registrado por trigger.',
        'Probé el flujo con 7 casos esperados, incluido un intento de prompt injection.',
      ],
      features: [
        'Clasificación con salida JSON validada; si la IA falla, el lead se guarda igual',
        'Dashboard con leads del día, conversión y gráficos (Chart.js)',
        'Acceso al panel solo para miembros aprobados del equipo',
        '46 pruebas con Vitest en GitHub Actions',
      ],
      tech: ['Angular 22', 'TypeScript', 'Supabase', 'n8n', 'Gemini', 'Chart.js', 'Cloudflare Turnstile'],
      links: [
        { kind: 'demo', label: 'Ver demo', url: 'https://mauroalberto080405-create.github.io/leadflow-ia/' },
        { kind: 'repo', label: 'Código en GitHub', url: 'https://github.com/mauroalberto080405-create/leadflow-ia' },
      ],
      note: 'Datos ficticios. La automatización corre en mi equipo, así que en la demo pública el formulario muestra una simulación rotulada y no envía ni guarda datos. WhatsApp y Meta Ads también se simulan.',
    },
    {
      id: 'johari',
      name: 'Johari Shop Beauty',
      summary:
        'Tienda online de maquillaje con carrito, control de stock y pago con tarjeta o Yape.',
      featured: false,
      tone: '#d9658b',
      screenshots: [
        { src: 'proyectos/johari-inicio.webp', width: 1200, height: 750, alt: 'Portada de la tienda Johari con el botón para explorar el catálogo.' },
      ],
      context: 'Proyecto personal · e-commerce',
      category: 'personal',
      status: 'en-desarrollo',
      period: { start: '2026-11' },
      problem:
        'Un emprendimiento peruano de maquillaje y skincare necesitaba vender en línea y administrar su catálogo y stock.',
      contribution: [
        'Desarrollé la tienda con HTML semántico, CSS propio (BEM, mobile-first) y JavaScript con módulos ES, sin frameworks.',
        'Integré Firebase (Authentication y Firestore con reglas de seguridad) y pagos con Culqi mediante Cloud Functions que calculan el monto en el servidor.',
        'Construí un panel para la dueña: productos, variantes, stock, imágenes y pedidos pagados.',
      ],
      features: [
        'Catálogo con búsqueda en tiempo real que ignora tildes y mayúsculas, y filtros por categoría',
        'Carrito que nunca supera el stock y avisa si cambia un precio',
        'Pago con tarjeta o Yape (Culqi) o pedido por WhatsApp',
        'Diálogos accesibles: foco atrapado, cierre con Escape y foco visible',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript (ES modules)', 'Firebase', 'Cloud Functions', 'Culqi', 'node:test'],
      links: [
        { kind: 'demo', label: 'Ver demo', url: 'https://johari-shop-beauty.netlify.app' },
        { kind: 'repo', label: 'Código en GitHub', url: 'https://github.com/mauroalberto080405-create/johari-shop-beauty' },
      ],
    },
    {
      id: 'buska',
      name: 'BUSKA',
      summary:
        'Módulo de comprador de una plataforma de comercio exterior, hecho durante mis prácticas.',
      featured: false,
      screenshots: [],
      context: 'Prácticas en Sigue Tu Norte E.I.R.L.',
      category: 'laboral',
      status: 'terminado',
      period: { start: '2025-01', end: '2025-04' },
      problem:
        'Las microempresas exportadoras peruanas necesitaban una plataforma web de comercio exterior donde los compradores pudieran conocer y adquirir sus productos.',
      contribution: [
        'Diseñé wireframes y mockups en Figma y los convertí en vistas funcionales.',
        'Desarrollé el módulo de comprador de principio a fin.',
        'Elaboré la documentación técnica y de usuario del sistema.',
      ],
      features: [
        'Catálogo con paginación y detalle de producto',
        'Carrito de compras y perfil editable',
        'Formularios de pago con validaciones en el cliente (solo letras, solo números, campos obligatorios, límite de caracteres)',
        'Diseño responsive con media queries y CSS organizado con BEM',
      ],
      tech: ['HTML5', 'CSS3', 'BEM', 'JavaScript (ES6+)', 'Figma', 'Git'],
      links: [],
      note: 'Proyecto de empresa: el código y las capturas no son públicos. Mi participación está respaldada por la constancia de prácticas (320 h).',
    },
    {
      id: 'evotech',
      name: 'EvoTech',
      summary:
        'Programa de escritorio para ventas e inventario, hecho en equipo para la universidad.',
      featured: false,
      screenshots: [],
      context: 'Proyecto académico en equipo · UPN',
      category: 'academico',
      status: 'terminado',
      period: { start: '2026-11', end: '2026-12' },
      problem:
        'Una tienda de equipos tecnológicos necesitaba automatizar la venta en mostrador y el control de inventario.',
      contribution: [
        'Organicé el repositorio: línea base, README, guía de trabajo con Git y plantilla de pull request.',
        'Desarrollé el ingreso de mercadería y el pedido de reposición por proveedor (exportable a Excel), y la edición de proveedores con validación del RUC.',
        'Integré los módulos del equipo en el menú (bitácora de accesos, panel de indicadores) y el cierre de sesión.',
        'Revisé e integré los pull requests del equipo, trabajados en ramas por funcionalidad sobre una rama dev.',
      ],
      features: [
        'Ventas, compras, inventario con kardex, comprobantes y ficha del cliente',
        'Arquitectura en capas (modelos, datos, negocio e interfaz) con inyección de dependencias',
        'Base de datos SQLite de 8 tablas',
        'Versiones etiquetadas por entrega del curso',
      ],
      tech: ['C#', '.NET 8', 'Windows Forms', 'SQLite', 'Git'],
      links: [
        { kind: 'repo', label: 'Código en GitHub', url: 'https://github.com/mauroalberto080405-create/EvoTech' },
      ],
    },
  ],

  skillGroups: [
    {
      name: 'Backend',
      skills: [
        { name: 'Python y FastAPI (APIs REST)', evidence: 'proyecto-propio', projectId: 'manualia', detail: 'Con SQLAlchemy; también en el lector de facturas' },
        { name: 'C# y ASP.NET Core MVC', evidence: 'proyecto-propio', projectId: 'enviaya', detail: 'Razor, Entity Framework Core e Identity' },
        { name: 'Node.js y Express con TypeScript', evidence: 'proyecto-propio', projectId: 'intranet' },
        { name: 'Windows Forms', evidence: 'academica', projectId: 'evotech' },
        { name: 'Java', evidence: 'academica', detail: 'Programación Orientada a Objetos' },
      ],
    },
    {
      name: 'Frontend',
      skills: [
        { name: 'Angular', evidence: 'proyecto-propio', projectId: 'manualia', detail: 'Componentes, signals e inyección de dependencias' },
        { name: 'TypeScript', evidence: 'proyecto-propio', projectId: 'leadflow' },
        { name: 'JavaScript (ES6+)', evidence: 'practicas', projectId: 'buska', detail: 'También en Johari' },
        { name: 'HTML5, CSS3 y diseño responsive', evidence: 'practicas', projectId: 'buska' },
      ],
    },
    {
      name: 'Bases de datos',
      skills: [
        { name: 'SQL', evidence: 'proyecto-propio', projectId: 'intranet', detail: 'JOIN, agregaciones, índices, transacciones y procedimientos almacenados' },
        { name: 'PostgreSQL y pgvector', evidence: 'proyecto-propio', projectId: 'manualia' },
        { name: 'SQL Server y MySQL', evidence: 'proyecto-propio', projectId: 'enviaya', detail: 'MySQL en el curso de Base de Datos' },
        { name: 'Supabase y Firebase', evidence: 'proyecto-propio', projectId: 'leadflow', detail: 'Firebase en Johari' },
      ],
    },
    {
      name: 'IA y automatización',
      skills: [
        { name: 'Gemini: salida JSON, embeddings y RAG', evidence: 'proyecto-propio', projectId: 'manualia' },
        { name: 'Ollama', evidence: 'proyecto-propio', projectId: 'lector-facturas' },
        { name: 'n8n', evidence: 'proyecto-propio', projectId: 'leadflow' },
      ],
    },
    {
      name: 'Pruebas y DevOps',
      skills: [
        { name: 'Pruebas unitarias y de integración', evidence: 'proyecto-propio', projectId: 'enviaya', detail: 'xUnit, pytest, Jest y Vitest' },
        { name: 'Git / GitHub', evidence: 'practicas', projectId: 'buska', detail: 'Ramas por funcionalidad y pull requests' },
        { name: 'GitHub Actions (CI/CD)', evidence: 'proyecto-propio', projectId: 'enviaya' },
        { name: 'Docker', evidence: 'proyecto-propio', projectId: 'enviaya' },
      ],
    },
    {
      name: 'Herramientas',
      skills: [
        { name: 'Figma', evidence: 'practicas', projectId: 'buska' },
        { name: 'Visual Studio Code y Visual Studio', evidence: 'practicas' },
      ],
    },
  ],

  experience: [
    {
      role: 'Practicante de Desarrollo de Software',
      organization: 'Sigue Tu Norte E.I.R.L.',
      period: { start: '2025-01', end: '2025-04' },
      detail:
        'Proyecto BUSKA, plataforma web de comercio exterior para microempresas exportadoras peruanas. 320 horas.',
      projectId: 'buska',
    },
  ],

  education: [
    {
      program: 'Ingeniería de Sistemas Computacionales',
      institution: 'Universidad Privada del Norte (UPN)',
      period: { start: '2022' },
      details: [
        'Cursos: Programación Orientada a Objetos, Base de Datos, Diseño y Arquitectura de Software, Sistemas Inteligentes y Machine Learning, Redes.',
      ],
    },
    {
      program: 'Intercambio académico en Ciência da Computação',
      institution: 'Universidade do Estado do Rio de Janeiro (UERJ), Brasil',
      period: { start: '2026-03', end: '2026-07' },
      details: ['Engenharia de Software: 10/10', 'Inteligência Artificial: 8,1/10', 'Língua Portuguesa I: 8,5/10'],
    },
  ],

  achievements: [
    {
      title: '2.° puesto en la Feria de Proyectos',
      issuer: 'Facultad de Ingeniería, UPN (sede Breña)',
      date: '2025-07',
      detail: 'Carrera de Ingeniería de Sistemas Computacionales, semestre 2025-1.',
    },
  ],

  certifications: [
    { name: 'CCNA: Enterprise Networking, Security, and Automation', issuer: 'Cisco Networking Academy', date: '2026-11', relevance: 'principal' },
    { name: 'CCNA: Switching, Routing & Wireless Essentials', issuer: 'Cisco Networking Academy', date: '2025-11', relevance: 'principal' },
    { name: 'Linux Essentials', issuer: 'Cisco Networking Academy · NDG', date: '2025-07', relevance: 'principal' },
    { name: 'CCNA: Introduction to Networks', issuer: 'Cisco Networking Academy', date: '2025-06', relevance: 'principal' },
    { name: 'AWS Academy Cloud Foundations', issuer: 'AWS Academy', date: '2025-07', hours: 20, relevance: 'principal' },
    { name: 'CLP: Advanced Programming in C', issuer: 'Cisco Networking Academy', date: '2023', relevance: 'principal' },
    { name: 'Introduction to IoT', issuer: 'Cisco Networking Academy', date: '2024-06', relevance: 'complementaria' },
    { name: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', date: '2022-06', relevance: 'complementaria' },
    { name: 'Programa de Ofimática Pro (nivel intermedio)', issuer: 'CERTUS', date: '2025', hours: 147, relevance: 'complementaria' },
  ],

  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Portugués', level: 'Intermedio (viví en Brasil)' },
    { name: 'Inglés', level: 'Básico (Idiomas PUCP, Básico 9)' },
  ],
};
