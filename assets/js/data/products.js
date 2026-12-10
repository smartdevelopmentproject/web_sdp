/*
 * Catálogo de productos (informativo, sin carrito ni pagos).
 * IMPORTANTE: los productos son EJEMPLOS de estructura. Reemplázalos por productos
 * reales cuando estén aprobados. No se muestran precios públicos.
 */
window.SDP_PRODUCTS = [
  {
    id: 'prod-tienda-plantilla',
    category: 'web',
    name: { es: 'Plantilla de tienda virtual', en: 'Online store template' },
    desc: { es: 'Base de catálogo con fichas de producto, filtros y formularios para solicitar información.', en: 'Catalog base with product cards, filters and forms to request information.' },
    features: [
      { es: 'Fichas de producto con imagen y descripción.', en: 'Product cards with image and description.' },
      { es: 'Búsqueda y filtros por categoría.', en: 'Search and category filters.' },
      { es: 'Solicitud de información por WhatsApp o correo.', en: 'Information requests through WhatsApp or email.' }
    ],
    info: { es: 'Se adapta a la marca y al catálogo de cada cliente.', en: 'Adapted to the brand and catalog of each client.' }
  },
  {
    id: 'prod-panel-indicadores',
    category: 'aplicaciones',
    name: { es: 'Panel de indicadores', en: 'Indicator dashboard' },
    desc: { es: 'Visualiza indicadores clave de tu operación para tomar decisiones con datos.', en: 'Shows key indicators of your operation to make data-driven decisions.' },
    features: [
      { es: 'Tarjetas con indicadores principales.', en: 'Cards with main indicators.' },
      { es: 'Gráficos por periodo.', en: 'Charts by period.' },
      { es: 'Acceso según el perfil del usuario.', en: 'Access according to the user profile.' }
    ],
    info: { es: 'Los indicadores se definen junto con el cliente según sus fuentes de datos.', en: 'Indicators are defined with the client according to their data sources.' }
  },
  {
    id: 'prod-conector-integracion',
    category: 'integraciones',
    name: { es: 'Conector de integración', en: 'Integration connector' },
    desc: { es: 'Sincroniza información entre sistemas existentes y nuevas aplicaciones.', en: 'Synchronizes information between existing systems and new applications.' },
    features: [
      { es: 'Sincronización programada.', en: 'Scheduled synchronization.' },
      { es: 'Registro de errores para su revisión.', en: 'Error log for review.' },
      { es: 'Compatible con SQL Server y MySQL.', en: 'Compatible with SQL Server and MySQL.' }
    ],
    info: { es: 'Requiere revisar previamente los sistemas que se van a conectar.', en: 'The systems to be connected must be reviewed beforehand.' }
  },
  {
    id: 'prod-landing-express',
    category: 'web',
    name: { es: 'Landing page express', en: 'Express landing page' },
    desc: { es: 'Página de campaña lista para personalizar con tu oferta, imágenes y llamado a la acción.', en: 'Campaign page ready to customize with your offer, images and call to action.' },
    features: [
      { es: 'Diseño responsive.', en: 'Responsive design.' },
      { es: 'Formulario de contacto.', en: 'Contact form.' },
      { es: 'Botón de WhatsApp integrado.', en: 'Built-in WhatsApp button.' }
    ],
    info: { es: 'Ideal para campañas puntuales o lanzamientos.', en: 'Ideal for specific campaigns or launches.' }
  }
];
