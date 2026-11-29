import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  FINANCIAL_PENALTY_BAN_SOURCE,
  LOAN_FOR_USE_BORROWER_SOURCE,
  STOCK_ISSUE_SLIP_TEMPLATE_DOCX_PATH,
  STOCK_ISSUE_SLIP_TEMPLATE_PDF_PATH,
  STOCK_ISSUE_SLIP_TEMPLATE_UPDATED_AT,
  STOCK_ISSUE_SLIP_TEMPLATE_XLSX_PATH,
  WAGE_DEDUCTION_SOURCE,
} from '~/core/constants/freeTemplates/stockIssueSlip/pageShared'
import {
  ANNUAL_INVENTORY_SOURCE,
  DOCUMENT_RETENTION_SOURCE,
} from '~/core/constants/tools/inventoryManagementSoftware/pageShared'

export const STOCK_ISSUE_SLIP_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Vale de salida de almacén: plantilla gratis PDF, Word, Excel',
    description:
      'Vale de salida de almacén y vale de salida de material con devolución: plantilla francesa gratis en PDF, Word y Excel, registro de salidas y stock calculado.',
    inLanguage: 'es',
    schemaAbout: 'Plantilla francesa de vale de salida de almacén y de vale de salida de material',
  },
  breadcrumbLabel: 'Vale de salida',
  shareImage: {
    titleLines: ['Vale de salida', 'plantilla gratis'],
    highlight: 'Vale de salida',
    subtitle: 'Vale de salida de almacén y vale de salida de material, en PDF, Word y Excel, stock restante calculado',
    badge: 'Gratis, sin registro',
    icon: 'clipboard',
    alt: 'Plantilla francesa de vale de salida gratis: vale de salida de almacén y vale de salida de material con devolución en PDF, Word y Excel, descargada sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Vale de salida',
    titleAfter: ': plantilla francesa gratis, PDF, Word y Excel (almacén y material)',
    reassurances: [
      'Salida de almacén + salida de material',
      'Excel con el stock restante calculado',
      'Sin registro ni e-mail',
    ],
    aboutTitle: 'Sobre la plantilla',
    description:
      'Dos vales, escritos en francés para las empresas en Francia, para dos situaciones. El vale de salida de almacén (bon de sortie de stock) anota lo que sale del almacén para no volver: tornillos para una obra, guantes para el taller, piezas para un vehículo. Dice quién lo pidió, qué entregó de verdad el almacenero y quién dio su visto bueno. El vale de salida de material (bon de sortie de matériel) anota lo que tiene que volver: un martillo perforador, un nivel láser, un ordenador, un manojo de llaves, con el estado a la salida y a la vuelta. El Excel lleva el registro de salidas y recalcula el stock en cada línea.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. Creé desde cero StockPME, un programa de gestión de stock que siguen usando pymes, y releí el Código de Comercio, el Código Civil y el Código de Trabajo franceses para no escribir en este vale nada que no se pueda comprobar.',
    updatedAt: STOCK_ISSUE_SLIP_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para almaceneros, jefes de taller, jefes de obra, gerentes de pequeñas empresas y asociaciones que prestan material en Francia. Tres archivos en francés, sin formulario: el PDF se imprime, el Excel lleva el registro y el stock, el Word se modifica libremente.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: STOCK_ISSUE_SLIP_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: STOCK_ISSUE_SLIP_TEMPLATE_XLSX_PATH,
        format: 'Excel, 4 hojas, stock restante calculado, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: STOCK_ISSUE_SLIP_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tu almacén y a tu organización. No es un consejo jurídico y no sustituye el consejo de tu contable.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title: 'Un vale de salida de almacén, un vale de salida de material y un stock que se actualiza solo',
    intro:
      'El PDF y el Word ocupan dos páginas A4: el vale de salida de almacén y luego el vale de salida de material con devolución. El Excel añade lo que el papel no hace: un registro de todas las salidas, un estado del stock que baja solo y la lista del material que sigue fuera.',
    documents: [
      {
        title: 'Vale de salida de almacén',
        format: 'Página 1 del PDF y del Word, hoja «Bon de sortie» del Excel',
        items: [
          'Empresa, n.º del vale, fecha, hora, almacén o depósito',
          'La petición: solicitante, servicio o equipo, destino en 7 casillas (obra, taller o producción, vehículo, servicio interno, otro depósito, desecho o rotura, otro), obra o n.º de pedido, fecha en que se necesita, motivo',
          '17 líneas de artículos (15 en el Excel): referencia, descripción, unidad, cantidad pedida, cantidad entregada, ubicación, lote o n.º de serie',
          'Salida completa, parcial con la fecha del resto pendiente, o artículo sustituido por otro; cantidades no usadas devueltas al almacén, fecha de anotación en el stock',
          'Tres firmas: el solicitante que recibió, el almacenero que entregó, el responsable que autorizó',
          'En el Excel, escribes un n.º de vale: las líneas vienen del registro, aparecen el resto pendiente y el aviso «sortie partielle» (salida parcial), y el vale se imprime en una página',
        ],
      },
      {
        title: 'Vale de salida de material, con devolución',
        format: 'Página 2 del PDF y del Word, hoja «Matériel sorti» del Excel',
        items: [
          'N.º del vale, fecha y hora de salida, fecha de devolución prevista, fecha y hora de la devolución real',
          'Quién se lo lleva: nombre, servicio o empresa, empleado, trabajador temporal o subcontratista, voluntario o socio, teléfono, lugar de uso, uso previsto',
          '10 líneas de material: descripción, n.º de serie o de inventario, cantidad, accesorios entregados, estado a la salida, n.º de las fotos, cantidad devuelta, estado a la vuelta',
          'Seis códigos de estado: nuevo, bueno, desgaste normal, dañado, fuera de servicio, falta',
          'A la salida, los defectos que ya tenía y lo que se entrega con él (manual, instrucciones, protecciones); a la vuelta, «todo devuelto» o el daño observado y lo que sigue (reparación, sustitución, desecho)',
          'Cuatro firmas, dos a la salida y dos a la vuelta; en el Excel, 40 líneas con el estado calculado (fuera, con retraso, devuelto, devuelto con incidencia) y los días de retraso',
        ],
      },
      {
        title: 'Registro de salidas y estado del stock',
        format: 'Hojas «Journal des sorties» y «État du stock», solo en el Excel',
        items: [
          'Registro, una línea por artículo entregado (80 líneas): n.º del vale, fecha, solicitante, destino, referencia, cantidades pedida y entregada, resto pendiente, lote, autorizado por',
          'La referencia se elige en una lista, y la descripción, la unidad y la ubicación se rellenan desde el estado del stock',
          'Un aviso por línea: referencia desconocida, cantidad entregada sin escribir, salida mayor que la petición, stock insuficiente, resto por servir',
          'Estado del stock, una línea por referencia (40 líneas): stock inicial, entradas desde entonces, salidas sumadas desde el registro, resto, umbral de alerta',
          'Estado calculado: en stock, por pedir bajo el umbral, agotado, stock negativo por recontar',
          'Arriba, el número de vales, de líneas con resto pendiente, de referencias por pedir y de agotados',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'rellenar',
    eyebrow: 'Cómo rellenarla',
    title: 'Rellenar el vale de salida en cuatro pasos',
    intro:
      'En papel, el vale sigue al artículo: sale del solicitante, pasa por el almacenero y acaba en el archivador. En el Excel solo se escriben las casillas blancas y amarillas; las líneas de ejemplo están para borrarlas.',
    steps: [
      {
        label: 'Paso 1',
        title: 'El solicitante escribe lo que necesita',
        description:
          'Su nombre, su equipo, el destino y la obra, y luego una línea por artículo con la cantidad pedida. Si no conoce la referencia, basta con la descripción: el almacenero la completa. El responsable firma antes de la salida si esa es tu norma.',
      },
      {
        label: 'Paso 2',
        title: 'El almacenero anota lo que entrega de verdad',
        description:
          'Es la columna que cuenta: la cantidad entregada, escrita cuando el artículo sale de la estantería, con la ubicación y el lote si lo hay. Si no hay stock suficiente, marca «partielle» (parcial) y escribe la fecha del resto. Firman los dos y se tachan las líneas vacías.',
      },
      {
        label: 'Paso 3',
        title: 'Por la tarde, el registro',
        description:
          'Pasa cada línea del vale al registro del Excel, con el n.º del vale. El estado del stock baja otro tanto, y la referencia pasa a «à commander» (por pedir) en cuanto toca su umbral. Escribe en el vale de papel la fecha de anotación: un vale sin esa fecha todavía no está en el stock.',
      },
      {
        label: 'Paso 4',
        title: 'Para el material, dos momentos',
        description:
          'A la salida, anota el estado de cada aparato y sus accesorios, fotografía los defectos que ya tiene y firmad los dos. A la vuelta, retoma el mismo vale: cantidad devuelta, estado y lo que falta. En el Excel, la fecha «rendu le» (devuelto el) hace pasar la línea de «sorti» (fuera) a «rendu» (devuelto).',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que dicen las normas francesas, y lo que no dicen',
    title: 'Un documento interno en Francia, con cinco referencias alrededor',
    intro:
      'No encontré ningún texto francés que imponga un vale de salida ni que fije lo que debe decir: es un documento interno, que organizas como quieras. Aun así lo rodean cinco reglas. Son referencias leídas en Légifrance y Service-Public, no un consejo jurídico.',
    facts: [
      {
        contextLabel: 'Código de Comercio francés, art. L123-12',
        title: 'El stock se cuenta una vez al año, el vale explica lo de en medio',
        text: 'Todo comerciante registra por orden cronológico los movimientos que afectan al patrimonio de su empresa y comprueba mediante inventario, al menos una vez cada doce meses, la existencia y el valor de sus activos y pasivos, stock incluido. La ley no dice cómo seguir el stock entre dos recuentos. Los vales de salida, numerados y fechados, son lo que permite entender por qué la estantería y el archivo no dicen lo mismo.',
        sourceName: ANNUAL_INVENTORY_SOURCE.name,
        sourceUrl: ANNUAL_INVENTORY_SOURCE.url,
      },
      {
        contextLabel: '10 años para los justificantes',
        title: 'Cuánto tiempo guardar los vales',
        text: 'Entreprendre.Service-Public.fr incluye las órdenes de pedido, los albaranes de entrega o de recepción y las facturas entre los justificantes que se conservan 10 años desde el cierre del ejercicio. El vale de salida interno no aparece en esa lista. Mi consejo: archívalo con los documentos del ejercicio que explica, el consumo de una obra o una diferencia de inventario, y pregunta a tu contable si quiere guardarlo el mismo tiempo.',
        sourceName: DOCUMENT_RETENTION_SOURCE.name,
        sourceUrl: DOCUMENT_RETENTION_SOURCE.url,
      },
      {
        contextLabel: 'Material prestado, Código Civil francés, art. 1880 y 1884',
        title: 'Quien lo toma prestado lo cuida, nada más',
        text: 'Cuando el material se presta sin contrapartida, quien lo presta sigue siendo su dueño (art. 1877). Quien lo recibe debe cuidarlo y conservarlo de forma razonable, pero si el material se deteriora solo por el uso para el que se prestó, sin culpa suya, no responde de ello. De ahí las dos columnas de estado del vale: separan el desgaste normal del daño.',
        sourceName: LOAN_FOR_USE_BORROWER_SOURCE.name,
        sourceUrl: LOAN_FOR_USE_BORROWER_SOURCE.url,
      },
      {
        contextLabel: 'Empleado, Código de Trabajo francés, art. L1331-2',
        title: 'Sin multa por una herramienta dañada',
        text: 'Las multas y demás sanciones económicas están prohibidas, y toda cláusula contraria se tiene por no escrita. Una frase del tipo «todo material no devuelto se cobrará al empleado» no pinta nada, pues, en un vale de salida. La plantilla no la lleva: prueba la entrega y el estado, nada más.',
        sourceName: FINANCIAL_PENALTY_BAN_SOURCE.name,
        sourceUrl: FINANCIAL_PENALTY_BAN_SOURCE.url,
      },
      {
        contextLabel: 'Empleado, Código de Trabajo francés, art. L3251-1 y L3251-2',
        title: 'El descuento en el salario está limitado',
        text: 'El empleador no puede descontar del salario lo que un empleado le deba por suministros, sean de la naturaleza que sean. El Código prevé una excepción para las herramientas e instrumentos necesarios para el trabajo y para los materiales que el empleado tiene a su cargo y uso, pero hay que manejarla con cuidado. Antes de cualquier descuento por una herramienta no devuelta, pide consejo a un jurista; el vale firmado sirve ante todo para saber dónde está el material.',
        sourceName: WAGE_DEDUCTION_SOURCE.name,
        sourceUrl: WAGE_DEDUCTION_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Vale de salida: tus preguntas',
    questions: [
      {
        question: '¿La plantilla de vale de salida es realmente gratuita?',
        answer:
          'Sí. Los tres archivos se descargan sin registro ni dirección de e-mail, y puedes modificarlos, imprimirlos y reutilizarlos tanto como quieras. Única contrapartida: una línea «plantilla propuesta por Dibodev» al pie de página, que puedes quitar.',
      },
      {
        question: '¿Para qué sirve un vale de salida?',
        answer:
          'Para dejar constancia de lo que sale del almacén, del depósito o de la reserva: qué, cuánto, para quién, para qué obra y con el visto bueno de quién. En francés se llama bon de sortie, bon de sortie magasin o fiche de sortie. Sin él, el stock del archivo y el de la estantería se separan un poco cada día, y nadie sabe ya adónde fue la última caja. Esta página habla de mercancías y de material, no del permiso de salida de una persona.',
      },
      {
        question: '¿El vale de salida es obligatorio en Francia?',
        answer:
          'No encontré ningún texto que lo imponga ni que fije su forma: es un documento interno. Lo que sí impone el Código de Comercio francés es un inventario al menos una vez cada doce meses (art. L123-12). El vale de salida es la manera más sencilla de llegar a ese inventario sin sorpresas.',
      },
      {
        question: 'Vale de salida, albarán de entrega, hoja de inventario: ¿cuál es la diferencia?',
        answer:
          'El vale de salida se queda en tu empresa: sigue un artículo del almacén a una obra, a un taller o a un compañero. El albarán de entrega (bon de livraison) se va con la mercancía, y es el que firma el cliente al recibirla. La hoja de inventario (fiche d’inventaire) no anota ningún movimiento: compara, un día concreto, lo que hay en la estantería con lo que dice el archivo. Los tres existen como plantillas gratuitas en este sitio, y se complementan.',
      },
      {
        question: '¿Quién firma el vale de salida?',
        answer:
          'En la plantilla, tres personas: el solicitante, que reconoce haber recibido las cantidades entregadas; el almacenero, que las entregó; el responsable, que autorizó. En un equipo pequeño suelen bastar dos firmas, y el gerente hace de tercero. Lo importante es que quien entrega y quien recibe no sean la misma persona.',
      },
      {
        question: '¿Qué diferencia hay entre cantidad pedida y cantidad entregada?',
        answer:
          'La primera es lo que quería el solicitante, la segunda lo que el almacenero entregó de verdad. Difieren en cuanto el stock no alcanza o un envase obliga a redondear. La cantidad entregada es la que baja el stock; la diferencia entre las dos es el resto pendiente, que el Excel calcula y señala mientras no se sirva.',
      },
      {
        question: '¿Qué anotar cuando el material vuelve dañado?',
        answer:
          'En el vale de salida de material, el estado a la vuelta (A de dañado, HS de fuera de servicio, M de falta), una frase que describa el daño y lo que sigue: reparación, sustitución o desecho. Compara con el estado anotado a la salida y con las fotos: un desgaste debido al uso previsto no es un daño. Si quien lo tomó es un empleado, no escribas en el vale ninguna cantidad a su cargo: el Código de Trabajo francés prohíbe las sanciones económicas (art. L1331-2).',
      },
      {
        question: '¿Cómo funciona la versión Excel?',
        answer:
          'Cuatro hojas. «État du stock»: enumeras tus referencias con su stock inicial y su umbral de alerta. «Journal des sorties»: una línea por artículo entregado, y el resto del estado del stock se recalcula. «Bon de sortie»: escribes un n.º de vale y la página para imprimir se rellena desde el registro. «Matériel sorti» sigue lo que tiene que volver y cuenta los días de retraso. Las entradas de mercancía se escriben a mano en el estado del stock; para controlarlas, usa el albarán de recepción de la plantilla de hoja de inventario.',
      },
      {
        question: '¿Y cuando las salidas se multiplican?',
        answer:
          'Un talonario de vales y un Excel bastan mientras una sola persona lleve el almacén. En cuanto varias sirven a la vez, el stock se reparte entre un depósito y furgonetas, o el registro se rellena con dos días de retraso, el archivo deja de seguir el ritmo. Un programa de gestión de stock registra la salida en el momento en que se hace, a menudo escaneando un código de barras. El test de la página de la herramienta te dice cuál mirar.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando los vales se acumulan antes de anotarse, dos personas abren el archivo a la vez y el stock de la furgoneta no está escrito en ningún sitio, una herramienta que registra cada salida en el momento te devuelve horas. Descríbeme tu almacén y lo que sale de él: te respondo en 24 horas, y si un programa del mercado basta, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Comparar los programas de gestión de stock',
  },
}
