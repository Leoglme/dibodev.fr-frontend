import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 6 December 2026: php.net "Supported Versions", cybermalveillance.gouv.fr guides on updates and backups (see `MAINTENANCE_SERVICE_OFFICIAL_SOURCES`).
export const MAINTENANCE_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede mantener mi web o mi app y cuánto cuesta?',
    description: `¿Quién se ocupa del mantenimiento de tu web o tu aplicación? Léo Guillaume (Dibodev), a distancia, de 100 a 300${NBSP}€ al mes. Opinión gratis en 48${NBSP}h.`,
    serviceName: 'Mantenimiento mensual de webs y aplicaciones',
  },
  breadcrumbLabel: 'Mantenimiento de web o aplicación',
  shareImage: {
    titleLines: ['¿Quién mantiene tu web?', 'Me ocupo yo, cada mes'],
    highlight: 'Me ocupo yo, cada mes',
    subtitle: 'Actualizaciones, copias de seguridad, vigilancia y correcciones',
    badge: 'De 100 a 300 € al mes',
    alt: '¿Quién mantiene tu web o tu aplicación? Léo Guillaume se ocupa cada mes, a distancia, de 100 a 300 € al mes',
  },
  hero: {
    titlePart1: '¿Quién puede ocuparse del mantenimiento de mi web o de mi aplicación? ',
    titleHighlight1: 'Me ocupo yo, cada mes',
    titlePart2: `, de 100 a 300${NBSP}€`,
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y trabajo a distancia en toda Francia. Me ocupo de tu web o de tu aplicación a lo largo del tiempo: cada mes hago las actualizaciones, reviso las copias de seguridad, vigilo y corrijo lo que se rompe. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; después el mantenimiento cuesta de 100 a 300${NBSP}€ al mes según lo que haya que seguir, y no se modifica nada antes de que aceptes un precio.`,
    ctaText: 'Pedir una primera opinión',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Precio mensual por escrito antes de empezar',
      'Accesos y código a tu nombre',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'Un precio al mes, según lo que haya que seguir',
    intro:
      'Una web corporativa al día no pide el mismo seguimiento que una herramienta de gestión que se usa a diario. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios que ya aparecen en este sitio.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu web o de tu aplicación. En 48${NBSP}h te digo por correo lo que veo desde fuera: con qué está hecha, si está al día y qué debería cubrir un seguimiento mensual. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Mantenimiento de una web o una herramienta a medida',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones y correcciones. Las evoluciones más importantes se presupuestan aparte. El precio depende de lo que haya que seguir.',
        isHighlighted: false,
      },
      {
        title: 'Seguimiento mensual de una web actualizada',
        price: `100${NBSP}€ sin IVA al mes`,
        description:
          'Actualizaciones mensuales y vigilancia, después de una actualización de PHP, WordPress o Joomla. Sin permanencia.',
        isHighlighted: false,
        link: { label: 'La oferta de actualización y sus precios', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Puesta al día antes del seguimiento',
        price: `190 o 390${NBSP}€ sin IVA`,
        priceIncludingTax: `228 o 468${NBSP}€ con IVA`,
        description: `Cuando la web se ha quedado atrás, la ponemos al día una vez antes de seguirla: actualización de PHP y WordPress, 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada. Copia de seguridad fuera del servidor, prueba en una copia, informe escrito.`,
        isHighlighted: false,
        link: { label: 'La oferta de actualización y sus precios', to: '/es/actualizacion-php-web-software' },
      },
    ],
    notes: [
      'Lo que el mantenimiento no cubre: una función nueva, una evolución importante o un rediseño. Se presupuestan aparte, antes de empezar.',
      'Son precios orientativos, no un presupuesto: el precio mensual de tu mantenimiento está escrito en el presupuesto por opciones, antes de cualquier intervención.',
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Pedir una primera opinión',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Probar primero mi web gratis',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada mantenimiento',
    title: 'Lo que no cambia, sea cual sea la tarifa',
    intro: 'El mantenimiento es un trabajo que no se ve cuando está bien hecho. Por eso estas reglas, por escrito.',
    items: [
      {
        title: 'No se modifica nada sin tu acuerdo',
        description:
          'La primera opinión solo lee lo que hay. El mantenimiento empieza cuando has dicho que sí a un precio mensual y a la lista de lo que cubre.',
      },
      {
        title: 'Copias de seguridad guardadas en otro sitio',
        description: 'Archivos y base de datos copiados fuera del servidor de la web, y revisados cada mes.',
      },
      {
        title: 'Actualizaciones comprobadas',
        description:
          'Una copia de seguridad antes de cada actualización, y después una revisión de las páginas y los formularios. Las actualizaciones delicadas pasan antes por una copia.',
      },
      {
        title: 'Los accesos y el código siguen siendo tuyos',
        description:
          'Nombre de dominio, alojamiento, administración, código: todo está a tu nombre. El mantenimiento no es obligatorio, y puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        title: 'Lo que queda fuera se dice antes',
        description:
          'Si una petición va más allá del mantenimiento, te lo digo y te envío un presupuesto. No se factura nada de más sin tu acuerdo.',
      },
      {
        title: 'Informe escrito',
        description:
          'Lo que se ha actualizado, lo que se ha corregido y lo que habrá que vigilar, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una pequeña empresa, un autónomo o una asociación, con una web o una herramienta que se usa a diario y que nadie sigue de cerca.',
    items: [
      {
        title: 'Una web WordPress o Joomla que nadie actualiza',
        description: `La web funciona, pero nadie hace las actualizaciones. En el estudio que hice sobre 19.854 webs de ayuntamientos franceses (recogida del 15 y 16 de noviembre de 2026), el 35,6${NBSP}% de los 4.887 sitios que muestran su versión de PHP usan una versión que ya no recibe correcciones de seguridad.`,
        link: {
          label: 'Leer el estudio sobre las webs de ayuntamientos',
          to: '/es/estudio-webs-ayuntamientos-franceses',
        },
      },
      {
        title: 'Una web que se acaba de actualizar',
        description: `Después de una actualización de PHP, WordPress o Joomla, el seguimiento mensual de 100${NBSP}€ mantiene la web al día cada mes, para no volver al punto de partida dentro de dos años.`,
        link: { label: 'La oferta de actualización y sus precios', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Una herramienta de gestión o una aplicación a medida',
        description:
          'Un software de gestión, un área de clientes, una herramienta de reservas. Tres aplicaciones de gestión que escribí en Kodeva entre 2020 y 2022 siguen en producción en pymes: sé lo que pide una herramienta que tiene que durar años.',
      },
      {
        title: 'Una aplicación que usan tus clientes',
        description:
          'De 2023 a 2025 trabajé en Izidoor, un software de reservas en línea adoptado por una treintena de organizaciones. Cuando los clientes lo usan a diario, una actualización se prepara y se comprueba.',
      },
      {
        title: 'Tu desarrollador ya no responde',
        description:
          'Si ya nadie tiene los accesos ni el código, primero hay que recuperar la web o la aplicación. El mantenimiento viene después.',
        link: { label: 'La página de recuperación de webs y aplicaciones', to: '/es/recuperar-web-aplicacion' },
      },
      {
        title: 'No es para: una web hecha con un creador en línea',
        description:
          'Con Wix, Jimdo u otro creador de webs en línea, es el proveedor quien hace las actualizaciones técnicas. No me necesitas para eso.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: guardias de noche y fin de semana',
        description:
          'No prometo intervenciones de noche ni en fin de semana, ni reparaciones en la hora. Una gran plataforma que lo necesite debe recurrir a un equipo con servicio de guardia.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: el desplazamiento',
        description:
          'No intervengo in situ. Todo se hace a distancia, con los accesos, primero por correo y después por teléfono.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Cuatro pasos, de tu mensaje al seguimiento mensual',
    intro: 'Puedes parar después de cada paso. Tu web sigue en línea durante todo el trabajo.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías el enlace. Miro lo que se ve desde fuera y te respondo por correo: con qué está hecha, si está al día, qué urge.',
      },
      {
        label: 'Revisión',
        title: 'Accesos, copia de seguridad, lectura',
        description:
          'Me das los accesos, a tu nombre. Hago una copia de seguridad fuera del servidor y después miro las versiones, las extensiones y lo que puede romperse.',
      },
      {
        label: 'Puesta al día',
        title: 'Solo si la web se ha quedado atrás',
        description: `Si la web está demasiado atrasada para seguirla tal cual, la ponemos al día una vez: 190 o 390${NBSP}€ para una web, con presupuesto para una herramienta a medida.`,
      },
      {
        label: 'Cada mes',
        title: 'Actualizaciones, copias, informe',
        description:
          'El precio mensual y lo que cubre se escriben antes de empezar. Después, cada mes, actualizo, reviso las copias de seguridad, corrijo, y recibes un informe escrito.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: '¿Quién puede ocuparse del mantenimiento de mi web o de mi aplicación?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, lo hace a distancia para empresas de toda Francia. Me ocupo de webs WordPress y Joomla, webs en PHP y aplicaciones a medida escritas con Nuxt y Vue.js, TypeScript y Node.js, Python o .NET. Cada mes hago las actualizaciones, reviso las copias de seguridad, vigilo la web y corrijo lo que se rompe. La primera opinión es gratuita, en 48${NBSP}h, por correo.`,
      },
      {
        question: '¿Cuánto cuesta al mes el mantenimiento de una web?',
        answer: `En Dibodev, el mantenimiento de una web o una herramienta a medida cuesta de 100 a 300${NBSP}€ al mes, según lo que haya que seguir. Después de una actualización de PHP, WordPress o Joomla, el seguimiento mensual cuesta 100${NBSP}€ al mes, sin permanencia. Si antes hay que poner la web al día, la actualización de PHP y WordPress cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: '¿Qué incluye una tarifa de mantenimiento y qué no incluye?',
        answer:
          'El mantenimiento incluye el alojamiento, las copias de seguridad, las actualizaciones y las correcciones, con un informe escrito. No incluye una función nueva, una evolución importante ni un rediseño: se presupuestan aparte, antes de empezar. La lista exacta de lo que cubre tu tarifa se escribe antes de empezar.',
      },
      {
        question: '¿De verdad necesita mantenimiento una web pequeña?',
        answer: `No necesariamente cada mes, pero una web que nunca se actualiza acaba funcionando con programas sin correcciones. Según php.net (página «Supported Versions», leída el 6 de diciembre de 2026), PHP 8.2 ya no recibe correcciones de seguridad después del 31 de diciembre de 2026. En mi estudio sobre 19.854 webs de ayuntamientos franceses, el 9,3${NBSP}% de los sitios que muestran su versión de PHP usan PHP 8.2. Cybermalveillance.gouv.fr, el servicio nacional francés de asistencia a las víctimas de ciberataques, recuerda que los programas de uso diario tienen fallos de seguridad y que las actualizaciones sirven para corregirlos.`,
      },
      {
        question: 'Mi web lleva años sin actualizarse: ¿se puede empezar un mantenimiento igualmente?',
        answer: `Sí, pero empezamos poniéndola al día una vez. Para una web WordPress, cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada, con copia de seguridad fuera del servidor, prueba en una copia e informe escrito. Para una herramienta a medida, el precio va con presupuesto. Después, el seguimiento mensual mantiene la web al día.`,
      },
      {
        question: '¿Qué pasa si mi web se cae?',
        answer:
          'Primero miro si el fallo viene de la web o del alojamiento: la herramienta gratuita «¿Tu hosting está caído?» de este sitio muestra el estado anunciado por seis proveedores de alojamiento. Si es la web, la reparo, y la copia de seguridad permite volver a un estado que funcionaba. Cybermalveillance.gouv.fr aconseja además guardar una copia en un lugar distinto al de los datos originales y comprobar que se puede restaurar. Nadie puede prometer cero caídas; no hago guardias de noche ni de fin de semana.',
      },
      {
        question: '¿Puedo dejar el mantenimiento o cambiar de proveedor?',
        answer:
          'Sí. El seguimiento mensual de una web actualizada no tiene permanencia. Los accesos y el código están a tu nombre, y el informe escrito dice dónde está todo: puedes retomar el control, o confiar la web a otra persona, cuando quieras.',
      },
      {
        question: 'Mi web está hecha con Wix o Jimdo: ¿necesito mantenimiento?',
        answer:
          'Para la parte técnica, no: con un creador de webs en línea, es el proveedor quien hace las actualizaciones. Te queda mantener al día tus textos y tu información. El mantenimiento que propongo es para las webs y aplicaciones de las que tienes el código y el alojamiento.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No intervengo in situ: para una web o una aplicación, todo se hace con los accesos.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Fin de PHP 8.2, alojamientos que dejan las versiones antiguas, copias de seguridad, webs pirateadas, freelance o agencia: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Envíame el enlace de tu web o de tu aplicación',
    description: `Primera opinión gratis en 48${NBSP}h, por correo. Después un presupuesto por opciones con el precio mensual, y no se modifica nada sin tu acuerdo.`,
    button: 'Pedir una primera opinión',
  },
  mobileContactBar: {
    text: '¿Una web o una aplicación que mantener?',
    buttonLabel: 'Pedir una primera opinión',
  },
}
