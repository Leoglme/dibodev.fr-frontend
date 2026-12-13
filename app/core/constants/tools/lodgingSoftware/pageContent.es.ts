import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  FOREIGN_GUEST_POLICE_FORM_SOURCE,
  FURNISHED_TOURIST_RENTAL_DECLARATION_SOURCE,
  GUEST_ROOMS_RULES_SOURCE,
  HOTEL_PRICE_DISPLAY_SOURCE,
  LODGING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  LODGING_PAGE_PROJECT_SLUG,
  LODGING_PAGE_RELATED_ARTICLE_SLUGS,
  LODGING_PAGE_SCREENSHOT_URL,
  LODGING_PAGE_UPDATED_AT,
  TOURIST_TAX_SOURCE,
} from '~/core/constants/tools/lodgingSoftware/pageShared'
import { E_INVOICING_SOURCE } from '~/core/constants/tools/officialSources'
import { NBSP } from '~/core/constants/typography'

/** Spanish content of the holiday rental, guest room and small hotel software page (French market). */
export const LODGING_PAGE_CONTENT_ES: DibodevSoftwareToolPageContent = {
  meta: {
    title: 'Software para alojamiento turístico en Francia: 2026',
    description: `Smoobu, Elloha, Lodgify, Beds24: precios 2026 del software para casas rurales, B&B y hoteles pequeños en Francia, y test gratuito de 6 preguntas.`,
    inLanguage: 'es',
    schemaAbout:
      'Software de gestión para casas rurales, casas de huéspedes y hoteles pequeños en Francia (channel manager, reserva directa, limpieza, tasa turística, facturas)',
  },
  breadcrumbLabel: 'Software de alojamiento',
  shareImage: {
    titleLines: ['¿Qué software para tu', 'alojamiento turístico?'],
    highlight: 'alojamiento turístico',
    subtitle: 'Seis preguntas y los precios 2026 del software para casas rurales, B&B y hoteles pequeños en Francia',
    badge: 'Test gratuito, en 2 minutos',
    icon: 'tent',
    alt: '¿Qué software para tu casa rural, tu casa de huéspedes o tu hotel pequeño? Test gratuito de 6 preguntas y precios 2026 de los channel managers y del software hotelero en Francia, en dibodev.fr',
  },
  hero: {
    titleBefore: '¿Qué software para tu ',
    titleHighlight: 'casa rural, tu casa de huéspedes o tu hotel pequeño',
    titleAfter: '?',
    description:
      'Seis preguntas sobre tus alojamientos, tus plataformas y lo que te quita tiempo. Airbnb, Booking.com, Gîtes de France o reserva directa, a partir del mercado francés el test te dice qué software elegir para los calendarios, la limpieza y las llegadas, la tasa turística y las facturas, y cuánto prever.',
    reassurances: ['2 minutos', 'Sin registro ni e-mail', 'Resultado inmediato'],
    authorIntro: 'Test diseñado por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. En formación dual en Izidoor, de 2023 a 2025, desarrollé la plataforma de reservas de una treintena de estructuras de deporte y ocio; hoy soy accionista de Izidoor.',
    updatedAt: LODGING_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'programas',
    eyebrow: 'Precios públicos 2026',
    title: 'Comparativa del software para alojamiento turístico en Francia y de sus precios',
    intro:
      'Las tarifas que los editores muestran en su propia web, para el software que más usa una casa rural, una casa de huéspedes o un hotel pequeño: un channel manager, que mantiene el mismo calendario en todas las plataformas, con un motor de reserva directa, o un programa hotelero completo. La mayoría cobra por alojamiento o por habitación: haz la cuenta con tu número.',
    productColumnLabel: 'Programa',
    coverageColumnLabel: 'Lo que gestiona',
    priceColumnLabel: 'Precio público',
    products: [
      {
        name: 'Elloha',
        coverage:
          'Planning único, motor de reserva directa, más de 60 plataformas de alojamiento, Google sin comisión, exportaciones e iCal, app móvil (Connect); además web, varios usuarios, pagos y garantías, fichero de clientes, e-mails antes y después de la estancia (Magic)',
        price: `49 o 59${NBSP}€ al mes`,
        priceCondition: `Connect 49${NBSP}€, Magic 59${NBSP}€; un 12${NBSP}% menos al año; no precisa si lleva IVA ni cuántos alojamientos cubre; sin permanencia; 21 días de prueba sin tarjeta`,
      },
      {
        name: 'Smoobu',
        coverage:
          'Channel manager, sincronización de precios, motor y web de reservas, mensajes a los huéspedes, registro en línea, guía del huésped, estadísticas, apps móviles; facturación en línea y dos cuentas en Teams Pro+',
        price: `29 a 55${NBSP}€ al mes`,
        priceCondition: `Para un alojamiento: Flex 29${NBSP}€ más un 0,9${NBSP}% de comisión, Prepago 35${NBSP}€ (31,50${NBSP}€ con el descuento indicado), Teams Pro+ 55${NBSP}€ (49,50${NBSP}€); 9,60${NBSP}€ al mes por alojamiento adicional; IVA añadido al pagar; 30 días de preaviso; 14 días de prueba`,
      },
      {
        name: 'Lodgify',
        coverage:
          'Calendario unificado con Airbnb, Abritel y Booking.com, bandeja de entrada común; web y widget de reservas, pagos seguros, mensajes automáticos, precios dinámicos según el plan; gestión de tareas, registro de huéspedes y facturas en Ultimate',
        price: `Desde 12${NBSP}€ al mes`,
        priceCondition: `Cuatro planes, precio según el número de alojamientos y las funciones; sin comisión sobre las reservas, un 1${NBSP}% de gastos sobre los pagos en línea; no precisa si lleva IVA; 7 días de prueba sin tarjeta`,
      },
      {
        name: 'Beds24',
        coverage:
          'Programa de gestión, motor y web de reservas, mensajes automáticos, bandeja común para Airbnb y Booking.com, pagos, varios establecimientos, app móvil; channel manager cobrado por plataforma conectada',
        price: `14,90${NBSP}€ al mes + 3${NBSP}€ por habitación`,
        priceCondition: `Conexión con cada plataforma 0,65${NBSP}€ al mes, usuario adicional 2,30${NBSP}€ al mes; sin contrato, sin duración mínima, sin gastos de alta ni comisión; IVA no indicado en los precios; prueba gratuita (duración no indicada)`,
      },
      {
        name: 'Eviivo',
        coverage:
          'Calendario de reservas y programa de gestión, motor de reservas o web, channel manager, app móvil; opcional: pagos, mensajes a los clientes, promociones y precios dinámicos, informes, panel de limpieza, libro de bienvenida en línea',
        price: `Desde 40${NBSP}€ sin IVA al mes`,
        priceCondition: `Una propiedad desde 40${NBSP}€ sin IVA, varias propiedades desde 110${NBSP}€ sin IVA; opciones de 1 o 2${NBSP}€ por habitación; 0,50${NBSP}€ por reserva confirmada con las opciones de mensajes o de pago; sin duración mínima indicada`,
      },
      {
        name: 'Thaïs PMS (hotel)',
        coverage:
          'Planning de habitaciones y reservas, facturación y caja certificada NF525, limpieza, relación con el cliente, estadísticas, datos alojados en Francia; motor de reservas, channel manager, restaurante y espacio cliente como módulos',
        price: `65${NBSP}€ sin IVA/mes por 10 habitaciones`,
        priceCondition: `Ejemplo del editor para un 2 estrellas, 200${NBSP}€ sin IVA por 30 habitaciones; motor de reservas 35${NBSP}€, channel manager 30 a 90${NBSP}€ al mes; puesta en marcha 200 a 1000${NBSP}€ una vez; sin permanencia ni comisión`,
      },
      {
        name: 'Amenitiz, Mews, Misterbooking',
        coverage:
          'Software hotelero con motor de reservas y channel manager; en Amenitiz, tasa turística del municipio aplicada a las reservas y caja certificada NF525; en Misterbooking, exportación contable y prerregistro en línea',
        price: 'Bajo presupuesto',
        priceCondition:
          'Tarifa de suscripción no publicada en la página del editor (precio según el número de habitaciones)',
      },
    ],
    calloutEmphasizedIntro: 'Antes de firmar:',
    calloutText:
      'pon el programa a prueba durante una semana real. Una reserva de Airbnb y otra de Booking.com que bloquean al instante las mismas fechas en todas partes, una reserva directa con su anticipo, el planning de limpieza entre dos estancias, la tasa turística calculada para cada estancia y la factura enviada al cliente, sin copiar nada a mano.',
    calloutFootnote:
      'Tarifas consultadas el 13 de diciembre de 2026 en las páginas de precios de los editores. Lista no exhaustiva.',
  },
  rules: {
    anchorId: 'normativa',
    eyebrow: 'Francia en 2026',
    title: 'Declaración, tasa turística, ficha de policía: las normas de 2026',
    intro:
      'Declaración en el ayuntamiento, número de registro, tasa turística, ficha de policía, precios expuestos, factura electrónica: en Francia, para una casa rural, una casa de huéspedes o un hotel, las normas pasan por tus anuncios, tus reservas y tus facturas. Un buen programa las lleva por ti.',
    facts: [
      {
        contextLabel: 'Alquiler turístico amueblado',
        title: 'Declarado en el ayuntamiento, con su número en cada anuncio',
        text: `Para una segunda residencia alquilada como alojamiento turístico amueblado, como una casa rural, haces una declaración en el ayuntamiento: declaración simple (formulario cerfa n.º 14004) o declaración con registro, según el municipio. Con el registro recibes un número de 13 caracteres, que debe figurar en cada anuncio, plataformas incluidas. Sin declaración, la multa puede llegar a 450${NBSP}€ (declaración simple) o 5000${NBSP}€ (registro). Un mismo cliente no puede alquilar más de 90 días seguidos por año natural.`,
        sourceName: FURNISHED_TOURIST_RENTAL_DECLARATION_SOURCE.name,
        sourceUrl: FURNISHED_TOURIST_RENTAL_DECLARATION_SOURCE.url,
      },
      {
        contextLabel: 'Casas de huéspedes (chambres d’hôtes)',
        title: '5 habitaciones y 15 clientes como máximo',
        text: `Una chambre d’hôtes se limita a 5 habitaciones y 15 clientes a la vez; por encima, ya no puedes usar ese nombre. Antes de empezar, la declaras en el ayuntamiento (cerfa n.º 13566), so pena de una multa de 450${NBSP}€. El precio de cada servicio se expone fuera, cerca de la entrada, en la recepción y en cada habitación, con la tarifa de la tasa turística en la recepción.`,
        sourceName: GUEST_ROOMS_RULES_SOURCE.name,
        sourceUrl: GUEST_ROOMS_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Tasa turística',
        title: 'Una tarifa por persona y por noche, fijada por el municipio',
        text: `El municipio o la mancomunidad decide aplicar la tasa turística, real o a tanto alzado. En el régimen real, multiplicas la tarifa de tu categoría por el número de noches y de personas sujetas. Baremo 2026: de 0,20 a 0,80${NBSP}€ para una chambre d’hôtes o un hotel de 1 estrella, de 0,50 a 1,70${NBSP}€ para un 3 estrellas; para un alojamiento sin clasificar, del 1 al 5${NBSP}% del coste de la noche por persona. En la región de París (Île-de-France) se añade una tasa adicional del 200${NBSP}%.`,
        sourceName: TOURIST_TAX_SOURCE.name,
        sourceUrl: TOURIST_TAX_SOURCE.url,
      },
      {
        contextLabel: 'Clientes extranjeros',
        title: 'Una ficha de policía para cada cliente extranjero',
        text: 'Toda persona que alquila un alojamiento turístico, sea o no a título profesional, hace rellenar y firmar a la llegada una ficha individual de policía a cada cliente de nacionalidad extranjera, ciudadanos de la Unión Europea incluidos. Un niño menor de 15 años puede figurar en la ficha de un adulto que lo acompaña. Conservas las fichas 6 meses y solo las entregas a la policía o a la gendarmería, si las piden.',
        sourceName: FOREIGN_GUEST_POLICE_FORM_SOURCE.name,
        sourceUrl: FOREIGN_GUEST_POLICE_FORM_SOURCE.url,
      },
      {
        contextLabel: 'Hoteles',
        title: 'Los precios expuestos y una nota entregada al pagar',
        text: 'En la recepción y fuera del hotel, expones el precio de la noche en habitación doble, si se sirve desayuno, si hay internet desde la habitación y si están incluidos en el precio. Al pagar, entregas al cliente una nota (orden del 8 de junio de 1967). Ningún porcentaje legal fija el importe de las arras.',
        sourceName: HOTEL_PRICE_DISPLAY_SOURCE.name,
        sourceUrl: HOTEL_PRICE_DISPLAY_SOURCE.url,
      },
      {
        contextLabel: '1 de septiembre de 2027',
        title: 'La factura electrónica',
        text: 'Todas las empresas en Francia deben poder recibir facturas electrónicas desde el 1 de septiembre de 2026; las pymes y las microempresas tendrán que emitirlas a partir del 1 de septiembre de 2027.',
        sourceName: E_INVOICING_SOURCE.name,
        sourceUrl: E_INVOICING_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'Lo que la herramienta a medida no sustituye:',
    calloutText:
      'las plataformas, tu channel manager ni tu contabilidad. La herramienta lee tus reservas (por iCal, por exportación o por la API, cuando el editor lo permite) y las reúne; no declara nada por ti ni ingresa la tasa turística.',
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
            text: `Desde 12${NBSP}€ al mes, y luego según el número de alojamientos o habitaciones y el plan`,
          },
          { state: 'partial', text: `Tu suscripción, más 2500 a 7000${NBSP}€ una sola vez` },
          {
            state: 'partial',
            text: `5000 a 15${NBSP}000${NBSP}€ una sola vez, más 100 a 300${NBSP}€ al mes de mantenimiento`,
          },
        ],
      },
      {
        label: 'Calendarios de Airbnb y Booking.com y reserva directa',
        cells: [
          { state: 'yes', text: 'El channel manager los mantiene al día' },
          { state: 'yes', text: 'Se quedan en tu channel manager' },
          { state: 'partial', text: 'El channel manager sigue siendo de un editor; la herramienta se conecta a él' },
        ],
      },
      {
        label: 'Una visión de conjunto: ocupación, limpieza, tasa turística, ingresos de cada alojamiento',
        cells: [
          { state: 'partial', text: 'Según el plan, a menudo copiado en una hoja de cálculo' },
          { state: 'yes', text: 'El complemento reúne lo que le falta a tu programa' },
          { state: 'yes', text: 'Una sola herramienta, alojamiento por alojamiento' },
        ],
      },
      {
        label: 'Tus reglas: varios sitios, empresa de limpieza, propietarios a quienes rendir cuentas',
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
    rowsShownOnSmallScreens: LODGING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: LODGING_PAGE_PROJECT_SLUG,
    screenshotUrl: LODGING_PAGE_SCREENSHOT_URL,
    showBrowserFrame: false,
    eyebrow: 'Ya realizado',
    title: 'Una plataforma de reservas, ya en producción',
    description:
      'En formación dual en Izidoor, de enero de 2023 a julio de 2025, desarrollé como ingeniero full-stack la plataforma de reservas de una treintena de estructuras de deporte y ocio. Sus clientes reservan y pagan en un módulo integrado en la web de cada estructura; el equipo gestiona reservas, planificaciones, pagos y caja en el back-office. No es un programa para casas rurales. Pero la disponibilidad calculada sin dobles reservas, los anticipos y un planning compartido por el equipo son el corazón de un alojamiento, e Izidoor ya lo hace, para varios miles de reservas cada temporada.',
    highlights: [
      'Disponibilidad calculada por un motor multicriterio',
      'Planning compartido y tarifas dinámicas',
      'Anticipos y reembolsos con Stripe, caja en el back-office',
    ],
    linkLabel: 'Ver el proyecto Izidoor',
    imageAlt: 'Planificación de Izidoor en ordenador y en móvil: reservas por día',
    browserBarCaption: 'Izidoor · planificación de las reservas',
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Software para alojamiento turístico: tus preguntas',
    questions: [
      {
        question: '¿Cuánto cuesta un software para una casa rural o una casa de huéspedes?',
        answer: `De 12 a unas decenas de euros al mes por un alojamiento, y luego según el número de alojamientos o habitaciones. Lodgify empieza en 12${NBSP}€ al mes, Beds24 en 14,90${NBSP}€ al mes más 3${NBSP}€ por habitación, Smoobu en 29${NBSP}€ al mes por un alojamiento (9,60${NBSP}€ por alojamiento adicional), Eviivo en 40${NBSP}€ sin IVA al mes y Elloha en 49 o 59${NBSP}€ al mes (tarifas consultadas el 13 de diciembre de 2026, a menudo sin precisar si llevan IVA). Un complemento a medida cuesta de 2500 a 7000${NBSP}€ una sola vez, una herramienta completa de 5000 a 15${NBSP}000${NBSP}€, y luego de 100 a 300${NBSP}€ al mes de mantenimiento.`,
      },
      {
        question: '¿Qué es un channel manager?',
        answer: `Es el programa que mantiene el mismo calendario y los mismos precios en todas las plataformas donde alquilas: una reserva hecha en Booking.com cierra al instante las fechas en Airbnb y en tu web. Elloha anuncia más de 60 plataformas de alojamiento conectadas, Beds24 cobra 0,65${NBSP}€ al mes por cada plataforma conectada, y Smoobu, Lodgify y Eviivo lo incluyen en sus planes. La mayoría añade un motor de reservas para alquilar directamente, sin comisión de plataforma.`,
      },
      {
        question: '¿Cómo sincronizar los calendarios de Airbnb y Booking.com?',
        answer:
          'De dos maneras. Un enlace iCal copia las fechas bloqueadas de un calendario a otro. Un channel manager se conecta a las plataformas y mantiene al día la disponibilidad, y en Smoobu también los precios: Lodgify incluye el calendario unificado con Airbnb, Abritel y Booking.com desde su plan Basic, Elloha ofrece las dos cosas, plataformas conectadas e iCal. En cuanto alquilas en dos plataformas, es lo que evita las dobles reservas.',
      },
      {
        question: '¿Existe un software gratuito para una casa rural?',
        answer: `Entre los editores de esta página, ninguno es gratuito, pero todos se pueden probar sin pagar: 21 días en Elloha, 14 días en Smoobu, 7 días en Lodgify y una prueba gratuita en Beds24, sin tarjeta. Para un solo alojamiento en una sola plataforma, el calendario de la plataforma y una hoja de cálculo bastan para empezar. El presupuesto más pequeño de la lista es el de Beds24: 14,90${NBSP}€ al mes más 3${NBSP}€ por habitación.`,
      },
      {
        question: '¿Qué software para un hotel pequeño?',
        answer: `Necesitas un software hotelero (PMS), con el planning de habitaciones, la facturación y la caja. Thaïs PMS indica 65${NBSP}€ sin IVA al mes para un hotel de 2 estrellas con 10 habitaciones, con caja certificada NF525, y módulos para el motor de reservas (35${NBSP}€ al mes) y el channel manager (30 a 90${NBSP}€ al mes). Eviivo empieza en 40${NBSP}€ sin IVA al mes, Beds24 cobra 3${NBSP}€ por habitación. Amenitiz, Mews y Misterbooking funcionan bajo presupuesto.`,
      },
      {
        question: '¿Cómo se calcula la tasa turística en Francia?',
        answer: `En el régimen real, multiplicas la tarifa votada por el municipio para tu categoría por el número de noches y de personas sujetas. En 2026, la tarifa va de 0,20 a 0,80${NBSP}€ para una chambre d’hôtes, y del 1 al 5${NBSP}% del coste de la noche por persona para un alojamiento sin clasificar. Cuando una plataforma cobra el alquiler, es ella quien recauda e ingresa la tasa turística real; si no, la recaudas tú y la ingresas al municipio (service-public.gouv.fr). Amenitiz anuncia que aplica sola la tarifa de tu municipio a cada reserva.`,
      },
      {
        question: '¿Hay que declarar la casa rural o la casa de huéspedes en el ayuntamiento?',
        answer: `Sí. Para una segunda residencia alquilada como alojamiento turístico amueblado, es una declaración simple (cerfa n.º 14004) o una declaración con registro, según el municipio, y el número de registro debe figurar en cada anuncio. Para habitaciones de huéspedes, es el cerfa n.º 13566, antes de empezar. La multa llega a 450${NBSP}€, o a 5000${NBSP}€ sin declaración con registro.`,
      },
      {
        question: '¿Hace falta una ficha de policía para los clientes extranjeros?',
        answer:
          'Sí, para todo alojamiento turístico, casas rurales y de huéspedes incluidas, y para cada cliente de nacionalidad extranjera, europeos incluidos. El cliente la rellena y la firma al llegar, la conservas 6 meses y solo la entregas a la policía o a la gendarmería, si la piden. Un programa con registro en línea, como Smoobu o Lodgify Ultimate, puede recoger estos datos antes de la llegada: comprueba que genera de verdad la ficha.',
      },
      {
        question: '¿Puede mi programa conectarse con Gîtes de France?',
        answer:
          'Ninguna de las páginas de precios consultadas lo dice. Si parte de tus reservas llega por Gîtes de France, pregunta al editor, antes de firmar, si esas reservas entran en su calendario o hay que pasarlas a mano, y haz la misma pregunta a tu oficina departamental de Gîtes de France.',
      },
      {
        question: '¿Puedo conservar mi programa y añadir lo que le falta?',
        answer: `Sí, y a menudo es la mejor opción. Tu channel manager conserva los calendarios y las reservas, y una pequeña herramienta conectada a él (por su API, cuando el editor la abre, o por sus exportaciones) resuelve el resto: el planning de limpieza enviado a tu empresa de limpieza, la tasa turística lista para declarar, los informes para los propietarios. Cuenta de 2500 a 7000${NBSP}€ una sola vez.`,
      },
      {
        question: '¿Se pueden recuperar los datos de mi programa actual?',
        answer:
          'Si tu programa exporta tus reservas, tus clientes y tus tarifas a Excel o CSV, los paso a la nueva herramienta; está previsto en el presupuesto. Comprueba esa posibilidad de exportación antes de firmar con un editor.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para seguir leyendo',
    slugs: LODGING_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: '¿Dudas sobre el programa adecuado para tus alojamientos?',
    description:
      'Cuéntame tus alojamientos, tus plataformas y tu programa actual en unas líneas. Te respondo en 24 horas, y si un programa del mercado te basta, te lo digo.',
    button: 'Hablar de mi proyecto',
  },
}
