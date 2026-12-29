import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Prices read on 6 December 2026 in the site's own pages (pricing page, llms.txt); no outside legal or publisher fact is stated.
export const BUSINESS_DASHBOARD_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién me crea un cuadro de mando con mis programas?',
    description:
      '¿Tus cifras están en la caja, la contabilidad, las nóminas y la agenda? Léo Guillaume (Dibodev) las reúne en un cuadro de mando a medida, a distancia.',
    serviceName: 'Cuadro de mando a medida que reúne las cifras de varios programas',
  },
  breadcrumbLabel: 'Cuadro de mando a medida',
  shareImage: {
    titleLines: ['¿Tus cifras están en 4 programas?', 'Las reúno'],
    highlight: 'Las reúno',
    subtitle: 'Caja, facturación, contabilidad, nóminas, agenda: un solo cuadro de mando',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Tus cifras están repartidas en varios programas? Las reúno en un cuadro de mando a medida, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede reunir las cifras de todos tus programas? ',
    titleHighlight1: 'Creo tu cuadro de mando',
    titlePart2: ' a medida',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y trabajo a distancia en toda Francia. Creo cuadros de mando en línea que van a buscar solos las cifras de tus programas (caja o facturación, contabilidad, nóminas, agenda), las ordenan por establecimiento o por actividad y las comparan con el mes pasado, con el año pasado y con tu presupuesto. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; un cuadro de mando que lee uno o dos programas cuesta de 2.500 a 7.000${NBSP}€, con presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    ctaText: 'Pedir una primera opinión',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Conservas tus programas',
      'No se desarrolla nada sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de cuántos programas hay y de lo que dejan leer',
    intro:
      'No puedo poner precio a un cuadro de mando sin saber de dónde vienen tus cifras: todo depende de lo que cada programa deja leer. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios que ya aparecen en este sitio.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me escribes el nombre de tus programas y las cifras que hoy copias a mano. En 48${NBSP}h te digo por correo lo que cada programa deja leer, lo que habrá que seguir exportando a mano, y si la pantalla de estadísticas que ya tienes no es suficiente. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Cuadro de mando conectado a uno o dos programas',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description:
          'Es el precio de un complemento conectado a programas existentes. Por ejemplo, la facturación y la contabilidad reunidas en una pantalla: ventas, margen, tesorería y facturas impagadas, comparadas con el mes pasado y con el año pasado. Se paga una sola vez, además de tus suscripciones actuales.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
      {
        title: 'Herramienta de gestión a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Cuando las cifras vienen de varios programas y de varios establecimientos: permisos de acceso por persona, comparación con el presupuesto, histórico, alertas. Es el precio de una aplicación de gestión, un software de gestión a medida, para la mayoría de las pymes.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
    ],
    notes: [
      'Si basta con una hoja de cálculo bien llevada o con la pantalla de estadísticas de tu programa, te lo digo en la primera opinión: no tienes nada que encargarme.',
      `Mantenimiento después, si quieres: de 100 a 300${NBSP}€ al mes.`,
      'Son precios orientativos, no un presupuesto: el precio de tu cuadro de mando está escrito en el presupuesto por opciones, después de haber visto tus programas.',
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Pedir una primera opinión',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: '¿Tecleas los datos dos veces? Conectar dos programas',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada proyecto',
    title: 'Lo que no cambia, sean cuales sean tus programas',
    intro: 'Un cuadro de mando solo sirve si puedes fiarte de sus cifras. De ahí estas precauciones.',
    items: [
      {
        title: 'No se desarrolla nada antes de tu acuerdo',
        description:
          'La primera opinión y la revisión son una lectura. El trabajo empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'El cuadro de mando lee, no escribe nada',
        description:
          'Tus programas no cambian. Tu equipo sigue tecleando donde teclea hoy, y el cuadro de mando se limita a leer.',
      },
      {
        title: 'Cada cifra tiene una definición escrita',
        description:
          'Lo que llamas margen, el periodo, con o sin impuestos, el programa que manda: se escribe antes de desarrollar, para que todos lean lo mismo.',
      },
      {
        title: 'Control sobre un mes ya cerrado',
        description:
          'Antes de ponerlo en marcha, el cuadro de mando se compara con tus cifras de un mes ya terminado. Se abre a tu equipo cuando las dos cuadran.',
      },
      {
        title: 'Los accesos y el código siguen siendo tuyos',
        description:
          'Las claves de acceso a tus programas se crean a tu nombre, el código se guarda en un repositorio a tu nombre, y tú decides quién ve qué. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'De dónde viene cada cifra, cómo se calcula, cuándo se actualiza y qué hacer si un programa deja de responder, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña o mediana empresa cuyas cifras duermen en tres o cuatro programas, y donde alguien las copia a mano para verlas juntas.',
    items: [
      {
        title: 'El lunes por la mañana se va en copiar cifras',
        description:
          'Alguien abre la caja o la facturación, la contabilidad, las nóminas y la agenda, y copia cifras en una hoja de cálculo. La tabla llega tarde, con errores, y no se compara ni con el presupuesto ni con el año pasado. Esa hoja de cálculo es lo que sustituyo.',
      },
      {
        title: 'Varios establecimientos, un total que rehacer cada semana',
        description:
          'Tres tiendas, dos oficinas, varias obras. Cada uno tiene sus cifras, y el total solo existe en el archivo de alguien. El cuadro de mando lo ordena todo por establecimiento o por actividad, y hace el total solo.',
      },
      {
        title: 'Horas, masa salarial y facturación lado a lado',
        description:
          'La agenda dice cuántas horas se han trabajado, las nóminas lo que han costado, la facturación lo que han aportado. En la misma pantalla, estas tres cifras muestran el peso de la masa salarial en tu facturación, semana tras semana.',
      },
      {
        title: 'Tesorería y retrasos de pago',
        description:
          'El saldo previsto a final de mes y las facturas que tardan en cobrarse están en la facturación y en la contabilidad. Nadie las mira juntas. El cuadro de mando las pone una frente a otra, con la lista de clientes que pagan tarde.',
      },
      {
        title: 'Tus cifras llegan en archivos de Excel',
        description:
          'Una exportación de la contabilidad, un seguimiento de ventas, un registro de horas: cada mes, alguien abre los archivos y rehace los mismos gráficos. Subes el archivo nuevo y el cuadro de mando actualiza los gráficos.',
        link: {
          label: 'Con Microsoft 365: una aplicación de Power Apps',
          to: '/es/desarrollador-power-apps-freelance',
        },
      },
      {
        title: 'Ya lo he hecho para un despacho contable',
        description:
          'En Kodeva, entre 2020 y 2022, trabajé en una aplicación de Power Apps para Initia y Prolib, un despacho de Rennes: gráficos sobre la contabilidad y las cifras del despacho, creados a partir de sus archivos.',
      },
      {
        title: 'Lo que ya he construido',
        description:
          'Gest-Time sigue el tiempo de trabajo, con hojas de horas, las horas por obra y un informe en tiempo real. Stockpme sigue los movimientos de inventario y saca estadísticas de ellos. He trabajado en Izidoor, un programa de reservas cuyo back-office gestiona la agenda, los pagos y la facturación, adoptado por una treintena de organizaciones. Tres aplicaciones de gestión que creé siguen en producción en pymes.',
      },
      {
        title: 'No me necesitas: un solo programa, una o dos personas',
        description:
          'Si toda tu actividad cabe en un solo programa, su pantalla de estadísticas suele bastar. Una hoja de cálculo bien llevada también, cuando rellenarla solo lleva unos minutos. Te lo digo en la primera opinión.',
        isOutOfScope: true,
      },
      {
        title: 'No es posible: un programa sin API ni exportación',
        description:
          'Si un programa no tiene ni API ni exportación, solo se puede leer lo que exportas tú a mano. El cuadro de mando puede aceptar ese archivo, pero esa parte seguirá siendo manual, y te lo digo antes.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: los grandes grupos ni para llevar las cuentas',
        description:
          'Un gran grupo que ya tiene un equipo de control de gestión y una herramienta de análisis en marcha no me necesita. Y el cuadro de mando muestra cifras de gestión: no sustituye ni a tu gestor contable ni las declaraciones fiscales.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo va',
    title: 'Cuatro pasos, de tu mensaje a tu primer cuadro de mando',
    intro: 'Puedes parar después de cada paso. Tus programas siguen funcionando como antes.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me escribes el nombre de tus programas y las cifras que sigues. Leo lo que publican sus editores y te respondo por correo: lo que se puede leer solo, lo que seguirá siendo manual, y si basta con una herramienta que ya tienes.',
      },
      {
        label: 'Revisión',
        title: 'Tus cifras de hoy, y lo que quieren decir',
        description:
          'Me enseñas la hoja de cálculo actual. Escribimos juntos la definición de cada cifra: lo que llamas margen, el periodo, con o sin impuestos, el programa que manda.',
      },
      {
        label: 'Presupuesto',
        title: 'Primero las cifras que cuentan',
        description:
          'Un cuadro de mando que lee uno o dos programas, o una herramienta de gestión con varios establecimientos y el presupuesto. Cada opción tiene su precio, y tú eliges.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Control sobre un mes cerrado, y en línea',
        description:
          'El cuadro de mando se compara con un mes ya terminado. Cuando las cifras cuadran, se abre en el ordenador y en el móvil, y recibes un informe escrito.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: '¿Quién puede crearme un cuadro de mando que reúna las cifras de mis programas?',
        answer: `Un desarrollador que sabe leer lo que deja salir cada uno de tus programas, y después poner esas cifras en una sola pantalla. Soy Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, y lo hago a distancia, en toda Francia, para pymes. La primera opinión es gratuita, en 48${NBSP}h, por correo. Un cuadro de mando que lee uno o dos programas cuesta de 2.500 a 7.000${NBSP}€, y una herramienta de gestión que lee varios, para varios establecimientos, de 5.000 a 15.000${NBSP}€, con presupuesto por opciones.`,
      },
      {
        question: '¿Cómo obtiene un cuadro de mando las cifras de varios programas?',
        answer:
          'Hay tres casos. El primero: el programa tiene una API, es decir, una puerta prevista por el editor para que otro programa lea los datos sin pasar por la pantalla; el cuadro de mando va entonces a buscar las cifras solo, cada noche o cada hora. El segundo: el programa sabe generar una exportación automática, un archivo enviado o depositado a una hora fija, que el cuadro de mando lee en cuanto llega. El tercero: el programa no tiene ni lo uno ni lo otro, y alguien deposita la exportación a mano. En la primera opinión te digo en qué caso está cada uno de tus programas.',
      },
      {
        question: '¿Cuánto cuesta un cuadro de mando a medida para una pyme?',
        answer: `Depende de cuántos programas hay que leer y de lo que permiten, y solo lo sé después de verlos. La primera opinión es gratuita. Para que te sitúes, estos son los precios que aparecen en este sitio: de 2.500 a 7.000${NBSP}€, pagados una sola vez, por un cuadro de mando conectado a uno o dos programas, de 5.000 a 15.000${NBSP}€ por una herramienta de gestión con varias fuentes, varios establecimientos, permisos de acceso y el presupuesto, y después de 100 a 300${NBSP}€ al mes de mantenimiento si lo quieres. Tu precio está escrito en un presupuesto por opciones, antes de cualquier desarrollo.`,
      },
      {
        question: '¿Hace falta un cuadro de mando a medida, o basta con una hoja de cálculo?',
        answer:
          'A menudo basta con una hoja de cálculo. Si solo tienes un programa, su pantalla de estadísticas ya da lo esencial, y te lo digo. Herramientas de análisis como Excel, Power BI o Looker Studio también son opciones; con cada una, la pregunta sigue siendo la misma: cómo llegan las cifras y quién las actualiza. Lo a medida merece la pena cuando alguien pasa horas cada semana copiando cifras, cuando hay que sumar varios establecimientos, o cuando cada persona solo debe ver sus propias cifras.',
      },
      {
        question: '¿Se pueden comparar las cifras con el presupuesto y con el año pasado?',
        answer:
          'Sí. El presupuesto se introduce una vez, o se toma de tu hoja de cálculo actual, y el cuadro de mando lo pone frente a lo real, mes a mes. Para el año pasado, todo depende de lo que hayan guardado tus programas: si conservan las ventas de años anteriores, las recuperamos al empezar; si no, el histórico empieza el día de la puesta en marcha y después se construye solo.',
      },
      {
        question: '¿Se puede consultar el cuadro de mando en el móvil?',
        answer:
          'Sí. El cuadro de mando es una página web protegida con un usuario, que se abre en el ordenador y en el móvil, sin aplicación que instalar. Cada persona tiene su cuenta, y tú eliges lo que ve: todos los establecimientos, o solo el suyo.',
      },
      {
        question: 'Mi programa no tiene API: ¿es posible un cuadro de mando de todos modos?',
        answer:
          'A menudo sí, con una exportación. Busca en los ajustes o en la ayuda de tu programa las palabras «exportar», «API» o «integraciones», y mira si tu plan de suscripción las incluye. Si el programa sabe enviar una exportación a una hora fija, el cuadro de mando la lee solo. Si solo se puede exportar a mano, esa parte seguirá siendo manual: te lo digo antes, y tú decides si merece la pena.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No intervengo in situ: para un cuadro de mando, todo se hace con accesos creados a tu nombre.',
      },
      {
        question: '¿Qué diferencia hay con conectar dos programas entre sí?',
        answer:
          'Conectar dos programas sirve para no teclear dos veces: una venta introducida en uno llega sola al otro. El cuadro de mando no modifica nada en tus programas: lee las cifras que duermen en varios de ellos y las muestra en un mismo sitio. Si tienes los dos problemas, te digo en la primera opinión por cuál empezar. La página «Conectar dos programas» de este sitio explica el primero.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Dejar la hoja de cálculo, seguir las horas, software del mercado o a medida, precio de un software: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Escríbeme el nombre de tus programas y las cifras que sigues',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo. Después un presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    button: 'Pedir una primera opinión',
  },
  mobileContactBar: {
    text: '¿Cifras repartidas en varios programas?',
    buttonLabel: 'Pedir una primera opinión',
  },
}
