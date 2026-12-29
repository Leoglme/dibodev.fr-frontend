import type { DibodevPricingPageContent } from '~/core/types/DibodevPricingPage'
import { NBSP } from '~/core/constants/typography'

// Every amount is copied from the page that publishes it (see `PRICING_PAGE_LINE_SOURCES`), read again on 29 December 2026.
// The barometer medians are the ones written in `public/llms.txt`.
export const PRICING_PAGE_ES: DibodevPricingPageContent = {
  numberLocale: 'es-ES',
  meta: {
    title: 'Tarifas 2027 de un desarrollador freelance: web, software, IA',
    description: `Todos los precios de Léo Guillaume (Dibodev) a 29 de diciembre de 2026: de 90${NBSP}€ por un correo en Gmail a 15.000${NBSP}€ por un software a medida. Presupuesto gratis.`,
    serviceName:
      'Creación de páginas web, software a medida y automatizaciones con IA, actualizaciones y recuperación de proyectos',
  },
  breadcrumbLabel: 'Tarifas',
  shareImage: {
    titleLines: ['Tarifas 2027', 'web, software, IA'],
    highlight: 'Tarifas 2027',
    subtitle: 'Precios cerrados, anunciados antes de empezar',
    badge: 'Presupuesto gratis',
    alt: 'Tarifas 2027 de Léo Guillaume, desarrollador freelance: páginas web, software, IA e intervenciones, a precio cerrado',
  },
  hero: {
    titlePart1: 'Tarifas 2027 de un desarrollador freelance: ',
    titleHighlight1: 'web, software, IA',
    titlePart2: ' e intervenciones',
    description: `Soy Léo Guillaume, desarrollador freelance en Saint-Erblon, cerca de Rennes (Francia): trabajo a distancia, a precio cerrado, y el precio se anuncia antes de empezar. Los precios de Dibodev van de 90${NBSP}€, precio de partida para configurar una dirección profesional en Gmail, a 15.000${NBSP}€, la parte alta del rango de un software de gestión a medida. En Dibodev, la primera conversación y el presupuesto son gratuitos, y los precios no incluyen el IVA (20${NBSP}% en Francia).`,
    ctaText: 'Pedir un presupuesto gratis',
    secondaryCtaText: 'Ver todos los precios',
    reassurances: ['Precio anunciado antes de empezar', 'Primera conversación y presupuesto gratis', 'A distancia'],
  },
  prices: {
    eyebrow: 'Todos los precios',
    title: 'Los precios de Dibodev, familia por familia',
    intro:
      'Esta página reúne los precios que ya aparecen en las páginas de este sitio. Cada línea enlaza con la página que detalla la oferta.',
    updatedOnTemplate: 'Precios comprobados el {date}.',
    nameColumnLabel: 'Servicio',
    coverageColumnLabel: 'Lo que cubre el precio',
    priceColumnLabel: 'Precio',
    families: [
      {
        anchorId: 'website-work',
        title: 'Intervenciones en una web existente',
        intro: `En Dibodev, una actualización de PHP, de WordPress o de Joomla cuesta 190${NBSP}€ para una web sencilla y 390${NBSP}€ para una web más cargada, igual que la aceleración de una web lenta. El diagnóstico es gratuito, en 24${NBSP}h.`,
        lines: [
          {
            id: 'phpShowcaseWebsite',
            name: 'Actualización de PHP y de WordPress, web corporativa',
            coverage:
              'Copia de seguridad fuera del servidor, prueba en una copia, cambio de versión de PHP en el alojamiento, actualización de WordPress, del tema y de los plugins, informe escrito.',
            price: `190${NBSP}€ sin IVA (228${NBSP}€ con IVA)`,
            priceCondition: 'Precio fijo, tras un diagnóstico gratuito.',
            linkLabel: 'La oferta de actualización de PHP',
          },
          {
            id: 'phpOnlineShop',
            name: 'Actualización de PHP, tienda o web cargada',
            coverage:
              'El paquete de web corporativa, más los plugins numerosos, los módulos de pago y de envío, y la prueba de un pedido y de los formularios.',
            price: `390${NBSP}€ sin IVA (468${NBSP}€ con IVA)`,
            priceCondition: 'Precio fijo, tras un diagnóstico gratuito.',
            linkLabel: 'La oferta de actualización de PHP',
          },
          {
            id: 'phpBusinessSoftware',
            name: 'Actualización de PHP, software de gestión o intranet',
            coverage:
              'Auditoría del código y de las dependencias, subida de versión de PHP y del framework, pruebas en una copia, puesta en producción acompañada.',
            price: `Desde 690${NBSP}€ sin IVA`,
            priceCondition: 'Con presupuesto, tras una conversación.',
            linkLabel: 'La oferta de actualización de PHP',
          },
          {
            id: 'joomlaSimpleUpgrade',
            name: 'Paso a Joomla 6, actualización sencilla',
            coverage:
              'Una web Joomla 4 o 5 cuya plantilla y extensiones siguen a Joomla 6: copia de seguridad, prueba en una copia, PHP 8.3 y luego Joomla 6, páginas y formularios comprobados, informe escrito.',
            price: `190${NBSP}€ sin IVA (228${NBSP}€ con IVA)`,
            priceCondition: 'Precio fijo, tras un diagnóstico gratuito.',
            linkLabel: 'La oferta Joomla',
          },
          {
            id: 'joomlaCustomUpgrade',
            name: 'Paso a Joomla 6, plantilla o extensiones por rehacer',
            coverage:
              'El paquete básico, más la adaptación de una plantilla hecha a medida, la sustitución de las extensiones que bloquean o la puesta en orden tras una vulnerabilidad conocida.',
            price: `390${NBSP}€ sin IVA (468${NBSP}€ con IVA)`,
            priceCondition: 'Joomla 3: precio anunciado tras el diagnóstico gratuito.',
            linkLabel: 'La oferta Joomla',
          },
          {
            id: 'speedUpShowcaseWebsite',
            name: 'Aceleración de una web lenta, web corporativa',
            coverage:
              'Medición en el móvil antes y después con PageSpeed Insights, imágenes comprimidas, caché, plugins pesados retirados o sustituidos, copia de la web antes de nada, informe escrito.',
            price: `190${NBSP}€ sin IVA (228${NBSP}€ con IVA)`,
            priceCondition:
              'Precio fijo, tras un diagnóstico gratuito. La actualización de PHP, si hace falta, tiene su propio precio.',
            linkLabel: 'La oferta de aceleración',
          },
          {
            id: 'speedUpOnlineShop',
            name: 'Aceleración de una web lenta, tienda o web cargada',
            coverage:
              'El paquete de web corporativa, más los plugins numerosos y un pedido de prueba: el carrito y el pago siguen funcionando con la caché.',
            price: `390${NBSP}€ sin IVA (468${NBSP}€ con IVA)`,
            priceCondition:
              'Precio fijo, tras un diagnóstico gratuito. La actualización de PHP, si hace falta, tiene su propio precio.',
            linkLabel: 'La oferta de aceleración',
          },
          {
            id: 'gmailForwarding',
            name: 'Dirección profesional en Gmail, con un reenvío',
            coverage:
              'Gmail sigue siendo gratuito: reenvío creado en el alojamiento, pruebas de envío y de recepción, control de los registros SPF, DKIM y DMARC, informe escrito.',
            price: `Desde 90${NBSP}€ sin IVA (108${NBSP}€ con IVA)`,
            priceCondition:
              'Precio de partida para una dirección; el precio definitivo se anuncia tras el diagnóstico gratuito.',
            linkLabel: 'La oferta de dirección profesional',
          },
          {
            id: 'gmailWorkspace',
            name: 'Dirección profesional en Gmail, con Google Workspace',
            coverage:
              'Gmail pasa a ser profesional: nombre de dominio validado, direcciones creadas de nuevo, recepción pasada a Google, envíos autenticados y probados.',
            price: `Desde 190${NBSP}€ sin IVA (228${NBSP}€ con IVA)`,
            priceCondition: 'La suscripción de Google Workspace se paga aparte, a Google.',
            linkLabel: 'La oferta de dirección profesional',
          },
          {
            id: 'emailAuthenticationSetup',
            name: 'Correos en spam: configuración de SPF, DKIM y DMARC',
            coverage:
              'Apunto todo lo que envía en tu nombre: un solo SPF, DKIM activado en cada programa, DMARC, correos de prueba e informe escrito.',
            price: `90${NBSP}€ sin IVA (108${NBSP}€ con IVA)`,
            priceCondition: 'Precio fijo, tras una primera opinión gratuita.',
            linkLabel: 'La oferta de correos en spam',
          },
          {
            id: 'websiteRepair',
            name: 'Web caída: reparación a distancia',
            coverage:
              'Error crítico de WordPress, página en blanco, error 500: copia de la web fuera del servidor, búsqueda de la causa, corrección e informe escrito.',
            price: `Desde 190${NBSP}€ sin IVA (228${NBSP}€ con IVA)`,
            priceCondition:
              'El precio exacto está escrito en un presupuesto tras el diagnóstico gratuito: depende de la causa.',
            linkLabel: 'La oferta de reparación',
          },
          {
            id: 'hackedWordpress',
            name: 'Web WordPress hackeada',
            coverage:
              'Limpieza y puesta en seguridad tras un hackeo: plugins, cuentas, archivos, copias de seguridad. Primero te digo lo que veo.',
            price: 'Con presupuesto',
            priceCondition: 'Tras un diagnóstico gratuito.',
            linkLabel: 'La oferta de limpieza de WordPress hackeado',
          },
        ],
      },
      {
        anchorId: 'websites',
        title: 'Páginas web',
        intro: `En Dibodev, una web sobre plantilla cuesta 290${NBSP}€ una sola vez, y una web corporativa a medida empieza en 1.500${NBSP}€.`,
        lines: [
          {
            id: 'templateWebsite',
            name: 'Web sobre plantilla, por oficio',
            coverage:
              'Una web hecha a partir de una plantilla pensada para un oficio, con tus textos, tus fotos y tus datos de contacto. Nombre de dominio y alojamiento incluidos.',
            price: `290${NBSP}€ sin IVA (348${NBSP}€ con IVA)`,
            priceCondition: 'Se paga una sola vez, sin mantenimiento mensual.',
            linkLabel: 'Las webs por oficio',
          },
          {
            id: 'customWebsite',
            name: 'Web corporativa a medida',
            coverage:
              'Una web de unas pocas páginas, rápida y bien posicionada, que actualizas tú mismo. El código es tuyo.',
            price: `Desde 1.500${NBSP}€ sin IVA`,
            priceCondition: 'A precio cerrado, en un presupuesto gratuito.',
            linkLabel: 'La oferta de webs y aplicaciones',
          },
        ],
      },
      {
        anchorId: 'software',
        title: 'Aplicaciones y software',
        intro: `En Dibodev, un software de gestión a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de las pymes, y una aplicación móvil empieza en 3.500${NBSP}€.`,
        lines: [
          {
            id: 'mobileApp',
            name: 'Aplicación móvil',
            coverage: 'Una app iOS y Android para tus equipos sobre el terreno o para tus clientes.',
            price: `Desde 3.500${NBSP}€ sin IVA`,
            priceCondition: 'A precio cerrado, en un presupuesto gratuito.',
            linkLabel: 'La oferta de aplicación móvil',
          },
          {
            id: 'businessSoftware',
            name: 'Aplicación de gestión, software a medida',
            coverage:
              'Planificación, stock, presupuestos y facturas, control horario, reservas en línea: una herramienta que sustituye a los archivos Excel.',
            price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
            priceCondition: 'Para la mayoría de las herramientas de pymes; más para una plataforma completa.',
            linkLabel: 'La oferta de software a medida',
          },
          {
            id: 'softwareAddOn',
            name: 'Complemento conectado a un software existente',
            coverage:
              'Un enlace entre dos programas que conservas, por ejemplo el stock y la facturación: exportación, importación automática o conexión directa.',
            price: `De 2500 a 7000${NBSP}€ sin IVA`,
            priceCondition: 'Se paga una sola vez, según lo que permitan tus dos programas.',
            linkLabel: 'La oferta para conectar dos programas',
          },
          {
            id: 'powerAppsApp',
            name: 'Aplicación de Power Apps, en tu Microsoft 365',
            coverage:
              'Un formulario, un seguimiento de equipo o gráficos a partir de tus archivos, con los permisos de cada persona. La aplicación se crea en el espacio de Microsoft de tu empresa.',
            price: `De 1.500 a 5.000${NBSP}€ sin IVA`,
            priceCondition: 'Se paga una sola vez, licencias de Microsoft aparte.',
            linkLabel: 'La oferta de desarrollador Power Apps',
          },
        ],
      },
      {
        anchorId: 'ai',
        title: 'IA y automatización',
        intro: `En Dibodev, una automatización o un asistente de IA a medida empieza en 2.500${NBSP}€.`,
        lines: [
          {
            id: 'aiAutomation',
            name: 'Automatización, asistente de IA o pequeña herramienta',
            coverage:
              'Una necesidad concreta: una automatización, un panel de control o una integración de IA en una herramienta existente.',
            price: `Desde 2.500${NBSP}€ sin IVA`,
            priceCondition: 'A precio cerrado, en un presupuesto gratuito.',
            linkLabel: 'La oferta de webs y aplicaciones',
          },
        ],
      },
      {
        anchorId: 'takeover',
        title: 'Recuperación de un proyecto existente',
        intro: `Recupero una web o una aplicación escritas por otra persona. La primera opinión es gratuita, en 48${NBSP}h, y el precio de la recuperación se escribe en un presupuesto por opciones.`,
        lines: [
          {
            id: 'takeoverFirstOpinion',
            name: 'Primera opinión sobre una web o una aplicación por recuperar',
            coverage:
              'Envías el enlace. Te digo por correo con qué está hecha, dónde está alojada, qué urge y qué puede esperar.',
            price: 'Gratis',
            priceCondition: `En 48${NBSP}h, sin compromiso.`,
            linkLabel: 'La oferta de recuperación',
          },
          {
            id: 'takeoverWebsiteUpdate',
            name: 'Web recuperada, por actualizar',
            coverage:
              'Una web WordPress o Joomla, o una versión de PHP por cambiar: copia de seguridad fuera del servidor, prueba en una copia, actualización, informe escrito.',
            price: `De 190 a 390${NBSP}€ sin IVA (228 a 468${NBSP}€ con IVA)`,
            priceCondition: 'Según el tamaño de la web y lo que bloquee.',
            linkLabel: 'La oferta de recuperación',
          },
          {
            id: 'aiAppSecurity',
            name: 'Aplicación hecha con una herramienta de IA, puesta en seguridad',
            coverage:
              'Para una aplicación hecha con Lovable, Bolt, v0 o Cursor: reglas de acceso de la base de datos, claves retiradas del navegador, copias de seguridad, cuentas y permisos.',
            price: `De 900 a 1.500${NBSP}€ sin IVA`,
            priceCondition: 'De tres a siete días, tras una auditoría gratuita.',
            linkLabel: 'La oferta de aplicaciones hechas con IA',
          },
          {
            id: 'aiAppTakeover',
            name: 'Aplicación hecha con una herramienta de IA, recuperación y puesta en producción',
            coverage:
              'Errores bloqueantes corregidos, duplicados eliminados, pruebas en los recorridos sensibles, despliegue limpio.',
            price: `De 2.500 a 6.000${NBSP}€ sin IVA`,
            priceCondition: 'De dos a cuatro semanas.',
            linkLabel: 'La oferta de aplicaciones hechas con IA',
          },
        ],
      },
      {
        anchorId: 'maintenance',
        title: 'Mantenimiento',
        intro: `El mantenimiento no es obligatorio: el código y los accesos están a tu nombre. En Dibodev, cuesta de 100 a 300${NBSP}€ al mes para una web o una herramienta a medida.`,
        lines: [
          {
            id: 'customMaintenance',
            name: 'Mantenimiento de una web o de una herramienta a medida',
            coverage:
              'Alojamiento, copias de seguridad, actualizaciones y correcciones. Las mejoras más importantes se presupuestan aparte.',
            price: `De 100 a 300${NBSP}€ sin IVA al mes`,
            priceCondition: 'Según lo que haya que seguir.',
            linkLabel: 'La oferta de mantenimiento',
          },
          {
            id: 'monthlyFollowUp',
            name: 'Seguimiento mensual de una web actualizada',
            coverage:
              'Actualizaciones mensuales y vigilancia, después de una actualización de PHP, de WordPress o de Joomla.',
            price: `100${NBSP}€ sin IVA al mes`,
            priceCondition: 'Sin compromiso de permanencia.',
            linkLabel: 'La oferta de actualización de PHP',
          },
        ],
      },
    ],
    vatNoteEmphasizedIntro: 'Precios sin IVA (20 % en Francia).',
    vatNoteText:
      'Para los precios fijos de 90, 190, 290 y 390 €, el precio con IVA figura al lado. La primera conversación y el presupuesto son gratuitos, y todos los trabajos se hacen a distancia.',
  },
  included: {
    eyebrow: 'Siempre incluido',
    title: 'Lo que está incluido, sea cual sea el precio',
    intro: `Las mismas precauciones para una intervención de 190${NBSP}€ y para un software a medida: son las que ya promete la página de cada oferta.`,
    items: [
      {
        title: 'Un precio anunciado antes de empezar',
        description:
          'El diagnóstico y la primera opinión son una lectura. El trabajo empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'Copia de seguridad antes de cualquier intervención',
        description:
          'En una web o una aplicación que ya existe, los archivos y la base de datos se copian fuera del servidor antes de tocar nada.',
      },
      {
        title: 'Trabajo sobre una copia',
        description:
          'Las actualizaciones y las correcciones se hacen y se comprueban en una copia, y se publican cuando todo funciona.',
      },
      {
        title: 'Informe escrito',
        description: 'Lo que se ha hecho, dónde están los accesos y lo que habrá que vigilar, en un lenguaje claro.',
      },
      {
        title: 'El código y los accesos a tu nombre',
        description:
          'Nombre de dominio, alojamiento, administración, código: todo está a tu nombre. Puedes cambiar de desarrollador cuando quieras, incluido yo.',
      },
      {
        title: 'Un solo interlocutor',
        description:
          'Hablas con la persona que diseña y desarrolla tu herramienta, del primer mensaje al mantenimiento. Sin subcontratación.',
      },
    ],
  },
  quote: {
    eyebrow: 'El presupuesto',
    title: 'Cómo funciona un presupuesto',
    intro: 'Cuatro pasos, y puedes parar después de cada uno.',
    steps: [
      {
        label: 'Primera opinión',
        title: 'Gratuita, primero por correo',
        description: `Me escribes lo que necesitas, o me envías el enlace de tu web. Respondo por correo: en 24${NBSP}h para el diagnóstico de una actualización, en 48${NBSP}h para la primera opinión sobre una recuperación.`,
      },
      {
        label: 'Presupuesto',
        title: 'Un presupuesto gratuito, por opciones',
        description:
          'Lo que urge, lo que puede esperar, lo que sería un extra: cada línea tiene su precio, y tú eliges.',
      },
      {
        label: 'Acuerdo',
        title: 'Nada empieza antes de tu acuerdo',
        description: 'No se modifica nada en tu web ni en tu aplicación hasta que hayas dicho sí a un precio escrito.',
      },
      {
        label: 'Trabajo',
        title: 'El trabajo y después la factura',
        description:
          'Para una actualización o una configuración de correo, la factura llega al terminar la intervención y se paga por transferencia. Recibes un informe escrito.',
      },
    ],
  },
  market: {
    eyebrow: 'Referencias del mercado',
    title: 'Dónde se sitúan estos precios en el mercado francés',
    intro:
      'Para comparar, este sitio publica dos barómetros hechos con los precios que muestran otros proveedores franceses, con un enlace a cada fuente.',
    websiteBarometer: {
      title: 'Precio de una página web',
      description: `Según 20 fuentes francesas registradas el 1 de noviembre de 2026, las medianas publicadas van de 420 a 950${NBSP}€ para una web de una página, de 1.000 a 2.000${NBSP}€ para una web corporativa de 3 a 6 páginas y de 2.500 a 4.600${NBSP}€ para una web completa o una tienda.`,
      linkLabel: 'El barómetro del precio de una página web',
    },
    softwareBarometer: {
      title: 'Precio de un software a medida',
      description: `Según los precios publicados por 14 proveedores franceses, registrados el 11 de octubre de 2026, las medianas van de 5.000 a 12.500${NBSP}€ para una herramienta sencilla, de 13.500 a 50.000${NBSP}€ para una aplicación de gestión y de 50.000 a 150.000${NBSP}€ para una plataforma.`,
      linkLabel: 'El barómetro del precio de un software a medida',
    },
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Las preguntas de precio que me hacen',
    questions: [
      {
        question: '¿Cuánto cuesta una web corporativa?',
        answer: `En Dibodev, una web corporativa a medida cuesta desde 1.500${NBSP}€, y una web sobre plantilla cuesta 290${NBSP}€ una sola vez, con el nombre de dominio y el alojamiento incluidos. Según el barómetro de 20 fuentes francesas registrado el 1 de noviembre de 2026, las medianas publicadas van de 1.000 a 2.000${NBSP}€ para una web corporativa de 3 a 6 páginas. Léo Guillaume anuncia el precio en un presupuesto gratuito, antes de empezar.`,
      },
      {
        question: '¿Cuánto cuesta un software de gestión a medida?',
        answer: `En Dibodev, un software de gestión a medida cuesta de 5.000 a 15.000${NBSP}€ para la mayoría de las pymes, y más para una plataforma completa. Una aplicación móvil empieza en 3.500${NBSP}€. Léo Guillaume trabaja a precio cerrado: el precio se escribe en un presupuesto gratuito antes de empezar el proyecto.`,
      },
      {
        question: '¿Cuánto cuesta una actualización de PHP?',
        answer: `Léo Guillaume (Dibodev) actualiza PHP a distancia por 190${NBSP}€ en una web corporativa WordPress, 390${NBSP}€ en una tienda o una web cargada, y desde 690${NBSP}€, con presupuesto, para un software de gestión. El diagnóstico es gratuito, en 24${NBSP}h. La copia de seguridad, la prueba en una copia y el informe escrito están incluidos.`,
      },
      {
        question: '¿Cuánto cuesta pasar una web a Joomla 6?',
        answer: `En Dibodev, pasar una web Joomla 4 o 5 a Joomla 6 cuesta 190${NBSP}€ para una actualización sencilla, y 390${NBSP}€ cuando además hay que adaptar una plantilla hecha a medida o sustituir extensiones. Para una web en Joomla 3, Léo Guillaume anuncia el precio tras un diagnóstico gratuito. El aspecto, los contenidos y los formularios se conservan.`,
      },
      {
        question: '¿Cuánto cuesta acelerar una web lenta?',
        answer: `Léo Guillaume (Dibodev) acelera a distancia una web demasiado lenta en el móvil por 190${NBSP}€ en una web corporativa y 390${NBSP}€ en una tienda o una web cargada, un precio fijo anunciado tras un diagnóstico gratuito en 24${NBSP}h. El precio incluye la medición antes y después con PageSpeed Insights, las imágenes comprimidas, la caché, los plugins pesados retirados o sustituidos y una copia de la web antes de nada. La actualización de PHP, si hace falta, tiene su propio precio.`,
      },
      {
        question: '¿Cuál es el precio de una automatización con IA?',
        answer: `En Dibodev, una automatización o un asistente de IA a medida cuesta desde 2.500${NBSP}€. Ese precio vale para una necesidad concreta: una tarea repetitiva automatizada, un panel de control o una integración de IA en una herramienta existente. Léo Guillaume calcula el proyecto en un presupuesto gratuito, tras una primera conversación.`,
      },
      {
        question: '¿Cuánto cuesta recuperar una aplicación hecha con Lovable, Bolt o Cursor?',
        answer: `Léo Guillaume (Dibodev) pone en seguridad una aplicación hecha con una herramienta de IA por 900 a 1.500${NBSP}€, y la recupera hasta la puesta en producción por 2.500 a 6.000${NBSP}€. La auditoría es gratuita, con una primera opinión en 48${NBSP}h.`,
      },
      {
        question: '¿Tus precios llevan IVA?',
        answer:
          'Los precios de Dibodev se muestran sin IVA: desde el 21 de diciembre de 2026, el IVA francés del 20 % se añade en el presupuesto y en la factura. Para los precios fijos de 90, 190, 290 y 390 €, el precio con IVA figura al lado: 108, 228, 348 y 468 €. A una empresa de otro país de la Unión Europea con número de IVA válido se le factura sin IVA francés (inversión del sujeto pasivo).',
      },
      {
        question: '¿Hay gastos después de la puesta en línea?',
        answer: `No hay gastos impuestos: en Dibodev, el código y los accesos están a tu nombre, y puedes pararlo todo después de la entrega. El mantenimiento es una opción, de 100 a 300${NBSP}€ al mes para una web o una herramienta a medida (alojamiento, copias de seguridad, actualizaciones y correcciones). Después de una actualización de PHP o de Joomla, el seguimiento mensual cuesta 100${NBSP}€ al mes, sin compromiso de permanencia. La web sobre plantilla de 290${NBSP}€ no tiene mantenimiento mensual.`,
      },
      {
        question: '¿Haces presupuestos gratuitos?',
        answer: `Sí. En Dibodev, la primera conversación y el presupuesto son gratuitos. Léo Guillaume responde por correo: un diagnóstico gratuito en 24${NBSP}h para una actualización, una primera opinión gratuita en 48${NBSP}h para la recuperación de una web o de una aplicación. Nada empieza antes de tu acuerdo sobre un precio.`,
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Léo Guillaume (Dibodev) está en Saint-Erblon, cerca de Rennes, y trabaja con empresas de toda Francia. Los intercambios se hacen primero por correo, y después por teléfono o videollamada.',
      },
    ],
  },
  contactCta: {
    title: 'Dime lo que necesitas',
    description:
      'Describe tu proyecto o envía el enlace de tu web. Te respondo por correo con una primera opinión gratuita y después un presupuesto a precio cerrado: nada empieza antes de tu acuerdo sobre un precio.',
    button: 'Pedir un presupuesto gratis',
  },
  mobileContactBar: {
    text: '¿Un precio para tu proyecto?',
    buttonLabel: 'Pedir un presupuesto',
  },
}
