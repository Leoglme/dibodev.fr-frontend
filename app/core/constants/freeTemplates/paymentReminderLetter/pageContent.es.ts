import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  AMICABLE_RECOVERY_SOURCE,
  COMMERCIAL_LIMITATION_SOURCE,
  FORMAL_NOTICE_INTEREST_SOURCE,
  LATE_PAYMENT_PENALTIES_SOURCE,
  LIMITATION_INTERRUPTION_SOURCE,
  PAYMENT_ORDER_SOURCE,
  PAYMENT_REMINDER_LETTER_TEMPLATE_DOCX_PATH,
  PAYMENT_REMINDER_LETTER_TEMPLATE_PDF_PATH,
  PAYMENT_REMINDER_LETTER_TEMPLATE_UPDATED_AT,
  PAYMENT_REMINDER_LETTER_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/paymentReminderLetter/pageShared'

export const PAYMENT_REMINDER_LETTER_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Carta de reclamación de factura impagada: modelo Word gratis',
    description:
      '3 cartas francesas de reclamación de factura impagada gratis en Word y PDF (recordatorio, aviso firme, requerimiento) y un seguimiento de cobros en Excel.',
    inLanguage: 'es',
    schemaAbout:
      'Plantillas francesas de carta de reclamación de factura impagada, de requerimiento de pago y de tabla de seguimiento de cobros',
  },
  breadcrumbLabel: 'Carta de reclamación de factura impagada',
  shareImage: {
    titleLines: ['Carta de reclamación', 'de factura impagada'],
    highlight: 'Carta de reclamación',
    subtitle: 'Recordatorio, aviso firme y requerimiento de pago en Word y PDF, seguimiento de cobros en Excel',
    badge: 'Gratis, sin registro',
    icon: 'fileText',
    alt: 'Plantillas francesas gratis de cartas de reclamación de factura impagada: recordatorio, aviso firme y requerimiento de pago en PDF y Word, tabla de seguimiento de cobros en Excel, descargadas sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Carta de reclamación de factura impagada',
    titleAfter: ': 3 plantillas francesas gratis, Word y PDF (+ seguimiento de cobros en Excel)',
    reassurances: [
      'Recordatorio, aviso firme, requerimiento',
      'Un Excel que dice a quién reclamar hoy',
      'Sin registro ni e-mail',
    ],
    aboutTitle: 'Sobre la plantilla',
    description:
      'Una factura impagada en Francia no se resuelve con una sola carta, sino con la carta adecuada en el momento adecuado. La plantilla trae tres, que se envían una tras otra: un recordatorio cortés que deja sitio al olvido, un aviso firme que fija una fecha, y un requerimiento de pago (mise en demeure) que detalla el importe debido. El Excel hace el resto: una línea por factura, los días de retraso, el nivel de reclamación alcanzado y, cada mañana, la lista de clientes a los que reclamar, con el retraso más antiguo primero.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. He leído el Código de Comercio francés sobre los plazos de pago, el Código Civil sobre el requerimiento y la prescripción, y las fichas de Service-Public sobre el cobro amistoso y el requerimiento judicial de pago, para que cada carta reclame solo lo que tienes derecho a reclamar.',
    updatedAt: PAYMENT_REMINDER_LETTER_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para artesanos, autónomos, pequeñas empresas y asociaciones en Francia que facturan y esperan cobrar. Tres archivos en francés, sin formulario: el Word contiene las tres cartas para adaptar, el PDF las muestra tal como se imprimen, el Excel sigue cada factura hasta su cobro.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: PAYMENT_REMINDER_LETTER_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, 3 cartas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: PAYMENT_REMINDER_LETTER_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, retrasos calculados, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: PAYMENT_REMINDER_LETTER_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, 3 cartas editables, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tus facturas y a tus condiciones de venta. No sustituye el consejo de un jurista ni de un agente judicial francés (commissaire de justice).',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title: 'Tres cartas que suben un escalón cada vez, y una tabla que sabe cómo va cada factura',
    intro:
      'El PDF y el Word ocupan dos páginas A4: los dos avisos en la primera, el requerimiento y una nota práctica en la segunda. El Excel no tiene equivalente en papel: es el que dice qué carta enviar, a quién y cuándo.',
    documents: [
      {
        title: 'Primer y segundo aviso',
        format: 'Página 1 del PDF y del Word',
        items: [
          'Un recuadro para la factura atrasada: número, importe con IVA, vencimiento',
          'Primer aviso, el recordatorio cortés: «salvo error por mi parte», copia de la factura adjunta, una fecha de pago, tu IBAN y una frase por si el pago se ha cruzado con la carta',
          'Una invitación a decir qué plantea dudas en la factura: un desacuerdo se resuelve antes de reclamar, no después',
          'Segundo aviso, el firme: referencia al primero, fecha límite, propuesta de pago a plazos por escrito, anuncio del requerimiento',
          'Un párrafo marcado «solo cliente profesional»: penalizaciones por retraso al tipo de tus facturas e indemnización fija de 40 €, que se quita para un particular',
          'En cada carta, remitente, destinatario, lugar, fecha, asunto, documentos adjuntos y firma',
        ],
      },
      {
        title: 'Requerimiento de pago y nota práctica',
        format: 'Página 2 del PDF y del Word',
        items: [
          'Un recuadro de envío: número del certificado, fecha de depósito, fecha de recepción',
          'La factura, a qué corresponde, su vencimiento, las fechas de los avisos que no dieron resultado',
          'La fórmula «je vous mets en demeure de me payer», un plazo en días desde la recepción y el importe reclamado',
          'Una tabla del importe: total de la factura, cantidades ya pagadas, penalizaciones por retraso e indemnización de 40 € para un cliente profesional, total a pagar',
          'Una casilla «cliente particular» para los intereses al tipo legal, y el anuncio de lo que sigue: el tribunal, mediante una solicitud de requerimiento judicial de pago',
          'Una nota en cuatro recuadros: qué vale el requerimiento, qué puedes reclamar, el requerimiento judicial de pago, los plazos para actuar',
        ],
      },
      {
        title: 'Seguimiento de cobros',
        format: 'Hojas «Suivi des règlements», «Clients à relancer» y «Synthèse» del Excel',
        items: [
          'Una línea por factura, 100 líneas: cliente, teléfono, tipo de cliente, importe, vencimiento, ya pagado, fecha de liquidación, fechas de las tres cartas, notas',
          'Calculados: el saldo pendiente, los días de retraso, el nivel de reclamación alcanzado, la próxima acción y la fecha a partir de la cual hacerla',
          'Para un cliente profesional, las penalizaciones por retraso estimadas con tu tipo, la indemnización de 40 € y el total a reclamar, listos para copiar en el requerimiento',
          'Una columna de alerta: vencimiento que falta, número duplicado, más pagado que facturado, plazo para acudir al juez que se acerca',
          '«Clients à relancer»: los clientes que deben dinero, ordenados del retraso más antiguo al más reciente, con el teléfono, el total debido y la próxima acción',
          '«Synthèse»: la deuda por antigüedad (no vencida, 1 a 30 días, 31 a 60, 61 a 90, más de 90), por nivel de reclamación, y la antigüedad media de la deuda atrasada',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'rellenar',
    eyebrow: 'Cómo usarla',
    title: 'Reclamar una factura impagada en cuatro pasos',
    intro:
      'Todo parte del Excel: escribes en las columnas blancas y las grises se calculan. Las líneas «exemple» muestran cada caso, de la factura no vencida al requerimiento; bórralas antes de empezar.',
    steps: [
      {
        label: 'Paso 1',
        title: 'Introduce tus facturas y tus plazos',
        description:
          'Una línea por factura enviada, con su vencimiento y el tipo de cliente. En las casillas amarillas, fija tu ritmo: a partir de cuántos días de retraso sale el primer aviso, cuántos días antes del segundo, y luego antes del requerimiento. Los valores propuestos (5, 10, 10 y 8 días) son un punto de partida; ninguna norma francesa los impone.',
      },
      {
        label: 'Paso 2',
        title: 'Cada mañana, la lista de clientes a reclamar',
        description:
          'Abre la hoja «Clients à relancer»: el retraso más antiguo está arriba, con el teléfono y la próxima acción, en rojo cuando toca hacerla hoy. Relee tus notas antes de llamar: si el cliente discute la factura, lo que hay que resolver es el desacuerdo, no enviar una carta más.',
      },
      {
        label: 'Paso 3',
        title: 'Envía la carta del nivel y apunta la fecha',
        description:
          'Abre el Word, conserva la carta que corresponde y completa los huecos con los importes de la línea. Los dos avisos salen por e-mail o por correo; el requerimiento, por carta certificada con acuse de recibo. Apunta la fecha de envío en el seguimiento: el nivel sube y la próxima acción se recalcula.',
      },
      {
        label: 'Paso 4',
        title: 'Con cada cobro, liquida la línea',
        description:
          'Un pago parcial va en «Déjà réglé», un pago completo en «Soldée le»: la factura sale de la lista de clientes a reclamar. Una vez al mes, el resumen por antigüedad muestra por dónde se va tu tesorería y qué deudas se acercan a un plazo para actuar.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que dicen las normas francesas',
    title: 'Lo que un aviso puede reclamar en Francia, y qué pasa cuando no basta',
    intro:
      'Ninguna norma francesa obliga a enviar un aviso antes de actuar, ni fija un número de cartas. Seis reglas sí dicen qué puedes reclamar, a quién y hasta cuándo; la plantilla no sustituye el consejo de un jurista o de un agente judicial.',
    facts: [
      {
        contextLabel: 'Entre profesionales, Código de Comercio, L441-10',
        title: 'En retraso desde el día siguiente al vencimiento: penalizaciones sin aviso y 40 €',
        text: 'Sin acuerdo, una factura se paga 30 días después de recibir la mercancía o de prestar el servicio; el plazo acordado no supera 60 días desde la fecha de la factura, o 45 días fin de mes. Pasada la fecha de pago, las penalizaciones por retraso corren desde el día siguiente, sin aviso ni requerimiento, al tipo de tus condiciones de venta, nunca menos de tres veces el tipo de interés legal: la ficha de Service-Public da los tipos del semestre. Se añade una indemnización fija de 40 € por gastos de cobro, debida una vez por factura, incluso tras un pago parcial, y no sujeta a IVA.',
        sourceName: LATE_PAYMENT_PENALTIES_SOURCE.name,
        sourceUrl: LATE_PAYMENT_PENALTIES_SOURCE.url,
      },
      {
        contextLabel: 'Cobro amistoso',
        title: 'El aviso no es obligatorio, y uno puede bastar',
        text: 'Para Service-Public, el cobro amistoso tiene dos etapas, el aviso y el requerimiento, y ninguna es obligatoria antes de acudir al tribunal. Si hay un desacuerdo con el cliente, primero hay que encontrarle una solución. Y si el aviso no funciona, no hace falta enviar otros: la segunda carta de la plantilla sirve cuando te importa la relación, no por obligación.',
        sourceName: AMICABLE_RECOVERY_SOURCE.name,
        sourceUrl: AMICABLE_RECOVERY_SOURCE.url,
      },
      {
        contextLabel: 'Código Civil, art. 1344 y 1344-1',
        title: 'El requerimiento hace correr los intereses al tipo legal',
        text: 'Un deudor queda requerido por una intimación o por un escrito que lo interpela con suficiente claridad, o por el simple vencimiento si el contrato lo prevé. En la práctica: una carta certificada con acuse de recibo redactada en términos claros, o una intimación entregada por un agente judicial (commissaire de justice). El requerimiento de pagar una suma de dinero hace correr los intereses al tipo legal, sin que tengas que probar un perjuicio.',
        sourceName: FORMAL_NOTICE_INTEREST_SOURCE.name,
        sourceUrl: FORMAL_NOTICE_INTEREST_SOURCE.url,
      },
      {
        contextLabel: 'Si no llega nada',
        title: 'El requerimiento judicial de pago, sin vista y sea cual sea el importe',
        text: 'Se aplica a una suma cierta, de importe determinado, vencida y no prescrita. La solicitud se hace con un formulario, sin abogado obligatorio: cerfa n.º 12946 ante el tribunal de comercio entre comerciantes, con gastos de secretaría, cerfa n.º 12948 ante el tribunal judicial en los demás casos, sin gastos de secretaría. Desde el 1 de septiembre de 2026, la resolución debe notificarla un agente judicial en un plazo de 3 meses o queda sin efecto; el cliente tiene después 1 mes para oponerse.',
        sourceName: PAYMENT_ORDER_SOURCE.name,
        sourceUrl: PAYMENT_ORDER_SOURCE.url,
      },
      {
        contextLabel: 'Prescripción',
        title: '5 años entre profesionales, 2 años frente a un particular',
        text: 'Las obligaciones nacidas del comercio prescriben a los cinco años (Código de Comercio, art. L110-4). La acción de un profesional por los bienes o servicios que suministra a un consumidor prescribe a los dos años (Código del Consumo, art. L218-2): la factura de un particular no puede esperar. El Excel señala las líneas que se acercan a esos plazos, contados desde el vencimiento; para una deuda antigua, pide a un jurista que compruebe el punto de partida.',
        sourceName: COMMERCIAL_LIMITATION_SOURCE.name,
        sourceUrl: COMMERCIAL_LIMITATION_SOURCE.url,
      },
      {
        contextLabel: 'Código Civil, art. 2240 a 2244',
        title: 'Una carta, aunque sea certificada, no detiene el plazo',
        text: 'El Código Civil solo recoge tres hechos que interrumpen la prescripción: el reconocimiento de la deuda por el cliente, una demanda judicial, incluso en procedimiento urgente, y una medida cautelar o de ejecución forzosa. Ni el aviso ni el requerimiento figuran entre ellos. Cuando un cliente pide pagar a plazos, haz que firme el calendario: es un reconocimiento escrito de lo que debe.',
        sourceName: LIMITATION_INTERRUPTION_SOURCE.name,
        sourceUrl: LIMITATION_INTERRUPTION_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Reclamar una factura impagada en Francia: tus preguntas',
    questions: [
      {
        question: '¿Las plantillas de carta de reclamación son gratis, y existen en Word?',
        answer:
          'Sí a las dos cosas. El Word, el PDF y el Excel se descargan sin registro ni dirección de e-mail, y puedes modificarlos y reutilizarlos cuanto quieras. Están redactados en francés, para facturas francesas. La única contrapartida: una línea «modèle proposé par Dibodev» en el pie de página, que puedes quitar antes de enviar tus cartas.',
      },
      {
        question: '¿Cuándo reclamar una factura impagada, y cuántas veces?',
        answer:
          'En cuanto pasa el vencimiento: ninguna norma francesa pide esperar. Tampoco he encontrado una regla sobre el número de cartas. Service-Public dice incluso que, si el aviso no funciona, no hace falta enviar otros antes del requerimiento. Un recordatorio cortés unos días después del vencimiento, un aviso firme unos diez días más tarde y luego el requerimiento: es el ritmo propuesto en el Excel, y lo cambias en las casillas amarillas.',
      },
      {
        question: '¿Se puede reclamar una factura impagada por e-mail?',
        answer:
          'Sí, para los dos avisos: se hacen por teléfono o por escrito, y un e-mail con la factura adjunta llega antes que una carta. Copia el texto de la carta en el mensaje y retoma su asunto, con el número de la factura. Para el requerimiento, mantén la carta certificada con acuse de recibo o el agente judicial: lo que cuenta es la prueba de la fecha y del contenido.',
      },
      {
        question: '¿Qué debe contener un requerimiento de pago?',
        answer:
          'El Código Civil francés pide un escrito que interpele al deudor con suficiente claridad, y Service-Public una carta redactada en términos claros y formales. Por eso la plantilla escribe las palabras «je vous mets en demeure de me payer», la factura en cuestión, el importe detallado, un plazo preciso y lo que harás después. Adjunta la copia de la factura y de tus avisos, y guarda el acuse de recibo.',
      },
      {
        question: '¿Se pueden reclamar penalizaciones por retraso y los 40 € de gastos de cobro?',
        answer:
          'A un cliente profesional, sí: las penalizaciones por retraso al tipo escrito en tu factura, debidas sin aviso desde el día siguiente al vencimiento, y la indemnización fija de 40 € por factura pagada con retraso. A un particular, no: la indemnización de 40 € no le afecta, y lo que corre son los intereses al tipo legal, desde el requerimiento. El Excel distingue según el tipo de cliente elegido en la línea.',
      },
      {
        question: '¿Cuánto tiempo hay para reclamar una factura impagada en Francia?',
        answer:
          'Cinco años entre profesionales, dos años cuando el cliente es un particular. Cuidado: tus cartas no alargan ese plazo. Solo lo interrumpen el reconocimiento de la deuda por el cliente, una demanda judicial o una medida de ejecución. De ahí el interés de hacer firmar un calendario de pagos cuando un cliente pide pagar a plazos, y de no dejar dormir la factura de un particular. El Excel señala las líneas que se acercan al plazo.',
      },
      {
        question: '¿Qué hacer si el cliente sigue sin pagar después del requerimiento?',
        answer:
          'La vía más sencilla es la solicitud de requerimiento judicial de pago (injonction de payer): un formulario presentado ante el tribunal de comercio o el tribunal judicial, sin vista ni abogado obligatorio, sea cual sea el importe. Si el juez la acepta, un agente judicial notifica la resolución al cliente, que tiene un mes para oponerse. Service-Public cita también el procedimiento urgente de provisión y la demanda de pago, más largos. Para un importe elevado o un cliente que discute, consulta a un agente judicial o a un abogado.',
      },
      {
        question: '¿Cómo funciona la tabla Excel de seguimiento de facturas impagadas?',
        answer:
          'Tres hojas. «Suivi des règlements»: una línea por factura; el saldo pendiente, los días de retraso, el nivel de reclamación y la próxima acción se calculan a partir del vencimiento y de las fechas de tus cartas. «Clients à relancer»: los clientes que deben dinero, ordenados solos del retraso más antiguo al más reciente, con el total debido por cliente. «Synthèse»: la deuda por tramo de antigüedad y por nivel de reclamación. No hay macros ni contraseña.',
      },
      {
        question: '¿No debería mi software de facturación enviar estos avisos?',
        answer:
          'Algunos lo hacen, otros se quedan en el envío de la factura, y entonces una tabla aparte sigue siendo lo más sencillo. Antes de cambiar de software, comprueba otro punto: ¿está listo para la factura electrónica francesa? El comprobador de la página de la herramienta te lo dice a partir de su nombre.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando las facturas se cuentan por decenas cada mes, los avisos salen de varios buzones y ya nadie sabe a quién se ha llamado, una herramienta que envía la carta adecuada en el nivel adecuado, en la fecha adecuada, y guarda el rastro de cada intercambio te devuelve horas y tesorería. Cuéntame cómo facturas: te respondo en 24 h, y si un software del mercado basta, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Comprobar mi software de facturación: factura electrónica',
  },
}
