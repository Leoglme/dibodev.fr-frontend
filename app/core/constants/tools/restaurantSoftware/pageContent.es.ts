import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  ALLERGEN_INFORMATION_SOURCE,
  CASH_REGISTER_SOFTWARE_SOURCE,
  FOOD_HYGIENE_TRAINING_SOURCE,
  RESTAURANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  RESTAURANT_PAGE_PROJECT_SLUG,
  RESTAURANT_PAGE_RELATED_ARTICLE_SLUGS,
  RESTAURANT_PAGE_SCREENSHOT_URL,
  RESTAURANT_PAGE_UPDATED_AT,
  RESTAURANT_TEMPLATE_PDF_PATH,
  RESTAURANT_TEMPLATE_XLSX_PATH,
} from '~/core/constants/tools/restaurantSoftware/pageShared'
import { RESTAURANT_PRICE_DISPLAY_SOURCE } from '~/core/constants/tradeWebsites/restaurant/pageShared'
import { WORKING_TIME_DAILY_RECORD_SOURCE } from '~/core/constants/freeTemplates/timeClockSheet/pageShared'
import { E_INVOICING_SOURCE } from '~/core/constants/tools/officialSources'
import { NBSP } from '~/core/constants/typography'

export const RESTAURANT_PAGE_CONTENT_ES: DibodevSoftwareToolPageContent = {
  meta: {
    title: 'Software para restaurantes en Francia: precios 2026',
    description:
      'Programas para restaurantes en Francia: precios 2026 (Lightspeed, SumUp, Combo, Koust, Zenchef…), test gratuito en 6 preguntas y registro de temperaturas.',
    inLanguage: 'es',
    schemaAbout:
      'Programa de gestión para restaurantes en Francia (caja, planificación del personal, compras y stock, reservas)',
  },
  breadcrumbLabel: 'Software para restaurantes',
  shareImage: {
    titleLines: ['¿Qué software para', 'tu restaurante?'],
    highlight: 'restaurante',
    subtitle:
      'Seis preguntas, los precios 2026 de los programas para restaurantes en Francia y un registro de temperaturas gratuito',
    badge: 'Test gratuito, en 2 minutos',
    icon: 'receipt',
    alt: '¿Qué software para tu restaurante? Test gratuito en 6 preguntas, precios 2026 de los programas de caja, planificación, stock y reservas en Francia, y plantilla de registro de temperaturas, en dibodev.fr',
  },
  hero: {
    titleBefore: '¿Qué software para tu ',
    titleHighlight: 'restaurante',
    titleAfter: '?',
    description:
      'Seis preguntas sobre tu equipo, tus locales y lo que te quita tiempo. Servicio en mesa, comida para llevar o cocina central, a partir del mercado francés el test te dice qué programas elegir para la caja, la planificación del equipo, las compras y el stock, las reservas y las cifras de cada mañana, y cuánto prever.',
    reassurances: ['2 minutos', 'Sin registro ni e-mail', 'Resultado inmediato'],
    authorIntro: 'Test diseñado por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. En Kodeva creé desde cero un programa de seguimiento de horas, que varias pymes siguen usando.',
    updatedAt: RESTAURANT_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'programas',
    eyebrow: 'Precios públicos 2026',
    title: 'Comparativa de los programas para restaurantes en Francia y de sus precios',
    intro:
      'Las tarifas que los editores muestran en su propia web, para las cuatro herramientas que un restaurante suele reunir: la caja, la planificación del equipo, las compras y el stock, y las reservas. Cada una hace bien su parte; te toca comprobar que se hablan entre ellas.',
    productColumnLabel: 'Programa',
    coverageColumnLabel: 'Qué gestiona',
    priceColumnLabel: 'Precio público',
    products: [
      {
        name: 'Lightspeed Restaurant (caja)',
        coverage:
          'Caja, aplicación de seguimiento de ventas, estadísticas y asistente IA (Basic); pedidos por código QR y gestión de stock, pedidos y recetas con coste (Core); para llevar, entrega a domicilio, fidelización y tarjetas regalo (Pro); caja móvil, pantalla de cocina y reservas como extras',
        price: `89 a 249${NBSP}€ al mes`,
        priceCondition: `Basic 89${NBSP}€ (1 caja), Core 159${NBSP}€ (2 cajas), Pro 249${NBSP}€ (3 cajas); caja adicional 49${NBSP}€; no precisa si lleva IVA; ni permanencia ni prueba indicadas`,
      },
      {
        name: 'SumUp (caja)',
        coverage:
          'Programa de caja gratuito: catálogo, pedidos, pago dividido, stock en tiempo real, pantalla de cocina conectable; Caisse Plus: plano de sala y mesas, envío directo a cocina, pedidos por código QR, libro de caja, costes y márgenes, conexión con la contabilidad',
        price: `Gratis o 49${NBSP}€ sin IVA al mes`,
        priceCondition: `Caisse Plus 49${NBSP}€ sin IVA al mes o 588${NBSP}€ al año; comisiones de pago aparte (1,75${NBSP}% sin plan de pagos); permanencia de Caisse Plus no indicada`,
      },
      {
        name: 'Combo (planificación)',
        coverage:
          'Planificación colaborativa, seguimiento de horas, ratios de productividad, exportación a nóminas y conexión con la caja (Time); hojas de presencia firmadas en línea, vacaciones, modulación, exportación contable (People); fichaje como opción',
        price: `Desde 68${NBSP}€ al mes por local`,
        priceCondition: `Time desde 68${NBSP}€, People desde 89${NBSP}€ por local y por mes; fichaje 2${NBSP}€ por empleado y por mes; no precisa si lleva IVA; prueba gratuita (duración no indicada)`,
      },
      {
        name: 'Skello (planificación)',
        coverage:
          'Planificación conforme, tiempos y ausencias, variables de nómina y app para empleados (Planning); fichaje en tableta, móvil u ordenador (Badgeuse); ambos (Duo); previsiones y planificación automática en Max',
        price: `59 a 129${NBSP}€ al mes`,
        priceCondition: `Precios «desde»: Badgeuse 59 o 89${NBSP}€, Planning 79 o 109${NBSP}€, Duo 99 o 129${NBSP}€; no precisa si lleva IVA ni la unidad; 10${NBSP}% menos con permanencia anual; 14 días de prueba`,
      },
      {
        name: 'Koust (compras y stock)',
        coverage:
          'Fichas técnicas, inventarios, diferencia entre stock teórico y real, conexión con la caja, escaneo de facturas (Essentiel); rentabilidad, ingeniería de menú, planificación de producción (Professionnel); informes multilocal, traspasos, previsiones de ventas (Entreprise)',
        price: `80 a 210${NBSP}€ al mes por local`,
        priceCondition: `80, 130 o 180${NBSP}€ al mes por local con permanencia anual, 90, 150 o 210${NBSP}€ mes a mes; opción Higiene y trazabilidad 38${NBSP}€ al mes; no precisa si lleva IVA; 14 días de prueba, sin gastos de puesta en marcha`,
      },
      {
        name: 'Yokitup (compras y stock)',
        coverage:
          'Inventarios, fichas técnicas, alérgenos y costes (Lite); pedidos a proveedores, previsiones, mermas, obradores y análisis (Offre complète)',
        price: `Gratis o 159${NBSP}€ al mes por local`,
        priceCondition: `Lite gratuita para independientes, Offre complète 159${NBSP}€ al mes por local; sin permanencia; no precisa si lleva IVA`,
      },
      {
        name: 'Zenchef (reservas)',
        coverage:
          'Reservas desde tu web y Google, sin comisión por cubierto, asistencia telefónica, reseñas (Reserve); plano de mesas y lista de espera (Manage); campañas de e-mail, fichero de clientes avanzado, varios restaurantes (Grow)',
        price: `129 a 249${NBSP}€ al mes`,
        priceCondition: `Reserve 129${NBSP}€, Manage 169${NBSP}€, Grow 249${NBSP}€ al mes (1548 a 2988${NBSP}€ al año); permanencia mínima de un año; opciones de 19 a 99${NBSP}€ al mes; no precisa si lleva IVA`,
      },
      {
        name: 'Zelty, L’Addition, Popina, Inpulse, TheFork Manager',
        coverage: `Caja para restaurantes (Zelty, L’Addition, Popina); compras, stock y previsiones (Inpulse); reservas (TheFork Manager, con una comisión sobre el ticket medio de cada cliente que aporta y 400${NBSP}€ de gastos de puesta en marcha indicados)`,
        price: 'Bajo presupuesto',
        priceCondition: 'Tarifa de suscripción no publicada en la página del editor',
      },
    ],
    calloutEmphasizedIntro: 'Antes de firmar:',
    calloutText:
      'haz pasar una semana real por el programa. Un servicio de cena cobrado con cuentas divididas y pedidos a domicilio, el cierre de caja exportado a tu contabilidad, la planificación de la semana con las horas realmente trabajadas, un pedido a proveedor revisado en la entrega, un inventario, y al final el coste de materia prima y la masa salarial de la semana, sin volver a teclear nada.',
    calloutFootnote:
      'Tarifas consultadas el 13 de diciembre de 2026 en las páginas de precios de los editores. Lista no exhaustiva.',
  },
  rules: {
    anchorId: 'normativa',
    eyebrow: 'Francia en 2026',
    title:
      'Caja, higiene, alérgenos, precios, horas: lo que tus programas de restaurante deben cumplir en Francia en 2026',
    intro:
      'Caja segura, formación en higiene, alérgenos, indicación de precios, horas del equipo, factura electrónica: en un restaurante francés, las normas pasan por la caja, la carta, la planificación y tus facturas. Un buen programa las lleva por ti.',
    facts: [
      {
        contextLabel: 'Código tributario francés, artículo 286',
        title: 'Una caja segura, certificada o con declaración del editor',
        text: 'Si estás sujeto al IVA y registras los pagos de tus clientes en un programa o sistema de caja, este cumple cuatro condiciones: datos inalterables, protegidos, conservados y archivados. Lo demuestras con el certificado de un organismo acreditado o con la declaración individual del editor: la ley de presupuestos de 2026 restableció esta declaración, cuyo fin estaba previsto el 31 de agosto de 2026. Las empresas en régimen de franquicia del IVA no están afectadas.',
        sourceName: CASH_REGISTER_SOFTWARE_SOURCE.name,
        sourceUrl: CASH_REGISTER_SOFTWARE_SOURCE.url,
      },
      {
        contextLabel: 'Código rural francés, artículo L233-4',
        title: 'Una persona formada en higiene en cada restaurante',
        text: 'Toda persona que manipula alimentos está formada en buenas prácticas de higiene. En la restauración comercial, al menos una persona del local ha seguido además una formación específica de 14 horas, con un organismo autorizado por el prefecto de la región, salvo 3 años de experiencia como gerente o explotador, o un título de la lista oficial. Una persona de la empresa formada en el método APPCC (HACCP) lleva los procedimientos internos o aplica la guía de buenas prácticas del sector.',
        sourceName: FOOD_HYGIENE_TRAINING_SOURCE.name,
        sourceUrl: FOOD_HYGIENE_TRAINING_SOURCE.url,
      },
      {
        contextLabel: 'Código de consumo francés, R412-12 a R412-16',
        title: 'Los 14 alérgenos, por escrito',
        text: 'Para cada plato servido, el cliente puede leer, directa y libremente, qué alérgenos contiene entre los 14 de la lista: gluten, crustáceos, huevos, pescado, cacahuetes, soja, leche, frutos de cáscara, apio, mostaza, sésamo, sulfitos, altramuces y moluscos. Pizarra, cuaderno de alérgenos o mención en la carta: el soporte es libre, la información escrita es obligatoria.',
        sourceName: ALLERGEN_INFORMATION_SOURCE.name,
        sourceUrl: ALLERGEN_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'Orden del 27 de marzo de 1987',
        title: 'Los precios fuera y dentro, el origen de la carne indicado',
        text: 'Fuera, durante todo el servicio y al menos desde las 11:30 y las 18:00, los menús o la carta del día y el precio de cinco vinos (o de cinco bebidas). Dentro, las mismas cartas, la mención «Prix service compris» (servicio incluido) y si la bebida está incluida o no; nunca un código QR solo. Se indica el origen de la carne de vacuno, cerdo, ovino y aves, y se entrega una cuenta al final de la comida.',
        sourceName: RESTAURANT_PRICE_DISPLAY_SOURCE.name,
        sourceUrl: RESTAURANT_PRICE_DISPLAY_SOURCE.url,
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
    title: 'Un registro de temperaturas y un plan de limpieza listos para rellenar',
    description:
      'El registro de las cámaras y neveras, mañana y tarde, durante un mes, con lo que hay que hacer si una lectura se sale; el plan de limpieza y desinfección, zona por zona, con frecuencia, producto y visto bueno. En francés: el PDF se imprime, y en el Excel cada lectura demasiado alta se señala sola, con una hoja para revisar las entregas.',
    items: [
      'Registro de temperaturas: 4 neveras o cámaras, mañana y tarde, 31 días, temperatura objetivo de cada una, acción correctora y destino de los alimentos',
      'Plan de limpieza y desinfección: zona o equipo, frecuencia, producto y dosis, método, responsable, visto bueno semanal',
      `Referencias oficiales: +3${NBSP}°C para los platos preparados con antelación, +4${NBSP}°C para los alimentos muy perecederos, −18${NBSP}°C para los ultracongelados, al menos 63${NBSP}°C en caliente`,
    ],
    downloads: [
      {
        label: 'Descargar la plantilla PDF',
        href: RESTAURANT_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: RESTAURANT_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, desviaciones señaladas, en francés',
      },
    ],
    footnote:
      'De uso libre, para adaptar a tu restaurante. No sustituye tu plan de control sanitario ni la guía de buenas prácticas de tu sector.',
  },
  comparison: {
    eyebrow: 'Las tres opciones',
    title: '¿Programas del mercado, complemento o a medida?',
    intro:
      'Cada una tiene su lugar. El test te orienta; esta tabla muestra lo que ganas y lo que aceptas con cada una.',
    criterionLabel: 'Criterio',
    columns: ['Programas del mercado', 'Programas del mercado + complemento', 'Herramienta a medida'],
    rows: [
      {
        label: 'Precio',
        cells: [
          {
            state: 'yes',
            text: `Gratis a 249${NBSP}€ al mes por cada programa (caja, planificación, stock, reservas), según el editor y la oferta`,
          },
          { state: 'partial', text: `Tus suscripciones, más 2500 a 7000${NBSP}€ una sola vez` },
          {
            state: 'partial',
            text: `5000 a 15${NBSP}000${NBSP}€ una sola vez, más 100 a 300${NBSP}€ al mes de mantenimiento`,
          },
        ],
      },
      {
        label: 'Cobro, planificación, reservas',
        cells: [
          { state: 'yes', text: 'Cada uno en su programa' },
          { state: 'yes', text: 'Se quedan en tus programas actuales' },
          { state: 'partial', text: 'La caja segura sigue siendo la de un editor, la herramienta se conecta a ella' },
        ],
      },
      {
        label: 'La visión de conjunto: facturación, cubiertos, masa salarial, coste de materia prima',
        cells: [
          { state: 'partial', text: 'En cada programa por separado, para copiar en una hoja de cálculo' },
          { state: 'yes', text: 'El complemento reúne cada mañana las cifras de tus programas' },
          { state: 'yes', text: 'Una sola herramienta, local por local' },
        ],
      },
      {
        label: 'Tus reglas: fichas técnicas propias, varios locales, cocina central',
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
          { state: 'partial', text: 'En cada editor, exportación según el programa' },
          { state: 'partial', text: 'Repartidos entre tus programas y el complemento' },
          { state: 'yes', text: 'Tuyos, código incluido' },
        ],
      },
    ],
    rowsShownOnSmallScreens: RESTAURANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: RESTAURANT_PAGE_PROJECT_SLUG,
    screenshotUrl: RESTAURANT_PAGE_SCREENSHOT_URL,
    showBrowserFrame: true,
    eyebrow: 'Ya realizado',
    title: 'Un programa de seguimiento de horas, ya en producción',
    description:
      'Gest-Time es el programa de tiempo de trabajo que creé desde cero en Kodeva, durante mis años de formación dual. Los equipos registran sus horas por proyecto en una tableta, y los responsables las validan cada semana. No es un programa de restaurante. Pero junto a las compras, la otra gran partida de coste de un restaurante es la masa salarial: se lee en las horas de cada local, semana tras semana. Contar esas horas, validarlas y sacar informes es lo que Gest-Time ya hace.',
    highlights: [
      'Horas registradas por proyecto, pensadas para la tableta',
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
    title: 'Software para restaurantes: tus preguntas',
    questions: [
      {
        question: '¿Cuánto cuesta un programa para restaurantes en Francia?',
        answer: `De 0 a 249${NBSP}€ al mes por cada programa, según el editor y la oferta. Para la caja, SumUp tiene un programa gratuito y una oferta Caisse Plus a 49${NBSP}€ sin IVA al mes, Lightspeed Restaurant cuesta de 89 a 249${NBSP}€ al mes. Para la planificación, Combo empieza en 68${NBSP}€ al mes por local, Skello en 59${NBSP}€ al mes. Para el stock, Koust cuesta de 80 a 210${NBSP}€ al mes por local, Yokitup es gratuito o cuesta 159${NBSP}€. Para las reservas, Zenchef cuesta de 129 a 249${NBSP}€ al mes (tarifas consultadas el 13 de diciembre de 2026, a menudo sin precisar si llevan IVA). Un complemento a medida cuesta de 2500 a 7000${NBSP}€ una sola vez, una herramienta completa de 5000 a 15${NBSP}000${NBSP}€, y luego de 100 a 300${NBSP}€ al mes de mantenimiento.`,
      },
      {
        question: '¿Qué programa de caja para un restaurante?',
        answer: `Empieza por el tipo de servicio. El servicio en mesa necesita plano de sala, cuentas divididas y envío a cocina: en SumUp están en Caisse Plus (49${NBSP}€ sin IVA al mes); en Lightspeed Restaurant, la caja móvil y la pantalla de cocina son extras desde la oferta Basic (89${NBSP}€ al mes). Para la comida para llevar, Innovorder muestra una oferta Starter desde 79${NBSP}€ al mes (1 punto de venta, sin el material), y el quiosco y el pedido en línea en la oferta Growth, desde 299${NBSP}€. Zelty, L’Addition y Popina no publican sus precios. En todos los casos, pide el certificado o la declaración del editor.`,
      },
      {
        question: '¿Existe un programa gratuito para restaurantes?',
        answer:
          'Sí, para una parte del trabajo. SumUp ofrece un programa de caja gratuito (las comisiones de pago siguen aplicándose), y Yokitup Lite es gratuito para los independientes: inventarios, fichas técnicas, alérgenos y costes. Otros se pueden probar sin pagar: 14 días en Skello y en Koust. Para la higiene, la plantilla gratuita de esta página (registro de temperaturas y plan de limpieza, en PDF y en Excel, en francés) basta para empezar.',
      },
      {
        question: '¿Mi programa de caja tiene que estar certificado en Francia?',
        answer: `Si estás sujeto al IVA y cobras a particulares con un programa o sistema de caja, sí: debe garantizar que los datos son inalterables, protegidos, conservados y archivados (artículo 286 del código tributario francés). Lo demuestras con un certificado de un organismo acreditado o con la declaración individual del editor, restablecida por la ley de presupuestos de 2026 (impots.gouv.fr, página modificada el 14 de octubre de 2026). El Ministerio de Economía francés cita una multa de 7500${NBSP}€ por unidad afectada (artículo 1770 duodecies del código tributario). Un programa desarrollado internamente también está afectado.`,
      },
      {
        question: '¿Qué programa para la planificación y las horas del personal?',
        answer: `Combo (desde 68${NBSP}€ al mes por local) y Skello (desde 59${NBSP}€ al mes) están pensados para la restauración: planificación, horas realmente trabajadas, variables de nómina, fichaje como opción en Combo y en las ofertas Badgeuse y Duo de Skello. Comprueba que el programa guarda, día por día, las horas de inicio y de fin de cada persona y el total de la semana: es lo que exige el código del trabajo francés cuando el equipo no sigue un horario colectivo expuesto (artículo D3171-8), con un año de conservación (artículo D3171-16).`,
      },
      {
        question: '¿Qué programa para el stock, las fichas técnicas y el coste de materia prima?',
        answer: `Koust (de 80 a 210${NBSP}€ al mes por local) conecta las fichas técnicas, los inventarios y la caja para mostrar la diferencia entre stock teórico y real. Yokitup tiene una oferta Lite gratuita y una oferta completa a 159${NBSP}€ al mes por local, con pedidos y previsiones. Melba vende módulos a 49 o 99${NBSP}€ sin IVA al mes (recetas y ventas, stock y pedidos, trazabilidad). Lightspeed incluye la gestión de stock en su oferta Core (159${NBSP}€ al mes), e Inpulse va bajo presupuesto. Lo clave: las ventas de la caja deben llegar solas al programa de stock.`,
      },
      {
        question: '¿Qué programa de reservas, con o sin comisión?',
        answer: `Zenchef muestra «0${NBSP}€ de comisión por cubierto» y una suscripción de 129 a 249${NBSP}€ al mes, con una permanencia mínima de un año. TheFork Manager no publica suscripción: su página habla de una comisión calculada sobre el ticket medio de cada cliente que aporta y de 400${NBSP}€ de gastos de puesta en marcha. En Lightspeed Restaurant, las reservas son un extra de pago. Calcula lo que te cuestan los cubiertos de un mes con cada fórmula antes de elegir.`,
      },
      {
        question: '¿Qué registros de higiene debe llevar un restaurante en Francia?',
        answer: `El Ministerio de Agricultura francés espera al menos un termómetro de sonda, un control de la temperatura de cada nevera o cámara como mínimo una vez al día (o una alarma), un registro continuo para los congeladores con ultracongelados, un plan de limpieza y desinfección, y el registro de cada desviación con la acción realizada y el destino de los alimentos (restauración comercial, versión de diciembre de 2022). Referencias de temperatura: +3${NBSP}°C para los platos preparados con antelación, +4${NBSP}°C para los alimentos muy perecederos, +2${NBSP}°C para la carne picada, −18${NBSP}°C para los ultracongelados. La plantilla gratuita de esta página sigue estos puntos.`,
      },
      {
        question: '¿Cómo indicar el origen de la carne en un restaurante francés?',
        answer:
          'El decreto del 13 de febrero de 2025 amplió a la carne de cerdo, ovino y aves la obligación que ya se aplicaba a la de vacuno. Si el animal nació, se crio y se sacrificó en el mismo país, indicas ese país; si no, «né: …, élevé: …, abattu: …» (nacido, criado, sacrificado) con cada país (economie.gouv.fr, 18 de febrero de 2025). Una ficha técnica bien llevada guarda el origen de cada carne comprada, y así no tienes que buscarlo al escribir la carta.',
      },
      {
        question: '¿Cómo reunir cada mañana las cifras de la caja, la planificación y las compras?',
        answer: `Con un cuadro de mando que lee tus programas y lo ordena todo por local: facturación, cubiertos, ticket medio, masa salarial y coste de materia prima, comparados con la semana anterior. Se conecta a las herramientas que ya tienes, por exportación o por su API cuando el editor lo permite, y no cambia nada en la caja. Un cuadro de mando que lee uno o dos programas cuesta de 2500 a 7000${NBSP}€ una sola vez; todo está explicado en mi página «Cuadro de mando a medida».`,
      },
      {
        question: '¿Se pueden recuperar los datos de mi programa actual?',
        answer:
          'Si tus programas exportan tus ventas, tus artículos, tus fichas técnicas y tus proveedores a Excel o CSV, los recupero en la nueva herramienta; está previsto en el presupuesto. Comprueba esta posibilidad de exportación antes de firmar con un editor.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para seguir leyendo',
    slugs: RESTAURANT_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: '¿Dudas sobre las herramientas adecuadas para tu restaurante?',
    description:
      'Cuéntame tu restaurante, tu equipo y tus programas actuales en unas líneas. Te respondo en 24 horas, y si los programas del mercado te bastan, te lo digo.',
    button: 'Hablar de mi proyecto',
  },
}
