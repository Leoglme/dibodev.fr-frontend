import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  B2B_PAYMENT_TERMS_RULE_SOURCE,
  CONSUMER_ADVANCE_PAYMENT_SOURCE,
  MANDATORY_QUOTE_SOURCE,
  MICRO_BUSINESS_DOCUMENTS_SOURCE,
  QUOTE_PRACTICAL_SHEET_SOURCE,
  QUOTE_TEMPLATE_DOCX_PATH,
  QUOTE_TEMPLATE_PDF_PATH,
  QUOTE_TEMPLATE_UPDATED_AT,
  QUOTE_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/quoteTemplate/pageShared'
import { NBSP } from '~/core/constants/typography'

/** Spanish content of the generic quote template page (the files themselves are in French). */
export const QUOTE_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Modelo de presupuesto francés gratis: Word, Excel y PDF',
    description:
      'Modelo francés de presupuesto (devis) gratis en Word, Excel y PDF: IVA por tipo, anticipo o arras, menciones según tu oficio y seguimiento de presupuestos.',
    inLanguage: 'es',
    schemaAbout:
      'Modelo francés de presupuesto, lista de menciones por oficio y registro de seguimiento de presupuestos',
  },
  breadcrumbLabel: 'Modelo de presupuesto',
  shareImage: {
    titleLines: ['Modelo de presupuesto', 'plantilla francesa gratis'],
    highlight: 'Modelo de presupuesto',
    subtitle:
      'Presupuesto en PDF, Word y Excel, IVA por tipo y anticipo calculados, seguimiento de presupuestos enviados',
    badge: 'Gratis, sin registro',
    icon: 'fileText',
    alt: 'Modelo francés de presupuesto gratis: presupuesto, menciones por oficio y seguimiento en PDF, Word y Excel, descargado sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Modelo de presupuesto',
    titleAfter: `: plantilla francesa gratis en Word, Excel y PDF (+${NBSP}seguimiento)`,
    reassurances: [
      'Presupuesto + menciones por oficio',
      'Excel con IVA y seguimiento calculados',
      'Sin registro ni e-mail',
    ],
    aboutTitle: 'Sobre el modelo',
    description:
      'Escrito en francés para quien trabaja en Francia: un presupuesto (devis) para un artesano, un autónomo o una pequeña empresa, sea cual sea el oficio. La primera página es el presupuesto: tus datos y tu seguro, el cliente, el lugar, las líneas con su tipo de IVA, la tarifa por hora y los gastos de desplazamiento, los totales, la suma pagada al encargar (anticipo o arras, a marcar) y la firma «bon pour accord» del cliente. La segunda te hace comprobar, antes de enviarlo, las menciones que exige tu oficio (obras, servicios a domicilio, mudanzas), recuerda lo que compromete la firma y sigue el presupuesto hasta la factura. El Excel calcula el presupuesto y sigue todos los que envías.',
    authorIntro: 'Modelo preparado por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, en Francia. La ley francesa no tiene una lista única de menciones para un presupuesto: tomé las de la ficha de Service-Public y las de la DGCCRF (la autoridad francesa de consumo), oficio por oficio, y leí el mismo día los artículos sobre las arras y las penalizaciones por retraso.',
    updatedAt: QUOTE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para artesanos, microempresarios, autónomos y pequeñas empresas en Francia que ponen precio a un trabajo antes de hacerlo. Tres archivos en francés, ningún formulario que rellenar: el PDF se imprime, el Excel hace las cuentas, el Word se modifica libremente para poner tu logo.',
    files: [
      {
        label: 'Descargar el modelo PDF',
        href: QUOTE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: QUOTE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, totales calculados, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: QUOTE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
    ],
    footnote:
      'Modelo de uso libre, para adaptar a tu actividad. No sustituye la ficha oficial de tu oficio ni el consejo de un jurista o de tu gestor.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene el modelo',
    title: 'Un presupuesto, las menciones de tu oficio y un seguimiento hasta la factura',
    intro:
      'El PDF y el Word ocupan dos páginas A4: el presupuesto y luego la página de comprobación y seguimiento. El Excel repite el presupuesto con sus cálculos, y añade el seguimiento de todos tus presupuestos y una hoja de parámetros.',
    documents: [
      {
        title: 'Presupuesto (devis)',
        format: 'Página 1 del PDF y del Word, hoja «Devis» del Excel',
        items: [
          'Cabecera: número del presupuesto, fecha, fecha hasta la que es válido y dos casillas: gratuito o de pago, con su precio',
          'Tú: nombre y apellido seguidos de «EI» (empresario individual), o razón social, forma y capital, dirección, SIREN, número de IVA y seguro profesional si tu oficio lo exige',
          'El cliente, su SIREN si es una empresa, el lugar del trabajo, el objeto, la fecha de inicio y la duración',
          '10 líneas (13 en el Excel): descripción, cantidad, unidad, precio unitario sin IVA, tipo de IVA, total sin IVA, más una línea para los desplazamientos, la tarifa por hora con IVA y cómo se cuenta el tiempo',
          'IVA por tipo, totales sin y con IVA, suma pagada al encargar y resto, y la casilla «TVA non applicable, art. 293 B du CGI» (franquicia de IVA) con su nueva redacción',
          'Condiciones: anticipo o arras, forma de pago, saldo, penalizaciones e indemnización de 40 € para un cliente empresa, tu firma y el «bon pour accord» del cliente',
        ],
      },
      {
        title: 'Antes de enviar el presupuesto',
        format: 'Página 2 del PDF y del Word',
        items: [
          'Seis puntos que la DGCCRF espera de cualquier presupuesto, a marcar',
          'Tres columnas de menciones, una por oficio donde el presupuesto es obligatorio: obras y reparaciones, servicios a domicilio, mudanzas',
          'Lo que compromete la firma: oferta de contrato, anticipo o arras, desistimiento tras una venta a domicilio, multa si falta un presupuesto obligatorio',
          'El seguimiento: enviado el, reclamado el, respuesta, decisión, suma recibida, número y fecha de la factura',
        ],
      },
      {
        title: 'Seguimiento de presupuestos y parámetros',
        format: 'Hojas «Suivi des devis» y «Paramètres» del Excel',
        items: [
          '80 presupuestos: número, fecha, cliente, objeto, importes sin y con IVA, válido hasta, estado (enviado, aceptado, rechazado, facturado), fecha de recordatorio, número de factura',
          'Un estado por línea: pendiente con los días que quedan, caducado, aceptado por facturar, facturado o rechazado',
          `Una alerta: número repetido, presupuesto facturado sin número de factura, total con IVA inferior al total sin IVA, presupuesto que caduca en 7${NBSP}días sin recordatorio`,
          'Arriba, los presupuestos pendientes y su importe, los aceptados, el importe aceptado y la tasa de aceptación',
          'Parámetros: tus datos, validez y suma al encargar por defecto, franquicia, tu tarifa por hora, tu plazo de pago, tu tipo de penalización y cuatro tipos de IVA modificables',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'rellenar',
    eyebrow: 'Cómo rellenarlo',
    title: 'Rellenar un presupuesto en cuatro pasos',
    intro:
      'El PDF se rellena a mano, el Word con el teclado. En el Excel solo se escriben las celdas amarillas: la fecha de validez, los totales, el IVA por tipo y la suma al encargar se calculan. Las líneas «exemple» son para borrar.',
    steps: [
      {
        label: 'Paso 1',
        title: 'Comprueba la columna de tu oficio',
        description:
          'Empieza por la página 2: si trabajas en obras, servicios a domicilio o mudanzas, tu presupuesto tiene su propia lista de menciones. En los demás oficios, los seis puntos de la DGCCRF son la base.',
      },
      {
        label: 'Paso 2',
        title: 'Tus datos, el cliente y el trabajo',
        description:
          'Escribe tu nombre seguido de «EI» si eres empresario individual, tu SIREN y, si tu oficio lo exige, tu seguro profesional. Luego el cliente, el lugar, el objeto, la fecha de inicio y la duración. En el Excel, tus datos se escriben una vez, en «Paramètres».',
      },
      {
        label: 'Paso 3',
        title: 'Las líneas, el tiempo y el IVA',
        description:
          'Una línea por suministro o tarea, con una descripción lo bastante precisa para que el cliente pueda comparar, la cantidad, el precio unitario sin IVA y el tipo de IVA. Anota tu tarifa por hora y cómo cuentas el tiempo. Con la franquicia de IVA, marca la casilla: no se calcula IVA.',
      },
      {
        label: 'Paso 4',
        title: 'La validez, la suma al encargar y la firma',
        description: `Fija la fecha hasta la que mantienes tus precios y marca anticipo o arras para la suma pagada al encargar. Firma, envía y anótalo en el seguimiento del Excel: te avisa del presupuesto que caduca en 7${NBSP}días. El cliente firma con «bon pour accord».`,
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que dice la ley francesa',
    title: 'Lo que debe decir un presupuesto en Francia, y lo que compromete',
    intro: `Seis reglas leídas el 13${NBSP}de${NBSP}diciembre de 2026 en Entreprendre.Service-Public.fr, en el sitio de la DGCCRF y en Légifrance. Cada oficio tiene sus textos, que pueden cambiar: si dudas, lee la ficha oficial del tuyo. No es un consejo jurídico.`,
    facts: [
      {
        contextLabel: 'DGCCRF',
        title: 'El presupuesto es una oferta de contrato',
        text: 'El presupuesto compromete firmemente al profesional sobre el alcance del trabajo, su coste y los plazos previstos. El cliente nunca está obligado a encargar el trabajo: solo se compromete cuando expresa su voluntad de que se haga. De ahí la fecha de validez arriba del modelo, y la firma abajo.',
        sourceName: QUOTE_PRACTICAL_SHEET_SOURCE.name,
        sourceUrl: QUOTE_PRACTICAL_SHEET_SOURCE.url,
      },
      {
        contextLabel: 'Sectores regulados',
        title: 'Obligatorio en algunos oficios',
        text: 'El presupuesto es obligatorio, con su propia lista de menciones por sector, para obras y reparaciones de vivienda, mudanzas, servicios a domicilio (desde 100 € con IVA al mes), óptica, audífonos, servicios funerarios y otros. Si falta un presupuesto obligatorio, la multa administrativa llega a 3.000 € para una persona física y a 15.000 € para una sociedad.',
        sourceName: MANDATORY_QUOTE_SOURCE.name,
        sourceUrl: MANDATORY_QUOTE_SOURCE.url,
      },
      {
        contextLabel: 'Contenido',
        title: 'Lo que debe mostrar todo presupuesto',
        text: 'La DGCCRF espera los datos de las partes, el desglose de cada prestación en cantidad y precio unitario, la tarifa por hora de la mano de obra, los gastos de desplazamiento y la duración de validez de la oferta, todo fechado y firmado por el profesional. Un presupuesto puede cobrarse, siempre que el cliente conozca su precio antes.',
        sourceName: QUOTE_PRACTICAL_SHEET_SOURCE.name,
        sourceUrl: QUOTE_PRACTICAL_SHEET_SOURCE.url,
      },
      {
        contextLabel: 'Código de consumo',
        title: 'Si no se precisa, la suma pagada son arras',
        text: 'Entre un profesional y un consumidor, salvo pacto en contrario, las sumas pagadas por adelantado son arras: cada parte puede echarse atrás, el cliente perdiéndolas, el profesional devolviendo el doble. Un anticipo (acompte), en cambio, compromete a las dos partes. El modelo te hace marcar uno u otro.',
        sourceName: CONSUMER_ADVANCE_PAYMENT_SOURCE.name,
        sourceUrl: CONSUMER_ADVANCE_PAYMENT_SOURCE.url,
      },
      {
        contextLabel: 'Cliente empresa',
        title: 'Penalizaciones por retraso e indemnización de 40 €',
        text: `Entre empresas, el plazo pactado no puede superar 60${NBSP}días desde la fecha de la factura, y las condiciones de pago fijan el tipo de las penalizaciones por retraso, que no puede ser inferior a tres veces el tipo de interés legal. Se añade una indemnización fija por gastos de cobro de 40 euros. El modelo las anuncia desde el presupuesto.`,
        sourceName: B2B_PAYMENT_TERMS_RULE_SOURCE.name,
        sourceUrl: B2B_PAYMENT_TERMS_RULE_SOURCE.url,
      },
      {
        contextLabel: 'Microempresa',
        title: 'Franquicia de IVA, EI y seguro',
        text: `Con la franquicia de IVA, la mención «TVA non applicable, art. 293 B du CGI» pasa a ser «TVA non applicable, art. L. 223 et s. du CIBS» desde el 1${NBSP}de${NBSP}septiembre de 2026; la antigua se sigue aceptando en facturas y documentos comerciales hasta el 31${NBSP}de${NBSP}diciembre de 2027. El artesano cuyo seguro es obligatorio lo indica en sus presupuestos y facturas, con los datos de la aseguradora y la zona cubierta.`,
        sourceName: MICRO_BUSINESS_DOCUMENTS_SOURCE.name,
        sourceUrl: MICRO_BUSINESS_DOCUMENTS_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Modelo de presupuesto: tus preguntas',
    questions: [
      {
        question: '¿El modelo de presupuesto es gratis, y existe en Word?',
        answer:
          'Sí, los tres archivos son gratis y se descargan sin registro ni dirección de e-mail. El Word repite las dos páginas del PDF: escribe sobre las líneas, añade tu logo y guárdalo como tu plantilla. El pie de página «modèle proposé par Dibodev» se puede quitar si quieres.',
      },
      {
        question: '¿Es obligatorio un presupuesto en Francia?',
        answer:
          'No siempre. Lo es en algunos sectores: obras y reparaciones de vivienda, mudanzas, servicios a domicilio desde 100 € con IVA al mes, óptica, audífonos, servicios funerarios, entre otros. Para las demás prestaciones contratadas en tu local, la DGCCRF indica que debes dar un presupuesto suficientemente detallado si el cliente lo pide y el precio no puede fijarse de antemano. En todos los casos, protege a las dos partes.',
      },
      {
        question: '¿Qué debe contener un presupuesto francés?',
        answer:
          'No hay una lista única: depende de tu oficio. La base que espera la DGCCRF: los datos de las partes, cada prestación en cantidad y precio unitario, la tarifa por hora, los desplazamientos, la validez, la fecha y la firma del profesional. La página 2 del modelo añade las listas de obras, servicios a domicilio y mudanzas.',
      },
      {
        question: '¿Se puede cobrar un presupuesto?',
        answer:
          'En principio el presupuesto es gratuito, pero nada prohíbe uno de pago, por ejemplo cuando exige un desplazamiento o un estudio a fondo: debes entonces decir su precio al cliente antes de hacerlo. Es obligatoriamente gratuito para mudanzas, óptica y servicios a domicilio desde 100 € con IVA al mes, entre otros. Su precio puede descontarse del trabajo si el cliente acepta: el modelo tiene las dos casillas.',
      },
      {
        question: '¿Un presupuesto firmado compromete, y se puede cambiar el precio después?',
        answer:
          'Sí: es una oferta de contrato. El profesional queda comprometido con el alcance, el coste y los plazos en cuanto el cliente acepta, y el cliente desde que firma, con «bon pour accord» o «bon pour travaux». En la práctica, un trabajo que no estaba previsto lleva un nuevo presupuesto, firmado antes de hacerse.',
      },
      {
        question: 'Anticipo o arras: ¿qué casilla marco?',
        answer:
          'Un anticipo (acompte) compromete a las dos partes: quien se retira puede deber daños y perjuicios. Las arras permiten a cada uno echarse atrás: el cliente pierde la suma, el profesional devuelve el doble. Con un consumidor, si no se precisa nada, la ley considera que la suma pagada son arras. Marca la casilla que corresponde a lo que quieres.',
      },
      {
        question: 'Microempresario: ¿cómo hago un presupuesto sin IVA?',
        answer: `Escribe tu nombre y apellido seguidos de «EI», tu SIREN, y marca «TVA non applicable, art. 293 B du CGI»: el total sin IVA es el precio a pagar. Desde el 1${NBSP}de${NBSP}septiembre de 2026, la nueva redacción es «TVA non applicable, art. L. 223 et s. du CIBS»; la antigua se acepta hasta el 31${NBSP}de${NBSP}diciembre de 2027. En el Excel, «Oui» en los parámetros quita el IVA y muestra la mención.`,
      },
      {
        question: '¿Cómo funciona la versión Excel?',
        answer:
          'Tres hojas. «Devis»: un ejemplo de cuatro líneas al 10 % y al 20 %; la fecha de validez, el IVA por tipo, el total con IVA, la suma al encargar y el resto se calculan, y las condiciones se adaptan a un cliente empresa o a unas arras. «Suivi des devis»: un estado y una alerta por presupuesto, el importe pendiente y la tasa de aceptación. «Paramètres»: tus datos, ajustes y tipos.',
      },
      {
        question: '¿Qué viene después del presupuesto?',
        answer:
          'Un presupuesto firmado no sustituye la factura: al acabar el trabajo, facturas, con un número de tu serie de facturas, teniendo en cuenta la suma ya pagada. El modelo de factura, entre las plantillas gratuitas, repite las mismas líneas. Esa factura entra en la reforma francesa de la factura electrónica: el test «Factura electrónica en Francia: ¿me afecta, y cuándo?» te da tu fecha.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando los presupuestos se copian a mano en las facturas, los recordatorios se apuntan en una libreta y ya no sabes cuáles esperan respuesta, una herramienta que une presupuesto, anticipo y factura te devuelve horas. Cuéntame tu actividad: te respondo en 24 horas, y si basta con un software del mercado, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Factura electrónica en Francia: ¿me afecta, y cuándo?',
  },
}
