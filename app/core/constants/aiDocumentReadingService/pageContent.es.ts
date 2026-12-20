import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: the impots.gouv.fr page, FAQ and DGFiP practical guide on electronic invoicing, the CNIL questions and answers on generative AI (see `AI_DOCUMENT_READING_SERVICE_OFFICIAL_SOURCES`); the prices come from the AI automation, custom business software and maintenance offers of the site.
export const AI_DOCUMENT_READING_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Puede una IA leer albaranes y facturas de proveedores?',
    description: `Sí, con una persona que valida las diferencias. Léo Guillaume (Dibodev) pone en marcha la lectura y el registro, desde 2.500${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Lectura con IA de albaranes y facturas de proveedores escaneados, y registro validado en el software de la empresa',
  },
  breadcrumbLabel: 'Albaranes y facturas leídos por la IA',
  shareImage: {
    titleLines: ['¿Albaranes, facturas de proveedores?', 'La IA los lee, tú validas'],
    highlight: 'La IA los lee, tú validas',
    subtitle: 'Registro propuesto, diferencias señaladas, nada se envía sin validar',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Puede una IA leer tus albaranes y facturas de proveedores escaneados y registrarlos en tu software? Léo Guillaume lo pone en marcha, una persona valida las diferencias, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Puede una IA leer nuestros albaranes y facturas de proveedores escaneados y ',
    titleHighlight1: 'registrarlos en nuestro software',
    titlePart2: '? ¿Quién puede ponerlo en marcha?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y pongo en marcha, a distancia, en toda Francia, herramientas que leen con IA los albaranes y las facturas de proveedores, escaneados, en PDF o fotografiados. Se puede, con una regla: la herramienta lee y propone, una persona valida. Recoge el proveedor, la fecha, las referencias, las cantidades y los precios, los compara con el pedido o el albarán, y nada entra en tu software sin validación. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; una automatización con IA cuesta desde 2.500${NBSP}€, con presupuesto por opciones, y no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    ctaText: 'Describir mis documentos',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Una persona valida cada diferencia',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de tus documentos y de tu software',
    intro:
      'No puedo presupuestar una herramienta de lectura sin ver tus documentos: todo depende del número de modelos distintos (el albarán de un proveedor no se parece al del siguiente), de lo que hay que comparar y de cómo acepta los datos tu software. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías algunos documentos reales (escaneos, PDF o fotos, ocultando lo sensible si quieres) y el nombre de tu software. En 48${NBSP}h te digo por correo lo que se lee bien, lo que una persona tendrá que comprobar y cómo pueden entrar los datos en tu software. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Automatización con IA',
        price: `Desde 2.500${NBSP}€`,
        description:
          'La lectura de tus documentos, la comparación con el pedido o el albarán, una pantalla donde una persona valida, y el envío de las líneas validadas a tu software, por un archivo de importación o por su API, la puerta de entrada que el editor prevé para otros programas. El precio se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'La oferta de automatización con IA', to: '/es/automatizacion-ia-pequena-empresa' },
      },
      {
        title: 'Herramienta completa a medida',
        price: `De 5.000 a 15.000${NBSP}€`,
        description:
          'Cuando tu software no acepta ni importación ni API, o cuando los pedidos, las recepciones y las facturas no se siguen en ningún sitio: un software de gestión a medida que lo reúne todo, documentos incluidos. Es el precio de la mayoría de las herramientas de gestión, fijado en el presupuesto.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones, según la herramienta. Las evoluciones más importantes se presupuestan aparte. La herramienta sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      'Los costes de uso del modelo de IA no están incluidos en estos precios: se pagan directamente al proveedor del modelo, en una cuenta a tu nombre, según el número de documentos leídos.',
      'Si tu software ya lee las facturas que recibes, o si ya te llegan como facturas electrónicas, te lo diré en la primera opinión: quizá no necesites la IA.',
      'Son precios orientativos, no un presupuesto: el precio exacto se escribe en un presupuesto después de un primer intercambio.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mis documentos',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Comprobar primero si mi software está listo para la factura electrónica',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Cómo trabaja la herramienta',
    title: 'La herramienta lee y propone, una persona valida',
    intro: 'La misma regla del primer documento al último: la IA lee y copia, una persona conserva la decisión.',
    items: [
      {
        title: 'El documento leído, el registro propuesto',
        description:
          'Escaneo, PDF o foto hecha con el móvil: la herramienta recoge el proveedor, el número, la fecha, y después cada línea (referencia, descripción, cantidad, precio unitario) y los totales. También comprueba que las líneas cuadran con el total, lo que detecta una parte de los errores de lectura.',
      },
      {
        title: 'Una persona valida las diferencias',
        description:
          'La herramienta compara el albarán con el pedido, y la factura con el albarán. Una cantidad que falta, un precio que ha cambiado, una referencia desconocida: la diferencia aparece junto al documento, y una persona corrige o valida.',
      },
      {
        title: 'Nada entra en el software sin validación',
        description:
          'Al principio, cada documento se valida antes de entrar en tu software. Más adelante, decides, proveedor por proveedor, qué puede pasar solo cuando nada se aparta del pedido. La herramienta no paga nada y nunca cambia datos bancarios.',
      },
      {
        title: 'El documento sigue unido a la línea',
        description:
          'Cada línea registrada guarda el documento original, el nombre de la persona que la validó y la fecha. Cuando un proveedor o tu contable pregunta algo, encuentras el documento sin rebuscar en un archivador.',
      },
      {
        title: 'Los duplicados, detectados',
        description:
          'Una misma factura recibida por correo y después en papel se detecta antes de registrarla dos veces. Según la guía práctica de la DGFiP (diciembre de 2026), una misma factura recibida por varios canales no debe dar lugar a un doble pago ni a una doble contabilización; para comprobarlo se comparan su número, el proveedor, la fecha y los importes.',
      },
      {
        title: 'Tus cuentas, tu código, un informe escrito',
        description:
          'La cuenta del modelo de IA está a tu nombre, el código se guarda en un repositorio a tu nombre, y recibes un informe escrito: lo que lee la herramienta, quién valida, dónde se guardan los documentos. No se desarrolla nada antes de tu acuerdo sobre un precio.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una pyme, un comercio, un taller o un departamento de compras que recibe cada semana albaranes y facturas de proveedores, y los copia a mano en un software de gestión, de stock o de contabilidad.',
    items: [
      {
        title: 'Albaranes copiados a mano',
        description:
          'En cada recepción, alguien vuelve a teclear las referencias y las cantidades en el software de stock. Una línea olvidada, y el stock está mal hasta el próximo inventario. La herramienta lee el albarán, lo compara con el pedido y prepara la entrada en stock.',
      },
      {
        title: 'Facturas de proveedores todavía en PDF o en papel',
        description:
          'Desde el 1 de septiembre de 2026, todas las empresas establecidas en Francia deben poder recibir facturas electrónicas, pero las pymes y las microempresas tienen hasta el 1 de septiembre de 2027 como muy tarde para emitirlas (FAQ de la DGFiP, versión del 1 de septiembre de 2026). Mientras un proveedor no esté obligado, puede enviar sus facturas en el formato que quiera, PDF o papel incluidos, y la guía práctica de la DGFiP (diciembre de 2026) precisa que una factura así no debe descartarse solo por ese motivo cuando corresponde a una operación real.',
      },
      {
        title: 'Comprobar la factura antes de pagarla',
        description:
          'Según la guía práctica de la DGFiP (diciembre de 2026), antes de cualquier pago la empresa comprueba que la factura corresponde al pedido y a la entrega, y un cambio de datos bancarios se confirma con un interlocutor conocido. Preveo esa comparación en la herramienta, y un cambio de datos bancarios siempre se señala en ella: la decisión sigue siendo tuya.',
      },
      {
        title: 'Proveedores extranjeros, y documentos que no son facturas',
        description:
          'Según la FAQ de la DGFiP, la factura electrónica afecta a las operaciones entre empresas sujetas al IVA establecidas en Francia, y los documentos que no son facturas quedan fuera del dispositivo. Tus albaranes se siguen intercambiando como elija cada empresa, y las facturas de un proveedor establecido fuera de Francia no entran en la factura electrónica: para esos documentos, la lectura sigue siendo útil después de 2027.',
      },
      {
        title: 'Un software sin importación, o ningún software',
        description:
          'Si tu software no acepta ni archivo de importación ni API, o si las recepciones se siguen en una hoja de cálculo, te lo diré en la primera opinión. La herramienta completa a medida reúne entonces los pedidos, las recepciones, las facturas y sus documentos.',
      },
      {
        title: 'Leer una foto para sacar datos de ella: ya lo hago',
        description:
          'GoupixDex, mi software para revender cartas Pokémon, reconoce una carta a partir de una foto, encuentra su precio en Cardmarket y prepara los anuncios. También desarrollo chats de IA en producción para PrePeers, startup de orientación, y cursé el MSc Pro en inteligencia artificial y datos de Epitech (2022-2025).',
        link: { label: 'Ver el proyecto GoupixDex', to: '/es/project/goupixdex' },
      },
      {
        title: 'No es para: facturas que ya llegan como datos',
        description:
          'Una factura electrónica recibida por tu plataforma homologada llega en un formato estructurado (UBL, CII, o un formato mixto que une un archivo de datos a la imagen de la factura): sus datos se leen sin IA. Si todas tus facturas llegan así, o si tu software ya lee tus PDF, te lo diré en la primera opinión en lugar de venderte una herramienta.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: la urgencia y la intervención in situ',
        description: `Trabajo solo a distancia, sin guardias. Respondo en 48${NBSP}h, por correo primero, y después por teléfono o videollamada si hace falta.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Cuatro pasos, de tus documentos al registro validado',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías algunos documentos reales y el nombre de tu software. Te respondo por correo: lo que se lee bien, lo que una persona tendrá que comprobar, la vía más sencilla para que entren los datos, un orden de precio.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Los albaranes, las facturas, la comparación con los pedidos, el envío al software, el mantenimiento: eliges lo que es útil de inmediato, y el precio se fija antes de empezar.',
      },
      {
        label: 'Prueba en paralelo',
        title: 'La herramienta lee, no se envía nada',
        description:
          'La herramienta lee tus documentos reales mientras el registro habitual continúa, sin enviar nada a tu software. Comparamos sus propuestas con lo que ha registrado tu equipo, y corrijo lo que haga falta.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Una persona valida, el software recibe',
        description:
          'Cada documento validado entra en tu software, y la herramienta guarda el original. Recibes un informe escrito: lo que lee la herramienta, cómo validar, cómo añadir un proveedor. El mantenimiento empieza si quieres.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Puede una IA leer nuestros albaranes y facturas de proveedores escaneados y registrarlos en nuestro software? ¿Quién puede ponerlo en marcha?',
        answer: `Sí, con una persona que valida. Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, pone en marcha estas herramientas a distancia, en toda Francia: la IA lee el documento escaneado, en PDF o en foto, propone el registro (proveedor, fecha, referencias, cantidades, precios), lo compara con el pedido o el albarán, y una persona valida las diferencias antes de enviarlo a tu software. Una automatización con IA cuesta desde 2.500${NBSP}€, una herramienta completa a medida de 5.000 a 15.000${NBSP}€, con presupuesto por opciones. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿Cuánto cuesta una herramienta que lee nuestras facturas de proveedores con IA?',
        answer: `Pongo en marcha una automatización con IA desde 2.500${NBSP}€, y una herramienta completa a medida, que también reúne pedidos y recepciones, de 5.000 a 15.000${NBSP}€. El mantenimiento, si lo quieres, cuesta de 100 a 300${NBSP}€ al mes. Los costes de uso del modelo de IA se pagan aparte, directamente al proveedor del modelo, en una cuenta a tu nombre. El precio exacto se escribe en un presupuesto después de un primer intercambio.`,
      },
      {
        question: 'Con la factura electrónica, ¿todavía hay que leer las facturas de proveedores?',
        answer:
          'Sí, durante un tiempo, y para una parte de ellas. Según la FAQ de la DGFiP (versión del 1 de septiembre de 2026, leída el 20 de diciembre de 2026), todas las empresas deben poder recibir facturas electrónicas desde el 1 de septiembre de 2026, pero las pymes y las microempresas tienen hasta el 1 de septiembre de 2027 como muy tarde para emitirlas, y hasta entonces pueden enviar sus facturas en el formato que quieran. Una factura electrónica llega como datos estructurados, que se leen sin IA; un PDF o un papel hay que leerlo. Te digo en la primera opinión qué parte de tus facturas está afectada.',
      },
      {
        question: '¿Los albaranes están afectados por la factura electrónica?',
        answer:
          'No. Según la FAQ de la DGFiP (versión del 1 de septiembre de 2026), los documentos que no son facturas están fuera del dispositivo y se siguen intercambiando como elija cada empresa. Tus albaranes seguirán llegando en la forma que elija cada proveedor, a menudo papel o PDF, y es ahí donde la lectura con IA sirve durante más tiempo. También la uso para comparar el albarán con el pedido, y después con la factura.',
      },
      {
        question: '¿Qué pasa cuando la IA lee mal un documento?',
        answer:
          'Está previsto, porque ocurre: la CNIL, la autoridad francesa de protección de datos, recuerda que estos sistemas pueden producir resultados inexactos que aun así parecen plausibles (preguntas y respuestas sobre la IA generativa, leídas el 20 de diciembre de 2026). Por eso una persona valida: ve el documento junto al registro propuesto, y las diferencias se señalan (una cantidad distinta del pedido, un total que no cuadra, una referencia desconocida). Nada entra en tu software antes. Durante el mantenimiento, también reviso los errores que se repiten, para corregir su causa.',
      },
      {
        question: '¿Qué pasa con nuestros documentos y nuestros datos?',
        answer:
          'Siguen siendo tuyos. La cuenta del modelo de IA se abre a tu nombre, hay varios proveedores posibles, entre ellos modelos alojados en Europa, y la herramienta funciona en un servidor en Francia o en Europa cuando tus datos lo requieren. La CNIL aconseja partir de necesidades concretas y evitar en lo posible los datos personales: la herramienta solo envía al modelo los documentos que hay que registrar, no el resto de tus archivos. Para la primera opinión, puedes ocultar lo sensible en los documentos que me envías.',
      },
      {
        question: '¿Se puede conectar la herramienta a nuestro software de gestión o de contabilidad?',
        answer:
          'Sí, si tu software lo permite, de dos maneras. O acepta un archivo de importación (CSV o Excel), y la herramienta prepara ese archivo con las líneas validadas; o tiene una API, una puerta de entrada que el editor prevé para que otros programas escriban en él, y las líneas validadas entran directamente. Si no tiene ninguna de las dos, te lo digo en la primera opinión, con lo que sigue siendo posible.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo, y después por teléfono o videollamada si hace falta. No intervengo in situ: me envías ejemplos de documentos, y los accesos se crean a tu nombre.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'IA a medida para una pyme, factura electrónica, gestión de stock, programa del mercado o a medida: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tus documentos',
    description: `Qué documentos, cuántos por semana, y el software donde hay que registrarlo todo. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mis documentos',
  },
  mobileContactBar: {
    text: '¿Albaranes que volver a teclear?',
    buttonLabel: 'Describir mis documentos',
  },
}
