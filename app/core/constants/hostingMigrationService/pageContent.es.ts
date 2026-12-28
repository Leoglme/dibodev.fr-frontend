import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: RFC 1035 (TTL) and RFC 5321 (MX), see `HOSTING_MIGRATION_SERVICE_OFFICIAL_SOURCES`; prices come from the other service pages of the site, the migration itself is priced by quote.
export const HOSTING_MIGRATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Cambiar de hosting sin cortes? Quién puede migrar tu web',
    description: `¿Cambiar de hosting sin cortes ni perder correos? Léo Guillaume, freelance, migra tu web. Opinión gratis en 48${NBSP}h, presupuesto fijo; mantenimiento desde 100${NBSP}€.`,
    serviceName: 'Cambio de hosting para webs WordPress, Joomla y PHP, buzones de correo incluidos',
  },
  breadcrumbLabel: 'Cambiar de hosting',
  shareImage: {
    titleLines: ['¿Cambiar de hosting?', 'Te mudo la web'],
    highlight: 'Te mudo la web',
    subtitle: 'Web, base de datos, dominio y buzones, sin cortes visibles',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Cambiar de hosting? Léo Guillaume muda tu web y tus buzones a distancia, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quieres cambiar de hosting? ',
    titleHighlight1: 'Te mudo la web',
    titlePart2: ' y los correos',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y mudo webs de un hosting a otro a distancia, en toda Francia. Copio los archivos y la base de datos, instalo la web en el nuevo hosting, la pruebo en una dirección provisional y después cambio el dominio en el momento adecuado, sin olvidar tus buzones de correo. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; después, el precio está escrito en un presupuesto fijo antes de empezar, porque depende del tamaño de la web y del número de buzones.`,
    ctaText: 'Enviar el enlace de mi web',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [`Primera opinión gratis en 48${NBSP}h`, 'Web probada antes del cambio', 'Buzones incluidos'],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'La mudanza se presupuesta',
    intro: `No muestro un precio único para un cambio de hosting: una web corporativa con una dirección de correo no pide el mismo trabajo que una tienda con diez buzones que copiar. La primera opinión es gratuita; después, el precio de la mudanza está escrito en un presupuesto fijo, antes de empezar. Para que te sitúes, estos son los precios que muestro para las intervenciones que suelen acompañarla.`,
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me envías el enlace de tu web, tu hosting actual y el que buscas si ya lo has elegido. En 48${NBSP}h te digo por correo con qué está hecha la web, dónde están tus correos, qué hay que mudar y en qué orden. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Actualización antes de la mudanza',
        price: `De 190 a 390${NBSP}€ sin IVA`,
        priceIncludingTax: `228 a 468${NBSP}€ con IVA`,
        description: `Una web antigua puede no funcionar con la versión de PHP del nuevo hosting. WordPress, el tema, los plugins y PHP actualizados: 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada.`,
        isHighlighted: false,
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Correo profesional en Gmail',
        price: `Desde 90${NBSP}€ sin IVA`,
        priceIncludingTax: `108${NBSP}€ con IVA`,
        description: `Si lees tus correos en Gmail, la mudanza es el buen momento para resolverlo: reenvío a Gmail desde 90${NBSP}€, o paso a Google Workspace desde 190${NBSP}€, y tus correos ya no dependen del hosting de la web.`,
        isHighlighted: false,
        link: { label: 'La oferta correo profesional en Gmail', to: '/es/correo-profesional-gmail' },
      },
      {
        title: 'Mantenimiento después de la mudanza',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Actualizaciones, copias de seguridad, vigilancia y correcciones cada mes en el nuevo hosting, si ya no quieres ocuparte de ello.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento y sus precios', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      'Cambio de hosting: con presupuesto tras una primera opinión gratuita, porque el precio depende del tamaño de la web y del número de buzones. El presupuesto es fijo y está escrito antes de empezar.',
      `La suscripción al nuevo hosting se paga al hosting, a tu nombre. Para un software de gestión o una aplicación, la actualización empieza en 690${NBSP}€.`,
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Enviar el enlace de mi web',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Probar primero mi web gratis',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada mudanza',
    title: 'Lo que no cambia, sea cual sea el hosting',
    intro:
      'Una mudanza mal hecha es una web que desaparece o correos que dejan de llegar, a menudo las dos cosas. De ahí estas precauciones.',
    items: [
      {
        title: 'No se modifica nada antes de que aceptes',
        description: 'La primera opinión es una lectura. La mudanza empieza cuando has dicho que sí al presupuesto.',
      },
      {
        title: 'La web antigua sigue en su sitio',
        description:
          'Copio, no muevo. El hosting antiguo se conserva unos días después del cambio, el tiempo de comprobar que todo funciona en el nuevo.',
      },
      {
        title: 'Probada antes del cambio',
        description:
          'La web se abre primero en el nuevo hosting en una dirección provisional. Páginas, formularios, administración, tienda: todo se comprueba antes de que lleguen tus visitantes.',
      },
      {
        title: 'Los buzones primero',
        description:
          'Cada dirección se apunta antes de tocar el dominio. Los buzones se vuelven a crear, se copia su contenido y se rehacen los ajustes SPF y DKIM en el nuevo hosting.',
      },
      {
        title: 'Todo sigue a tu nombre',
        description:
          'Nuevo hosting, dominio, accesos: todo está a tu nombre y lo pagas tú. Puedes cambiar de proveedor cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Dónde está la web, dónde están los correos, qué ha cambiado en el dominio y cuándo dar de baja el hosting antiguo, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro:
      'Una pequeña empresa, un autónomo o una asociación que quiere dejar su hosting (precio, caídas, soporte, versión de PHP demasiado antigua) sin perder su web ni sus correos.',
    items: [
      {
        title: 'Una web WordPress, Joomla o en PHP',
        description:
          'La web se copia tal cual, archivos y base de datos, y se instala en el nuevo hosting: o2switch, OVHcloud, IONOS, Hostinger, Infomaniak, LWS u otro. La elección es tuya.',
      },
      {
        title: 'Tus correos están en el hosting de la web',
        description:
          'Es lo que más daño hace cuando se olvida. Los correos de tu dominio llegan al servidor que indican sus registros MX. Si se cambia el dominio sin volver a crear los buzones, los correos van a un servidor donde no existen.',
        link: { label: 'La oferta correo profesional en Gmail', to: '/es/correo-profesional-gmail' },
      },
      {
        title: 'El dominio se queda donde está',
        description:
          'Cambiar de hosting no significa cambiar de registrador. Lo más habitual es que el dominio se quede con quien lo registra hoy, y que solo se modifiquen sus ajustes (los registros DNS) para apuntar al nuevo hosting.',
      },
      {
        title: 'Una web demasiado antigua para el nuevo hosting',
        description:
          'El nuevo hosting no siempre ofrece la versión antigua de PHP de tu web. Un tema o un plugin antiguo puede entonces romper la web al llegar: la primera opinión lo dice, y la actualización se hace antes o durante la mudanza.',
        link: { label: 'Precios de la actualización', to: '/es/actualizacion-php-web-software' },
      },
      {
        title: 'Te vas por las caídas',
        description:
          'Antes de mudarte, conviene saber si las caídas vienen del hosting o de la propia web. La herramienta gratuita «¿Tu hosting está caído?» de este sitio muestra el estado anunciado por seis hostings.',
        link: { label: 'Ver si mi hosting está caído', to: '/es/herramientas/hosting-caido' },
      },
      {
        title: 'Correos en spam después de la mudanza',
        description:
          'Si los ajustes SPF, DKIM y DMARC no siguen el cambio de servidor, los correos enviados desde el nuevo hosting pueden ser rechazados o clasificados como spam. Los rehago en la mudanza; la configuración sola tiene su propia página.',
        link: { label: 'La oferta correos en spam y sus precios', to: '/es/correos-en-spam-spf-dkim-dmarc' },
      },
      {
        title: 'No está pensado para: una web Wix, Shopify o Jimdo',
        description:
          'Estas webs no se pueden mudar a otro hosting: solo existen en su plataforma. Irse significa rehacer la web en otro sitio, que es otro trabajo; te lo digo en la primera opinión.',
        isOutOfScope: true,
      },
      {
        title: 'No está pensado para: la garantía de cero minutos de corte',
        description:
          'Bien preparado, el cambio no se nota: la web antigua responde hasta que la nueva toma el relevo. Pero la actualización de los DNS tarda unas horas según las redes, y no garantizo cero minutos. Sin guardias ni desplazamientos: primero por correo, después por teléfono.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo se hace',
    title: 'Cuatro pasos, de tu mensaje a la web en el nuevo hosting',
    intro: 'Puedes parar después de cada paso. No se modifica nada antes de que aceptes un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me envías el enlace de la web y tu hosting actual. Miro con qué está hecha la web, dónde están los correos y el dominio, y te respondo por correo: qué hay que mudar y en qué orden. Después recibes un presupuesto fijo.',
      },
      {
        label: 'Copia e instalación',
        title: 'La web instalada en el nuevo hosting',
        description:
          'Copio los archivos y la base de datos, instalo la web en el nuevo hosting, vuelvo a crear los buzones y copio su contenido. La web se prueba en una dirección provisional.',
      },
      {
        label: 'Cambio',
        title: 'El TTL reducido, y después los DNS cambiados',
        description: `El TTL es el tiempo, en segundos, durante el que las redes guardan en memoria un ajuste DNS (RFC${NBSP}1035). Lo reduzco con antelación, después hago que la web y los correos apunten al nuevo hosting a una hora tranquila, e instalo el certificado HTTPS.`,
      },
      {
        label: 'Comprobación',
        title: 'Todo revisado, y después el informe escrito',
        description:
          'Compruebo la web, los formularios, el envío y la recepción de correos, y que ya no llega nada al servidor antiguo. Recibes un informe escrito, con el momento en que puedes dar de baja el hosting antiguo.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: 'Quiero cambiar de hosting para mi web sin cortes y sin perder mis correos: ¿quién puede encargarse?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, muda webs WordPress, Joomla y PHP de un hosting a otro, a distancia, en toda Francia. Copio la web y la base de datos, la instalo y la pruebo en el nuevo hosting en una dirección provisional, vuelvo a crear tus buzones y copio su contenido, después cambio los DNS en el momento adecuado y rehago los ajustes SPF y DKIM. El hosting antiguo se conserva unos días. La primera opinión es gratuita, en 48${NBSP}h, por correo.`,
      },
      {
        question: '¿Cuánto cuesta un cambio de hosting?',
        answer: `La primera opinión es gratuita. La mudanza se hace con presupuesto, porque el precio depende del tamaño de la web y del número de buzones; el presupuesto es fijo y está escrito antes de empezar. Para que te sitúes, estos son los precios que muestro para las intervenciones que suelen acompañarla: la actualización de WordPress, del tema, de los plugins y de PHP cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda o una web cargada; un software de gestión o una aplicación empieza en 690${NBSP}€; el correo profesional en Gmail empieza en 90${NBSP}€; el mantenimiento cuesta de 100 a 300${NBSP}€ al mes. La suscripción al nuevo hosting se paga al hosting. Precios sin IVA (20 % en Francia).`,
      },
      {
        question: '¿Mi web se cortará durante el cambio?',
        answer:
          'Si todo está preparado, tus visitantes no ven ningún corte: la web antigua sigue en línea mientras las redes no han tenido en cuenta el nuevo ajuste, y la nueva ya está lista y probada. Durante unas horas, algunos visitantes llegan al servidor antiguo y otros al nuevo. No garantizo cero minutos, pero hago el cambio a una hora tranquila, después de reducir el TTL.',
      },
      {
        question: '¿Voy a perder correos?',
        answer:
          'Para eso sirve la preparación. Cada dirección se apunta, se vuelve a crear en el nuevo hosting y se copia su contenido antes de tocar los registros MX, que dicen a qué servidor entregar los correos de tu dominio. El buzón antiguo se conserva unos días: un correo que llegue allí durante el cambio no se pierde, lo recupero.',
      },
      {
        question: '¿Hay que cambiar también de dominio o de registrador?',
        answer:
          'No. La dirección de tu web sigue siendo la misma, y el dominio puede quedarse con quien lo registra hoy: solo se modifican sus ajustes DNS para apuntar al nuevo hosting. Transferir también el dominio es posible, pero es una operación aparte que no hago a la vez, para no cambiarlo todo de golpe.',
      },
      {
        question: '¿Qué hosting elegir?',
        answer:
          'El que te convenga: o2switch, OVHcloud, IONOS, Hostinger, Infomaniak, LWS y otros alojan muy bien una web corporativa o una tienda. No cobro ninguna comisión de ningún hosting. En la primera opinión te digo lo que necesita tu web (versión de PHP, espacio, número de buzones), y comparas las ofertas con conocimiento de causa.',
      },
      {
        question: '¿Mi web es demasiado antigua para mudarla?',
        answer: `No necesariamente, pero puede no funcionar con la versión de PHP del nuevo hosting. En ese caso, la actualización de WordPress, del tema, de los plugins y de PHP se hace primero en una copia: 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada. La primera opinión te dice si hace falta.`,
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, solo a distancia. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No me desplazo: todo se hace con los accesos al hosting antiguo y al nuevo, y al dominio.',
      },
      {
        question: '¿Cuándo puedo dar de baja el hosting antiguo?',
        answer:
          'No enseguida. Espero a que ya no llegue nada al servidor antiguo, ni visitas ni correos, y a que tus buzones estén bien copiados. El informe te dice a partir de cuándo darlo de baja. Antes, guarda una copia de seguridad completa de la web antigua, en otro lugar que no sea el hosting antiguo.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro: `Hostings que retiran las versiones antiguas de PHP, fin de PHP${NBSP}8.2, correos de OVH y o2switch, paso a Google Workspace, copias de seguridad: lo que he escrito sobre estos temas.`,
  },
  contactCta: {
    title: 'Envíame el enlace de tu web',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo. Después, un presupuesto fijo, y no se modifica nada antes de que aceptes un precio.`,
    button: 'Enviar el enlace de mi web',
  },
  mobileContactBar: {
    text: '¿Cambias de hosting?',
    buttonLabel: 'Enviar el enlace de mi web',
  },
}
