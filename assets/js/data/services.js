/*
 * Servicios de SDP.
 * Cada categoría alimenta servicios.html y servicio.html?c=<id>.
 * Los textos son bilingües: { es: '...', en: '...' }.
 * Para agregar un servicio, añade un item al arreglo "items" de su categoría.
 */
window.SDP_SERVICES = [
  {
    id: 'aplicaciones',
    icon: 'app',
    faqCategory: 'aplicaciones',
    title: { es: 'Diseño y desarrollo de aplicaciones', en: 'Application design and development' },
    summary: {
      es: 'Acompañamiento desde la idea hasta una aplicación en funcionamiento, con una arquitectura pensada para crecer.',
      en: 'Support from the idea to a working application, with an architecture designed to grow.'
    },
    lead: {
      es: 'Convertimos procesos y necesidades de negocio en aplicaciones claras, sólidas y preparadas para evolucionar.',
      en: 'We turn business processes and needs into clear, solid applications that are ready to evolve.'
    },
    needs: [
      { es: 'Procesos manuales o planillas que consumen tiempo y generan errores.', en: 'Manual processes or spreadsheets that take time and create errors.' },
      { es: 'Sistemas antiguos difíciles de mantener o de integrar con otras herramientas.', en: 'Legacy systems that are hard to maintain or to integrate with other tools.' },
      { es: 'Información dispersa entre áreas que necesita centralizarse.', en: 'Information spread across areas that needs to be centralized.' },
      { es: 'Una herramienta a la medida que el software de mercado no cubre.', en: 'A custom tool that off-the-shelf software does not cover.' }
    ],
    benefits: [
      { es: 'Procesos más ágiles y ordenados.', en: 'Faster, more organized processes.' },
      { es: 'Información centralizada y consistente.', en: 'Centralized and consistent information.' },
      { es: 'Base técnica preparada para crecer sin reescribir todo.', en: 'A technical base ready to grow without rewriting everything.' },
      { es: 'Menos dependencia de soluciones antiguas.', en: 'Less dependence on outdated solutions.' }
    ],
    features: [
      { es: 'Arquitectura por capas: presentación, lógica de negocio y datos.', en: 'Layered architecture: presentation, business logic and data.' },
      { es: 'Desarrollo con .NET y C#.', en: 'Development with .NET and C#.' },
      { es: 'Acceso a datos con SQL Server o MySQL.', en: 'Data access with SQL Server or MySQL.' },
      { es: 'Código organizado para facilitar el mantenimiento.', en: 'Code organized to make maintenance easier.' }
    ],
    process: [
      { title: { es: 'Análisis', en: 'Analysis' }, text: { es: 'Entendemos el proceso actual, los usuarios y las bases de datos existentes.', en: 'We understand the current process, users and existing databases.' } },
      { title: { es: 'Diseño', en: 'Design' }, text: { es: 'Definimos flujos, pantallas y la arquitectura de software.', en: 'We define flows, screens and the software architecture.' } },
      { title: { es: 'Desarrollo', en: 'Development' }, text: { es: 'Construimos la solución por entregas que puedes revisar.', en: 'We build the solution in deliveries you can review.' } },
      { title: { es: 'Pruebas y puesta en marcha', en: 'Testing and launch' }, text: { es: 'Validamos el funcionamiento y acompañamos la implantación.', en: 'We validate the functionality and support the rollout.' } }
    ],
    items: [
      { id: 'app-diseno', name: { es: 'Apoyo en diseño de aplicaciones', en: 'Application design support' }, desc: { es: 'Pantallas, flujos de usuario y prototipos para validar la idea antes de programar.', en: 'Screens, user flows and prototypes to validate the idea before coding.' } },
      { id: 'app-arquitectura', name: { es: 'Diseño de arquitectura de software', en: 'Software architecture design' }, desc: { es: 'Estructura por capas y componentes para que la aplicación crezca sin reescribirse.', en: 'Layered structure and components so the application can grow without a rewrite.' } },
      { id: 'app-desarrollo', name: { es: 'Desarrollo de soluciones a la medida', en: 'Custom solution development' }, desc: { es: 'Aplicaciones web o de escritorio diseñadas según los procesos de tu empresa.', en: 'Web or desktop applications designed around your company processes.' } },
      { id: 'app-modernizacion', name: { es: 'Modernización de aplicaciones existentes', en: 'Modernization of existing applications' }, desc: { es: 'Migración de sistemas heredados a plataformas actuales, conservando la lógica de negocio.', en: 'Migration of legacy systems to current platforms, keeping the business logic.' } },
      { id: 'app-integracion', name: { es: 'Integración de sistemas', en: 'Systems integration' }, desc: { es: 'Conexión entre aplicaciones, bases de datos y servicios para que la información fluya.', en: 'Connections between applications, databases and services so information flows.' } },
      { id: 'app-mantenimiento', name: { es: 'Optimización y mantenimiento', en: 'Optimization and maintenance' }, desc: { es: 'Mejora de rendimiento, corrección de errores y soporte de soluciones en operación.', en: 'Performance improvements, bug fixes and support for solutions in operation.' } }
    ]
  },
  {
    id: 'web',
    icon: 'web',
    faqCategory: 'web',
    title: { es: 'Desarrollo web', en: 'Web development' },
    summary: {
      es: 'Páginas y tiendas en línea diseñadas para comunicar tu marca y convertir visitas en contactos.',
      en: 'Websites and online stores designed to communicate your brand and turn visits into contacts.'
    },
    lead: {
      es: 'Presencia digital con identidad propia, pensada para verse bien en cualquier dispositivo y facilitar el contacto.',
      en: 'A digital presence with its own identity, designed to look good on any device and make contact easy.'
    },
    needs: [
      { es: 'Una presencia en línea poco clara o desactualizada.', en: 'An unclear or outdated online presence.' },
      { es: 'Una campaña que necesita una página dedicada.', en: 'A campaign that needs its own dedicated page.' },
      { es: 'Productos o servicios que deben mostrarse en línea.', en: 'Products or services that must be shown online.' },
      { es: 'Contactos que se pierden entre distintos canales.', en: 'Leads that get lost across different channels.' }
    ],
    benefits: [
      { es: 'Imagen profesional y coherente con tu marca.', en: 'A professional image consistent with your brand.' },
      { es: 'Buena experiencia en celular, tableta y escritorio.', en: 'A good experience on phone, tablet and desktop.' },
      { es: 'Más facilidad para que te contacten.', en: 'Easier for people to contact you.' },
      { es: 'Estructura preparada para buenas prácticas de SEO.', en: 'Structure ready for SEO best practices.' }
    ],
    features: [
      { es: 'Diseño responsive para todos los dispositivos.', en: 'Responsive design for every device.' },
      { es: 'HTML semántico y buenas prácticas de SEO.', en: 'Semantic HTML and SEO best practices.' },
      { es: 'Imágenes optimizadas y carga eficiente.', en: 'Optimized images and efficient loading.' },
      { es: 'Integración con WhatsApp, correo y redes sociales.', en: 'Integration with WhatsApp, email and social networks.' }
    ],
    process: [
      { title: { es: 'Briefing', en: 'Briefing' }, text: { es: 'Conversamos sobre objetivos, público y contenidos.', en: 'We talk about goals, audience and content.' } },
      { title: { es: 'Diseño', en: 'Design' }, text: { es: 'Creamos la propuesta visual y la estructura de navegación.', en: 'We create the visual proposal and the navigation structure.' } },
      { title: { es: 'Desarrollo', en: 'Development' }, text: { es: 'Construimos el sitio con HTML, CSS y JavaScript optimizados.', en: 'We build the site with optimized HTML, CSS and JavaScript.' } },
      { title: { es: 'Revisión y publicación', en: 'Review and launch' }, text: { es: 'Revisamos en distintos dispositivos y preparamos la publicación.', en: 'We review it on different devices and prepare the launch.' } }
    ],
    items: [
      { id: 'web-landing', name: { es: 'Landing pages', en: 'Landing pages' }, desc: { es: 'Páginas enfocadas en una oferta o campaña, con un llamado a la acción claro.', en: 'Pages focused on one offer or campaign, with a clear call to action.' } },
      { id: 'web-corporativa', name: { es: 'Páginas web corporativas', en: 'Corporate websites' }, desc: { es: 'Presencia institucional con servicios, información de la empresa y contacto.', en: 'Institutional presence with services, company information and contact.' } },
      { id: 'web-tienda', name: { es: 'Tiendas virtuales', en: 'Online stores' }, desc: { es: 'Catálogos y tiendas adaptados a tu modelo comercial.', en: 'Catalogs and stores adapted to your business model.' } },
      { id: 'web-personalizado', name: { es: 'Sitios web personalizados', en: 'Custom websites' }, desc: { es: 'Diseños propios, sin plantillas genéricas, adaptados a tu identidad.', en: 'Original designs, not generic templates, adapted to your identity.' } }
    ]
  }
];

/* Pasos generales del proceso de trabajo (página de inicio). */
window.SDP_PROCESS = [
  { title: { es: 'Conversamos', en: 'We talk' }, text: { es: 'Entendemos tu necesidad, tus objetivos y tu público.', en: 'We understand your need, goals and audience.' } },
  { title: { es: 'Proponemos', en: 'We propose' }, text: { es: 'Definimos alcance, estructura y una cotización clara.', en: 'We define scope, structure and a clear quote.' } },
  { title: { es: 'Construimos', en: 'We build' }, text: { es: 'Diseñamos y desarrollamos por entregas que puedes revisar.', en: 'We design and develop in deliveries you can review.' } },
  { title: { es: 'Publicamos y acompañamos', en: 'We launch and support' }, text: { es: 'Preparamos la puesta en marcha y seguimos cerca después.', en: 'We prepare the launch and stay close afterwards.' } }
];
