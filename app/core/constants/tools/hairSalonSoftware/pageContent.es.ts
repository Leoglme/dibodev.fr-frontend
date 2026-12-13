import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  HAIR_AND_BEAUTY_RULES_SOURCE,
  HAIR_SALON_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  HAIR_SALON_PAGE_PROJECT_SLUG,
  HAIR_SALON_PAGE_RELATED_ARTICLE_SLUGS,
  HAIR_SALON_PAGE_SCREENSHOT_URL,
  HAIR_SALON_PAGE_UPDATED_AT,
} from '~/core/constants/tools/hairSalonSoftware/pageShared'
import { CASH_REGISTER_SOFTWARE_SOURCE } from '~/core/constants/tools/restaurantSoftware/pageShared'
import { SERVICE_NOTE_SOURCE } from '~/core/constants/freeTemplates/paymentReceipt/pageShared'
import { WORKING_TIME_DAILY_RECORD_SOURCE } from '~/core/constants/freeTemplates/timeClockSheet/pageShared'
import {
  WEEKLY_SCHEDULE_TEMPLATE_PDF_PATH,
  WEEKLY_SCHEDULE_TEMPLATE_ROUTE_NAME,
  WEEKLY_SCHEDULE_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/weeklySchedule/pageShared'
import { E_INVOICING_SOURCE } from '~/core/constants/tools/officialSources'
import { NBSP } from '~/core/constants/typography'

/** Spanish content of the hair salon and beauty institute software page, for the French market. */
export const HAIR_SALON_PAGE_CONTENT_ES: DibodevSoftwareToolPageContent = {
  meta: {
    title: 'Software para peluquerías en Francia: precios 2026',
    description:
      'Programas para peluquerías y centros de estética en Francia: precios 2026 (Booksy, Fresha, Planity…), test gratuito en 6 preguntas y planning gratis.',
    inLanguage: 'es',
    schemaAbout:
      'Programa de gestión para peluquerías y centros de estética en Francia (reservas en línea, caja, fichas de clientes, planificación del equipo)',
  },
  breadcrumbLabel: 'Software para peluquerías',
  shareImage: {
    titleLines: ['¿Qué software para', 'tu salón?'],
    highlight: 'salón',
    subtitle: 'Seis preguntas y los precios 2026 de los programas para peluquerías y centros de estética en Francia',
    badge: 'Test gratuito, en 2 minutos',
    icon: 'sparkles',
    alt: '¿Qué software para tu peluquería o tu centro de estética? Test gratuito en 6 preguntas y precios 2026 de los programas de reservas y de caja en Francia, en dibodev.fr',
  },
  hero: {
    titleBefore: '¿Qué software para tu ',
    titleHighlight: 'peluquería',
    titleAfter: ' o tu centro de estética?',
    description:
      'Seis preguntas sobre tu equipo, tus salones y lo que te quita tiempo. Peluquería, estética o a domicilio, a partir del mercado francés el test te dice qué programa elegir para las reservas en línea, los recordatorios, la caja, las fichas de clientes y la planificación del equipo, y cuánto prever.',
    reassurances: ['2 minutos', 'Sin registro ni e-mail', 'Resultado inmediato'],
    authorIntro: 'Test diseñado por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. En Izidoor desarrollé la plataforma de reservas de una treintena de estructuras de deporte y ocio.',
    updatedAt: HAIR_SALON_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'programas',
    eyebrow: 'Precios públicos 2026',
    title: 'Comparativa de los programas para peluquerías y estética en Francia y de sus precios',
    intro:
      'Las tarifas que los editores muestran en su propia web. La mayoría reúne en una sola suscripción las reservas en línea, los recordatorios, la caja y las fichas de clientes. Lo que cambia de un editor a otro: el precio por empleado, los SMS, las comisiones de pago y la comisión sobre los clientes nuevos.',
    productColumnLabel: 'Programa',
    coverageColumnLabel: 'Qué gestiona',
    priceColumnLabel: 'Precio público',
    products: [
      {
        name: 'Booksy',
        coverage:
          'Una sola suscripción: reservas en línea 24 h/24, recordatorios por SMS, 100 SMS de marketing al mes, reservas por Google, listas de espera, señales y condiciones de cancelación contra las ausencias, caja certificada NF525; sin comisión sobre los clientes nuevos que llegan por el marketplace de Booksy',
        price: `59${NBSP}€ sin IVA al mes`,
        priceCondition: `10${NBSP}€ sin IVA al mes por cada empleado adicional; pagos en línea 1,5${NBSP}% + 0,25${NBSP}€ sin IVA por transacción; sin permanencia; 7 días de prueba sin tarjeta`,
      },
      {
        name: 'Fresha',
        coverage:
          'Citas, listas de espera, caja, fichas de clientes, formularios, reseñas, venta de productos y stock, tienda en línea, tarjetas regalo, bonos y suscripciones, informes; agenda de varias columnas en la oferta Equipo; fidelización, reseñas de Google y web como opciones de pago',
        price: `14,95${NBSP}€ al mes, 9,95${NBSP}€ por miembro`,
        priceCondition: `Independiente 14,95${NBSP}€ al mes (1 persona), Equipo 9,95${NBSP}€ por miembro y por mes, sin IVA; más de 20 miembros bajo presupuesto; pagos en línea 1,29${NBSP}% + 0,15${NBSP}€; SMS 0,10${NBSP}€ más allá de los 20 incluidos; sin permanencia`,
      },
      {
        name: 'Treatwell Expert (antes Wavy)',
        coverage:
          'Agenda por sala, sillón o equipo, recordatorios por e-mail y SMS, señales, reservas desde tu web, Google y las redes, listas de espera, pagos en línea y en el salón, propinas, newsletters; se puede conectar al marketplace de Treatwell',
        price: `Desde 39${NBSP}€ al mes`,
        priceCondition: 'No precisa si lleva IVA; cancelable en cualquier momento; 14 días de prueba sin tarjeta',
      },
      {
        name: 'Merlin (Ikosoft)',
        coverage:
          'Programa Merlin Pro, reservas en línea con pago, app para tableta, tarjeta regalo electrónica, reservas por Google, formación y asistencia; gestión de empleados desde el pack Équipe; pack Excellence para grupos y redes de varios salones',
        price: `39 a 94${NBSP}€ sin IVA al mes`,
        priceCondition: `Essentiel 39${NBSP}€, Équipe 59${NBSP}€, Performance 81${NBSP}€, Excellence 94${NBSP}€ sin IVA al mes; primera instalación acompañada; ni permanencia ni prueba indicadas`,
      },
      {
        name: 'MyHAIR (Fiducial)',
        coverage:
          'Caja certificada NF525, fichas de clientes, agenda de los empleados, stock, estadísticas, exportación contable; libro de citas, reservas en línea y fidelización (Bronze); estadísticas de grupo, web y 300 SMS incluidos (Silver)',
        price: `39 a 89${NBSP}€ sin IVA al mes`,
        priceCondition: `39${NBSP}€, Bronze 69${NBSP}€ o Silver 89${NBSP}€ sin IVA al mes; SMS de recordatorio 0,06${NBSP}€ cada uno; 10 días de prueba, sin permanencia ni tarjeta`,
      },
      {
        name: 'Shortcuts',
        coverage:
          'Programa todo en uno, estadísticas, SMS de confirmación y de marketing, reservas en línea (Essentiel); fichas de clientes multisalón, huella bancaria, propinas (Premium); e-mails automáticos, newsletters y app móvil a medida (Platinum)',
        price: `Desde 79${NBSP}€ al mes`,
        priceCondition: `Essentiel desde 79${NBSP}€, Premium desde 109${NBSP}€, Platinum desde 129${NBSP}€ al mes; no precisa si lleva IVA; algunas funciones tienen un coste de puesta en marcha o por envío; demo gratuita`,
      },
      {
        name: 'Treatwell (marketplace)',
        coverage:
          'Ofertas Starter y Advanced: reservas en línea, agenda, clientes nuevos por el marketplace, caja digital, pago sin contacto en el móvil, miembros del equipo ilimitados sin coste extra; web en la oferta Advanced',
        price: `25${NBSP}% por cliente nuevo`,
        priceCondition: `Comisión sobre la primera reserva de un cliente aportado por Treatwell, 0${NBSP}% sobre los clientes fieles, 2${NBSP}% sobre los prepagos en línea; cuotas mensuales mencionadas sin importe indicado; precios sujetos a IVA`,
      },
      {
        name: 'Planity',
        coverage:
          'Página en planity.com, agenda en línea, 300 SMS de recordatorio al mes, fichas de clientes, anticipo y prepago (Agenda); caja certificada NF525, stock, tarjetas regalo, exportación contable (Agenda + Caisse); terminal de pago conectado (+ TPE)',
        price: 'Bajo presupuesto',
        priceCondition: `Suscripción no publicada; sin comisión sobre las citas ni gastos de instalación, sin permanencia; pago con tarjeta en el terminal 0,17${NBSP}€ sin IVA + 0,59${NBSP}%`,
      },
    ],
    calloutEmphasizedIntro: 'Antes de firmar:',
    calloutText:
      'haz pasar una semana real por el programa. Citas reservadas en línea por la noche, un recordatorio por SMS, una clienta que no viene y su señal, una fórmula de color guardada en su ficha, la caja de la tarde con los productos vendidos, y al final la facturación de cada empleado, sin volver a teclear nada. Suma también lo que te cuestan los SMS, los pagos y los empleados adicionales.',
    calloutFootnote:
      'Tarifas consultadas el 13 de diciembre de 2026 en las páginas de precios de los editores. Lista no exhaustiva.',
  },
  rules: {
    anchorId: 'normativa',
    eyebrow: 'Francia en 2026',
    title: 'Caja, precios, título, nota, horas: lo que tu programa de salón debe cumplir en Francia en 2026',
    intro:
      'Caja segura, indicación de precios, cualificación, nota entregada al cliente, horas del equipo, factura electrónica: en una peluquería o un centro de estética francés, las normas pasan por la caja, la lista de precios y la planificación. Un buen programa las lleva por ti.',
    facts: [
      {
        contextLabel: 'Código tributario francés, artículo 286',
        title: 'Una caja segura, certificada o con declaración del editor',
        text: 'Si estás sujeto al IVA y registras los pagos de tus clientes en un programa o sistema de caja, este cumple cuatro condiciones: datos inalterables, protegidos, conservados y archivados. Lo demuestras con el certificado de un organismo acreditado o con la declaración individual del editor: la ley de presupuestos de 2026 restableció esta declaración, cuyo fin estaba previsto el 31 de agosto de 2026. Las empresas en régimen de franquicia del IVA no están afectadas.',
        sourceName: CASH_REGISTER_SOFTWARE_SOURCE.name,
        sourceUrl: CASH_REGISTER_SOFTWARE_SOURCE.url,
      },
      {
        contextLabel: 'Órdenes del 27 de marzo y del 3 de diciembre de 1987',
        title: 'Los precios a la vista, fuera y dentro',
        text: 'En la peluquería, los precios se ven desde fuera y desde dentro: 10 precios para un salón no mixto, 20 para un salón mixto, si ofreces tantos servicios, y al menos dos servicios detallados para justificar el precio. Los productos a la venta también llevan su precio. En el centro de estética, un documento único lista los servicios y el precio de cada uno, legible desde donde recibes a la clientela, y parte de los precios se lee desde fuera.',
        sourceName: HAIR_AND_BEAUTY_RULES_SOURCE.name,
        sourceUrl: HAIR_AND_BEAUTY_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Código de la artesanía francés, artículo L121-1',
        title: 'Un salón bajo el control de una persona cualificada',
        text: 'Una peluquería trabaja bajo el control efectivo y permanente de una persona con un BP o un BM (títulos franceses de maestría en peluquería), o en su defecto con 3 años de práctica profesional. El dueño puede ejercer sin BP si una persona presente en el salón lo tiene. A domicilio, quien peina tiene al menos el CAP de peluquería, o en su defecto 3 años de práctica profesional. En estética, hace falta un CAP o un título equivalente (artículo R121-2).',
        sourceName: HAIR_AND_BEAUTY_RULES_SOURCE.name,
        sourceUrl: HAIR_AND_BEAUTY_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Orden del 3 de octubre de 1983',
        title: `Una nota desde 25${NBSP}€ con IVA`,
        text: `Para todo servicio de 25${NBSP}€ con IVA o más, entregas una nota al cliente antes del pago. Se hace por duplicado, y guardas tu copia dos años. Por debajo de 25${NBSP}€, la nota se entrega si el cliente la pide.`,
        sourceName: SERVICE_NOTE_SOURCE.name,
        sourceUrl: SERVICE_NOTE_SOURCE.url,
      },
      {
        contextLabel: 'Código del trabajo francés, artículo D3171-8',
        title: 'Las horas de cada empleado, registradas cada día',
        text: 'Cuando tus empleados no trabajan todos según el mismo horario colectivo expuesto, registras cada día, por cualquier medio, sus horas de inicio y de fin (o el número de horas trabajadas), y haces el total cada semana. Estos documentos quedan a disposición de la inspección de trabajo durante un año (artículo D3171-16).',
        sourceName: WORKING_TIME_DAILY_RECORD_SOURCE.name,
        sourceUrl: WORKING_TIME_DAILY_RECORD_SOURCE.url,
      },
      {
        contextLabel: '1 de septiembre de 2027',
        title: 'La factura electrónica',
        text: 'Todas las empresas francesas deben poder recibir facturas electrónicas desde el 1 de septiembre de 2026; las pymes y las microempresas deberán emitirlas a partir del 1 de septiembre de 2027.',
        sourceName: E_INVOICING_SOURCE.name,
        sourceUrl: E_INVOICING_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'Lo que la herramienta a medida no sustituye:',
    calloutText:
      'tu caja segura, ni tu programa de nóminas, ni tu contabilidad. La herramienta lee sus cifras (por exportación o por la API, cuando el editor lo permite) y las reúne; no cobra nada ni hace las nóminas.',
  },
  freeTemplate: {
    anchorId: 'plantilla',
    eyebrow: 'Plantilla gratuita',
    title: 'Un planning semanal para el equipo del salón',
    description:
      'Quién trabaja qué día, de qué hora a qué hora, y cuántas horas suma frente al contrato de cada uno. En francés: el PDF se imprime y se expone, y el Excel calcula las horas y señala una jornada demasiado larga o un descanso demasiado corto. La plantilla no es propia de la peluquería: sirve a cualquier equipo que trabaja en varios turnos.',
    items: [
      'Planning del equipo de lunes a domingo: nombre, puesto, horas del contrato, dos periodos por día para una jornada partida',
      'La semana de una persona, hora por hora, para entregar a cada empleado',
      'En el Excel: horas del día y de la semana calculadas, diferencia con el contrato, jornada más larga y descanso más corto',
    ],
    downloads: [
      {
        label: 'Descargar la plantilla PDF',
        href: WEEKLY_SCHEDULE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: WEEKLY_SCHEDULE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, horas calculadas, en francés',
      },
    ],
    footnote: 'De uso libre, para adaptar a tu salón y a tu convenio colectivo. No sustituye el consejo de un jurista.',
    pageLinkLabel: 'Ver la página de la plantilla',
    pageLinkRouteName: WEEKLY_SCHEDULE_TEMPLATE_ROUTE_NAME,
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
            text: `14,95 a 129${NBSP}€ al mes según el editor y la oferta, a veces más un precio por empleado, los SMS o una comisión`,
          },
          { state: 'partial', text: `Tu suscripción, más 2500 a 7000${NBSP}€ una sola vez` },
          {
            state: 'partial',
            text: `5000 a 15${NBSP}000${NBSP}€ una sola vez, más 100 a 300${NBSP}€ al mes de mantenimiento`,
          },
        ],
      },
      {
        label: 'Reservas en línea, recordatorios, caja',
        cells: [
          { state: 'yes', text: 'En el programa, listos el primer día' },
          { state: 'yes', text: 'Se quedan en tu programa actual' },
          { state: 'partial', text: 'La caja segura sigue siendo la de un editor, la herramienta se conecta a ella' },
        ],
      },
      {
        label: 'La visión de conjunto: facturación de cada empleado, productos vendidos, clientes que no vuelven',
        cells: [
          { state: 'partial', text: 'En las estadísticas previstas por el editor, y si no, a copiar a mano' },
          { state: 'yes', text: 'El complemento lee tu programa y saca las cifras que faltan' },
          { state: 'yes', text: 'Una sola herramienta, salón por salón' },
        ],
      },
      {
        label: 'Tus reglas: comisiones propias, bonos y tratamientos, varios salones',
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
          { state: 'partial', text: 'Repartidos entre tu programa y el complemento' },
          { state: 'yes', text: 'Tuyos, código incluido' },
        ],
      },
    ],
    rowsShownOnSmallScreens: HAIR_SALON_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: HAIR_SALON_PAGE_PROJECT_SLUG,
    screenshotUrl: HAIR_SALON_PAGE_SCREENSHOT_URL,
    showBrowserFrame: false,
    eyebrow: 'Ya realizado',
    title: 'Una plataforma de reservas en línea, ya en producción',
    description:
      'En formación dual en Izidoor, de enero de 2023 a julio de 2025, desarrollé como ingeniero full-stack la plataforma de reservas de una treintena de estructuras de deporte y ocio. Sus clientes reservan y pagan en un módulo integrado en la web de cada estructura; el equipo gestiona reservas, planificaciones, pagos y caja en el back-office. No es un programa de peluquería. Pero franjas horarias, una planificación por persona, señales y una caja son el corazón de la agenda de un salón, y varios miles de reservas pasan por ella cada temporada.',
    highlights: [
      'Franjas calculadas por un motor de disponibilidad multicriterio',
      'Planificación por monitor y tarifas dinámicas',
      'Anticipos y reembolsos con Stripe, caja en el back-office',
    ],
    linkLabel: 'Ver el proyecto Izidoor',
    imageAlt: 'Planificación de Izidoor en ordenador y en móvil: franjas reservadas por monitor y por día',
    browserBarCaption: 'Izidoor · planificación de las reservas',
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Software para peluquerías y estética: tus preguntas',
    questions: [
      {
        question: '¿Cuánto cuesta un programa para peluquerías en Francia?',
        answer: `De 14,95 a 129${NBSP}€ al mes en los editores que publican sus precios. Fresha cuesta 14,95${NBSP}€ sin IVA al mes para una persona, y luego 9,95${NBSP}€ sin IVA por miembro y por mes. Booksy cuesta 59${NBSP}€ sin IVA al mes, más 10${NBSP}€ sin IVA por cada empleado adicional. Merlin (Ikosoft) cuesta de 39 a 94${NBSP}€ sin IVA al mes, MyHAIR de 39 a 89${NBSP}€ sin IVA, Treatwell Expert empieza en 39${NBSP}€ y Shortcuts en 79${NBSP}€ al mes. Planity va bajo presupuesto (tarifas consultadas el 13 de diciembre de 2026). Añade los SMS, las comisiones de pago y, en un marketplace, la comisión sobre los clientes nuevos.`,
      },
      {
        question: '¿Qué programa de caja para una peluquería?',
        answer:
          'Elige un programa que reúna la caja y la agenda, para cobrar la cita sin volver a teclearla. Booksy, MyHAIR y Planity (oferta Agenda + Caisse) indican que su caja está certificada NF525. En Fresha, la caja está en la suscripción y el terminal de pago es una opción. En todos los casos, pide el certificado o la declaración del editor, y comprueba que el cierre del día se exporta a tu gestor.',
      },
      {
        question: '¿Existe un programa gratuito para peluquerías?',
        answer: `No entre los editores de esta página, pero varios se pueden probar sin pagar: 7 días en Booksy y en Fresha (para equipos), 10 días en MyHAIR, 14 días en Treatwell Expert, sin tarjeta. El más barato es Fresha, a 14,95${NBSP}€ sin IVA al mes para una persona. Para la planificación del equipo, la plantilla gratuita de esta página (planning semanal, en PDF y en Excel, en francés) basta para empezar.`,
      },
      {
        question: '¿Mi programa de caja tiene que estar certificado en Francia?',
        answer: `Si estás sujeto al IVA y cobras a particulares con un programa o sistema de caja, sí: debe garantizar que los datos son inalterables, protegidos, conservados y archivados (artículo 286 del código tributario francés). Lo demuestras con un certificado de un organismo acreditado o con la declaración individual del editor, restablecida por la ley de presupuestos de 2026. El Ministerio de Economía francés cita una multa de 7500${NBSP}€ por unidad afectada (artículo 1770 duodecies del código tributario). En franquicia del IVA, no estás afectado.`,
      },
      {
        question: 'Programa de reservas para salones: ¿con o sin comisión?',
        answer: `Booksy indica que no cobra comisión sobre los clientes nuevos que te encuentran en línea, y Planity ninguna sobre tus citas. Treatwell, en su marketplace, cobra el 25${NBSP}% de la primera reserva de cada cliente nuevo que te aporta, el 0${NBSP}% sobre los clientes fieles y el 2${NBSP}% sobre los prepagos en línea. Calcula lo que te cuestan los clientes nuevos de un mes con cada fórmula antes de elegir.`,
      },
      {
        question: '¿Cómo reducir las citas a las que el cliente no acude?',
        answer:
          'Con recordatorios automáticos y una señal en el momento de reservar. Booksy ofrece señales y condiciones de cancelación, Treatwell Expert señales, Planity el anticipo y el prepago desde la oferta Agenda, Shortcuts la huella bancaria en la oferta Premium. Las listas de espera (Booksy, Fresha, Treatwell Expert) ayudan a llenar el hueco liberado. Escribe tus condiciones de cancelación y muéstraselas al cliente antes de que reserve.',
      },
      {
        question: '¿Qué precios debe mostrar una peluquería o un centro de estética en Francia?',
        answer:
          'En la peluquería, los precios se ven fuera y dentro: 10 precios para un salón no mixto, 20 para un salón mixto, si ofreces tantos servicios, con al menos dos detallados. El precio de los productos a la venta también se muestra, y en la barbería los precios llevan todos los impuestos incluidos. En el centro de estética, un documento único lista cada servicio y su precio, legible donde recibes a la clientela (DGCCRF, la autoridad francesa de consumo, ficha del 20 de noviembre de 2026).',
      },
      {
        question: '¿Hace falta un BP para abrir una peluquería en Francia?',
        answer:
          'El salón trabaja bajo el control efectivo y permanente de una persona con un BP o un BM, o en su defecto con 3 años de práctica profesional. Así que puedes abrir sin BP si una persona presente en el salón lo tiene. Para peinar a domicilio, quien peina necesita al menos el CAP de peluquería, o en su defecto 3 años de práctica profesional. En estética, basta un CAP o un título equivalente (DGCCRF).',
      },
      {
        question: '¿Hay que entregar una nota al cliente?',
        answer: `Sí, para todo servicio de 25${NBSP}€ con IVA o más: la nota se entrega antes del pago, por duplicado, y guardas tu copia dos años (orden del 3 de octubre de 1983). Por debajo de 25${NBSP}€, la entregas si el cliente la pide. Un programa de caja saca esta nota solo, con el detalle de los servicios.`,
      },
      {
        question: 'Kiute, Flexy, Wavy: ¿qué ha sido de estos programas?',
        answer:
          'El 13 de diciembre de 2026, las direcciones kiute.com y flexybeauty.com redirigen a la web de Booksy. Wavy se ha convertido en Treatwell Expert, antes Salonized by Treatwell: lo dice la página de Treatwell, y wavy.co redirige allí. Si aún usas uno de ellos, pregunta al editor adónde van tus datos y cómo exportarlos.',
      },
      {
        question: '¿Se pueden recuperar los datos de mi programa actual?',
        answer:
          'Si tu programa exporta tus fichas de clientes, el historial de citas, tus servicios y tus productos a Excel o CSV, los recupero en la nueva herramienta; está previsto en el presupuesto. Entre los editores, la migración varía: Treatwell indica que solo recupera los datos básicos y las notas técnicas, Planity recupera tus servicios, tus precios y tu stock. Comprueba este punto antes de firmar.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para seguir leyendo',
    slugs: HAIR_SALON_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: '¿Dudas sobre el programa adecuado para tu salón?',
    description:
      'Cuéntame tu salón, tu equipo y tu programa actual en unas líneas. Te respondo en 24 horas, y si un programa del mercado te basta, te lo digo.',
    button: 'Hablar de mi proyecto',
  },
}
