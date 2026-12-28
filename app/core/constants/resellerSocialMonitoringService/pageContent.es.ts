import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: Meta developer documentation and terms, public prices of Metricool, Hootsuite and Brandwatch (see `RESELLER_SOCIAL_MONITORING_SERVICE_OFFICIAL_SOURCES`); the prices come from the price monitoring, software integration and maintenance offers of the site.
export const RESELLER_SOCIAL_MONITORING_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién comprueba si los distribuidores hablan de nuestras marcas?',
    description: `Léo Guillaume (Dibodev) crea la herramienta que revisa cada semana lo que publican tus distribuidores, de 5.000 a 15.000${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Desarrollo de herramientas a medida para seguir lo que publican los distribuidores de una marca en Instagram y Facebook',
  },
  breadcrumbLabel: 'Seguimiento de publicaciones de distribuidores',
  shareImage: {
    titleLines: ['¿Tus distribuidores hablan de ti?', 'Una revisión cada semana'],
    highlight: 'Una revisión cada semana',
    subtitle: 'Instagram y Facebook, distribuidor por distribuidor, con exportación a Excel',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede comprobar cada semana que tus distribuidores hablan de tus marcas en Instagram y Facebook? Léo Guillaume crea la herramienta, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién comprueba si los distribuidores hablan de nuestras marcas ',
    titleHighlight1: 'en Instagram y Facebook',
    titlePart2: '?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Creo la herramienta que registra cada semana lo que tus distribuidores publican sobre tus marcas, por los accesos oficiales de Meta, y que muestra quién no ha publicado nada. A distancia, en toda Francia.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo. Una revisión sencilla empieza en 2.500${NBSP}€; una herramienta a medida cuesta de 5.000 a 15.000${NBSP}€, con presupuesto por opciones.`,
    ctaText: 'Describir mi red de distribuidores',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Los accesos oficiales de Meta, nada más',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de tu lista de distribuidores',
    intro:
      'No puedo presupuestar este trabajo sin haber visto tu lista: todo depende del número de marcas y de países, de las redes que hay que seguir y de lo que quieres leer al final. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías la lista de tus distribuidores y el nombre de tus marcas. En 48${NBSP}h te digo por correo lo que se puede leer por la vía oficial, lo que no, y si bastaría con un programa del mercado. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Revisión sencilla',
        price: `Desde 2.500${NBSP}€`,
        description:
          'Es mi precio de partida para una automatización. Por ejemplo: una marca, una lista corta de cuentas de Instagram y un archivo Excel que se rellena cada semana, sin panel.',
        isHighlighted: false,
      },
      {
        title: 'Herramienta de seguimiento a medida',
        price: `De 5.000 a 15.000${NBSP}€`,
        description:
          'Es mi referencia para la mayoría de las herramientas de gestión a medida. Resultados por distribuidor, marca y país, historial, panel web, exportación a Excel y resumen por correo. El precio se fija en el presupuesto antes de empezar.',
        isHighlighted: false,
        link: { label: 'Los precios de mercado del software a medida', to: '/es/precio-software-a-medida' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones. Meta cambia sus accesos y tus distribuidores cambian de cuenta: el mantenimiento también sirve para eso. La herramienta sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      'Leer páginas de Facebook que no gestionas depende de una autorización de Meta. El presupuesto lo pone como opción aparte, que no empiezo hasta que Meta haya dado su aprobación.',
      'Son precios orientativos, no un presupuesto: el precio de tu herramienta está escrito en el presupuesto por opciones, después de ver tu lista.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mi red de distribuidores',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero mi pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que hace la herramienta',
    title: 'Lo que lees cada semana, sin abrir una sola página',
    intro: 'La misma revisión que a mano, pero hecha para todos los distribuidores, y siempre de la misma manera.',
    items: [
      {
        title: 'Las publicaciones que citan tus marcas',
        description:
          'La herramienta lee el texto de cada publicación y busca lo que has elegido: el nombre de tu cuenta, un hashtag, una marca o una gama, con sus variantes.',
      },
      {
        title: 'El número, la fecha y el enlace',
        description:
          'Para cada distribuidor, cuántas publicaciones en la semana, en qué fecha, y un enlace a cada una para verla con un clic.',
      },
      {
        title: 'Los distribuidores que no han publicado nada',
        description:
          'Suele ser la lista más útil. La herramienta separa a los que no han dicho nada de tus marcas de aquellos cuya cuenta no se ha podido leer: nunca se confunden.',
      },
      {
        title: 'Un panel web',
        description:
          'Por distribuidor, marca, país y periodo. El historial se construye semana tras semana, y ves quién publica más y quién deja de hacerlo.',
      },
      {
        title: 'La exportación a Excel y el resumen por correo',
        description:
          'Cada semana, un correo breve llega a las personas elegidas. Todo se exporta a Excel, para preparar una reunión o completar un archivo existente.',
      },
      {
        title: 'El código y los accesos a tu nombre',
        description:
          'La aplicación declarada en Meta está a nombre de tu empresa, y el código está en un repositorio a tu nombre. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una marca, un fabricante o un mayorista que vende a través de decenas de distribuidores y quiere saber cuáles hablan de sus productos.',
    items: [
      {
        title: 'Alguien abre las páginas una por una cada semana',
        description:
          'Una persona de marketing recorre las cuentas de Instagram y Facebook, apunta lo que ve en una hoja de cálculo y vuelve a empezar la semana siguiente. Cuando no está, nadie lo hace.',
      },
      {
        title: 'Decenas de distribuidores, varias marcas',
        description:
          'A mano, se revisan los más grandes y se olvidan los demás. La herramienta sigue toda la lista, y cada publicación queda clasificada en la marca correcta.',
      },
      {
        title: 'Envías imágenes y quieres saber si se usan',
        description:
          'Mandas fotos, textos y un hashtag para cada lanzamiento. Los resultados muestran qué distribuidores han publicado con ese hashtag, y en qué fecha.',
      },
      {
        title: 'Tus comerciales preparan sus visitas',
        description:
          'Antes de ver a un distribuidor, el comercial abre su ficha y lee lo que ha publicado sobre tus marcas en los últimos meses. La conversación parte de hechos.',
      },
      {
        title: 'También sigues los precios en esos distribuidores',
        description:
          'Suele ser la misma lista y el mismo equipo. Las dos herramientas pueden compartir la lista de distribuidores y el panel.',
        link: {
          label: 'La oferta para seguir los precios en tus distribuidores',
          to: '/es/seguimiento-precios-competencia',
        },
      },
      {
        title: 'Tus distribuidores no tienen tus imágenes a mano',
        description:
          'Si publican poco, a veces es porque buscan tus imágenes en correos antiguos. Un portal les da las correctas, siempre al día.',
        link: { label: 'La oferta de portal para tus distribuidores', to: '/es/portal-distribuidores-a-medida' },
      },
      {
        title: 'No es para: seguir unas pocas cuentas o escuchar toda la web',
        description: `Para comparar las cifras de unas pocas cuentas, Metricool suele bastar: 5 perfiles de competidores en el plan gratuito, hasta 100 en el plan Starter, desde 16${NBSP}€ al mes sin IVA con pago anual. Para saber lo que se dice de tu marca en general, Hootsuite incluye la escucha de redes sociales a partir de su plan Standard, a 99 dólares por usuario y mes, impuestos no incluidos, con pago anual; Brandwatch la ofrece con presupuesto a petición. Precios leídos en sus webs el 28 de diciembre de 2026. Si uno de ellos cubre lo que necesitas, te lo digo en la primera opinión.`,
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
    title: 'Seis pasos, de tu lista al resumen de la semana',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías la lista de distribuidores, con sus cuentas si las tienes, y tus marcas. Te respondo por correo: lo que se puede leer, lo que no, un orden de precio.',
      },
      {
        label: 'Reglas de la revisión',
        title: 'Lo que cuenta como mención',
        description:
          'Nombres de marcas, hashtags, faltas habituales, palabras que descartar: escribimos la lista juntos. Es la que decide si una publicación se cuenta.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada línea tiene su precio',
        description:
          'Instagram, Facebook, panel, correo semanal, otros países: tú eliges, y el precio se fija antes de empezar.',
      },
      {
        label: 'Accesos de Meta',
        title: 'Las autorizaciones, a tu nombre',
        description:
          'Preparo la aplicación y el expediente que pide Meta, y tu empresa lo presenta. Solo Meta decide su respuesta y su plazo. Por eso empezamos por lo que ya está abierto.',
      },
      {
        label: 'Construcción',
        title: 'La herramienta, comparada con tu revisión a mano',
        description:
          'Construyo la herramienta por etapas. Durante unas semanas comparamos sus resultados con los de la persona que recorría las páginas, y corregimos las diferencias.',
      },
      {
        label: 'Puesta en marcha',
        title: 'El resumen sale solo',
        description:
          'El correo de la semana llega a las personas adecuadas. Recibes un informe escrito: cómo añadir un distribuidor o una palabra clave, y qué mirar cuando una cuenta deja de leerse.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede comprobar cada semana que nuestros distribuidores hablan de verdad de nuestras marcas en Instagram y Facebook?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, crea la herramienta que hace esta revisión, a distancia, en toda Francia. Cada semana, la herramienta recoge por los accesos oficiales de Meta las publicaciones de tus distribuidores que citan tus marcas, con su número, su fecha y su enlace, y la lista de los que no han publicado nada. Todo se lee en un panel web, con exportación a Excel y un resumen por correo. Una revisión sencilla empieza en 2.500${NBSP}€, una herramienta a medida cuesta de 5.000 a 15.000${NBSP}€ en la mayoría de los casos, y el mantenimiento de 100 a 300${NBSP}€ al mes. En Instagram, las cuentas tienen que ser profesionales; en Facebook, hace falta la autorización de Meta. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿Cómo saber qué distribuidores nunca publican sobre nuestros productos?',
        answer:
          'Hay que leer toda la lista, cada semana, y guardar el historial: es lo que hace la herramienta. Muestra los distribuidores sin ninguna publicación sobre tus marcas desde hace una semana, un mes o un trimestre. Pone aparte a aquellos cuya cuenta no se puede leer, para no acusar a nadie por error. Un límite que conviene conocer: la herramienta lee textos. Una foto de tu producto publicada sin nombrarte no se cuenta.',
      },
      {
        question: '¿Permite Meta recoger las publicaciones de nuestros distribuidores?',
        answer:
          'Sí por los accesos oficiales, no con un robot que recorre las páginas. Las condiciones de Meta prohíben recoger datos por medios automatizados sin su autorización previa, y tanto Facebook como Instagram lo recuerdan en su archivo robots.txt. Por eso solo uso los accesos previstos. Para Instagram, la función Business Discovery da las publicaciones de otras cuentas profesionales. Para Facebook, la función de acceso al contenido público de las páginas da las publicaciones de páginas que no gestionas, después de que Meta examine la aplicación y verifique tu empresa. Páginas de Meta leídas el 28 de diciembre de 2026.',
      },
      {
        question: '¿Qué no puede ver la herramienta?',
        answer:
          'Las cuentas de Instagram personales o privadas, y las cuentas profesionales con límite de edad: el acceso oficial no las da. Tampoco las historias: no forman parte de las publicaciones que devuelve ese acceso. En Facebook, el acceso cubre las páginas, no los perfiles personales. En la primera opinión miro contigo qué distribuidores están en ese caso. Esos hay que seguir revisándolos a mano, y el panel lo dice claramente. Reglas leídas en la documentación de Meta el 28 de diciembre de 2026.',
      },
      {
        question: '¿Y si Meta niega el acceso a las páginas de Facebook?',
        answer:
          'No puedo prometer su respuesta. Quedan dos vías. La más sencilla: pedir a los distribuidores que etiqueten tu marca en sus publicaciones. El acceso de Meta permite a una marca leer las publicaciones en las que está etiquetada su propia cuenta profesional de Instagram, y aquellas en las que lo está su página de Facebook; para Facebook, puede pedirse la misma autorización. La otra vía: un distribuidor da acceso a su propia cuenta, lo que requiere su acuerdo y, también aquí, un examen de la aplicación por parte de Meta. Mientras tanto, la herramienta funciona con Instagram y la parte de Facebook queda como opción del presupuesto, sin empezar.',
      },
      {
        question: '¿Hace falta una herramienta a medida o un programa de escucha de redes sociales?',
        answer:
          'Un programa del mercado sirve para comparar las cifras de unas pocas cuentas, o para escuchar lo que se dice de tu marca en general. Metricool, Hootsuite y Brandwatch lo hacen, y cito sus precios más arriba en esta página. Lo hecho a medida se justifica cuando la pregunta parte de tu lista: todos tus distribuidores, tus marcas, tus países y, sobre todo, los que no han publicado nada, con una exportación en el formato de tu archivo. En la primera opinión te digo cuál de los dos te conviene, aunque la respuesta sea «contrata una suscripción».',
      },
      {
        question: '¿Cuánto cuesta, y se puede conectar a un programa que ya tenemos?',
        answer: `Una revisión sencilla empieza en 2.500${NBSP}€, y una herramienta completa cuesta de 5.000 a 15.000${NBSP}€ en la mayoría de los casos. Si ya tienes un portal de distribuidores o un programa comercial, la revisión se puede añadir ahí: un complemento conectado a un programa existente cuesta de 2.500 a 7.000${NBSP}€, pagado una sola vez. El mantenimiento cuesta después de 100 a 300${NBSP}€ al mes. El plazo está escrito en el presupuesto, junto al precio, sin contar el tiempo de respuesta de Meta, que no depende de mí.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Programa del mercado o a medida, el precio de una herramienta de gestión, cuándo dejar Excel, los límites del no-code: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Envíame tu lista de distribuidores',
    description: `Cuántos son, qué marcas sigues, y cómo lo revisas hoy. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mi red de distribuidores',
  },
  mobileContactBar: {
    text: '¿Distribuidores que seguir en Instagram?',
    buttonLabel: 'Describir mi red',
  },
}
