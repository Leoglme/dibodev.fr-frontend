import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  BUILDING_WORKS_QUOTE_SOURCE,
  CONSTRUCTION_COMPANY_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  CONSTRUCTION_COMPANY_PAGE_PROJECT_SLUG,
  CONSTRUCTION_COMPANY_PAGE_RELATED_ARTICLE_SLUGS,
  CONSTRUCTION_COMPANY_PAGE_SCREENSHOT_URL,
  CONSTRUCTION_COMPANY_PAGE_UPDATED_AT,
  E_INVOICING_CALENDAR_SOURCE,
  SITE_WASTE_ON_QUOTES_SOURCE,
} from '~/core/constants/tools/constructionCompanySoftware/pageShared'
import {
  DECENNIAL_INSURANCE_SOURCE,
  REDUCED_VAT_WORKS_SOURCE,
} from '~/core/constants/tools/plumbingHeatingSoftware/pageShared'
import {
  RETENTION_MONEY_SOURCE,
  WORKS_ACCEPTANCE_REPORT_TEMPLATE_PDF_PATH,
  WORKS_ACCEPTANCE_REPORT_TEMPLATE_ROUTE_NAME,
  WORKS_ACCEPTANCE_REPORT_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/worksAcceptanceReport/pageShared'
import { NBSP } from '~/core/constants/typography'

export const CONSTRUCTION_COMPANY_PAGE_CONTENT_ES: DibodevSoftwareToolPageContent = {
  meta: {
    title: 'Software de construcción en Francia: precios 2026',
    description:
      'Programas para albañiles y empresas de reformas en Francia: precios 2026 (Tolteck, Obat, Batappli, Batigest…), presupuestos, facturas, obras y test gratuito.',
    inLanguage: 'es',
    schemaAbout: 'Programa de gestión para empresas de construcción en Francia (albañilería, reformas, acabados)',
  },
  breadcrumbLabel: 'Software para empresas de construcción',
  shareImage: {
    titleLines: ['¿Qué software para tu', 'empresa de construcción?'],
    highlight: 'empresa de construcción',
    subtitle:
      'Seis preguntas, los precios 2026 de los programas de construcción en Francia y una plantilla gratuita de acta de recepción',
    badge: 'Test gratuito, en 2 minutos',
    icon: 'hammer',
    alt: '¿Qué software para tu empresa de construcción? Test gratuito en 6 preguntas, precios 2026 de los programas de presupuestos, facturas y seguimiento de obra en Francia y plantilla de acta de recepción, en dibodev.fr',
  },
  hero: {
    titleBefore: '¿Qué software para tu ',
    titleHighlight: 'empresa de construcción',
    titleAfter: '?',
    description:
      'Seis preguntas sobre tu equipo, tus obras y lo que te quita tiempo. Albañilería, reformas o acabados, a partir del mercado francés el test te dice qué tipo de programa elegir para tus presupuestos, tus compras, tus certificaciones de obra, el seguimiento de tus obras y tus facturas, y cuánto prever.',
    reassurances: ['2 minutos', 'Sin registro ni e-mail', 'Resultado inmediato'],
    authorIntro: 'Test diseñado por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. En Kodeva creé desde cero un programa de seguimiento de horas por obra, que varias pymes siguen usando.',
    updatedAt: CONSTRUCTION_COMPANY_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'programas',
    eyebrow: 'Precios públicos 2026',
    title: 'Comparativa de los programas de construcción en Francia y de sus precios',
    intro:
      'Las tarifas que los editores muestran en su propia web. Todos hacen presupuestos y facturas. Lo que cambia de una oferta a otra: el seguimiento de obra, las compras, la planificación, las horas de los equipos y el número de usuarios incluidos en el precio.',
    productColumnLabel: 'Programa',
    coverageColumnLabel: 'Qué gestiona',
    priceColumnLabel: 'Precio público',
    products: [
      {
        name: 'Tolteck',
        coverage:
          'Presupuestos y facturas, biblioteca de partidas, anticipos, certificaciones por avance y retenciones de garantía, márgenes, enlace con los proveedores de materiales, factura electrónica (recepción y emisión); usuarios y dispositivos ilimitados, funciona sin conexión; no anuncia planificación ni seguimiento de obra',
        price: `25${NBSP}€ sin IVA al mes`,
        priceCondition: `19${NBSP}€ sin IVA al mes pagando el año (228${NBSP}€ al año), una sola oferta, un mes de prueba gratuita`,
      },
      {
        name: 'Costructor',
        coverage:
          'Presupuestos y facturas ilimitados y factura electrónica desde la oferta gratuita; biblioteca de partidas y anticipos (Pro); certificaciones detalladas, retenciones de garantía, compras, pedidos, stock, planificación y seguimiento de obra (Business+); partes de horas y fichaje (Premium)',
        price: `Gratis a 60${NBSP}€ sin IVA al mes`,
        priceCondition: `Starter gratis, Pro 15${NBSP}€, Business+ 30${NBSP}€ (2 empleados incluidos), Premium 60${NBSP}€ (empleados ilimitados); 12,50, 25 y 50${NBSP}€ sin IVA al mes pagando el año; acceso de usuario adicional 10${NBSP}€ sin IVA al mes; sin compromiso`,
      },
      {
        name: 'Batappli',
        coverage:
          'Presupuestos asistidos por IA (8 o 16 al mes), anticipos, certificaciones de obra, importación de tarifas de proveedores, seguimiento de la rentabilidad (Devis); stock, pedidos y facturas de proveedores, seguimiento de obra, contratos de mantenimiento y pago en línea (Artisan)',
        price: `39 o 79${NBSP}€ sin IVA al mes`,
        priceCondition: `Devis o Artisan, para 1 usuario; 19${NBSP}€ al mes por usuario adicional; 9${NBSP}€ al mes por cada lote Batichiffrage adicional; 10 días de prueba`,
      },
      {
        name: 'Mediabat',
        coverage:
          'Presupuestos, facturas, anticipos, certificaciones, mediciones, inversión del sujeto pasivo, retenciones de garantía, primas CEE, importación de catálogos de proveedores; seguimiento de obra (avance, horas de los equipos, planificación, liquidación final, rentabilidad), facturas de proveedores, aplicación móvil',
        price: `37 a 67${NBSP}€ al mes`,
        priceCondition: `Sin precisar si lleva IVA; con compromiso (duración no indicada): PRO 37${NBSP}€, VIP 67${NBSP}€ con acompañamiento; sin compromiso: PRO 47${NBSP}€ (4 meses como mínimo); usuario adicional 15${NBSP}€ al mes; 15 días de prueba`,
      },
      {
        name: 'Obat',
        coverage: `Presupuestos y facturas ilimitados, 30${NBSP}000 partidas con precios y tiempos de ejecución, anticipos, certificaciones, retenciones de garantía, cuentas de gastos comunes de obra (compte prorata), actas de recepción, coste directo y margen, factura electrónica (a través de Iopole); compras, pedidos, planificación, tiempos y rentabilidad por obra en la oferta Croissance`,
        price: `49 a 129${NBSP}€ sin IVA al mes`,
        priceCondition: `Pro, Croissance o Booster para una empresa sujeta al IVA, 39 a 109${NBSP}€ sin IVA al mes pagando el año; 32 a 95${NBSP}€ sin IVA al mes para una microempresa no sujeta (25 a 85${NBSP}€ pagando el año); licencia de usuario adicional 20${NBSP}€ sin IVA al mes; sin compromiso en la modalidad mensual`,
      },
      {
        name: 'Sage Batigest Connect',
        coverage:
          'Estudios de precios, bibliotecas de partidas, liquidaciones finales con modificados, anticipos y abonos; seguimiento de obra simplificado (Standard) o avanzado (Premium), desviaciones entre lo previsto, lo realizado y lo facturado; tarifas de más de 700 fabricantes con el módulo Sage e-tarif; solo Windows',
        price: `36,08 a 122,25${NBSP}€ sin IVA al mes`,
        priceCondition: `Precios «desde»: Essentials (1 usuario), Standard 55,33${NBSP}€ (hasta 10), Premium (hasta 50); demostración a petición`,
      },
      {
        name: 'hemea Club Pro',
        coverage:
          'Presupuestos, facturas, base de precios, firma electrónica y cuadro de mando (Essentiel); seguimiento de obra, pedidos de subcontratación, conformidad con las ayudas MaPrimeRénov’ y CEE (Pro); planificación de equipos y pedidos de material anunciados como «próximamente»',
        price: `59 a 199${NBSP}€ sin IVA al mes`,
        priceCondition: `Essentiel 59${NBSP}€, Pro 99${NBSP}€, Expert 199${NBSP}€; 649, 990 o 1990${NBSP}€ sin IVA pagando el año; reservado a las empresas con menos de 1 millón de euros de facturación; central de compras opcional, 990${NBSP}€ sin IVA al año por oficio`,
      },
      {
        name: 'EBP Bâtiment ELITE',
        coverage:
          'Presupuestos, pedidos y facturas por fases de obra, certificaciones, seguimiento de obra (previsto, realizado, desviación), planificación, registro de tiempos, pedidos a proveedores, stock, subcontratistas, bibliotecas de precios Batiprix y BatiChiffrage, Factur-X y Chorus Pro',
        price: 'Bajo presupuesto',
        priceCondition: 'Tarifa no publicada en la página del editor',
      },
    ],
    calloutEmphasizedIntro: 'Antes de firmar:',
    calloutText:
      'haz pasar una obra real por el programa. El presupuesto de un baño o de una ampliación con tus partidas, la mención del IVA del cliente y la gestión de los residuos, los pedidos a los proveedores, las horas del equipo, dos certificaciones de obra con la retención de garantía, el acta de recepción, y al final el margen de la obra, sin volver a teclear nada.',
    calloutFootnote:
      'Tarifas consultadas el 6 de diciembre de 2026 en las páginas de precios de los editores. Lista no exhaustiva.',
  },
  rules: {
    anchorId: 'normativa',
    eyebrow: 'Francia en 2026',
    title:
      'Presupuesto, seguro decenal, residuos, IVA, retención de garantía: lo que tu programa de construcción debe seguir en Francia en 2026',
    intro:
      'En Francia, el presupuesto detallado, el certificado del seguro decenal, los residuos de la obra, el IVA reducido, la retención de garantía y la factura electrónica: en la construcción, las normas pasan por tus presupuestos, tus certificaciones de obra y tus facturas. Un buen programa las rellena por ti.',
    facts: [
      {
        contextLabel: 'Antes de la obra',
        title: 'Un presupuesto detallado, obligatorio en la construcción',
        text: 'Las obras y las reparaciones de la construcción figuran entre las actividades en las que el presupuesto es obligatorio en Francia. Indica como mínimo su fecha, el nombre y la dirección de la empresa, el nombre del cliente, la fecha de inicio y la duración de la obra, el desglose detallado de cada prestación en cantidad y precio unitario, la mano de obra, los gastos de desplazamiento y el importe a pagar sin IVA y con IVA.',
        sourceName: BUILDING_WORKS_QUOTE_SOURCE.name,
        sourceUrl: BUILDING_WORKS_QUOTE_SOURCE.url,
      },
      {
        contextLabel: 'Con cada presupuesto y factura',
        title: 'El certificado del seguro decenal',
        text: `Como constructor profesional, contratas un seguro de responsabilidad civil decenal (assurance décennale), y su certificado se adjunta a tus presupuestos y a tus facturas. La falta de seguro se castiga con 6 meses de prisión y 75${NBSP}000${NBSP}€ de multa, o con una de las dos penas. Los subcontratistas no están obligados.`,
        sourceName: DECENNIAL_INSURANCE_SOURCE.name,
        sourceUrl: DECENNIAL_INSURANCE_SOURCE.url,
      },
      {
        contextLabel: 'Desde el 1 de julio de 2021',
        title: 'Los residuos de la obra, valorados en el presupuesto',
        text: 'Los presupuestos de construcción, de reforma y de demolición de edificios indican una estimación de la cantidad de residuos, la separación prevista en la obra, los puntos de recogida (razón social, dirección, tipo de instalación) y una estimación del coste de su retirada. El justificante de depósito, firmado con el punto de recogida, se conserva.',
        sourceName: SITE_WASTE_ON_QUOTES_SOURCE.name,
        sourceUrl: SITE_WASTE_ON_QUOTES_SOURCE.url,
      },
      {
        contextLabel: `IVA del 10${NBSP}% o del 5,5${NBSP}%`,
        title: 'La certificación del cliente en el presupuesto o la factura',
        text: `En una vivienda terminada hace más de 2 años, las obras de mejora, transformación, acondicionamiento y mantenimiento van al 10${NBSP}%, las de renovación energética al 5,5${NBSP}% y el resto al 20${NBSP}%. El cliente certifica en el presupuesto o en la factura que se cumplen las condiciones del tipo reducido.`,
        sourceName: REDUCED_VAT_WORKS_SOURCE.name,
        sourceUrl: REDUCED_VAT_WORKS_SOURCE.url,
      },
      {
        contextLabel: 'Ley del 16 de julio de 1971',
        title: `Retención de garantía: 5${NBSP}% como máximo, liberada al cabo de un año`,
        text: `En un contrato de obra privado, el cliente puede retener hasta el 5${NBSP}% de cada pago a cuenta. La suma se consigna, o se sustituye por un aval, y vuelve a ti un año después de la recepción, con o sin reservas, salvo oposición motivada por carta certificada. La norma se aplica también a la subcontratación.`,
        sourceName: RETENTION_MONEY_SOURCE.name,
        sourceUrl: RETENTION_MONEY_SOURCE.url,
      },
      {
        contextLabel: '1 de septiembre de 2027',
        title: 'La factura electrónica',
        text: 'Todas las empresas francesas deben poder recibir facturas electrónicas desde el 1 de septiembre de 2026; las pymes y las microempresas deberán emitirlas a partir del 1 de septiembre de 2027.',
        sourceName: E_INVOICING_CALENDAR_SOURCE.name,
        sourceUrl: E_INVOICING_CALENDAR_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'Lo que la herramienta a medida no sustituye:',
    calloutText:
      'tu programa de contabilidad, ni las bibliotecas de precios de los editores (Batiprix, BatiChiffrage), ni los catálogos de tus almacenes de materiales. Las facturas salen hacia tu contabilidad (exportación o Factur-X), y la herramienta importa las tarifas de tus proveedores.',
  },
  freeTemplate: {
    anchorId: 'plantilla',
    eyebrow: 'Plantilla gratuita',
    title: 'Un acta de recepción y un acta de levantamiento de reservas listas para rellenar',
    description:
      'El acta de recepción (procès-verbal de réception) se firma al final de la obra, con o sin reservas, y pone en marcha las garantías; el acta de levantamiento constata después que cada reserva se ha corregido. En francés: el PDF se imprime; el Excel sigue el levantamiento de cada reserva y calcula el fin de las garantías y la fecha de liberación de la retención de garantía.',
    items: [
      'Acta de recepción: partes, obra y contrato, decisión del cliente en 3 casillas, 10 líneas de reservas con foto y plazo de corrección, retención de garantía, seguro decenal, firmas',
      'Acta de levantamiento de reservas: una línea por reserva, trabajos realizados, fecha de levantamiento, conformidad del cliente, defectos comunicados durante el año de perfecto acabado',
      'Calendario de garantías (Excel): fin del perfecto acabado (1 año), del buen funcionamiento (2 años) y de la decenal (10 años), liberación de la retención un año después de la recepción',
    ],
    downloads: [
      {
        label: 'Descargar la plantilla PDF',
        href: WORKS_ACCEPTANCE_REPORT_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: WORKS_ACCEPTANCE_REPORT_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, fechas calculadas, en francés',
      },
    ],
    footnote: 'De uso libre, para adaptar a tu obra. No sustituye el consejo de un jurista ni el de tu aseguradora.',
    pageLinkLabel: 'Ver la página de la plantilla',
    pageLinkRouteName: WORKS_ACCEPTANCE_REPORT_TEMPLATE_ROUTE_NAME,
  },
  comparison: {
    eyebrow: 'Las tres opciones',
    title: '¿Programa del mercado, complemento o a medida?',
    intro:
      'Cada una tiene su lugar. El test te orienta; esta tabla muestra lo que ganas y lo que aceptas con cada una.',
    criterionLabel: 'Criterio',
    columns: ['Programa del mercado', 'Programa del mercado + complemento', 'Herramienta a medida'],
    rows: [
      {
        label: 'Precio',
        cells: [
          {
            state: 'yes',
            text: `Gratis a 199${NBSP}€ sin IVA al mes según el editor y la oferta; 10 a 20${NBSP}€ al mes por usuario adicional en cuatro editores`,
          },
          { state: 'partial', text: `Tu suscripción, más 2500 a 7000${NBSP}€ una sola vez` },
          {
            state: 'partial',
            text: `5000 a 15${NBSP}000${NBSP}€ una sola vez, más 100 a 300${NBSP}€ al mes de mantenimiento`,
          },
        ],
      },
      {
        label: 'Presupuestos, certificaciones de obra, facturas',
        cells: [
          { state: 'yes', text: 'Incluidos en los programas de construcción' },
          { state: 'yes', text: 'Se quedan en tu programa actual' },
          { state: 'yes', text: 'Diseñados en torno a tus partidas, tus oficios y tus contratos' },
        ],
      },
      {
        label: 'Del presupuesto al margen: compras, horas y subcontratación por obra',
        cells: [
          { state: 'partial', text: 'En las ofertas superiores en la mayoría de los editores' },
          { state: 'yes', text: 'El complemento añade el seguimiento que le falta a tu programa' },
          { state: 'yes', text: 'Una sola herramienta, del presupuesto al margen de cada obra' },
        ],
      },
      {
        label: 'Tus reglas: partidas propias, costes directos, certificaciones, retenciones de garantía',
        cells: [
          { state: 'partial', text: 'Dentro de los ajustes previstos por el editor' },
          { state: 'yes', text: 'En los puntos que añade el complemento' },
          { state: 'yes', text: 'Diseñada en torno a tu organización' },
        ],
      },
      {
        label: 'Puesta en marcha',
        cells: [
          { state: 'yes', text: 'Unos días' },
          { state: 'partial', text: '2 a 6 semanas' },
          { state: 'partial', text: '5 a 20 semanas, por etapas' },
        ],
      },
      {
        label: 'Tus datos',
        cells: [
          { state: 'partial', text: 'En el editor, exportación según el programa' },
          { state: 'partial', text: 'Repartidos entre las dos herramientas' },
          { state: 'yes', text: 'Tuyos, código incluido' },
        ],
      },
    ],
    rowsShownOnSmallScreens: CONSTRUCTION_COMPANY_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: CONSTRUCTION_COMPANY_PAGE_PROJECT_SLUG,
    screenshotUrl: CONSTRUCTION_COMPANY_PAGE_SCREENSHOT_URL,
    showBrowserFrame: true,
    eyebrow: 'Ya realizado',
    title: 'Un programa de seguimiento de horas por obra, ya en producción',
    description:
      'Gest-Time es el programa de tiempo de trabajo que creé desde cero en Kodeva, durante mis años de formación dual. Los equipos registran sus horas por proyecto o por obra en una tableta, y los responsables las validan cada semana. No es un programa de construcción. Pero el precio de coste de una obra tiene dos mitades: las compras, que se leen en las facturas de los proveedores, y las horas, que hay que contar. Gest-Time ya hace la segunda.',
    highlights: [
      'Horas registradas por obra, pensadas para la tableta',
      'Validación semanal, alertas por horas que faltan',
      'Informes por proyecto y exportaciones a Excel y PDF',
    ],
    linkLabel: 'Ver el proyecto Gest-Time',
    imageAlt:
      'Informe Gest-Time: horas, ausencias y desplazamientos por empleado y por semana, con exportación a Excel',
    browserBarCaption: 'Gest-Time · informe de horas por empleado',
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Software de construcción: tus preguntas',
    questions: [
      {
        question: '¿Cuánto cuesta un programa de construcción en Francia?',
        answer: `De 0 a 199${NBSP}€ sin IVA al mes según el editor y la oferta. Costructor tiene una oferta Starter gratuita, y luego 15, 30 o 60${NBSP}€ sin IVA al mes. Tolteck cuesta 25${NBSP}€ sin IVA al mes (19${NBSP}€ pagando el año), Batappli 39 o 79${NBSP}€ sin IVA, Obat 49 a 129${NBSP}€ sin IVA (39 a 109${NBSP}€ pagando el año), Sage Batigest Connect 36,08 a 122,25${NBSP}€ sin IVA, hemea Club Pro 59 a 199${NBSP}€ sin IVA. Mediabat muestra 37 a 67${NBSP}€ al mes, sin precisar si lleva IVA, y Extrabat cobra por usuario: 49, 69 o 99${NBSP}€ sin IVA al mes. EBP Bâtiment ELITE va bajo presupuesto (tarifas consultadas el 6 de diciembre de 2026). Un complemento a medida cuesta de 2500 a 7000${NBSP}€ una sola vez, una herramienta completa de 5000 a 15${NBSP}000${NBSP}€, y luego 100 a 300${NBSP}€ al mes de mantenimiento.`,
      },
      {
        question: '¿Qué programa de presupuestos para un albañil o una empresa de reformas?',
        answer: `Mira primero de dónde salen tus precios. Obat anuncia 30${NBSP}000 partidas con sus precios y sus tiempos de ejecución, Tolteck una biblioteca de partidas integrada, y Batappli incluye un lote Batichiffrage a elegir (9${NBSP}€ al mes por cada lote adicional). La biblioteca Batichiffrage es una opción en Mediabat, Batiprix una extensión de pago en hemea (incluida en la oferta Expert), y EBP Bâtiment ELITE ofrece las dos. Si compras sobre todo a fabricantes, Sage Batigest Connect anuncia las tarifas de más de 700 fabricantes con su módulo e-tarif. Comprueba después que tus propios precios y tiempos de ejecución se guardan en la biblioteca: es lo que hace que un presupuesto sea exacto.`,
      },
      {
        question: '¿Existe un programa de construcción gratuito?',
        answer: `Entre los programas de esta comparativa, solo uno: la oferta Starter de Costructor es gratuita, con presupuestos y facturas ilimitados y factura electrónica. La biblioteca de partidas requiere la oferta Pro (15${NBSP}€ sin IVA al mes), las certificaciones detalladas y el seguimiento de obra la oferta Business+ (30${NBSP}€ sin IVA). Otros editores se pueden probar gratis: un mes en Tolteck, 15 días en Mediabat, 10 días en Batappli. Para empezar, la plantilla gratuita de esta página (acta de recepción y acta de levantamiento de reservas, en PDF y en Excel, en francés) saca de un apuro a una empresa pequeña.`,
      },
      {
        question: '¿Qué programa gestiona las certificaciones de obra y la retención de garantía?',
        answer: `Obat anuncia las certificaciones, las certificaciones detalladas, las retenciones de garantía y las cuentas de gastos comunes de obra (compte prorata) en todas sus ofertas. Tolteck anuncia las certificaciones por avance y las retenciones de garantía, Mediabat las certificaciones, las retenciones de garantía y la liquidación final (DGD), Batappli las certificaciones desde la oferta Devis. En Costructor, las certificaciones detalladas y el seguimiento de las retenciones de garantía requieren la oferta Business+. Sage Batigest Connect anuncia liquidaciones finales con gestión de modificados. La norma francesa que hay que seguir: la retención no supera el 5${NBSP}% de cada pago a cuenta y vuelve a la empresa un año después de la recepción, salvo oposición motivada (ley del 16 de julio de 1971).`,
      },
      {
        question: '¿Qué programa para el seguimiento de obra y las horas de los equipos?',
        answer: `El seguimiento de obra rara vez está en la primera oferta. En Obat, la planificación, los tiempos y la rentabilidad por obra llegan con la oferta Croissance (79${NBSP}€ sin IVA al mes, 69${NBSP}€ pagando el año). En Costructor, la planificación y el seguimiento de obra requieren la oferta Business+, los partes de horas y el fichaje la oferta Premium. En Batappli, el seguimiento de obra está en la oferta Artisan, en hemea en la oferta Pro, en Sage Batigest Connect a partir de la oferta Standard. Mediabat anuncia el avance, las horas de los equipos y la planificación en su versión completa. Tolteck no anuncia ni planificación ni seguimiento de obra.`,
      },
      {
        question: '¿Qué menciones obligatorias lleva un presupuesto de obra en Francia?',
        answer: `Como mínimo: la fecha del presupuesto, el nombre y la dirección de la empresa, el nombre del cliente, la fecha de inicio y la duración de la obra, el desglose detallado de cada prestación y producto en cantidad y precio unitario, el precio de la mano de obra y los gastos de desplazamiento si los hay, y el importe a pagar sin IVA y con IVA (economie.gouv.fr). En la construcción se añaden el certificado del seguro decenal adjunto al presupuesto, la mención del cliente para un IVA del 10${NBSP}% o del 5,5${NBSP}%, y la gestión de los residuos de la obra: cantidad estimada, separación, puntos de recogida y coste. Olvidar los residuos en el presupuesto puede costar una multa de hasta 3000${NBSP}€ a una persona física y 15${NBSP}000${NBSP}€ a una sociedad (artículo L541-21-2-3 del código francés de medio ambiente).`,
      },
      {
        question: '¿Qué IVA se aplica a las obras de reforma en Francia?',
        answer: `En una vivienda terminada hace más de 2 años: 10${NBSP}% para las obras de mejora, transformación, acondicionamiento y mantenimiento, 5,5${NBSP}% para las obras de renovación energética, y 20${NBSP}% para el resto (Entreprendre.Service-Public.fr, página verificada el 21 de febrero de 2026). El cliente certifica en el presupuesto o en la factura que se cumplen las condiciones del tipo reducido; la doctrina fiscal francesa (BOFiP) publica modelos de esta mención (BOI-LETTRE-000280). Tu programa debe gestionar un IVA por línea e incluir la mención en el presupuesto.`,
      },
      {
        question: 'En subcontratación, ¿quién factura el IVA?',
        answer:
          'En las obras de construcción de edificios realizadas en subcontratación en Francia, el subcontratista no factura el IVA a la empresa que le encarga los trabajos: su factura va sin IVA y lleva la mención «autoliquidation» (inversión del sujeto pasivo). Es la empresa principal la que declara e ingresa el IVA (Entreprendre.Service-Public.fr, página verificada el 23 de septiembre de 2026). Mediabat cita la inversión del sujeto pasivo entre sus funciones; para los demás programas, pregúntalo antes de firmar.',
      },
      {
        question: '¿Qué garantías después de la recepción de la obra?',
        answer:
          'Tres garantías empiezan en la recepción (réception): la garantía de perfecto acabado (1 año, para las reservas del acta y los defectos aparecidos durante el año), la garantía de buen funcionamiento (2 años, para los equipos separables) y la garantía decenal (10 años, para lo que compromete la solidez de la obra o la hace inadecuada para su uso). El acta de recepción, fechada y firmada, fija ese punto de partida: es la plantilla gratuita de esta página, con las reservas y su levantamiento (Service-Public.fr, página verificada el 25 de septiembre de 2026).',
      },
      {
        question: '¿Está mi programa de construcción preparado para la factura electrónica francesa?',
        answer:
          'Todas las empresas francesas deben poder recibir facturas electrónicas desde el 1 de septiembre de 2026, y las pymes y las microempresas deberán emitirlas a partir del 1 de septiembre de 2027. Tolteck anuncia la recepción y la emisión, Obat la facturación electrónica a través de Iopole, Costructor la factura electrónica desde su oferta gratuita, EBP Bâtiment ELITE el formato Factur-X y Chorus Pro. Sage escribe que Batigest Connect «integrará» las funciones conformes a la reforma. La página de precios de Mediabat no la menciona: pregunta al editor.',
      },
      {
        question: '¿Se pueden recuperar los datos de mi programa actual?',
        answer:
          'Si tu programa exporta tus clientes, tus obras, tus partidas y tus presupuestos a Excel o CSV, los recupero en la nueva herramienta; está previsto en el presupuesto. Comprueba esta posibilidad de exportación antes de firmar con un editor.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para seguir leyendo',
    slugs: CONSTRUCTION_COMPANY_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: '¿Dudas sobre la herramienta adecuada para tu empresa?',
    description:
      'Cuéntame tus obras, tu equipo y tus herramientas actuales en unas líneas. Te respondo en 24 horas, y si un programa del mercado te basta, te lo digo.',
    button: 'Hablar de mi proyecto',
  },
}
