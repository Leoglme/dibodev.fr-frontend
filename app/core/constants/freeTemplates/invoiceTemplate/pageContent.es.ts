import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  DEPOSIT_INVOICE_SOURCE,
  E_INVOICING_CALENDAR_SOURCE,
  INVOICE_NUMBERING_SOURCE,
  INVOICE_TEMPLATE_DOCX_PATH,
  INVOICE_TEMPLATE_PDF_PATH,
  INVOICE_TEMPLATE_UPDATED_AT,
  INVOICE_TEMPLATE_XLSX_PATH,
  LATE_PAYMENT_PENALTIES_SOURCE,
  MICRO_BUSINESS_INVOICE_SOURCE,
} from '~/core/constants/freeTemplates/invoiceTemplate/pageShared'
import { INVOICE_MENTIONS_SOURCE } from '~/core/constants/vatCalculator/pageShared'

export const INVOICE_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Modelo de factura francesa gratis: Word, Excel y PDF',
    description:
      'Modelo de factura francesa gratis en Word, Excel y PDF: menciones obligatorias, IVA por tipo, franquicia de IVA, factura de anticipo y registro numerado.',
    inLanguage: 'es',
    schemaAbout: 'Modelo francés de factura con las menciones obligatorias, factura de anticipo y registro de facturas',
  },
  breadcrumbLabel: 'Modelo de factura',
  shareImage: {
    titleLines: ['Modelo de factura', 'francesa gratis'],
    highlight: 'Modelo de factura',
    subtitle: 'Factura y factura de anticipo en PDF, Word y Excel, IVA por tipo e importe a pagar calculados',
    badge: 'Gratis, sin registro',
    icon: 'fileText',
    alt: 'Modelo francés de factura gratis: factura con las menciones obligatorias y factura de anticipo en PDF, Word y Excel, descargado sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Modelo de factura',
    titleAfter: ': plantilla francesa gratis en PDF, Word y Excel (+ factura de anticipo)',
    reassurances: [
      'Todas las menciones obligatorias en Francia',
      'Con IVA o en franquicia de IVA',
      'Sin registro ni e-mail',
    ],
    aboutTitle: 'Sobre la plantilla',
    description:
      'Escrita en francés para quien factura en Francia. Una factura comercial (facture) lista para rellenar, para una venta o un servicio. La primera página lleva cada mención que piden las normas francesas, líneas con varios tipos de IVA, los totales sin IVA, de IVA y con IVA, las condiciones de pago, y una casilla para marcar si estás en franquicia de IVA (franchise en base), como muchos microempresarios. La segunda es una factura de anticipo (facture d’acompte), seguida de una lista de control de 18 puntos para repasar antes de cada envío. El Excel calcula la factura y lleva el registro de los números, sin huecos.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. Releí las fichas de Service-Public sobre las menciones de una factura, los plazos de pago y la franquicia de IVA, y el Código General de Impuestos francés sobre la numeración y los anticipos, para que no falte nada el día de una inspección.',
    updatedAt: INVOICE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para artesanos, autónomos, microempresarios y pequeñas sociedades en Francia que hacen sus propias facturas. Tres archivos en francés, sin formulario: el PDF se imprime, el Excel calcula el IVA y numera, el Word se modifica libremente para poner tu logotipo.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: INVOICE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: INVOICE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, totales calculados, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: INVOICE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tu actividad. No es una factura electrónica, y no sustituye el consejo de tu contable.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title: 'Una factura, una factura de anticipo y un registro que numera',
    intro:
      'El PDF y el Word caben en dos páginas A4: la factura, y luego la factura de anticipo con su lista de control. El Excel repite la factura con sus cálculos, y añade un registro de facturas y un resumen por mes.',
    documents: [
      {
        title: 'Factura',
        format: 'Página 1 del PDF y del Word, hoja «Facture» del Excel',
        items: [
          'Arriba: número, fecha de emisión, fecha de la venta o del servicio, número del pedido si existe',
          'Tú: nombre y apellido seguidos de «EI», o denominación, forma jurídica y capital de la sociedad, dirección, número SIREN, número de IVA; el cliente: nombre, dirección, número SIREN, número de IVA, dirección de entrega si es distinta',
          'Naturaleza de la operación en tres casillas (bienes, servicios, ambos) y casilla de la opción de pagar el IVA al facturar (option pour les débits)',
          '11 líneas (15 en el Excel): descripción, cantidad, unidad, precio unitario sin IVA, descuento, tipo de IVA, total sin IVA, más una línea para los gastos de transporte o de embalaje',
          'IVA desglosado por tipo, total sin IVA, total de IVA, total con IVA, anticipos ya facturados e importe a pagar',
          'Variante de franquicia de IVA: una casilla con la mención «TVA non applicable, art. 293 B du CGI» y su nueva redacción',
          'Pago: fecha límite, forma de pago, IBAN, descuento por pronto pago o «néant», tipo de los intereses de demora, indemnización por gastos de cobro, otras menciones (seguro del artesano, garantía legal)',
        ],
      },
      {
        title: 'Factura de anticipo y lista de control',
        format: 'Página 2 del PDF y del Word; en el Excel, una línea «Acompte» en la hoja «Facture»',
        items: [
          'Número, fecha de emisión y fecha de pago del anticipo, vendedor y cliente en versión corta',
          'El presupuesto o el pedido de origen: número, fecha de aceptación, total sin IVA, IVA, total con IVA, objeto',
          'El anticipo: porcentaje del presupuesto, importe sin IVA, tipo e importe de IVA, importe con IVA, y lo que queda por facturar',
          'Un recuadro sobre la factura final, que repite todo el presupuesto y luego descuenta cada anticipo con su número',
          'Una lista de control de 18 casillas: todas las menciones que comprobar antes de enviar una factura, incluidas las que llegan con la factura electrónica francesa',
        ],
      },
      {
        title: 'Registro de facturas y resumen',
        format: 'Hojas «Registre des factures» y «Synthèse par mois» del Excel, sin equivalente en el PDF',
        items: [
          '60 facturas: número, fecha, cliente, tipo (factura, factura de anticipo, abono), objeto, importe sin IVA, IVA, total calculado, vencimiento, fecha de pago',
          'Un estado por línea: pagada, por pagar, o con retraso y su número de días',
          'Una columna de avisos: número duplicado, hueco en la serie, fecha anterior a la de la factura de arriba, fecha o cliente sin rellenar',
          'Resumen del año escrito en la casilla amarilla: para cada mes, el número de facturas, lo facturado sin IVA, el IVA, el total, lo cobrado y lo que sigue sin pagar',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'rellenar',
    eyebrow: 'Cómo rellenarla',
    title: 'Rellenar una factura francesa en cuatro pasos',
    intro:
      'El PDF se rellena a mano, el Word con el teclado. En el Excel solo se escriben las casillas amarillas: los totales, el IVA por tipo, el vencimiento y el importe a pagar se calculan. Las líneas «exemple» son para borrar.',
    steps: [
      {
        label: 'Paso 1',
        title: 'Tus datos, de una vez por todas',
        description:
          'Escribe tu nombre seguido de «EI», o la denominación, la forma jurídica y el capital de tu sociedad, y luego la dirección, el número SIREN y el número de IVA. En franquicia de IVA, marca la casilla de la mención (en el Excel, elige «Oui»): ya no se calcula ningún IVA. Guarda este archivo como tu modelo.',
      },
      {
        label: 'Paso 2',
        title: 'El número, las fechas, el cliente',
        description:
          'Toma el número que sigue al de tu última factura, sin saltarte ninguno. Anota la fecha de emisión y la fecha de la venta o del servicio, y luego el cliente: su nombre o denominación, su dirección, y su número SIREN si es profesional.',
      },
      {
        label: 'Paso 3',
        title: 'Una línea por producto o por servicio',
        description:
          'En cada línea, una descripción precisa, la cantidad, el precio unitario sin IVA y el tipo de IVA. En el Excel, el tipo se elige en una lista y cada total se calcula. A mano, suma las líneas por tipo en la pequeña tabla de IVA, y luego calcula el total sin IVA, el IVA y el total con IVA.',
      },
      {
        label: 'Paso 4',
        title: 'El pago, y luego el registro',
        description:
          'Escribe la fecha límite de pago, el descuento por pronto pago o «néant», y el tipo de tus intereses de demora. Descuenta los anticipos ya facturados, con sus números. Repasa la lista de control de la página 2, envía, y añade una línea al registro: te dirá qué facturas van con retraso.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que exigen las normas francesas',
    title: 'Las menciones obligatorias de una factura francesa, y lo que un modelo no hace por ti',
    intro:
      'En Francia la factura es un documento regulado: cada mención olvidada puede costar una multa. Seis reglas explican las casillas del modelo; no sustituye el consejo de tu contable.',
    facts: [
      {
        contextLabel: 'Menciones obligatorias',
        title: '15 € de multa por mención olvidada o inexacta',
        text: 'Una factura francesa lleva su fecha de emisión, un número único, la fecha de la venta o del servicio, la identidad del vendedor y la del cliente, el detalle de cada línea (cantidad, descripción, precio unitario sin IVA, tipo de IVA), los totales sin IVA y con IVA, la fecha de pago, el descuento por pronto pago y los intereses de demora. El número de IVA no se exige hasta 150 € sin IVA. Cada olvido o inexactitud cuesta 15 €, con el límite de la cuarta parte del importe de la factura.',
        sourceName: INVOICE_MENTIONS_SOURCE.name,
        sourceUrl: INVOICE_MENTIONS_SOURCE.url,
      },
      {
        contextLabel: 'Código General de Impuestos francés, anexo II, art. 242 nonies A',
        title: 'Un número único, en una serie cronológica y continua',
        text: 'Cada factura tiene un número único, basado en una secuencia cronológica y continua: ni duplicados, ni huecos. Se permiten series distintas cuando la forma de ejercer la actividad lo justifica. Por eso una factura enviada no se borra: se corrige con una factura rectificativa o con un abono (avoir), cada uno con su propio número.',
        sourceName: INVOICE_NUMBERING_SOURCE.name,
        sourceUrl: INVOICE_NUMBERING_SOURCE.url,
      },
      {
        contextLabel: 'Retraso en el pago',
        title: 'Un tipo de intereses de demora y 40 € por gastos de cobro',
        text: 'La factura anuncia el tipo de los intereses de demora, que se deben desde el día siguiente a la fecha de pago, sin recordatorio. Ese tipo no puede bajar de tres veces el tipo de interés legal francés, que cambia cada semestre: léelo en la ficha oficial antes de rellenar la casilla. Un cliente profesional que paga tarde debe además una indemnización fija de 40 € por factura, que se debe incluso tras un pago parcial y que no lleva IVA.',
        sourceName: LATE_PAYMENT_PENALTIES_SOURCE.name,
        sourceUrl: LATE_PAYMENT_PENALTIES_SOURCE.url,
      },
      {
        contextLabel: 'Franquicia de IVA, microempresario',
        title: 'Sin IVA, pero con una mención que escribir en cada factura',
        text: 'En franquicia de IVA (franchise en base) facturas sin IVA y la factura lleva «TVA non applicable, art. 293 B du CGI». Service-Public anuncia una nueva redacción desde el 1 de septiembre de 2026, «TVA non applicable, art. L. 223 et s. du CIBS», y la antigua se tolera hasta el 31 de diciembre de 2027. El empresario individual añade «Entrepreneur individuel» o «EI» después de su nombre.',
        sourceName: MICRO_BUSINESS_INVOICE_SOURCE.name,
        sourceUrl: MICRO_BUSINESS_INVOICE_SOURCE.url,
      },
      {
        contextLabel: 'Código General de Impuestos francés, art. 289',
        title: 'El anticipo de un cliente profesional tiene su propia factura',
        text: 'Entre empresas sujetas al IVA, se emite una factura por cada anticipo pagado antes de la entrega o del servicio, y en ella figura la fecha de ese pago. Toma un número en la serie normal, y la factura final descuenta su importe. El artículo 289 queda derogado el 1 de enero de 2027 por una ordenanza del 17 de diciembre de 2025: la referencia de la regla cambiará en esa fecha.',
        sourceName: DEPOSIT_INVOICE_SOURCE.name,
        sourceUrl: DEPOSIT_INVOICE_SOURCE.url,
      },
      {
        contextLabel: 'Factura electrónica en Francia',
        title: 'Un PDF o un Word pronto dejará de ser una factura entre empresas',
        text: 'Desde el 1 de septiembre de 2026, toda empresa en Francia debe poder recibir facturas electrónicas, y las grandes empresas y las de tamaño intermedio ya las emiten. Las pymes y las microempresas deberán emitirlas desde el 1 de septiembre de 2027, a través de una plataforma autorizada, para sus ventas a otras empresas establecidas en Francia y sujetas al IVA. Las ventas a particulares y a clientes establecidos en el extranjero quedan fuera de esta obligación: ahí el modelo sigue teniendo su sitio.',
        sourceName: E_INVOICING_CALENDAR_SOURCE.name,
        sourceUrl: E_INVOICING_CALENDAR_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Modelo de factura francesa: tus preguntas',
    questions: [
      {
        question: '¿El modelo de factura es gratis, y existe en Word y en Excel?',
        answer:
          'Sí. El PDF, el Word y el Excel se descargan sin registro ni dirección de e-mail, y puedes modificarlos, poner tu logotipo y reutilizarlos todo lo que quieras. Única contrapartida: una línea «modèle proposé par Dibodev» en el pie de página, que puedes quitar.',
      },
      {
        question: '¿Cuáles son las menciones obligatorias de una factura en Francia?',
        answer:
          'La fecha de emisión, un número único, la fecha de la venta o del servicio, tu identidad (nombre o denominación, dirección, número SIREN, forma jurídica y capital si es una sociedad), la del cliente, el número de IVA por encima de 150 € sin IVA, el detalle de las líneas con su tipo de IVA, los totales sin IVA y con IVA, la fecha de pago, el descuento por pronto pago, el tipo de los intereses de demora y, para un cliente profesional, la indemnización de 40 €. La lista de control de la página 2 las repasa una por una.',
      },
      {
        question: '¿Cómo hacer una factura siendo microempresario en Francia?',
        answer:
          'Con el mismo modelo. Escribe tu nombre y tu apellido seguidos de «EI», tu dirección y tu número SIREN. Si estás en franquicia de IVA, marca la casilla de la mención «TVA non applicable, art. 293 B du CGI»: ningún tipo, ningún IVA, y el total sin IVA es lo que paga el cliente. Los umbrales de facturación de la franquicia cambian: se leen en la ficha «Franchise en base de TVA» de Service-Public.',
      },
      {
        question: '¿Cómo se numeran las facturas en Francia?',
        answer:
          'Seguidas, sin huecos ni duplicados, en el orden de las fechas. Muchos ponen el año delante, como F-2026-001. Las facturas de anticipo toman su número en la misma serie. El registro del Excel compara cada número con el de la línea de arriba y avisa de un hueco, de un duplicado o de una fecha que retrocede.',
      },
      {
        question: '¿Cuándo hace falta una factura de anticipo, y cómo se hace?',
        answer:
          'Cuando un cliente profesional te paga una parte del precio antes de la entrega o del servicio. Usa la página 2: el número del presupuesto, el importe del anticipo sin IVA, el IVA y el total, y la fecha del pago. La factura final repite después todo el presupuesto y descuenta el anticipo, citando el número de su factura. Para el adelanto de un particular, el recibo de anticipo, entre las plantillas gratuitas, deja constancia del importe pagado.',
      },
      {
        question: '¿Qué tipo de intereses de demora escribir en la factura?',
        answer:
          'El de tus condiciones de venta, siempre que no baje de tres veces el tipo de interés legal francés. El Código de Comercio da como referencia el tipo de refinanciación del Banco Central Europeo más 10 puntos. Los dos tipos se mueven cada semestre, así que no los escribo aquí: la ficha de Service-Public sobre los plazos de pago da los del momento. Los intereses corren sin que tengas que enviar un recordatorio.',
      },
      {
        question: '¿Se puede corregir una factura ya enviada, y cuánto tiempo hay que guardarla?',
        answer:
          'No se borra y su número no se reutiliza. Antes del pago, se emite una factura rectificativa que lleva «annule et remplace la facture n°…» y un número nuevo; después del pago, un abono. Una factura en papel se hace por duplicado, el original para el cliente. Service-Public da 10 años de conservación para las facturas emitidas y recibidas.',
      },
      {
        question: '¿Cómo funciona la versión Excel?',
        answer:
          'Tres hojas. «Facture»: escribes las líneas y eliges un tipo de IVA por línea; el IVA por tipo, el total, el vencimiento y el importe a pagar se calculan, y un «Oui» en la casilla de franquicia quita todo el IVA y muestra la mención. «Registre des factures»: una línea por factura, con su estado y un aviso sobre la numeración. «Synthèse par mois»: lo facturado y lo cobrado del año. Los cuatro tipos propuestos se cambian en sus casillas amarillas.',
      },
      {
        question: '¿Bastará este modelo con la factura electrónica francesa?',
        answer:
          'Para tus clientes particulares y tus clientes establecidos en el extranjero, sí. Para tus clientes profesionales en Francia, no: desde el 1 de septiembre de 2027 para las pymes y las microempresas, incluso en franquicia de IVA, la factura deberá pasar por una plataforma autorizada, con una multa de 50 € por factura, hasta 15 000 € al año. El test de la página de la herramienta te dice, en cinco preguntas, qué te afecta y desde qué fecha.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando los presupuestos, los anticipos y las facturas se copian de un archivo a otro, los números se siguen a mano y los retrasos se descubren demasiado tarde, una herramienta que une el presupuesto, la factura y el pago te devuelve horas. Cuéntame tu actividad: te respondo en 24 horas, y si basta con un software del mercado, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Hacer el test: ¿me afecta la factura electrónica?',
  },
}
