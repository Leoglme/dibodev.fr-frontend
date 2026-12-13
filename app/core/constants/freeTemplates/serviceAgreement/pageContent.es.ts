import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  B2B_PAYMENT_TERMS_RULE_SOURCE,
  OFF_PREMISES_WITHDRAWAL_SOURCE,
} from '~/core/constants/freeTemplates/quoteTemplate/pageShared'
import {
  CONTRACT_BINDING_FORCE_SOURCE,
  PENALTY_CLAUSE_SOURCE,
  SELF_EMPLOYED_PRESUMPTION_SOURCE,
  SERVICE_AGREEMENT_TEMPLATE_DOCX_PATH,
  SERVICE_AGREEMENT_TEMPLATE_PDF_PATH,
  SERVICE_AGREEMENT_TEMPLATE_UPDATED_AT,
  SERVICE_PRICE_SETTING_SOURCE,
} from '~/core/constants/freeTemplates/serviceAgreement/pageShared'
import { NBSP } from '~/core/constants/typography'

/** Spanish content of the service agreement template page (the files themselves are in French). */
export const SERVICE_AGREEMENT_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Contrato de prestación de servicios: modelo francés Word',
    description:
      'Contrato francés de prestación de servicios gratis en Word y PDF: 15 cláusulas para completar, del precio y el pago al desistimiento y la resolución.',
    inLanguage: 'es',
    schemaAbout: 'Modelo francés de contrato de prestación de servicios entre un prestador independiente y su cliente',
  },
  breadcrumbLabel: 'Contrato de prestación de servicios',
  shareImage: {
    titleLines: ['Contrato de prestación', 'de servicios gratis'],
    highlight: 'Contrato de prestación',
    subtitle: 'Modelo en Word y PDF, 15 cláusulas para marcar y completar, firmas de ambas partes',
    badge: 'Gratis, sin registro',
    icon: 'clipboard',
    alt: 'Modelo francés de contrato de prestación de servicios gratis: 15 cláusulas en Word y PDF, descargado sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Contrato de prestación de servicios',
    titleAfter: ': modelo francés gratis en Word y PDF',
    reassurances: ['15 cláusulas para marcar', 'Cliente empresa o particular', 'Sin registro ni e-mail'],
    aboutTitle: 'Sobre el modelo',
    description:
      'Un contrato en francés, sujeto al derecho francés, entre un prestador independiente (artesano, microempresario, consultor, pequeña empresa) y su cliente, para un trabajo que va más allá de lo que dice un presupuesto. Ocupa dos páginas y quince cláusulas cortas: objeto, entregables, duración, precio y pago, independencia del prestador, obligaciones del cliente, recepción, propiedad de los entregables, confidencialidad, responsabilidad, retrasos, resolución, desistimiento y litigios. Cada opción se marca, cada importe se completa: tachas lo que no te afecta. Es un modelo para adaptar, no un consejo jurídico.',
    authorIntro: 'Modelo preparado por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, en Francia, y prestador independiente yo mismo. Releí en Légifrance, el mismo día, cada artículo de ley francés citado bajo el contrato; donde ningún texto fija la regla, el modelo te deja elegir en lugar de inventarla.',
    updatedAt: SERVICE_AGREEMENT_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para autónomos, artesanos y pequeñas empresas en Francia que hacen un trabajo para un cliente, empresa o particular. Dos archivos en francés, ningún formulario que rellenar: el PDF se imprime y se rellena a mano, el Word se modifica cláusula por cláusula.',
    files: [
      {
        label: 'Descargar la versión Word',
        href: SERVICE_AGREEMENT_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
      {
        label: 'Descargar el modelo PDF',
        href: SERVICE_AGREEMENT_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
    ],
    footnote:
      'Modelo de uso libre, para adaptar a tu trabajo. No sustituye el consejo de un abogado, sobre todo para un importe alto, una cesión de derechos o un encargo largo.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene el modelo',
    title: 'Quince cláusulas cortas, para marcar y completar',
    intro:
      'El PDF y el Word ocupan dos páginas A4, con una casilla para las iniciales al pie de la primera. Bajo cada página, una nota dice de dónde salen las reglas citadas. El presupuesto y el pliego de condiciones se adjuntan como anexos.',
    documents: [
      {
        title: 'Las partes, el trabajo y el dinero',
        format: 'Página 1 del PDF y del Word',
        items: [
          'Cabecera: número del contrato, número del presupuesto adjunto, fecha de firma',
          'El prestador (nombre seguido de «EI» o razón social, SIREN, dirección, representante, seguro) y el cliente, con una casilla empresa o particular',
          'Cláusulas 1 a 3: objeto, una tabla de seis entregables con su formato y su fecha, fecha de inicio, fin y lugar',
          'Cláusula 4: precio cerrado o por hora o por día, IVA o «TVA non applicable, art. 293 B du CGI» (franquicia de IVA), gastos aparte o no',
          'Cláusula 5: suma pagada al firmar (anticipo o arras), calendario, plazo de pago y, para un cliente empresa, las penalizaciones y la indemnización de 40 €',
          'Cláusulas 6 a 8: independencia del prestador, obligaciones del cliente, recepción de los entregables con un plazo para las reservas',
        ],
      },
      {
        title: 'Lo que pasa durante y después del trabajo',
        format: 'Página 2 del PDF y del Word',
        items: [
          'Cláusula 9: propiedad de los entregables, en tres opciones (derechos de uso precisados, derechos que guarda el prestador, no aplica)',
          'Cláusulas 10 y 11: confidencialidad y su duración, derecho a citar al cliente como referencia, responsabilidad, seguro, obligación de medios o de resultado',
          'Cláusula 12: penalización por retraso opcional, por día y con tope',
          `Cláusulas 13 y 14: resolución tras requerimiento, preaviso y derecho de desistimiento de 14${NBSP}días cuando se aplica`,
          'Cláusula 15 y final: arreglo amistoso, lista de anexos, lugar, fecha y firmas «lu et approuvé» de ambas partes',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'rellenar',
    eyebrow: 'Cómo rellenarlo',
    title: 'Rellenar un contrato de prestación en cuatro pasos',
    intro:
      'El Word se rellena con el teclado, el PDF a mano. Una casilla sin marcar y una cláusula tachada no se aplican: léelo todo con tu cliente antes de firmar.',
    steps: [
      {
        label: 'Paso 1',
        title: 'Parte del presupuesto',
        description:
          'El presupuesto da el precio y el detalle; el contrato, el resto. Escribe su número arriba, adjúntalo y copia en la tabla de la cláusula 2 los entregables que espera el cliente, con una fecha para cada uno.',
      },
      {
        label: 'Paso 2',
        title: 'El precio y el pago, por escrito',
        description:
          'Elige precio cerrado o por hora, escribe el tipo de IVA o la mención de franquicia, y luego lo que se paga al firmar y cuándo se paga el resto. Para un cliente empresa, completa el tipo de las penalizaciones por retraso, que no puede ser inferior a tres veces el tipo de interés legal francés.',
      },
      {
        label: 'Paso 3',
        title: 'Las cláusulas con opciones',
        description:
          'Marca lo que vale para tu trabajo: recepción tácita o por escrito, propiedad de los entregables, obligación de medios o de resultado, penalización o no, desistimiento o no aplica. Tacha una cláusula que no te afecta en lugar de dejarla vacía.',
      },
      {
        label: 'Paso 4',
        title: 'Releer, rubricar, firmar',
        description:
          'Imprime dos ejemplares, rubrica la página 1, escribe «lu et approuvé» y firma con el cliente. Cada uno guarda el suyo, con los anexos. Si el trabajo cambia por el camino, haz un presupuesto adicional firmado antes de hacer el trabajo nuevo.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que dice la ley francesa',
    title: 'Los artículos de ley franceses detrás de las cláusulas',
    intro: `Seis textos releídos en Légifrance el 13${NBSP}de${NBSP}diciembre de 2026. Explican por qué el modelo te hace escribir el precio, el plazo de pago o el desistimiento. El resto del contrato depende de tu acuerdo con el cliente. No es un consejo jurídico.`,
    facts: [
      {
        contextLabel: 'Código civil, art. 1103',
        title: 'El contrato firmado es ley entre vosotros',
        text: 'Los contratos legalmente formados tienen fuerza de ley para quienes los han celebrado. Una casilla marcada o un plazo escrito comprometen a ambas partes tanto como un texto legal. De ahí la consigna del modelo: tachar lo que no se aplica y no firmar nada con un hueco que no has releído.',
        sourceName: CONTRACT_BINDING_FORCE_SOURCE.name,
        sourceUrl: CONTRACT_BINDING_FORCE_SOURCE.url,
      },
      {
        contextLabel: 'Código civil, art. 1165',
        title: 'Sin precio pactado, el prestador lo fija y lo justifica',
        text: 'En un contrato de prestación de servicios, si las partes no se pusieron de acuerdo sobre el precio antes de la ejecución, el prestador puede fijarlo, con la obligación de motivarlo si se discute. En caso de abuso, el juez puede conceder daños y perjuicios, e incluso resolver el contrato. La cláusula 4 del modelo evita llegar a eso.',
        sourceName: SERVICE_PRICE_SETTING_SOURCE.name,
        sourceUrl: SERVICE_PRICE_SETTING_SOURCE.url,
      },
      {
        contextLabel: 'Código de trabajo, art. L8221-6',
        title: 'Independiente, no asalariado encubierto',
        text: 'Una persona inscrita, como un microempresario o un artesano, se presume no vinculada a su cliente por un contrato de trabajo. Pero puede reconocerse un contrato de trabajo si trabaja en una relación de subordinación jurídica permanente. La cláusula 6 del modelo deja por escrito la libertad de organización del prestador.',
        sourceName: SELF_EMPLOYED_PRESUMPTION_SOURCE.name,
        sourceUrl: SELF_EMPLOYED_PRESUMPTION_SOURCE.url,
      },
      {
        contextLabel: 'Código de comercio, art. L441-10',
        title: `Entre empresas, 60${NBSP}días como máximo`,
        text: `Salvo pacto, el plazo de pago es de 30${NBSP}días tras la ejecución de la prestación, y el plazo pactado no puede superar 60${NBSP}días desde la fecha de la factura. El tipo de las penalizaciones por retraso no puede ser inferior a tres veces el tipo de interés legal, y se añade una indemnización fija de 40 € (artículo D441-5).`,
        sourceName: B2B_PAYMENT_TERMS_RULE_SOURCE.name,
        sourceUrl: B2B_PAYMENT_TERMS_RULE_SOURCE.url,
      },
      {
        contextLabel: 'Código de consumo, art. L221-18',
        title: `Firmado fuera de tu local, 14${NBSP}días para desistir`,
        text: `Un consumidor que firma a distancia o fuera del establecimiento del prestador tiene 14${NBSP}días para desistir, sin dar motivo, desde la celebración del contrato en el caso de una prestación de servicios. El artículo L221-3 extiende esta regla a una empresa de cinco empleados o menos, cuando el trabajo queda fuera de su actividad principal.`,
        sourceName: OFF_PREMISES_WITHDRAWAL_SOURCE.name,
        sourceUrl: OFF_PREMISES_WITHDRAWAL_SOURCE.url,
      },
      {
        contextLabel: 'Código civil, art. 1231-5',
        title: 'El juez puede revisar una penalización por retraso',
        text: 'Cuando el contrato fija una suma a pagar en caso de incumplimiento, el juez puede, incluso de oficio, moderarla o aumentarla si es manifiestamente excesiva o irrisoria, y reducirla si la obligación se cumplió en parte. Por eso la cláusula 12 del modelo propone una penalización diaria con tope, o ninguna.',
        sourceName: PENALTY_CLAUSE_SOURCE.name,
        sourceUrl: PENALTY_CLAUSE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Contrato de prestación de servicios: tus preguntas',
    questions: [
      {
        question: '¿El modelo es gratis, y por qué no hay Excel?',
        answer:
          'Sí, el Word y el PDF son gratis y se descargan sin registro ni dirección de e-mail. Un contrato se redacta y se firma, no se calcula: basta con el Word. Para poner precio al trabajo, el modelo de presupuesto, entre las plantillas gratuitas, tiene una versión Excel que calcula el IVA y sigue tus presupuestos.',
      },
      {
        question: '¿Qué es un contrato de prestación de servicios en Francia?',
        answer:
          'Es el acuerdo por el que un prestador independiente hace un trabajo para un cliente, a cambio de un precio, sin subordinación. Fija qué se hace, cuándo, a qué precio y qué pasa en caso de retraso, desacuerdo o fin anticipado. Una vez firmado, es ley entre las partes.',
      },
      {
        question: '¿Basta con un presupuesto firmado, o hace falta un contrato?',
        answer:
          'Para un trabajo pequeño, el presupuesto firmado «bon pour accord» ya es una oferta aceptada que compromete a ambas partes. El contrato es útil cuando el encargo dura, entrega archivos o documentos, toca información confidencial, o cuando hay que prever la recepción, la propiedad de los entregables y la resolución. Se complementan: el presupuesto va como anexo del contrato.',
      },
      {
        question: '¿Qué pasa si no se fijó el precio?',
        answer:
          'En un contrato de prestación de servicios, el Código civil francés permite al prestador fijar el precio si no se pactó nada antes de la ejecución, siempre que lo motive si se discute. En caso de abuso, el cliente puede pedir daños y perjuicios al juez. Mejor evitarlo: la cláusula 4 del modelo te hace escribir un precio cerrado o por hora, con una estimación.',
      },
      {
        question: 'Microempresario: ¿cómo evito que me consideren asalariado?',
        answer:
          'Inscrito, se presume que no eres asalariado de tu cliente. Aun así, puede reconocerse un contrato de trabajo si trabajas en una relación de subordinación jurídica permanente con ese cliente. La cláusula 6 del modelo deja por escrito tu libertad de organización; falta que el encargo se desarrolle de verdad así. Si dudas, consulta a un jurista.',
      },
      {
        question: '¿Qué cambia con un cliente particular?',
        answer: `Dos cosas. Si firmas en su casa o a distancia, tiene 14${NBSP}días para desistir: marca la segunda casilla de la cláusula 14 y adjunta el formulario. Y una suma pagada por adelantado son arras salvo pacto en contrario: puede echarse atrás perdiéndola, y tú devolviendo el doble. Las penalizaciones por retraso y la indemnización de 40 € solo afectan a clientes empresa.`,
      },
      {
        question: '¿Se pueden prever penalizaciones si el prestador se retrasa?',
        answer:
          'Sí, la cláusula 12 lo permite, por día de retraso y con un tope. El juez puede, sin embargo, incluso de oficio, reducir o aumentar una penalización manifiestamente excesiva o irrisoria. Elige un importe acorde con el precio del trabajo, y aplícalo solo a un retraso del prestador, no a un cliente que tarda en enviar su información.',
      },
      {
        question: '¿Quién es dueño de los entregables (logo, web, fotos, código)?',
        answer:
          'Te toca escribirlo, y suele ser la cláusula más discutida. La cláusula 9 propone tres opciones: derechos de uso precisados (usos, duración, territorio) una vez pagado el precio, derechos que guarda el prestador, o no aplica. Si el cliente debe poder modificar o revender los entregables, haz revisar esta cláusula por un jurista antes de firmar.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Word ya no basta?',
    description:
      'Cuando los contratos, los presupuestos, las intervenciones y las facturas viven en carpetas separadas y copias los mismos datos en cada encargo, una herramienta que los une te devuelve horas. Cuéntame tu actividad: te respondo en 24 horas, y si basta con un software del mercado, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: '¿Qué software de gestión de intervenciones?',
  },
}
