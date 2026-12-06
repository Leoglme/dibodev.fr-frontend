import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { INVOICING_OBLIGATION_SOURCE } from '~/core/constants/freeTemplates/paymentReceipt/pageShared'
import {
  CALL_OFF_STOCK_PROFORMA_SOURCE,
  CUSTOMS_COMMERCIAL_INVOICE_SOURCE,
  INCOTERMS_SOURCE,
  PROFORMA_INVOICE_DEFINITION_SOURCE,
  PROFORMA_INVOICE_TEMPLATE_DOCX_PATH,
  PROFORMA_INVOICE_TEMPLATE_PDF_PATH,
  PROFORMA_INVOICE_TEMPLATE_UPDATED_AT,
  PROFORMA_INVOICE_TEMPLATE_XLSX_PATH,
  QUOTE_OFFER_SOURCE,
} from '~/core/constants/freeTemplates/proformaInvoice/pageShared'

export const PROFORMA_INVOICE_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Factura proforma: modelo francés gratis Word, Excel y PDF',
    description:
      'Factura proforma francesa gratis en Word, Excel y PDF: modelo para rellenar, versión de exportación (Incoterm, origen, peso) y diferencia con el presupuesto.',
    inLanguage: 'es',
    schemaAbout: 'Modelo francés de factura proforma, proforma de exportación y registro de las proformas enviadas',
  },
  breadcrumbLabel: 'Factura proforma',
  shareImage: {
    titleLines: ['Factura proforma', 'modelo francés gratis'],
    highlight: 'Factura proforma',
    subtitle: 'Proforma y versión de exportación en PDF, Word y Excel, IVA por tipo y anticipo calculados',
    badge: 'Gratis, sin registro',
    icon: 'fileText',
    alt: 'Modelo francés de factura proforma gratis: proforma y versión de exportación en PDF, Word y Excel, descargado sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Factura proforma',
    titleAfter: ': plantilla francesa gratis en Word, Excel y PDF (+ versión de exportación)',
    reassurances: [
      'Proforma + versión de exportación',
      'Excel con IVA y anticipo calculados',
      'Sin registro ni e-mail',
    ],
    aboutTitle: 'Sobre la plantilla',
    description:
      'Escrita en francés para quien vende desde Francia. Una factura proforma (facture pro forma) lista para rellenar, para anunciar una venta antes de que ocurra: pedir un anticipo, apoyar una solicitud de financiación, preparar los trámites de importación de un cliente, o darle un documento antes de que haga el pedido. La primera página recoge las líneas de la futura factura, el IVA por tipo, el anticipo pedido y el plazo de validez, bajo la mención «document sans valeur comptable» (sin valor contable). La segunda es la versión de exportación (Incoterm, código arancelario, origen, peso, bultos), seguida de una tabla que compara el presupuesto, la proforma y la factura. No es la plantilla de factura: la proforma queda fuera de la contabilidad y, en la práctica, lleva su propia serie de números. El Excel la calcula y sigue cada envío hasta la factura.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. No encontré ninguna ficha de Service-Public dedicada a la proforma: leí lo que dicen la aduana francesa y el boletín oficial de finanzas públicas (BOFiP), y las fichas de Service-Public sobre el presupuesto y la factura, y escribo «en la práctica» cuando ningún texto lo zanja.',
    updatedAt: PROFORMA_INVOICE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para artesanos, autónomos, comerciantes y pequeñas sociedades en Francia que envían una proforma antes de una venta, en Francia o al extranjero. Tres archivos en francés, sin formulario: el PDF se imprime, el Excel calcula el IVA y el anticipo, el Word se modifica libremente para poner tu logotipo.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: PROFORMA_INVOICE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: PROFORMA_INVOICE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, totales calculados, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: PROFORMA_INVOICE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tu actividad. Una proforma no sustituye la factura, y esta plantilla no sustituye el consejo de tu contable.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title: 'Una proforma, su versión de exportación y un registro que sigue cada envío',
    intro:
      'El PDF y el Word caben en dos páginas A4: la proforma, y luego la versión de exportación con la tabla presupuesto, proforma, factura. El Excel recoge la proforma con sus cálculos, y añade un registro de las proformas enviadas y una hoja de parámetros.',
    documents: [
      {
        title: 'Factura proforma',
        format: 'Página 1 del PDF y del Word, hoja «Pro forma» del Excel',
        items: [
          'Encabezado: la mención «Facture pro forma, document sans valeur comptable», el n.º PF, la fecha de emisión, el fin de la validez y tu referencia',
          'Tú: nombre y apellidos seguidos de «EI», o razón social, forma jurídica y capital, dirección, SIREN, n.º de IVA; el cliente, su contacto y su dirección de entrega',
          'El motivo del envío en cinco casillas: anticipo, solicitud de financiación, trámites de importación, acuerdo antes del pedido, otro',
          '10 líneas (12 en el Excel): descripción, cantidad, unidad, precio unitario sin IVA, descuento, tipo de IVA, total sin IVA, más una línea para los gastos de transporte o de embalaje',
          'IVA por tipo, total sin IVA, IVA, total con IVA, anticipo pedido en porcentaje y en importe, saldo a pagar con la factura, y una casilla para la franquicia de IVA',
          'Condiciones: fecha límite del anticipo, forma de pago, IBAN, entrega prevista, saldo, luego un recuadro «Ce que cette pro forma n’est pas» (lo que esta proforma no es) y el acuerdo del cliente, opcional',
        ],
      },
      {
        title: 'Proforma de exportación, y presupuesto, proforma y factura lado a lado',
        format: 'Página 2 del PDF y del Word; en el Excel, un bloque «Pour l’export» en la hoja «Pro forma»',
        items: [
          'Exportador con su número EORI, comprador con su país y su identificador fiscal, destinatario si es otro',
          'Los 11 Incoterms® 2020 en casillas, el lugar convenido, el modo de transporte, los países de salida y de destino, la fecha de envío',
          '7 líneas de mercancías: descripción precisa, código arancelario, país de origen, cantidad, peso neto, valor unitario y valor total',
          'Bultos (número, tipo, peso bruto y neto, dimensiones, marcas), transporte, seguro, total, anticipo, motivo del envío y certificación firmada',
          'Una tabla de cinco filas: quién emite el presupuesto, la proforma y la factura, cuándo, qué compromete cada uno, su número y su estatus',
        ],
      },
      {
        title: 'Registro de proformas y parámetros',
        format: 'Hojas «Registre des pro forma» y «Paramètres» del Excel, sin equivalente en el PDF',
        items: [
          '60 proformas: número, fecha, cliente, objeto, importe con IVA, validez, estado (enviada, aceptada, rechazada, facturada), número y fecha de la factura que siguió',
          'Una situación por línea: en espera con los días que quedan, caducada, aceptada por facturar, facturada o rechazada',
          'Una alerta: número repetido, proforma facturada sin número de factura, factura que tomó un número de proforma, factura con fecha anterior a la proforma',
          'Arriba, las proformas en espera y su importe, las que hay que facturar, las caducadas y la parte facturada',
          'Parámetros: tus datos, el prefijo de los números, la validez y el anticipo por defecto, la franquicia, los cuatro tipos de IVA y las listas (Incoterms, divisas, formas de pago)',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'rellenar',
    eyebrow: 'Cómo rellenarla',
    title: 'Rellenar una factura proforma en cuatro pasos',
    intro:
      'El PDF se rellena a mano, el Word con el teclado. En el Excel, solo se escriben las casillas amarillas: los totales, el IVA por tipo, el fin de la validez, el anticipo y el saldo se calculan. Las líneas «exemple» son para borrar.',
    steps: [
      {
        label: 'Paso 1',
        title: 'El número, el cliente y el motivo del envío',
        description:
          'Dale a la proforma un número de su propia serie, como PF-2026-001: en la práctica, no toma número en la serie de tus facturas. Anota la fecha de emisión, el cliente y su contacto, y marca el motivo del envío: anticipo, financiación, importación o acuerdo antes del pedido.',
      },
      {
        label: 'Paso 2',
        title: 'Las líneas, como en la futura factura',
        description:
          'Una línea por producto o servicio, con una descripción precisa, la cantidad, el precio unitario sin IVA y el tipo de IVA. En el Excel, el tipo se elige en una lista y el IVA se agrupa por tipo. En franquicia de IVA, marca la casilla (en el Excel, «Oui» en los parámetros): no se calcula ningún IVA.',
      },
      {
        label: 'Paso 3',
        title: 'La validez, el anticipo y, para el extranjero, la página 2',
        description:
          'Fija la fecha hasta la que mantienes tus precios, el porcentaje de anticipo y la fecha límite para pagarlo. Para una mercancía que sale de Francia, rellena la página 2: el Incoterm seguido de un lugar, el código arancelario, el país de origen, el peso y los bultos.',
      },
      {
        label: 'Paso 4',
        title: 'Seguir la respuesta, y luego facturar aparte',
        description:
          'Anota cada envío en el registro del Excel: cuenta los días de validez que quedan. El anticipo cobrado pasa a una factura, que puede llevar la fecha del pago; con la entrega llega la factura definitiva, con un número de la serie de facturas. Copia ese número en el registro.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que dicen los textos franceses',
    title: 'Qué es una proforma, y qué no es',
    intro:
      'No encontré ninguna ficha oficial que describa la proforma de principio a fin: esto es lo que dicen la aduana francesa, el boletín oficial de finanzas públicas y Service-Public, leídos el 6 de diciembre de 2026. Cuando ningún texto lo zanja, la página lo dice: es un uso. No es un consejo jurídico.',
    facts: [
      {
        contextLabel: 'Glosario de la aduana francesa',
        title: 'Una factura «por la forma», fuera de la contabilidad',
        text: 'La aduana francesa define la factura proforma como una factura «por la forma», o un presupuesto, que presenta todos los elementos de una factura ordinaria, pero que no se tiene en cuenta en la contabilidad de las empresas y no corresponde a ningún pago. De ahí la mención «document sans valeur comptable» arriba de la plantilla: la factura vendrá después.',
        sourceName: PROFORMA_INVOICE_DEFINITION_SOURCE.name,
        sourceUrl: PROFORMA_INVOICE_DEFINITION_SOURCE.url,
      },
      {
        contextLabel: 'Numeración de las facturas',
        title: 'La serie de facturas no salta ningún número',
        text: 'Cada factura lleva un número único, basado en una secuencia cronológica continua, sin interrupción, y se conserva 10 años. Una proforma que tomara un número de esa serie lo bloquearía para una venta que quizá nunca ocurra. Ningún texto leído fija su numeración: en la práctica, tiene su propia serie, como PF-2026-001.',
        sourceName: INVOICING_OBLIGATION_SOURCE.name,
        sourceUrl: INVOICING_OBLIGATION_SOURCE.url,
      },
      {
        contextLabel: 'Presupuesto (devis)',
        title: 'El presupuesto es una oferta de contrato',
        text: 'Para obras en casa de un particular, Service-Public lo dice claramente: el presupuesto es una oferta de contrato, que vincula al cliente y a la empresa en cuanto el cliente lo firma escribiendo «bon pour travaux» o «bon pour accord». Indica su plazo de validez y si es gratuito o de pago. No leí ningún texto que dé esa fuerza a una proforma: donde se exige un presupuesto, va primero.',
        sourceName: QUOTE_OFFER_SOURCE.name,
        sourceUrl: QUOTE_OFFER_SOURCE.url,
      },
      {
        contextLabel: 'Despacho de aduanas',
        title: 'En la aduana, la proforma espera la factura definitiva',
        text: 'En el despacho de una mercancía importada en la Unión Europea, una copia de la factura comercial acompaña la declaración. Si todavía falta, la aduana francesa precisa que las facturas proforma no pueden considerarse facturas comerciales: la factura definitiva debe sustituirlas después. Fuera de la Unión, cada país tiene sus reglas; en la práctica, tu cliente o su transitario te dice qué aportar.',
        sourceName: CUSTOMS_COMMERCIAL_INVOICE_SOURCE.name,
        sourceUrl: CUSTOMS_COMMERCIAL_INVOICE_SOURCE.url,
      },
      {
        contextLabel: 'Incoterms® 2020',
        title: 'El Incoterm dice quién paga el transporte, y dónde pasa el riesgo',
        text: 'Publicados por la Cámara de Comercio Internacional y revisados más o menos cada diez años, los Incoterms® 2020 tienen 11 reglas: 7 para cualquier modo de transporte, 4 para el marítimo. La sigla va seguida de un lugar: para EXW y las reglas F, donde el vendedor entrega y el riesgo pasa al comprador; para las reglas C y D, a menudo el destino hasta el que el vendedor organiza el transporte.',
        sourceName: INCOTERMS_SOURCE.name,
        sourceUrl: INCOTERMS_SOURCE.url,
      },
      {
        contextLabel: 'IVA, existencias en otro país de la UE',
        title: 'Un caso en el que se exige la proforma',
        text: 'El boletín oficial de finanzas públicas francés exige una factura proforma cuando un proveedor envía bienes a otro Estado de la Unión en régimen de existencias de reserva (call-off stock), o a un intermediario que los venderá por su cuenta: se emite a la salida de los bienes. Su ejemplo: una expedición del 2 de enero, vendida el 15 de septiembre, da una proforma el 2 de enero y luego una factura definitiva el 15 de septiembre.',
        sourceName: CALL_OFF_STOCK_PROFORMA_SOURCE.name,
        sourceUrl: CALL_OFF_STOCK_PROFORMA_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Factura proforma: tus preguntas',
    questions: [
      {
        question: '¿La plantilla de factura proforma es gratis, y existe en Word?',
        answer:
          'Sí, los tres archivos son gratuitos y se descargan sin registro ni dirección de e-mail. El Word recoge las dos páginas del PDF: escribe directamente en las líneas, añade tu logotipo y guárdalo como tu plantilla. El pie de página «modèle proposé par Dibodev» se puede quitar si quieres. Los archivos están en francés.',
      },
      {
        question: '¿Qué es una factura proforma?',
        answer:
          'Una factura «por la forma», según el sentido de la expresión latina. La aduana francesa la define como una factura, o un presupuesto, que presenta todos los elementos de una factura ordinaria, pero que no se tiene en cuenta en la contabilidad de las empresas y no corresponde a ningún pago. En francés también se escribe proforma o pro-forma. Anuncia una venta antes de que ocurra: para un anticipo, un banco, una aduana, o un cliente que quiere un documento antes de hacer el pedido.',
      },
      {
        question: '¿Qué diferencia hay entre un presupuesto, una factura proforma y una factura?',
        answer:
          'En Francia, el presupuesto (devis) es uno de los documentos precontractuales, entregados antes de una posible compra; para obras en casa de un particular, vincula a las dos partes una vez firmado «bon pour accord». La factura la emite el vendedor para su cliente, en principio con la entrega: toma un número en la serie de facturas y se conserva 10 años. La proforma está entre los dos: tiene el aspecto de una factura, sin entrar en la contabilidad. La tabla de la página 2 los compara línea por línea.',
      },
      {
        question: '¿Una factura proforma compromete al cliente o al vendedor?',
        answer:
          'No encontré ningún texto oficial que le dé la fuerza de un contrato; la aduana francesa solo precisa que no corresponde a ningún pago. En la práctica, sirve de propuesta con precios: el vendedor escribe sus precios y la fecha hasta la que los mantiene, y el cliente a veces la firma «bon pour accord» para confirmar su pedido. En un sector donde el presupuesto es obligatorio en Francia (construcción, servicios a domicilio, mudanzas…), haz primero el presupuesto. En caso de desacuerdo, pide consejo a un jurista.',
      },
      {
        question: '¿Hay que numerar una proforma y llevarla a la contabilidad?',
        answer:
          'No entra en la contabilidad: así la define la aduana francesa. Para la numeración, ningún texto leído fija una regla; en la práctica, se le da su propia serie, como PF-2026-001, para encontrarla y citarla. No le des un número de la serie de facturas: esa serie debe seguir continua, sin interrupción, y una proforma que no llegue a nada dejaría un hueco. El registro del Excel avisa si una factura tomó un número de proforma.',
      },
      {
        question: '¿Puedo pedir un anticipo con una factura proforma?',
        answer:
          'Sí, es uno de sus usos: muestra al cliente el total y la parte que debe pagar antes del pedido o de la entrega. Pero no prueba ningún pago. Una vez cobrado, el anticipo pasa a una factura, que puede llevar la fecha en que se pagó: la factura de anticipo de la plantilla de factura sirve para eso. Para un particular, el recibo de pago de las plantillas gratuitas también deja constancia de la suma.',
      },
      {
        question: '¿Qué poner en una proforma para la exportación o la aduana?',
        answer:
          'El Incoterm seguido de un lugar, la divisa, una descripción precisa de cada artículo, su código arancelario, su país de origen, su valor y su peso, y luego el número de bultos. El país de origen es aquel donde la mercancía se obtuvo enteramente, o el de su última transformación sustancial. Una empresa francesa necesita su número EORI antes de cualquier operación aduanera: FR seguido de su SIRET o de su SIREN. Dentro de la UE no hay trámites de exportación; fuera, cada país tiene sus reglas, que tu cliente o tu transitario conoce.',
      },
      {
        question: '¿Cómo funciona la versión Excel, y hay un ejemplo relleno?',
        answer:
          'Tres hojas, en francés. «Pro forma»: un ejemplo de tres líneas, dos al 20 % y una al 10 %, con un anticipo del 30 %; el IVA por tipo, el total con IVA, el anticipo, el saldo y el fin de la validez se calculan. «Registre des pro forma»: una línea por envío, su situación (en espera, caducada, por facturar, facturada) y una alerta sobre los números. «Paramètres»: tus datos, tus tipos y tus listas, que la proforma recoge.',
      },
      {
        question: '¿La factura proforma está afectada por la factura electrónica en Francia?',
        answer:
          'Las tres preguntas frecuentes de la administración fiscal francesa sobre la factura electrónica, leídas el 6 de diciembre de 2026, no hablan de la proforma, y la aduana la sitúa fuera de la contabilidad: en la práctica, se sigue enviando en PDF. La factura que la sigue, en cambio, tendrá que pasar por una plataforma autorizada si tu cliente es una empresa establecida en Francia y sujeta al IVA, a partir del 1 de septiembre de 2027 para las pymes y las microempresas. El test «Factura electrónica en Francia: ¿me afecta, y cuándo?» te da tu fecha en cinco preguntas.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando las proformas se copian en las facturas, los anticipos se cuadran a mano y las ofertas pendientes se pierden en los e-mails, una herramienta que une presupuesto, proforma, anticipo y factura te devuelve horas. Cuéntame tu actividad: te respondo en 24 horas, y si basta con un software del mercado, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Factura electrónica en Francia: ¿me afecta, y cuándo?',
  },
}
