import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Prices read on 29 November 2026 in the site's own pages (inventory software test, budget estimator, llms.txt); no outside legal or publisher fact is stated.
export const SOFTWARE_INTEGRATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede conectar mi programa de stock y facturación?',
    description: `¿Tecleas los mismos datos en dos programas? Conecto stock, facturación, tienda online y contabilidad, a distancia. Primera opinión gratis en 48${NBSP}h.`,
    serviceName: 'Conexión a medida entre dos programas para eliminar la doble entrada de datos',
  },
  breadcrumbLabel: 'Conectar dos programas',
  shareImage: {
    titleLines: ['¿Tus programas no se hablan?', 'Los conecto'],
    highlight: 'Los conecto',
    subtitle: 'Stock, facturación, tienda online, contabilidad: se acabó teclear dos veces',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Tus programas no se hablan? Los conecto para que dejes de teclear dos veces, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Tus programas no se hablan? ',
    titleHighlight1: 'Los conecto',
    titlePart2: ' para que dejes de teclear dos veces',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y trabajo a distancia en toda Francia. Conecto los programas que una pequeña empresa ya utiliza (stock, presupuestos y facturas, tienda online, CRM, contabilidad, planificación, hoja de cálculo) para que el mismo dato no se teclee dos veces: con una exportación y una importación automáticas, con una conexión directa entre los dos programas, o con una pequeña herramienta colocada entre ellos. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; un complemento a medida conectado a tus programas cuesta de 2.500 a 7.000${NBSP}€, con presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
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
    title: 'El precio depende de lo que permitan tus dos programas',
    intro:
      'No puedo poner precio a un enlace entre dos programas sin haberlos visto: todo depende de lo que cada uno deja salir y entrar. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios que ya aparecen en este sitio.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me escribes el nombre de tus dos programas y lo que vuelves a teclear de uno a otro. En 48${NBSP}h te digo por correo si el enlace es posible, por qué vía, y si ya existe un conector hecho. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Complemento a medida conectado a tus programas',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description: `Es el orden de precio que da el test de gestión de stock de este sitio: de 2.500 a 4.000${NBSP}€ para un equipo de 2 a 4 personas con un solo almacén, de 4.000 a 7.000${NBSP}€ para un equipo más grande o varios almacenes. Se paga una sola vez, además de tu suscripción actual.`,
        isHighlighted: false,
        link: { label: 'El test de gestión de stock', to: '/es/herramientas/software-gestion-de-stock' },
      },
      {
        title: 'Automatización con IA',
        price: `Desde 2.500${NBSP}€ sin IVA`,
        description:
          'Cuando lo que hay que copiar no llega a un programa sino en un correo o en un PDF: un pedido, una factura de proveedor, un albarán. La herramienta lo lee, te lo enseña, y tú validas antes de que lo escriba en tu programa.',
        isHighlighted: false,
      },
      {
        title: 'Herramienta de gestión a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Cuando el verdadero problema es la hoja de cálculo que hace de puente entre todos tus programas. Una herramienta hecha para ti la sustituye y sigue conectada a tu facturación y a tu contabilidad. Es el precio de la mayoría de las herramientas de pymes y autónomos.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
    ],
    notes: [
      'Si basta con un conector ya hecho, del editor de uno de tus programas o de otro sitio, te lo digo en la primera opinión: no necesitas ningún desarrollo.',
      `Mantenimiento después, si quieres: de 100 a 300${NBSP}€ al mes.`,
      'Son precios orientativos, no un presupuesto: el precio de tu enlace está escrito en el presupuesto por opciones, después de haber visto los dos programas.',
      'Precios sin IVA (20 % en Francia). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Pedir una primera opinión',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Hacer primero el test de gestión de stock',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'En cada proyecto',
    title: 'Lo que no cambia, sean cuales sean tus programas',
    intro: 'Conectar dos programas es tocar tus facturas, tu stock, tus clientes. De ahí estas precauciones.',
    items: [
      {
        title: 'No se desarrolla nada antes de tu acuerdo',
        description:
          'La primera opinión y la revisión son una lectura. El trabajo empieza cuando has dicho sí a un precio.',
      },
      {
        title: 'Conservas tus programas',
        description:
          'No te pido que los cambies. El enlace se añade a lo que ya utilizas, y tu equipo conserva sus costumbres.',
      },
      {
        title: 'Un presupuesto por opciones',
        description:
          'El enlace que más tiempo te ahorra, los que pueden esperar, lo que sería un extra: cada línea tiene su precio, y tú eliges.',
      },
      {
        title: 'Primero una prueba con datos de test',
        description:
          'El enlace funciona primero con una exportación o con una cuenta de prueba. Tus facturas reales y tu stock real solo se tocan cuando las cifras cuadran.',
      },
      {
        title: 'Los accesos y el código siguen siendo tuyos',
        description:
          'Las claves de acceso a tus programas se crean a tu nombre, y el código se guarda en un repositorio a tu nombre. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        title: 'Informe escrito',
        description:
          'Qué pasa de un programa a otro, en qué momento, dónde leer el registro de las transferencias y qué hacer si una falla, en un lenguaje claro.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién está pensado, y para quién no',
    intro: 'Una pequeña empresa de 2 a 30 personas, que conserva sus programas y copia los mismos datos de uno a otro.',
    items: [
      {
        title: 'El stock y la facturación no se hablan',
        description:
          'Tienes un programa de stock como Odoo, Erplain o Dolibarr, y otro para tus presupuestos y tus facturas. Cada venta se teclea dos veces, y el stock es falso en cuanto alguien olvida la segunda.',
      },
      {
        title: 'Los pedidos de la tienda online se copian a mano',
        description:
          'Llega un pedido a la web, alguien lo vuelve a teclear en la facturación y después saca los artículos del stock a mano. Por la noche, la web sigue vendiendo un producto que ya no tienes.',
      },
      {
        title: 'La contabilidad espera un archivo cada mes',
        description:
          'Exportas tus facturas, retocas el archivo en Excel y se lo envías a tu gestor. Una exportación automática saca el archivo correcto, en el formato correcto, sin que tengas que pensarlo.',
      },
      {
        title: 'El CRM, la planificación y la hoja de cálculo tienen cada uno su ficha de cliente',
        description:
          'El mismo cliente existe en tres sitios, con tres números de teléfono. En mi misión actual trabajo precisamente en una integración con un CRM.',
      },
      {
        title: 'Lo que ya he construido',
        description:
          'Desarrollo API desde hace años. Stockpme, mi programa de gestión de stock e inventario, sigue los productos y sus movimientos en varios almacenes, con etiquetas QR. Gest-Time sigue el tiempo de trabajo por obra. En DevLeadHunter, el pago online y el envío de correos están conectados al resto de la herramienta.',
      },
      {
        title: 'No me necesitas: basta con un conector ya hecho',
        description:
          'Algunos programas se conectan entre sí con un ajuste o con un conector que vende su editor. Cuando es tu caso, te lo digo en la primera opinión, y no tienes nada que encargarme.',
        isOutOfScope: true,
      },
      {
        title: 'No es posible: un programa cerrado',
        description:
          'Si uno de los dos programas no tiene ni exportación, ni importación, ni API, no se le puede conectar nada de forma limpia. No improviso un robot que haga clic en las pantallas por ti. Te lo digo, y vemos si es mejor cambiar ese programa.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: los grandes programas de empresa, las urgencias, los desplazamientos',
        description:
          'No me conecto a un software empresarial como SAP, ni a un programa escrito con una tecnología con la que no trabajo. Pero si puedes sacar un archivo de él, creo una herramienta web que parte de ese archivo. No hago reparaciones en la misma hora ni intervengo in situ.',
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
    title: 'Cuatro pasos, de tu mensaje a la primera transferencia',
    intro: 'Puedes parar después de cada paso. Tus programas siguen funcionando durante todo el trabajo.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me escribes el nombre de los dos programas y lo que vuelves a teclear. Leo lo que publican sus editores y te respondo por correo: enlace posible o no, por qué vía, conector ya hecho o a medida.',
      },
      {
        label: 'Revisión',
        title: 'Ver los dos programas por dentro',
        description:
          'Me enseñas una exportación, una factura real, una ficha de artículo. Decidimos juntos qué programa manda para cada dato: el precio, el stock, la ficha de cliente.',
      },
      {
        label: 'Presupuesto',
        title: 'La vía más sencilla que funcione',
        description:
          'Un archivo exportado e importado solo, una conexión directa cuando los dos programas tienen una API, o una pequeña herramienta entre los dos. Cada opción tiene su precio, y tú eliges.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Prueba, primera transferencia, informe',
        description:
          'El enlace funciona primero con datos de test. Cuando las cifras cuadran, pasa a tus datos reales, y recibes un informe escrito.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: '¿Quién puede conectar mi programa de stock con mi programa de facturación?',
        answer: `Un desarrollador que lee lo que los dos programas dejan salir y entrar, y después escribe el enlace entre ellos. Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y lo hago a distancia, en toda Francia, para pequeñas empresas. La primera opinión es gratuita, en 48${NBSP}h, por correo: te digo si el enlace es posible y por qué vía. Un complemento a medida conectado a tus programas cuesta de 2.500 a 7.000${NBSP}€, con presupuesto por opciones.`,
      },
      {
        question: '¿Cómo se conectan dos programas que no se hablan?',
        answer:
          'Hay tres maneras. La primera: el programa A exporta un archivo (Excel o CSV) y el programa B lo importa, y un pequeño programa lo hace solo, cada noche o cada hora. La segunda: una conexión directa, cuando los dos programas tienen una API, es decir, una puerta prevista por el editor para que otro programa lea o escriba datos sin pasar por la pantalla; la venta llega entonces al otro programa casi al momento. La tercera: una pequeña herramienta colocada entre los dos, cuando ninguno se presta tal cual, que recibe los datos de uno, les da forma y los envía al otro. Siempre elijo la vía más sencilla que funcione.',
      },
      {
        question: '¿Cuánto cuesta un conector a medida entre dos programas?',
        answer: `Depende de lo que permitan los dos programas, y solo lo sé después de verlos. La primera opinión es gratuita. Para que te sitúes, estos son los precios que aparecen en este sitio: de 2.500 a 7.000${NBSP}€, pagados una sola vez, por un complemento a medida conectado a tus programas, desde 2.500${NBSP}€ por una automatización con IA, de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas de gestión a medida, y después de 100 a 300${NBSP}€ al mes de mantenimiento si lo quieres. Tu precio está escrito en un presupuesto por opciones, antes de cualquier desarrollo.`,
      },
      {
        question: '¿Se pueden conectar siempre dos programas?',
        answer:
          'No. Si uno de los dos no tiene ni exportación, ni importación, ni API, no hay puerta a la que conectarse, y no te vendo un enlace frágil. Para saberlo, busca en los ajustes o en la ayuda de cada programa las palabras «exportar», «importar», «API», «integraciones» o «conectores», y mira si tu plan de suscripción las incluye. Si no las encuentras, envíame el nombre de los dos programas: leo su documentación y te respondo en la primera opinión.',
      },
      {
        question: '¿Hay que cambiar de programa para evitar la doble entrada de datos?',
        answer:
          'La mayoría de las veces, no. Si cada uno de tus programas hace bien su trabajo, conectarlos cuesta menos que cambiarlos, y tu equipo conserva sus costumbres. A veces ya existe un conector hecho, y te lo digo. Propongo cambiar cuando un programa es cerrado, o cuando una hoja de cálculo hace ella sola el trabajo de una herramienta que no tienes. El test gratuito «¿Qué software para gestionar tu stock?» de este sitio dice en 2 minutos si basta con un complemento a medida.',
      },
      {
        question: '¿Se puede conectar mi programa con mi tienda online?',
        answer: `A menudo, sí. El objetivo es sencillo: un pedido hecho en la web crea la factura y saca los artículos del stock, y el stock del programa actualiza el que se muestra en la web. Lo que se puede hacer depende de la tienda y del programa, y de lo que cada uno deja leer y escribir. Envíame sus dos nombres: te respondo en 48${NBSP}h, gratis.`,
      },
      {
        question: '¿Se pueden enviar mis facturas a la contabilidad automáticamente?',
        answer:
          'Sí, en la mayoría de los casos, con una exportación automática. Tu gestor te dice qué archivo sabe importar su programa, y el enlace genera ese archivo a partir de tu facturación, con la frecuencia que quieras. Ya no retocas nada en Excel antes de enviarlo. Si tu programa de facturación ya ofrece esa exportación, te la enseño y no hay nada que desarrollar.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono. No intervengo in situ: para conectar dos programas, todo se hace con accesos creados a tu nombre.',
      },
      {
        question: '¿Qué pasa si uno de los dos programas cambia?',
        answer: `Un editor puede modificar su exportación o su API, y entonces hay que adaptar el enlace. Por eso cada transferencia queda anotada en un registro y un error se te avisa por correo, en lugar de pasar desapercibido. El código y los accesos están a tu nombre: tú, otro desarrollador o yo podemos hacer la corrección. Si quieres que me ocupe yo del enlace, el mantenimiento cuesta de 100 a 300${NBSP}€ al mes.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Programa de stock, software del mercado o a medida, la hoja de cálculo que se desborda, factura electrónica: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Escríbeme el nombre de tus dos programas',
    description: `Primera opinión gratuita en 48${NBSP}h, por correo. Después un presupuesto por opciones, y no se desarrolla nada antes de que aceptes un precio.`,
    button: 'Pedir una primera opinión',
  },
  mobileContactBar: {
    text: '¿Dos programas que conectar?',
    buttonLabel: 'Pedir una primera opinión',
  },
}
