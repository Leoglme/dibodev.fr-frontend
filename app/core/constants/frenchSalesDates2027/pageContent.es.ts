import type { DibodevFrenchSalesDates2027PageContent } from '~/core/types/DibodevFrenchSalesDates2027Page'
import {
  SALES_DATES_SOURCE,
  SALES_REFERENCE_PRICE_SOURCE,
  SALES_RULES_SOURCE,
  SALES_STOCK_SOURCE,
  SALES_TERRITORIES_SOURCE,
  SALES_TERRITORY_RULES_SOURCE,
} from '~/core/constants/frenchSalesDates2027/pageShared'
import { NBSP } from '~/core/constants/typography'

/** Spanish content of the 2027 French sales page; official pages read on 28 December 2026. */
export const FRENCH_SALES_DATES_2027_PAGE_CONTENT_ES: DibodevFrenchSalesDates2027PageContent = {
  meta: {
    title: '¿Cuándo son las rebajas en Francia en 2027? Invierno y verano',
    description: `Rebajas de invierno 2027 en Francia: del 6${NBSP}de${NBSP}enero al 9${NBSP}de${NBSP}febrero. Verano: desde el 23${NBSP}de${NBSP}junio. Fechas por zona y reglas para tu tienda online.`,
    inLanguage: 'es-ES',
    schemaAbout: 'Fechas y reglas de las rebajas de invierno y verano de 2027 en Francia, para comerciantes',
  },
  breadcrumbLabel: 'Rebajas en Francia 2027',
  hero: {
    titlePart1: 'Rebajas en Francia 2027: ',
    titleHighlight: 'fechas de invierno y verano',
    titlePart2: '',
    description: `Las rebajas de invierno van del miércoles 6${NBSP}de${NBSP}enero, a las 8${NBSP}h, al martes 9${NBSP}de${NBSP}febrero de 2027. Según la regla oficial, las de verano irán del miércoles 23${NBSP}de${NBSP}junio al martes 20${NBSP}de${NBSP}julio.\n\nEsta página es para quien vende en Francia: las fechas de cada zona, las reglas que hay que respetar y lo que conviene revisar en tu tienda online.`,
    cta: 'Ver las fechas',
    ctaSecondary: 'Descargar el calendario 2027',
    reassurances: [
      `Fechas revisadas el 28${NBSP}de${NBSP}diciembre de 2026`,
      'Fuentes oficiales enlazadas',
      'Tiendas online incluidas',
    ],
    stats: [
      { value: `6${NBSP}de${NBSP}enero`, label: `inicio de las rebajas de invierno, a las 8${NBSP}h` },
      { value: `9${NBSP}de${NBSP}febrero`, label: 'fin de las rebajas de invierno' },
      { value: `23${NBSP}de${NBSP}junio`, label: 'inicio de las rebajas de verano' },
    ],
  },
  weekCountTemplate: `{count}${NBSP}semanas`,
  nationalPeriods: {
    eyebrow: 'Las fechas',
    title: 'Los dos periodos de rebajas en Francia en 2027',
    intro:
      'En Francia, la ley fija cuándo se pueden hacer rebajas («soldes»). Estas fechas valen para casi todo el país y para todas las tiendas online.',
    seasonColumnLabel: 'Rebajas',
    startColumnLabel: 'Inicio en 2027',
    endColumnLabel: 'Último día, incluido',
    durationColumnLabel: 'Duración',
    openingTimeNote: `A las 8${NBSP}h, hora francesa`,
    items: {
      winter: { name: 'Rebajas de invierno', durationNote: 'Una semana más de lo habitual' },
      summer: { name: 'Rebajas de verano', durationNote: 'Fechas calculadas según la regla oficial' },
    },
    callout: {
      emphasizedIntro: `Terminan el 9${NBSP}de${NBSP}febrero, no el 2:`,
      text: `una orden del 22${NBSP}de${NBSP}diciembre de 2026 alargó una semana las rebajas de invierno de 2027, de forma excepcional. Los calendarios escritos antes de ese día todavía muestran el 2${NBSP}de${NBSP}febrero.`,
      footnote:
        'La web de la administración francesa aún no muestra las fechas del verano de 2027. La regla es el último miércoles de junio, o el miércoles anterior si cae después del día 28. En 2027 el último miércoles es el 30, así que las rebajas empiezan el 23. El final puede cambiar: una orden puede alargar el periodo, como este invierno.',
    },
  },
  territories: {
    eyebrow: 'Fechas locales',
    title: 'Dónde cambian las fechas de las rebajas de 2027',
    intro: 'Estas fechas son para las tiendas físicas. Una tienda online sigue siempre las fechas nacionales.',
    nameColumnLabel: 'Zona',
    winterColumnLabel: 'Rebajas de invierno 2027',
    summerColumnLabel: 'Rebajas de verano 2027',
    nationalDatesLabel: 'Fechas nacionales',
    publishedDatesNoteTemplate: `{count}${NBSP}semanas, fechas oficiales`,
    calculatedDatesNoteTemplate: `{count}${NBSP}semanas, fechas calculadas`,
    items: {
      lorraine: 'Meurthe-et-Moselle (54), Meuse (55), Moselle (57) y Vosges (88)',
      corsica: 'Córcega (2A y 2B)',
      guadeloupe: 'Guadalupe (971)',
      martinique: 'Martinica (972)',
      reunion: 'La Reunión (974)',
      saintPierreAndMiquelon: 'San Pedro y Miquelón (975)',
      saintBarthelemyAndSaintMartin: 'San Bartolomé (977) y San Martín (978)',
    },
    callout: {
      emphasizedIntro: 'Qué es oficial y qué está calculado:',
      text: `las fechas marcadas «fechas oficiales» las publica el Ministerio de Economía francés, del primer al último día. Las demás fechas de verano se calculan según el anexo de la orden del 27${NBSP}de${NBSP}mayo de 2019, que fija el primer día en cada territorio. La administración todavía no las muestra.`,
      footnote:
        'En La Reunión, las rebajas de verano van antes que las de invierno, y son las que se han alargado. La Guayana Francesa y Mayotte no están en ese anexo: allí se aplican las fechas nacionales.',
    },
  },
  rules: {
    eyebrow: 'Las reglas',
    title: 'Qué debe respetar una tienda durante las rebajas',
    intro: 'Las reglas son las mismas en la tienda y en internet. Esto es lo que cambian en tu web.',
    nameColumnLabel: 'Tema',
    ruleColumnLabel: 'La regla',
    onlineShopColumnLabel: 'En tu tienda online',
    items: {
      openingTime: {
        name: 'Fechas y hora',
        rule: `Las rebajas empiezan a las 8${NBSP}h del primer día. La palabra «soldes» está prohibida fuera de los periodos oficiales.`,
        onlineShop: `Fechas nacionales, esté donde esté la sede de tu empresa. Ningún pedido a precio rebajado antes de las 8${NBSP}h: programa el cambio de precios.`,
      },
      stockAge: {
        name: 'Qué productos',
        rule: 'El producto debe estar a la venta, y pagado a tu proveedor, desde al menos un mes antes del inicio de las rebajas.',
        onlineShop: 'Ordena tus productos por fecha de llegada y saca de las rebajas los más recientes.',
      },
      restocking: {
        name: 'Reposición',
        rule: 'Está prohibido reponer existencias durante las rebajas para venderlas a precio rebajado.',
        onlineShop: 'Muestra las existencias reales y bloquea el pedido de un artículo rebajado agotado.',
      },
      referencePrice: {
        name: 'Precio anterior',
        rule: `Es el precio más bajo que has aplicado en los 30${NBSP}días anteriores a la rebaja. Si bajas los precios en varias veces, conserva el precio de antes de la primera bajada.`,
        onlineShop: `Revisa el precio tachado que muestra tu tienda. Guarda un registro de tus precios de los últimos 30${NBSP}días.`,
      },
      priceDisplay: {
        name: 'Precios a la vista',
        rule: 'El cliente debe ver el precio rebajado y el anterior, y distinguir los artículos rebajados de los demás. La publicidad indica la fecha de inicio y el tipo de productos rebajados.',
        onlineShop: 'Basta con una sección aparte para las rebajas.',
      },
      resaleAtLoss: {
        name: 'Venta a pérdida',
        rule: 'Está permitida durante las rebajas. En una promoción sigue prohibida, salvo excepciones.',
        onlineShop:
          'Vuelve a los precios normales la noche del último día, sobre todo los que están por debajo de tu precio de compra.',
      },
      guaranteesAndReturns: {
        name: 'Garantías y devoluciones',
        rule: 'Un artículo rebajado conserva las mismas garantías legales que los demás, por falta de conformidad y por vicios ocultos.',
        onlineShop: `El cliente tiene 14${NBSP}días para cambiar de opinión, también con un artículo rebajado. Desde el 19${NBSP}de${NBSP}junio de 2026, debe poder desistir directamente en la web.`,
      },
    },
    callout: {
      emphasizedIntro: 'A qué te expones:',
      text: `usar la palabra «soldes» fuera de periodo, o rebajar existencias de menos de un mes, puede costar una multa de 15${NBSP}000${NBSP}€ a un autónomo y de 75${NBSP}000${NBSP}€ a una sociedad.`,
      footnote:
        'Un precio anterior inflado es una práctica engañosa, con penas más duras. Esta página informa, no sustituye un consejo jurídico.',
    },
  },
  shopChecklist: {
    eyebrow: 'Para revisar antes del primer día',
    title: '¿Está lista tu tienda online?',
    items: {
      speed: {
        label: 'Velocidad',
        title: 'La tienda se abre rápido en el móvil',
        description: `Abre una página de producto con datos móviles, sin wifi. Si tú esperas, tus clientes también. Acelerarla cuesta 390${NBSP}€ para una tienda y 190${NBSP}€ para una web corporativa.`,
      },
      phpVersion: {
        label: 'Versión de PHP',
        title: 'El servidor usa una versión de PHP con soporte',
        description: `PHP${NBSP}8.2 ya no recibe correcciones de seguridad después del 31${NBSP}de${NBSP}diciembre de 2026. La actualización se hace en una copia, nunca la víspera de las rebajas. Tienda WooCommerce: 390${NBSP}€.`,
      },
      backup: {
        label: 'Copia de seguridad',
        title: 'Hay una copia reciente fuera del servidor',
        description: `Mira su fecha e intenta abrirla. Haz otra justo antes de cambiar los precios. El mantenimiento con control de las copias cuesta de 100 a 300${NBSP}€ al mes.`,
      },
      payment: {
        label: 'Pago',
        title: 'Un pedido real llega hasta el final',
        description: `Compra un artículo con tu tarjeta, desde el móvil, y luego devuélvete el dinero. Prueba también un código de descuento. Si el pedido se bloquea, lo reparo a distancia, desde 190${NBSP}€.`,
      },
      orderEmails: {
        label: 'Correos de pedido',
        title: 'La confirmación no llega a spam',
        description: `Haz un pedido con una dirección de Gmail y otro con una de Outlook, y mira dónde llega el correo. Configurar tu dominio cuesta 90${NBSP}€, precio fijo.`,
      },
      stock: {
        label: 'Existencias',
        title: 'La web y la tienda tienen las mismas existencias',
        description: `Cuenta los artículos rebajados antes de abrir, para no vender dos veces el último. Conectar tu programa de existencias con la tienda cuesta de 2500 a 7000${NBSP}€, con presupuesto previo.`,
      },
    },
  },
  sources: {
    eyebrow: 'Las fuentes',
    title: 'De dónde salen estas fechas y estas reglas',
    intro: 'Cada punto enlaza con la página pública que lo explica, en francés.',
    facts: [
      {
        contextLabel: 'Invierno 2027',
        title: `Del 6${NBSP}de${NBSP}enero al 9${NBSP}de${NBSP}febrero, 5${NBSP}semanas`,
        text: `La página se actualizó el 23${NBSP}de${NBSP}diciembre de 2026, después de la orden que alarga las rebajas de invierno.`,
        sourceName: SALES_DATES_SOURCE.name,
        sourceUrl: SALES_DATES_SOURCE.url,
      },
      {
        contextLabel: 'Verano 2027',
        title: 'La regla que fija el primer día',
        text: `El último miércoles de junio a las 8${NBSP}h, o una semana antes si cae después del día 28. Las rebajas duran 4${NBSP}semanas.`,
        sourceName: SALES_RULES_SOURCE.name,
        sourceUrl: SALES_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Zonas y venta online',
        title: 'Las zonas con fechas propias y la regla para internet',
        text: 'La página da el primer y el último día de las rebajas de invierno en cada departamento y territorio de ultramar con fechas propias. Precisa que la venta a distancia sigue las fechas nacionales, esté donde esté la sede de la empresa.',
        sourceName: SALES_TERRITORIES_SOURCE.name,
        sourceUrl: SALES_TERRITORIES_SOURCE.url,
      },
      {
        contextLabel: 'Verano por territorio',
        title: `El anexo de la orden del 27${NBSP}de${NBSP}mayo de 2019`,
        text: 'Fija el primer día de las rebajas de verano en Córcega (segundo miércoles de julio), Guadalupe (último sábado de septiembre), Martinica (primer jueves de octubre), San Pedro y Miquelón, San Bartolomé y San Martín.',
        sourceName: SALES_TERRITORY_RULES_SOURCE.name,
        sourceUrl: SALES_TERRITORY_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Existencias',
        title: 'Un mes a la venta, y ya pagado',
        text: `La página recuerda también que una web no puede aceptar pedidos antes de las 8${NBSP}h del primer día.`,
        sourceName: SALES_STOCK_SOURCE.name,
        sourceUrl: SALES_STOCK_SOURCE.url,
      },
      {
        contextLabel: 'Precio anterior',
        title: `El precio más bajo de los últimos 30${NBSP}días`,
        text: 'La regla viene del artículo L112-1-1 del Código de Consumo francés. La página compara también las rebajas y las promociones.',
        sourceName: SALES_REFERENCE_PRICE_SOURCE.name,
        sourceUrl: SALES_REFERENCE_PRICE_SOURCE.url,
      },
    ],
    author: {
      emphasizedIntro: 'Quién mantiene esta página:',
      text: 'Léo Guillaume (Dibodev), desarrollador de webs y tiendas online cerca de Rennes, en Francia.',
      footnote: `Fechas y fuentes revisadas el 28${NBSP}de${NBSP}diciembre de 2026.`,
    },
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Rebajas en Francia 2027: preguntas de comerciantes',
    questions: [
      {
        question: '¿Cuándo son las rebajas de invierno y de verano en Francia en 2027?',
        answer: `Las de invierno van del miércoles 6${NBSP}de${NBSP}enero, a las 8${NBSP}h, al martes 9${NBSP}de${NBSP}febrero de 2027. Según la regla oficial, las de verano irán del miércoles 23${NBSP}de${NBSP}junio al martes 20${NBSP}de${NBSP}julio de 2027. Algunos departamentos y los territorios de ultramar tienen otras fechas.`,
      },
      {
        question: '¿Qué fechas sigue una tienda online que vende en Francia?',
        answer: `Las fechas nacionales, esté donde esté la sede de la empresa. Una tienda online de Nancy empieza sus rebajas de invierno el 6${NBSP}de${NBSP}enero de 2027 a las 8${NBSP}h, aunque las tiendas de esa ciudad empiecen el 2${NBSP}de${NBSP}enero.`,
      },
      {
        question: '¿Puedo elegir mis propias fechas de rebajas en Francia?',
        answer: `No. Antes existían unas rebajas «flotantes», con fechas elegidas por cada comerciante, pero una ley del 18${NBSP}de${NBSP}junio de 2014 las suprimió desde el 1${NBSP}de${NBSP}enero de 2015. Fuera de los dos periodos puedes hacer una promoción, sin usar la palabra «soldes».`,
      },
      {
        question: '¿Qué diferencia hay entre rebajas, promoción y liquidación de existencias?',
        answer:
          'Las rebajas («soldes») se hacen dos veces al año, con existencias que no puedes reponer, y se permite vender a pérdida. Una promoción es posible todo el año si es corta y ocasional. Puedes reponer, pero no vender a pérdida, salvo excepciones. Una oferta para vaciar el almacén («déstockage») fuera de los periodos de rebajas es una promoción: no puede llamarse «soldes».',
      },
      {
        question: '¿Qué precio tachado debo mostrar durante las rebajas?',
        answer: `El precio más bajo que has aplicado en los 30${NBSP}días anteriores a la rebaja. Si haces una segunda bajada, conserva el precio de antes de la primera. Si un producto pasó de 40 a 50${NBSP}€ diez días antes de las rebajas, el precio tachado es 40${NBSP}€.`,
      },
      {
        question: '¿Puedo rebajar un producto que recibí la semana pasada?',
        answer: `No. El producto debe estar a la venta y pagado desde al menos un mes antes del inicio de las rebajas. Para el 6${NBSP}de${NBSP}enero de 2027, eso significa el 6${NBSP}de${NBSP}diciembre de 2026 como muy tarde.`,
      },
      {
        question: '¿Tengo que devolver el dinero de un artículo rebajado?',
        answer: `En la tienda, no, si el cliente solo cambia de opinión. En internet, sí: tiene 14${NBSP}días para desistir, también con un artículo rebajado. En los dos casos, un artículo defectuoso conserva sus garantías legales.`,
      },
      {
        question: '¿Qué hago si mi web se cae durante las rebajas?',
        answer: `Apunta la hora y el mensaje que aparece, y mira la página de estado de tu proveedor de alojamiento. Si el fallo no es suyo, piensa en qué cambió justo antes: una extensión, un tema, una versión de PHP. Guarda una copia antes de tocar la web. Reparo webs caídas a distancia, desde 190${NBSP}€, con una primera opinión gratuita en 24${NBSP}h.`,
      },
    ],
  },
  contactCta: {
    title: '¿Dudas sobre tu tienda antes de las rebajas?',
    description: `Soy Léo Guillaume (Dibodev). Envíame el enlace de tu tienda. En 24${NBSP}h te digo por correo qué puede dar problemas. Esta primera opinión es gratuita, y no se modifica nada antes de que aceptes. Precios sin IVA (20${NBSP}% en Francia).`,
    button: 'Pedir una opinión gratuita',
  },
}
