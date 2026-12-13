import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  ADVANCE_PAYMENT_QUALIFICATION_SOURCE,
  FURNISHED_TOURIST_RENTAL_REGISTRATION_SOURCE,
  SEASONAL_RENTAL_AGREEMENT_TEMPLATE_DOCX_PATH,
  SEASONAL_RENTAL_AGREEMENT_TEMPLATE_PDF_PATH,
  SEASONAL_RENTAL_AGREEMENT_TEMPLATE_UPDATED_AT,
  SEASONAL_RENTAL_AGREEMENT_TEMPLATE_XLSX_PATH,
  SEASONAL_RENTAL_RULES_SOURCE,
  SEASONAL_RENTAL_WRITTEN_CONTRACT_SOURCE,
  TOURIST_TAX_HOST_DUTIES_SOURCE,
} from '~/core/constants/freeTemplates/seasonalRentalAgreement/pageShared'
import { NBSP } from '~/core/constants/typography'

export const SEASONAL_RENTAL_AGREEMENT_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Contrato de alquiler vacacional: plantilla gratis Word y PDF',
    description:
      'Contrato de alquiler vacacional para una casa rural o un piso turístico en Francia, con la descripción del alojamiento: plantilla gratis Word, PDF y Excel.',
    inLanguage: 'es',
    schemaAbout:
      'Plantilla francesa de contrato de alquiler vacacional para una casa rural o un alojamiento turístico amueblado, con la descripción del alojamiento y el acta de entrada y salida',
  },
  breadcrumbLabel: 'Contrato de alquiler vacacional',
  shareImage: {
    titleLines: ['Contrato de alquiler vacacional', 'plantilla gratis en francés'],
    highlight: 'Contrato de alquiler vacacional',
    subtitle:
      'Contrato y descripción del alojamiento en Word, PDF y Excel, para una casa rural o un piso turístico en Francia',
    badge: 'Gratis, sin registro',
    icon: 'fileText',
    alt: 'Plantilla gratuita de contrato de alquiler vacacional en francés: contrato y descripción del alojamiento en Word, PDF y Excel, para descargar sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Contrato de alquiler vacacional',
    titleAfter: `: plantilla gratis en francés, Word, PDF y Excel (+${NBSP}descripción del alojamiento)`,
    reassurances: ['Contrato + descripción', 'Tasa turística y saldo calculados', 'Sin registro ni e-mail'],
    aboutTitle: 'Sobre la plantilla',
    description:
      'En Francia, alquilar una casa rural (gîte), una casa o un piso amueblado a turistas exige un contrato escrito (contrat de location saisonnière) con el precio y una descripción del alojamiento (état descriptif). Esta plantilla, en francés y basada en el derecho francés, está pensada para el propietario que alquila sin agencia y quiere un contrato claro sobre lo que más disputas provoca: arras o pago a cuenta, cancelación, fianza y acta de entrada. La página 1 es el contrato, la página 2 la descripción con el acta de entrada y de salida; el Excel calcula cada estancia y lleva el registro de tus alquileres.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. Antes de escribir este contrato, leí las fichas de Service-Public sobre el alquiler vacacional entre particulares y la declaración en el ayuntamiento, y las de la DGCCRF sobre el alquiler de temporada y las arras.',
    updatedAt: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para propietarios de casas rurales, casas y pisos amueblados alquilados a turistas en Francia, en directo o además de una plataforma. Tres archivos en francés, ningún formulario que rellenar: el Word se modifica libremente, el PDF se imprime, el Excel calcula cada estancia.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_XLSX_PATH,
        format: 'Excel, 2 hojas, estancia calculada, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tu alojamiento y a las normas de tu municipio. Sigue el derecho francés y no es un asesoramiento jurídico: para un caso concreto, consulta a un jurista o a la ADIL de tu departamento.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title: 'Un contrato, una descripción del alojamiento y, en el Excel, el cálculo de la estancia',
    intro:
      'El PDF y el Word ocupan dos páginas A4, que se rellenan por duplicado: el contrato en el anverso, la descripción y el acta en el reverso. El Excel hace lo que el papel no hace: noches, tasa turística, saldo, fianza que devolver y el seguimiento de todas tus estancias.',
    documents: [
      {
        title: 'Contrato de alquiler vacacional',
        format: 'Página 1 del PDF y del Word',
        items: [
          'Encabezado: propietario, número y fecha del contrato, número de declaración o de registro del alojamiento, clasificación si la tiene',
          'Las partes (con el estatus del propietario, profesional o no), el alojamiento, su tipo, superficie, número máximo de ocupantes y la regla sobre animales',
          'Fechas y horas de llegada y salida, número de noches y entrega de llaves',
          'El precio: alquiler, gastos no incluidos, limpieza, tasa turística prevista y total',
          'El pago: la suma abonada al reservar con una casilla «arrhes» (arras) o «acompte» (pago a cuenta), el saldo, la fianza y su plazo de devolución',
          'Las condiciones (cancelación por cada parte, fuerza mayor, uso, acta, seguro, limpieza, ropa de cama) y las dos firmas',
        ],
      },
      {
        title: 'Descripción del alojamiento y acta de entrada',
        format: 'Página 2 del PDF y del Word',
        items: [
          'La situación del alojamiento en el municipio: planta y acceso, distancia a tiendas, centro o playa, estación, aparcamiento, calefacción',
          'Una tabla habitación por habitación: superficie, camas con sus medidas, muebles y objetos disponibles',
          '18 equipamientos para marcar, de la ropa de cama al material de limpieza, y dos líneas libres',
          'Acta de entrada y de salida: fecha y hora, llaves entregadas y devueltas, lectura de contadores, defectos con el número de las fotos',
          'Cuatro casillas de firma, propietario e inquilino, a la llegada y a la salida',
        ],
      },
      {
        title: 'Cálculo de la estancia y registro de estancias',
        format: 'Hojas «Calcul du séjour» y «Registre des séjours» del Excel',
        items: [
          `El número de noches se calcula a partir de las fechas, con un aviso por encima de 90${NBSP}noches`,
          'La tasa turística prevista se calcula: tarifa del municipio × noches × personas sujetas',
          'El total, el saldo pendiente y la fianza que devolver tras las retenciones se calculan; elegir «arrhes» o «acompte» muestra qué pasa si se cancela',
          'El registro guarda una línea por contrato, con arriba el número de estancias, las noches alquiladas, el total, lo pendiente y la tasa turística que ingresar',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'como-rellenar',
    eyebrow: 'Cómo rellenarla',
    title: 'Preparar un contrato de alquiler vacacional en cuatro pasos',
    intro:
      'El PDF se rellena a mano, el Word y el Excel en pantalla. Empieza por la página 2: una descripción bien hecha sirve para todos los alquileres del alojamiento.',
    steps: [
      {
        label: 'Paso 1',
        title: 'Describir el alojamiento una sola vez',
        description:
          'Rellena la descripción: situación, cada habitación con sus camas y muebles, los equipamientos marcados. Mantenla al día y envíala con cada contrato, o antes a cualquier cliente que la pida.',
      },
      {
        label: 'Paso 2',
        title: 'Fijar el precio y el pago al reservar',
        description:
          'Anota el alquiler, los gastos no incluidos, la limpieza y la tasa turística prevista, que calcula el Excel. Después marca una sola casilla: arras o pago a cuenta. No tienen los mismos efectos si se cancela, y sin precisión, una suma pagada por adelantado vale como arras.',
      },
      {
        label: 'Paso 3',
        title: 'Firmar dos ejemplares',
        description:
          'Completa las fechas, el número de ocupantes, la fianza y su plazo de devolución, y las condiciones. Los dos firman y cada uno guarda su ejemplar: el propietario y el inquilino.',
      },
      {
        label: 'Paso 4',
        title: 'Hacer el acta juntos',
        description:
          'A la llegada y a la salida, rellena la parte baja de la página 2 con el inquilino presente, anota los contadores y haz fotos con fecha. Devuelve luego la fianza según el contrato, descontando solo lo que puedas justificar.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que exigen las normas francesas',
    title: 'Lo que dice la ley francesa sobre el alquiler vacacional',
    intro:
      'Seis normas enmarcan el alquiler de un alojamiento turístico amueblado en Francia. Resumen las páginas oficiales leídas el día de la actualización y no sustituyen ni las normas de tu municipio ni la opinión de un jurista.',
    facts: [
      {
        contextLabel: 'Código de Turismo francés, L324-2',
        title: 'Un contrato escrito, con el precio y una descripción',
        text: 'Toda oferta o contrato de alquiler de temporada es escrito e indica el precio pedido y una descripción del alojamiento. La DGCCRF, la autoridad francesa de consumo, aconseja al inquilino pedir por escrito lo que la descripción no dice, como el inventario de la cocina o los transportes.',
        sourceName: SEASONAL_RENTAL_WRITTEN_CONTRACT_SOURCE.name,
        sourceUrl: SEASONAL_RENTAL_WRITTEN_CONTRACT_SOURCE.url,
      },
      {
        contextLabel: 'Descripción del alojamiento',
        title: 'Lo que debe decir la descripción',
        text: 'El propietario la entrega antes de firmar al futuro cliente que la pide. Indica la dirección, el nombre y los datos del propietario, la situación en el municipio, la descripción del alojamiento, sus muebles y equipamientos, el precio y la forma de pago, los gastos no incluidos y, si existen, la tasa turística, la fianza, el número de registro y el estatus del propietario. Un alojamiento turístico amueblado debe tener además un mínimo de muebles y equipamientos, que recoge la lista de la página 2.',
        sourceName: SEASONAL_RENTAL_RULES_SOURCE.name,
        sourceUrl: SEASONAL_RENTAL_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Arras o pago a cuenta',
        title: 'Una casilla que lo cambia todo si se cancela',
        text: 'Si el cliente cancela, pierde las arras, o debe todo el precio si pagó a cuenta, salvo que el alojamiento se vuelva a alquilar. Si cancela el propietario, devuelve el doble de las arras, o reembolsa el pago a cuenta e indemniza al cliente por su perjuicio. En caso de fuerza mayor, estas reglas no se aplican. Sin precisión en el contrato o el recibo, la DGCCRF recuerda que las sumas pagadas por adelantado son arras.',
        sourceName: ADVANCE_PAYMENT_QUALIFICATION_SOURCE.name,
        sourceUrl: ADVANCE_PAYMENT_QUALIFICATION_SOURCE.url,
      },
      {
        contextLabel: 'Fianza',
        title: 'Devuelta según el contrato, descontando lo justificado',
        text: 'El propietario puede pedir una fianza al firmar y cobrarla. La devuelve según las condiciones del contrato, descontando el consumo de agua, calefacción y electricidad si el contrato lo prevé, y las reparaciones de los daños causados por el cliente, salvo desgaste y fuerza mayor. El cliente puede pedir los justificantes. El acta de entrada y de salida no es obligatoria, pero es lo que permite comparar.',
        sourceName: SEASONAL_RENTAL_RULES_SOURCE.name,
        sourceUrl: SEASONAL_RENTAL_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Declaración en el ayuntamiento',
        title: `90${NBSP}días como máximo, y un número en cada anuncio`,
        text: `Un mismo cliente no puede sumar más de 90${NBSP}días consecutivos de alquiler por año civil. El alojamiento se declara en el ayuntamiento: declaración con registro en los municipios que la han implantado, que da un número de 13 caracteres que aparece en cada anuncio, o declaración simple con el formulario cerfa 14004 en los demás. No declarar expone a una multa civil de hasta 5000 € en el primer caso y a una multa de hasta 450 € en el segundo.`,
        sourceName: FURNISHED_TOURIST_RENTAL_REGISTRATION_SOURCE.name,
        sourceUrl: FURNISHED_TOURIST_RENTAL_REGISTRATION_SOURCE.url,
      },
      {
        contextLabel: 'Tasa turística',
        title: 'La paga el cliente, la cobra el propietario',
        text: 'Cuando el municipio o la mancomunidad la aplica, el cliente paga la tasa turística y el propietario la cobra y la ingresa; cuando una plataforma cobra el pago, lo hace ella. En el sistema por noche, se calcula por persona y por noche, aparece aparte en la factura y los menores están exentos. La tarifa de cada municipio se consulta en taxesejour.impots.gouv.fr.',
        sourceName: TOURIST_TAX_HOST_DUTIES_SOURCE.name,
        sourceUrl: TOURIST_TAX_HOST_DUTIES_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Contrato de alquiler vacacional: tus preguntas',
    questions: [
      {
        question: '¿La plantilla de contrato de alquiler vacacional es realmente gratis?',
        answer:
          'Sí. El Word, el PDF y el Excel se descargan sin registro ni dirección de e-mail, y puedes modificarlos, imprimirlos y reutilizarlos en cada alquiler. Solo una contrapartida: una línea «modèle proposé par Dibodev» en el pie de página, que puedes quitar.',
      },
      {
        question: '¿Es obligatorio un contrato escrito para un alquiler vacacional en Francia?',
        answer:
          'Sí. El Código de Turismo francés exige que toda oferta o contrato de alquiler de temporada sea escrito e indique el precio y una descripción del alojamiento. Service-Public precisa que el contrato se firma por duplicado, un ejemplar para cada parte. Un intercambio de mensajes no lo sustituye: envía el contrato con la descripción y guarda un ejemplar firmado.',
      },
      {
        question: '¿Qué es el «état descriptif» de un alojamiento turístico?',
        answer:
          'Es el documento que describe el alojamiento antes de firmar: dirección, situación en el municipio, habitaciones, muebles y equipamientos, precio, gastos, tasa turística y fianza si existen, número de registro y estatus del propietario. No hay que confundirlo con el acta de entrada y de salida. La página 2 de la plantilla reúne los dos.',
      },
      {
        question: '¿Arras o pago a cuenta para un alquiler vacacional?',
        answer:
          'Con arras, cada parte puede desistir: el cliente que cancela las pierde, el propietario que cancela devuelve el doble. Con un pago a cuenta, la reserva es firme: el cliente que cancela debe todo el precio salvo que se vuelva a alquilar, y el propietario que cancela reembolsa e indemniza. Marca una sola casilla en el contrato, porque sin precisión la suma vale como arras.',
      },
      {
        question: '¿Qué fianza pedir y cuándo devolverla?',
        answer:
          'Las páginas oficiales leídas no fijan ni importe ni plazo para un alojamiento turístico: los fija el contrato, y la plantilla deja los dos en blanco. La fianza se devuelve según el contrato, descontando solo los consumos previstos en él y las reparaciones de los daños causados por el inquilino, con justificantes. Un acta de entrada y de salida firmada, con fotos fechadas, evita la mayoría de los desacuerdos.',
      },
      {
        question: '¿Hay que declarar el alquiler vacacional en el ayuntamiento?',
        answer:
          'Sí, para un alojamiento turístico amueblado. Según el municipio, es una declaración con registro, en línea, que da un número para cada anuncio, o una declaración simple con el formulario cerfa 14004, enviada al alcalde por correo certificado. Pregunta en tu ayuntamiento cuál se aplica y vuelve a declarar en cuanto cambie un dato declarado. La plantilla tiene una casilla para ese número en la cabecera del contrato.',
      },
      {
        question: '¿Cómo se calcula la tasa turística de un alquiler?',
        answer:
          'En el sistema por noche, es la tarifa del municipio por persona y por noche, multiplicada por el número de noches y de personas sujetas, con los menores exentos. La tarifa se consulta en taxesejour.impots.gouv.fr y cambia según el municipio y la clasificación del alojamiento. La hoja «Calcul du séjour» del Excel hace la multiplicación, y el contrato recoge el importe previsto.',
      },
      {
        question: '¿Cómo funciona la versión Excel?',
        answer:
          'Dos hojas. «Calcul du séjour»: escribes las fechas, el precio, la tarifa de la tasa y las sumas pagadas, y las noches, la tasa, el total, el saldo y la fianza que devolver se calculan. «Registre des séjours»: una línea por contrato, y la parte de arriba suma las noches alquiladas, el total, lo pendiente y la tasa turística que ingresar.',
      },
      {
        question: '¿Y cuando las reservas se multiplican?',
        answer:
          'Unas pocas estancias al año caben en el registro. Cuando las reservas llegan en directo y por varias plataformas, los calendarios se copian a mano y cada contrato se rehace desde cero, el riesgo de doble reserva crece. Un programa de reservas sincroniza los calendarios, prepara el contrato y sigue los pagos; el test «¿Qué software para mi alojamiento turístico?» te dice cuál elegir.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando tus estancias se reservan en varios sitios, cada contrato se copia a mano y el saldo, la fianza y la tasa turística se siguen en tres archivos, una herramienta que une el calendario, el contrato y los pagos te evita olvidos. Cuéntame tu alquiler: te respondo en 24 horas, y si basta con un programa del mercado, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Comparar los programas de reservas',
  },
}
