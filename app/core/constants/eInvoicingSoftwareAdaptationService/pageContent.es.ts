import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026 on impots.gouv.fr (DGFiP pages, FAQs of 1 September 2026, practical start-up guide of December 2026, external specifications of 18 December 2026) and on Service-Public (see `E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, PHP update, custom business software and maintenance pages of the site.
export const E_INVOICING_SOFTWARE_ADAPTATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Factura electrónica: ¿quién puede adaptar nuestro software propio?',
    description: `¿Facturas emitidas con un software propio? Léo Guillaume (Dibodev) lo adapta y lo conecta a una plataforma homologada, desde 2.500${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Adaptación de un software de facturación propio a la factura electrónica francesa y conexión a la plataforma homologada elegida por la empresa',
  },
  breadcrumbLabel: 'Adaptar un software a la factura electrónica',
  shareImage: {
    titleLines: ['¿Factura electrónica en 2027?', 'Adapto tu software propio'],
    highlight: 'Adapto tu software propio',
    subtitle: 'Nuevas menciones, el formato correcto, envío por la plataforma homologada que elijas',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Tu empresa debe emitir facturas electrónicas en 2027? Léo Guillaume adapta tu software propio y lo conecta a la plataforma homologada que elijas, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Factura electrónica en septiembre de 2027: ¿quién puede ',
    titleHighlight1: 'adaptar tu software propio',
    titlePart2: '?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y adapto a distancia, en toda Francia, los programas de facturación hechos a medida (herramienta propia, software de gestión, intranet) a la factura electrónica francesa. Tu software mantiene su papel: prepara la factura con las nuevas menciones obligatorias, en un formato aceptado (UBL, CII o Factur-X), la envía a la plataforma homologada que has elegido, normalmente por su API, y recoge sus respuestas (factura rechazada, rehusada, cobrada). Las pymes y las microempresas deben emitir sus facturas electrónicas a más tardar el 1 de septiembre de 2027, y todas las empresas deben poder recibirlas desde el 1 de septiembre de 2026. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; conectar un software existente cuesta de 2.500 a 7.000${NBSP}€, con presupuesto por opciones, y no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    ctaText: 'Describir mi software de facturación',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Probado antes de la primera factura real',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de lo que tu software ya sabe hacer',
    intro:
      'No puedo presupuestar la adaptación de un software sin haberlo visto: todo depende de los datos que ya tiene (SIREN de los clientes, direcciones, IVA), del estado de su código y de la plataforma elegida. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices cómo salen hoy tus facturas (programa, lenguaje si lo conoces, número de facturas al mes) y a quién facturas (empresas, particulares, sector público, extranjero). En 48${NBSP}h te digo por correo lo que hay que cambiar, si es mejor conservar tu software o pasar a un programa del mercado, y un orden de precio. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Conexión con tu plataforma homologada',
        price: `De 2.500 a 7.000${NBSP}€`,
        description:
          'Nuevas menciones, formato de la factura, envío a la plataforma y retorno de los estados, añadidos a tu software existente. Es el precio de un complemento a medida conectado a un programa que conservas, pagado una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Actualización previa de un software en PHP',
        price: `Desde 690${NBSP}€`,
        description:
          'Si tu software funciona con una versión antigua de PHP o de su framework (Laravel, Symfony o propio), primero lo actualizamos: auditoría del código y de las dependencias, subida de versión, pruebas en una copia, puesta en producción acompañada.',
        isHighlighted: false,
        link: { label: 'La oferta de actualización de PHP', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Si la plataforma o las reglas cambian, la adaptación se presupuesta aparte. El software sigue siendo tuyo, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      'Si tu herramienta solo hace facturas (una plantilla de Word o Excel, una pequeña base Access), te diré en la primera opinión si un programa del mercado ya conectado a una plataforma homologada te costaría menos que una adaptación.',
      `Si hay que rehacer gran parte del software, el presupuesto lo dice antes de empezar: una reconstrucción completa pasa a ser una aplicación a medida, de 5.000 a 15.000${NBSP}€.`,
      'La suscripción a la plataforma homologada, si la hay, se paga directamente a ella.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mi software de facturación',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Hacer primero el test: ¿me afecta, y cuándo?',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada proyecto',
    title: 'Lo que no cambia, sea cual sea el software',
    intro: 'Tocar la facturación es tocar el dinero que entra. De ahí estas precauciones.',
    items: [
      {
        title: 'Nada se desarrolla sin tu acuerdo',
        description:
          'La primera opinión y el inventario son una lectura. El trabajo empieza cuando has dicho que sí a un precio.',
      },
      {
        title: 'Probado antes de la primera factura real',
        description:
          'Los envíos se hacen primero con facturas de prueba, en el entorno de pruebas de la plataforma si lo tiene, y se comparan con tus facturas actuales: importes, IVA, menciones.',
      },
      {
        title: 'Tus reglas de facturación se mantienen',
        description:
          'Numeración, condiciones de pago, facturas rectificativas, presentación: lo que funciona en tu empresa se queda. Añadimos lo que pide la reforma, nada más.',
      },
      {
        title: 'Sin facturas duplicadas',
        description:
          'Cuando la factura electrónica ha salido bien, no se envía un PDF de más cada vez: la guía práctica de la DGFiP (diciembre de 2026) pide evitar los duplicados, y marcar los que sigan siendo útiles, por ejemplo «copie» (copia).',
      },
      {
        title: 'El código y los datos siguen siendo tuyos',
        description:
          'El código se guarda en un repositorio a tu nombre, tus facturas y sus estados se quedan en tu software. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Lo que se envía, por dónde, cómo leer los estados, qué hacer cuando una factura es rechazada o rehusada, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una pequeña o mediana empresa que emite sus facturas con un software hecho para ella (herramienta propia, software de gestión, intranet), y que debe pasar a la factura electrónica.',
    items: [
      {
        title: 'Tus facturas salen de un software de gestión hecho para ti',
        description:
          'Planificación, intervenciones, stock o contratos: la factura se genera a partir de tu actividad, y nadie quiere volver a teclearla en otro sitio. Mantenemos ese funcionamiento y añadimos el envío por la plataforma.',
      },
      {
        title: 'Una herramienta en PHP escrita hace años',
        description:
          'Antes de tocar la facturación, comprobamos la versión de PHP y del framework. Si ya no tiene soporte, la actualización va primero.',
        link: { label: 'La oferta de actualización de PHP', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'También facturas al sector público',
        description:
          'Chorus Pro sigue siendo la plataforma de recepción del Estado, de las administraciones locales y de los organismos públicos franceses. Desde el 1 de septiembre de 2026, tu plataforma homologada también puede enviarles tus facturas (salvo contratos de obras), en UBL, CII o Factur-X (guía práctica de la DGFiP, diciembre de 2026).',
      },
      {
        title: 'También vendes a particulares o al extranjero',
        description:
          'Esas ventas no dan lugar a una factura electrónica, pero sus datos llegan a la administración tributaria a través de la plataforma (e-reporting), con el mismo calendario. Tu software puede enviárselos junto con las facturas.',
      },
      {
        title: 'Dudas con un programa del mercado',
        description:
          'Escribe su nombre en el verificador de la web: plataforma homologada, conectado a una, o nada, según la lista oficial y las páginas de los editores.',
        link: {
          label: 'Comprobar un programa del mercado',
          to: '/es/herramientas/factura-electronica-software-homologado',
        },
      },
      {
        title: 'No es para: una simple plantilla de factura en Word o Excel',
        description:
          'Una plantilla de Word, Excel o PDF no hace facturas electrónicas, y adaptarla costaría más que un programa del mercado ya conectado a una plataforma homologada. Te lo diré en la primera opinión.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: el asesoramiento fiscal',
        description:
          'Me ocupo del software, no de tus reglas de IVA: la categoría de tus operaciones o la opción de pagar el IVA al facturar las valida tu gestor o tu asesor contable.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: la urgencia y la intervención in situ',
        description: `Trabajo solo a distancia, sin guardias. Respondo en 48${NBSP}h, por correo primero, por teléfono después.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Seis pasos, de tu software actual a la factura electrónica',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me dices cómo salen tus facturas, cuántas al mes y a quién facturas. Te respondo por correo: conservar y conectar tu software, o pasar a un programa del mercado, los pasos, un orden de precio.',
      },
      {
        label: 'Inventario',
        title: 'Lo que tiene tu software y lo que le falta',
        description:
          'SIREN de los clientes, categoría de las operaciones, direcciones de entrega, opción de pagar el IVA al facturar, numeración, facturas rectificativas: miramos tus datos y tu código antes de presupuestar.',
      },
      {
        label: 'Plataforma',
        title: 'Tú la eliges, yo compruebo su API',
        description:
          'Elegir la plataforma homologada te corresponde a ti, y puedes cambiarla. Leo su documentación y las especificaciones de la DGFiP (versión 3.3 del 18 de diciembre de 2026), y compruebo que tu software puede comunicarse con ella antes del presupuesto.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Emisión, recepción de las facturas de proveedores, e-reporting, actualización del código: tú eliges lo imprescindible para tu fecha y lo que puede esperar, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'Primero con facturas de prueba',
        description:
          'Añado las menciones, el formato y el envío, y después la lectura de los estados. Todo se prueba con facturas de prueba antes de la primera factura real.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Las primeras facturas, seguidas juntos',
        description:
          'Salen las primeras facturas reales, comprobamos juntos sus estados, y recibes un informe escrito. El mantenimiento empieza si lo deseas.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          'En septiembre de 2027 mi empresa tendrá que emitir sus facturas en formato electrónico: ¿quién puede adaptar nuestro software propio, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, adapta a distancia, en toda Francia, los programas de facturación hechos a medida a la factura electrónica francesa: nuevas menciones obligatorias, formato aceptado (UBL, CII o Factur-X), envío a la plataforma homologada elegida por la empresa, normalmente por su API, y retorno de los estados. Conectar un software existente cuesta de 2.500 a 7.000${NBSP}€, pagado una sola vez; la actualización previa de un software de gestión en PHP, si hace falta, desde 690${NBSP}€; el mantenimiento, de 100 a 300${NBSP}€ al mes. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿Ya no basta con un PDF enviado por correo?',
        answer:
          'No. Según la FAQ de la DGFiP (versión del 1 de septiembre de 2026, leída el 20 de diciembre de 2026), un PDF simple enviado por vía electrónica no es una factura electrónica en el sentido de la reforma. La factura sale por una plataforma homologada, en un formato estructurado: UBL, CII, o Factur-X, que une los datos de la factura a un PDF. Además lleva cuatro menciones nuevas: el SIREN del cliente, la categoría de la operación (entrega de bienes, prestación de servicios, o ambas), la opción de pagar el IVA al facturar y no al cobrar («TVA sur les débits»), si procede, y la dirección de entrega si es distinta de la de facturación.',
      },
      {
        question: '¿Nuestro software tiene que convertirse en plataforma homologada?',
        answer:
          'No. Una plataforma homologada es un operador inscrito por el Estado francés: es ella la que transmite tus facturas y extrae los datos útiles para la administración. Tu software debe convertirse en lo que la DGFiP llama una «solución compatible»: hace lo que espera la reforma (menciones, formato, estados) y está conectado al menos a una plataforma homologada. Eliges la plataforma libremente, firmas con ella, y puedes cambiarla. Mi trabajo es tu software y su conexión: no sustituyo a la plataforma.',
      },
      {
        question: '¿Conviene conservar nuestro software o pasar a un programa del mercado?',
        answer:
          'Depende de lo que hace además de las facturas. Si genera tus facturas a partir de tu actividad (planificación, intervenciones, stock, contratos), conservarlo y conectarlo suele costar menos que cambiarlo todo, y tu equipo mantiene sus costumbres. Si solo hace facturas, o si su código es demasiado antiguo para retomarlo, un programa del mercado ya conectado a una plataforma homologada suele ser más sencillo. Te lo digo con franqueza en la primera opinión, y el verificador de la web te dice en qué punto está un programa del mercado.',
      },
      {
        question: '¿Cuánto tiempo hace falta, y cuándo empezar?',
        answer:
          'El plazo se escribe en el presupuesto. Depende sobre todo de tus datos (el SIREN de cada cliente profesional, por ejemplo), del estado del código y de las pruebas con la plataforma. Para una pyme, la emisión es obligatoria a más tardar el 1 de septiembre de 2027: empezar en el primer semestre de 2027 deja tiempo para probar con facturas reales. La recepción, en cambio, es obligatoria para todas las empresas desde el 1 de septiembre de 2026.',
      },
      {
        question: '¿Nos arriesgamos a una multa si nuestro software no está listo?',
        answer: `Sí, una vez que la obligación se aplica. Según la FAQ «J’approfondis la facturation électronique» de la DGFiP (versión del 1 de septiembre de 2026), una factura que no se emite en formato electrónico supone una multa de 50${NBSP}€, con un tope de 15.000${NBSP}€ por año civil, y la primera infracción no se sanciona. La guía práctica de la DGFiP actualizada en diciembre de 2026 añade que no se aplicará ninguna sanción por los incumplimientos de 2026, y que a partir del 1 de enero de 2027 la administración distinguirá entre las empresas que actúan y las que no han hecho nada. El calendario, en cambio, no se mueve.`,
      },
      {
        question: '¿De quién es el trabajo, y qué pasa después?',
        answer: `Es tuyo. El código se guarda en un repositorio a tu nombre, y tus facturas y sus estados se quedan en tu software. Después, si quieres, el mantenimiento (alojamiento, copias de seguridad, actualizaciones y correcciones) cuesta de 100 a 300${NBSP}€ al mes según la herramienta; si la plataforma cambia su API o las reglas evolucionan, la adaptación se presupuesta aparte. Todos mis precios públicos están en la página de tarifas.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Lo que cambia la factura electrónica, la facturación de un taller, programa del mercado o a medida, el precio de una herramienta de gestión: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu software de facturación',
    description: `Cómo salen tus facturas, cuántas al mes, y a quién facturas. Primera opinión gratis en 48${NBSP}h, por correo, y luego un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mi software de facturación',
  },
  mobileContactBar: {
    text: '¿Factura electrónica en 2027?',
    buttonLabel: 'Describir mi software',
  },
}
