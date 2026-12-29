import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Legal facts read on 29 November 2026: Afnic holder guide (2024 edition), article L111-1 of the intellectual property code on Légifrance, "Contrat de cession de droits d'auteur" on Entreprendre.Service-Public.
export const PROJECT_TAKEOVER_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Recuperar una web o aplicación sin su desarrollador',
    description: `Tu desarrollador ya no responde: ¿quién puede recuperar tu web o tu aplicación? Léo Guillaume, desarrollador freelance, a distancia. Opinión gratis en 48${NBSP}h.`,
    serviceName: 'Recuperación de webs y aplicaciones escritas por otro desarrollador',
  },
  breadcrumbLabel: 'Recuperar una web o una aplicación',
  shareImage: {
    titleLines: ['¿Tu desarrollador ya no responde?', 'Me hago cargo de tu web'],
    highlight: 'Me hago cargo de tu web',
    subtitle: 'Accesos, copia de seguridad, revisión y presupuesto por opciones',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Tu desarrollador ya no responde? Me hago cargo de tu web o tu aplicación a distancia, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Tu desarrollador ya no responde? ',
    titleHighlight1: 'Me hago cargo de tu web',
    titlePart2: ' o de tu aplicación',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y trabajo a distancia en toda Francia. Me hago cargo de webs y aplicaciones escritas por otra persona: recupero los accesos, hago una copia de seguridad y una revisión de lo que hay, y después corrijo, actualizo o rehago, según lo que haga falta. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; después un presupuesto por opciones, y no se modifica nada antes de que aceptes un precio.`,
    ctaText: 'Pedir una primera opinión',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'No se modifica nada sin tu acuerdo',
      'Accesos y código a tu nombre',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de lo que necesites',
    intro:
      'No puedo poner precio a una recuperación sin haber visto lo que hay que recuperar. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios que ya aparecen en este sitio.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu web o de tu aplicación. En 48${NBSP}h te digo por correo lo que veo desde fuera: con qué está hecha, dónde está alojada, qué urge y qué puede esperar. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Web existente por actualizar',
        price: `De 190 a 390${NBSP}€ sin IVA`,
        priceIncludingTax: `228 a 468${NBSP}€ con IVA`,
        description:
          'Una web WordPress o Joomla, o una versión de PHP que cambiar: copia de seguridad fuera del servidor, prueba en una copia, actualización, informe escrito. El precio depende del tamaño de la web y de lo que bloquee.',
        isHighlighted: false,
        link: { label: 'La oferta de actualización y sus precios', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Web corporativa por rehacer',
        price: `Desde 1.500${NBSP}€ sin IVA`,
        description:
          'Cuando la web es demasiado antigua para repararla a un precio razonable, la rehago conservando tus textos, tus fotos, tu nombre de dominio y las direcciones de tus páginas.',
        isHighlighted: false,
      },
      {
        title: 'Aplicación hecha con una herramienta de IA',
        price: `De 900 a 1.500${NBSP}€ sin IVA`,
        description: `Es el precio de poner en seguridad una aplicación hecha con Lovable, Bolt o Cursor. La recuperación completa y la puesta en producción cuestan de 2.500 a 6.000${NBSP}€.`,
        isHighlighted: false,
        link: { label: 'La oferta de recuperación de aplicaciones IA', to: '/es/recuperar-aplicacion-lovable-bolt' },
      },
    ],
    notes: [
      `Herramienta o aplicación de gestión a medida, por recuperar o por rehacer: de 5.000 a 15.000${NBSP}€ para la mayoría de las pymes y autónomos.`,
      `Mantenimiento después, si quieres: de 100 a 300${NBSP}€ al mes.`,
      'Son precios orientativos, no un presupuesto: el precio de tu recuperación está escrito en el presupuesto por opciones, antes de cualquier modificación.',
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Pedir una primera opinión',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Probar primero mi web gratis',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada recuperación',
    title: 'Lo que no cambia, sea cual sea el proyecto',
    intro:
      'Hacerse cargo del trabajo de otra persona es entrar en una casa que no has construido. De ahí estas precauciones.',
    items: [
      {
        title: 'No se modifica nada antes de tu acuerdo',
        description:
          'La primera opinión y la revisión son una lectura. El trabajo empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'Copia de seguridad antes de cualquier intervención',
        description: 'Archivos y base de datos copiados fuera del servidor, antes de tocar nada.',
      },
      {
        title: 'Los accesos y el código siguen siendo tuyos',
        description:
          'Nombre de dominio, hosting, administración, código: todo está a tu nombre. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        title: 'Trabajo en una copia',
        description: 'Las correcciones se hacen y se comprueban en una copia, y se publican cuando todo funciona.',
      },
      {
        title: 'Un presupuesto por opciones',
        description:
          'Lo que urge, lo que puede esperar, lo que sería un extra: cada línea tiene su precio, y tú eliges.',
      },
      {
        title: 'Informe escrito',
        description: 'Qué se ha hecho, dónde están los accesos y qué habrá que vigilar, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña empresa, un autónomo o una asociación, con una web o una herramienta que la persona que la hizo ya no atiende.',
    items: [
      {
        title: 'Tu freelance o tu agencia ya no responde',
        description:
          'Los mensajes se quedan sin respuesta, o te han dicho que ya no se ocupan. La web sigue en línea, pero nadie la actualiza.',
      },
      {
        title: 'La hizo un empleado o un familiar, y se ha ido',
        description:
          'Un antiguo empleado, un becario, un sobrino. La web o la herramienta se usa todos los días, y nadie sabe dónde están los accesos.',
      },
      {
        title: 'Web WordPress hackeada o sin actualizar',
        description:
          'En noviembre de 2026 me hice cargo de una web WordPress hackeada: una página de casino aparecía en Google, y la web funcionaba con una versión de PHP que ya no recibe correcciones. Copia de seguridad, puesta en seguridad con un informe escrito, y después rediseño de la web.',
        link: {
          label: 'Comprobar si tu web WordPress está hackeada',
          to: '/es/herramientas/wordpress-hackeado-comprobar',
        },
      },
      {
        title: 'Web Joomla antigua',
        description:
          'En noviembre de 2026 me hice cargo de una web Joomla cuya plantilla se había hecho a medida en 2015: pasó a Joomla 6 y PHP 8.3 sin cambiar de aspecto.',
        link: { label: 'La oferta Joomla y sus precios', to: '/es/actualizacion-web-joomla' },
      },
      {
        title: 'Aplicación hecha con Lovable, Bolt o Cursor',
        description:
          'Un cliente había construido él mismo su herramienta de automatización con Base44 y luego Lovable. Fallaba en cada uso. La rehíce con tecnologías extendidas: es estable y se usa a diario.',
        link: { label: 'Recuperar una aplicación hecha con IA', to: '/es/recuperar-aplicacion-lovable-bolt' },
      },
      {
        title: 'Portal de clientes, intranet o programa escrito a medida',
        description:
          'Alguien lo escribió para ti, y hay que corregirlo o hacerlo evolucionar. Trabajo con PHP, Nuxt y Vue.js, TypeScript y Node.js, Python y .NET. En mi misión actual paso los días en código que no he escrito yo, y tres aplicaciones de gestión que creé entre 2020 y 2022 siguen en producción.',
      },
      {
        title: 'No es para: una urgencia en la misma hora, ni un desplazamiento',
        description:
          'No hago reparaciones en la misma hora ni intervengo in situ. Todo se hace a distancia, primero por correo y después por teléfono.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: los grandes programas de empresa',
        description:
          'No me hago cargo de un software empresarial como SAP, ni de una tecnología con la que no trabajo. Si es tu caso, te lo digo en la primera opinión, en lugar de aprender a tu costa. Junto a SAP, en cambio, puedo crear una herramienta web a partir de los archivos que exportas de él.',
        link: {
          label: 'Una herramienta web a partir de una exportación de SAP',
          to: '/es/herramienta-web-a-partir-exportacion-sap',
        },
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo va',
    title: 'Cuatro pasos, de tu mensaje a la publicación',
    intro: 'Puedes parar después de cada paso. Tu web sigue en línea durante todo el trabajo.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías el enlace. Miro lo que se ve desde fuera y te respondo por correo: con qué está hecha, qué urge, por dónde empezar.',
      },
      {
        label: 'Accesos',
        title: 'Recuperar los accesos, a tu nombre',
        description:
          'Nombre de dominio, hosting, administración de la web, código. Hacemos la lista de lo que tienes, recuperamos lo que falta, y todo se pone a tu nombre.',
      },
      {
        label: 'Revisión',
        title: 'Copia de seguridad y lectura por dentro',
        description:
          'Primero una copia de seguridad fuera del servidor. Después leo la web o el código: lo que está sano, lo que es frágil, lo que hay que rehacer.',
      },
      {
        label: 'Trabajo',
        title: 'Presupuesto por opciones, copia, publicación',
        description:
          'Eliges las opciones. Trabajo en una copia, publico cuando todo funciona, y recibes un informe escrito.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: 'Mi desarrollador ya no responde: ¿qué hago primero?',
        answer: `No toques nada en la web, y haz la lista de lo que todavía tienes: el acceso al nombre de dominio, al hosting, a la administración de la web, al código. Mira también las facturas: dicen dónde se pagan el nombre de dominio y el hosting, y hasta cuándo. Después, envíame el enlace. En 48${NBSP}h te digo gratis lo que veo desde fuera y por dónde empezar.`,
      },
      {
        question: '¿Cómo recupero mi nombre de dominio y mis accesos?',
        answer:
          'Empezamos por el nombre de dominio, porque todo depende de él. Para una dirección en .fr, la Afnic, que gestiona esa extensión, escribe en su guía del titular (edición de 2024, leída el 29 de noviembre de 2026) que el titular es la persona inscrita como tal en su base, y que puede cambiar de registrador en cualquier momento: el registrador actual debe comunicarle un código «auth-info», que se entrega al nuevo. Si el nombre está a tu nombre o al de tu empresa, puedes moverlo sin tu antiguo desarrollador. Si lo registró a su nombre, tiene que transmitírtelo: la Afnic cita este caso entre los que ve a menudo, y su sitio tiene una sección «Résoudre un litige» (resolver un litigio). Para el hosting y la administración de la web, miro contigo lo que está a tu nombre y te digo a quién escribir. Los nuevos accesos se crean a tu nombre, no al mío.',
      },
      {
        question: '¿Puedes hacerte cargo de una web o una aplicación hechas por otra persona?',
        answer:
          'Sí, es mi trabajo de todos los días. En noviembre de 2026 me hice cargo de una web WordPress hackeada, puesta en seguridad y después rehecha, y de una web Joomla cuya plantilla era de 2015, que pasó a Joomla 6 y PHP 8.3 sin cambiar de aspecto. También rehíce la herramienta de automatización que un cliente había construido con Base44 y luego Lovable. Trabajo con WordPress, Joomla, PHP, Nuxt y Vue.js, TypeScript y Node.js, Python, .NET, y con las aplicaciones hechas con Lovable, Bolt o Cursor. Un portal de clientes o una intranet escritos con estas tecnologías se recuperan de la misma manera. Si tu proyecto está escrito con otra cosa, te lo digo en la primera opinión.',
      },
      {
        question: '¿Hay que rehacerlo todo?',
        answer:
          'Pocas veces. Rehacer borra lo que ya funciona, y cuesta más. Conservo lo que está sano y rehago lo que falla. Propongo rehacer cuando la reparación costaría más que algo nuevo: una web demasiado antigua, extensiones abandonadas, un código que nadie puede hacer evolucionar. En ese caso, el presupuesto muestra las dos opciones, con su precio, y tú eliges.',
      },
      {
        question: '¿Cuánto cuesta recuperar una web o una aplicación?',
        answer: `Depende de lo que necesites, y solo lo sé después de mirar. La primera opinión es gratuita. Para que te sitúes, estos son los precios que aparecen en este sitio: de 190 a 390${NBSP}€ por actualizar una web existente (PHP, WordPress, Joomla), desde 1.500${NBSP}€ por rehacer una web corporativa, de 900 a 1.500${NBSP}€ por poner en seguridad una aplicación hecha con una herramienta de IA y de 2.500 a 6.000${NBSP}€ por recuperarla y ponerla en producción, de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas de gestión a medida. Tu precio está escrito en un presupuesto por opciones, antes de cualquier modificación.`,
      },
      {
        question: '¿De quién es el código de mi web?',
        answer:
          'En derecho francés, depende de lo que se escribió entre tú y la persona que la hizo. Según el artículo L111-1 del Código de la propiedad intelectual francés (leído en Légifrance el 29 de noviembre de 2026), el autor de una obra tiene derechos sobre ella por el solo hecho de haberla creado, y un contrato de encargo no se los quita por sí solo. Según la ficha «Contrat de cession de droits d’auteur» del sitio oficial Entreprendre.Service-Public (verificada el 3 de mayo de 2024), una cesión debe hacerse por escrito y enumerar los derechos cedidos; en el caso de un software creado por un empleado en el ejercicio de sus funciones, los derechos patrimoniales pasan automáticamente al empleador. Así que relee el presupuesto, el contrato o las condiciones de tu antiguo proveedor y, si hay desacuerdo, consulta a un jurista: yo no lo soy. Por mi parte, el código que escribo se guarda en un repositorio a tu nombre, con los accesos.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No intervengo in situ: para una web o una aplicación, todo se hace con los accesos.',
      },
      {
        question: '¿Y si han hackeado mi web?',
        answer:
          'Entonces empezamos por ahí. Hago una copia de seguridad del estado actual, pongo la web en seguridad y te escribo lo que he encontrado. Es lo que hice en noviembre de 2026 con una web WordPress en la que una página de casino aparecía en Google: la web funcionaba con una versión de PHP que ya no recibe correcciones. Si tu web es WordPress, el comprobador gratuito de WordPress hackeado de este sitio ya te da una primera respuesta. La limpieza se presupuesta después de la primera opinión gratuita.',
      },
      {
        question: 'Y después de la recuperación, ¿quién se ocupa?',
        answer: `Tú, otro desarrollador o yo: los accesos y el código están a tu nombre, y el informe escrito dice dónde está todo. Si quieres que siga yo, el mantenimiento cuesta de 100 a 300${NBSP}€ al mes, según lo que haya que seguir.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Web hackeada, versión de PHP abandonada, paso a Joomla 6, aplicación hecha con IA, freelance o agencia: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Envíame el enlace de tu web o de tu aplicación',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo. Después un presupuesto por opciones, y no se modifica nada antes de que aceptes un precio.`,
    button: 'Pedir una primera opinión',
  },
  mobileContactBar: {
    text: '¿Una web o una aplicación por recuperar?',
    buttonLabel: 'Pedir una primera opinión',
  },
}
