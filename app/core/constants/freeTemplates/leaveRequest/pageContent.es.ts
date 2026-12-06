import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  DEPARTURE_ORDER_SOURCE,
  FAMILY_EVENT_LEAVE_SOURCE,
  LEAVE_PERIOD_SOURCE,
  LEAVE_REFUSAL_SOURCE,
  LEAVE_REQUEST_TEMPLATE_DOCX_PATH,
  LEAVE_REQUEST_TEMPLATE_PDF_PATH,
  LEAVE_REQUEST_TEMPLATE_UPDATED_AT,
  LEAVE_REQUEST_TEMPLATE_XLSX_PATH,
  PUBLIC_HOLIDAY_DURING_LEAVE_SOURCE,
  UNPAID_LEAVE_SOURCE,
} from '~/core/constants/freeTemplates/leaveRequest/pageShared'

export const LEAVE_REQUEST_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Solicitud de vacaciones: plantilla gratis (Word, PDF, Excel)',
    description:
      'Solicitud de vacaciones o ausencia en Word y PDF, carta de permiso sin sueldo y respuesta, planificador Excel con saldos: plantilla francesa gratis.',
    inLanguage: 'es',
    schemaAbout:
      'Plantilla francesa de solicitud de vacaciones o de ausencia, de carta de permiso sin sueldo y de planificador de vacaciones',
  },
  breadcrumbLabel: 'Solicitud de vacaciones',
  shareImage: {
    titleLines: ['Solicitud de vacaciones', 'plantilla gratis'],
    highlight: 'Solicitud de vacaciones',
    subtitle:
      'Formulario de solicitud y cartas de permiso sin sueldo en Word y PDF, planificador y saldos de vacaciones en Excel',
    badge: 'Gratis, sin registro',
    icon: 'fileText',
    alt: 'Plantilla francesa de solicitud de vacaciones gratis: formulario de solicitud y cartas de permiso sin sueldo en Word y PDF, planificador de vacaciones en Excel, descargada sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Solicitud de vacaciones',
    titleAfter:
      ': plantilla francesa gratis, Word, PDF y Excel (+ carta de permiso sin sueldo y planificador de vacaciones)',
    reassurances: [
      'Vacaciones, RTT, permiso sin sueldo, motivos familiares',
      'Planificador de vacaciones del equipo en el Excel',
      'Sin registro ni e-mail',
    ],
    aboutTitle: 'Sobre la plantilla',
    description:
      'Un formulario de una página, escrito en francés para las empresas en Francia, para cualquier ausencia prevista (demande de congé): vacaciones pagadas, días de RTT, permiso sin sueldo, motivo familiar u otra. El empleado rellena la parte de arriba y firma, el empleador responde en el recuadro de abajo, y cada uno guarda un ejemplar. En la página 2, la carta de solicitud de permiso sin sueldo (congé sans solde) y la respuesta del empleador. El Excel lleva el planificador de vacaciones del equipo, el saldo de cada empleado y el registro de solicitudes: los días y los saldos se calculan solos.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. Leí el Código de Trabajo francés sobre las vacaciones pagadas y los permisos por motivos familiares, y luego las fichas de Service-Public y del Code du travail numérique sobre la denegación, el permiso sin sueldo y los días festivos, para que el formulario siga esas reglas.',
    updatedAt: LEAVE_REQUEST_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para los empleados que piden vacaciones en Francia, y para los gerentes, responsables y equipos de RR. HH. que les responden. Tres archivos en francés, sin registro: el PDF se imprime, el Word lleva tu membrete, el Excel cuenta los días, los saldos y las ausencias del equipo.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: LEAVE_REQUEST_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: LEAVE_REQUEST_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, días y saldos calculados, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: LEAVE_REQUEST_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tu convenio colectivo y a los acuerdos de tu empresa. No es un consejo jurídico: en caso de duda o de litigio, consulta a un jurista.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title: 'Un formulario de solicitud, dos cartas de permiso sin sueldo y un planificador de vacaciones',
    intro:
      'El PDF y el Word ocupan dos páginas A4: la solicitud de vacaciones o de ausencia con la decisión del empleador, y luego las dos cartas del permiso sin sueldo y un recordatorio de las normas. El Excel lo convierte en una herramienta de equipo: planificador de vacaciones, saldo por empleado y registro de solicitudes.',
    documents: [
      {
        title: 'Solicitud de vacaciones o de ausencia',
        format: 'Página 1 del PDF y del Word',
        items: [
          'Empresa, número de solicitud, fecha de recepción; empleado, puesto o servicio, persona a la que va dirigida la solicitud, sustituto durante la ausencia',
          'Tipo en una casilla: vacaciones pagadas (congés payés), días de RTT, permiso sin sueldo, motivo familiar (boda o PACS, nacimiento o adopción, fallecimiento, otro) u otra ausencia, con las duraciones mínimas del artículo L3142-4 del Código de Trabajo francés',
          'Fechas: primer y último día de ausencia, desde la mañana o desde mediodía, todo el día o hasta mediodía, vuelta al trabajo, número de días en jours ouvrables (de lunes a sábado) o en jours ouvrés (de lunes a viernes)',
          'Saldo antes de la solicitud, días pedidos y saldo después, para las vacaciones pagadas, los días de RTT u otro contador',
          'Observaciones (asuntos que traspasar), casilla «justificante adjunto», firma del empleado y acuse de recibo',
          'Decisión del empleador: concedido, denegado o aplazado a otras fechas, motivo, fecha y forma de la respuesta, firma',
        ],
      },
      {
        title: 'Cartas de permiso sin sueldo y recordatorio de las normas',
        format: 'Página 2 del PDF y del Word',
        items: [
          'Carta de solicitud de permiso sin sueldo (congé sans solde), del empleado al empleador: fechas, vuelta, prórroga opcional, traspaso de asuntos, sin motivo que dar',
          'Respuesta del empleador para marcar: aceptación (contrato suspendido sin romperse, vuelta al mismo puesto o a uno similar), denegación u otro periodo propuesto',
          'Recuadro de seguimiento: solicitud entregada el, respuesta dada el, vuelta prevista el',
          'Recordatorio de las normas leídas el 6 de diciembre de 2026: periodo de disfrute, orden de salidas, cambio de fechas ya fijadas, lo que decide el convenio colectivo',
        ],
      },
      {
        title: 'Planificador de vacaciones, saldo y registro de solicitudes',
        format: 'Excel, 3 hojas, sin equivalente en el PDF',
        items: [
          '«Planning des congés»: 20 empleados en filas, 12 meses en columnas desde el mes elegido en una casilla amarilla, los días concedidos y los días pendientes de cada uno, el total del mes y el número de empleados ausentes',
          'Festivos de los dos años del periodo calculados solos, Pascua, Ascensión y lunes de Pentecostés incluidos, con «Oui» o «Non» según si cierras ese día, y los dos días propios de Alsacia-Mosela',
          '«Compteur»: meses de trabajo efectivo, vacaciones pagadas adquiridas (2,5 jours ouvrables al mes, 30 como máximo, ajustables), arrastre, días de más, días concedidos, saldo, saldo si se concede todo lo pendiente y días de RTT',
          '«Journal des demandes»: 100 solicitudes con fecha, empleado, tipo, desde, hasta, media jornada, días calculados, decisión, fecha de respuesta, y un control que avisa de un solapamiento, de más de 24 jours ouvrables seguidos, de un saldo insuficiente o de fechas fuera de los 12 meses del planificador',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'rellenar',
    eyebrow: 'Cómo rellenarla',
    title: 'Una solicitud de vacaciones en cuatro pasos',
    intro:
      'El formulario pasa del empleado a su responsable y a la persona que lleva el saldo, y vuelve firmado. En el Excel, solo escribes en las casillas blancas y amarillas: los días, los saldos y el planificador se actualizan solos.',
    steps: [
      {
        label: 'Paso 1',
        title: 'El empleado rellena la parte de arriba y firma',
        description:
          'Nombre, puesto, la persona a la que va dirigida la solicitud y quién te sustituye; una sola casilla de tipo por solicitud, y luego el primer y el último día de ausencia, la media jornada si la hay y la fecha de vuelta. Cuenta los días en jours ouvrables o en jours ouvrés, como tu empresa. Pon la fecha y firma.',
      },
      {
        label: 'Paso 2',
        title: 'El responsable acusa recibo y comprueba el saldo',
        description:
          'Quien recibe la solicitud pone la fecha y su visto: es un acuse de recibo, todavía no la respuesta. Con la persona que lleva el contador, rellena el saldo antes y después de la solicitud, para las vacaciones pagadas, los días de RTT u otro contador. La hoja «Compteur» del Excel da esas cifras para cada empleado.',
      },
      {
        label: 'Paso 3',
        title: 'El empleador responde por escrito, antes de la salida',
        description:
          'Marca concedido, denegado o aplazado, con las nuevas fechas propuestas y el motivo de una denegación o de un aplazamiento, y luego la fecha y la forma de la respuesta (en mano, por e-mail, por correo). Firma, entrega un ejemplar al empleado y guarda el otro. Para un permiso sin sueldo, usa mejor las dos cartas de la página 2.',
      },
      {
        label: 'Paso 4',
        title: 'El registro y el planificador del equipo se actualizan',
        description:
          'Anota cada solicitud en una línea del registro del Excel: empleado, tipo, fechas, media jornada, decisión. Los días se cuentan sin los domingos o los fines de semana, ni los festivos que no se trabajan en tu empresa; una solicitud marcada «Accordé» (concedido) rellena el planificador mes a mes y el saldo del empleado, y una columna avisa de un solapamiento o de un saldo insuficiente.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que exigen las normas francesas',
    title: 'Periodo, orden de salidas, denegación: las normas francesas de una solicitud de vacaciones',
    intro:
      'Seis reglas que pesan sobre una solicitud de vacaciones en Francia: cuándo pedirlas, quién fija el orden de salidas, cuándo puede negarse el empleador, cómo contar los días. Las leí el 6 de diciembre de 2026 en fuentes oficiales francesas. Tu convenio colectivo o un acuerdo de empresa puede fijar otras reglas o mejorarlas, y esta plantilla no es un consejo jurídico.',
    facts: [
      {
        contextLabel: 'Código de Trabajo francés, L3141-13 y D3141-5',
        title: 'Un periodo de disfrute anunciado con dos meses de antelación',
        text: 'Las vacaciones pagadas se disfrutan en un periodo que incluye siempre el del 1 de mayo al 31 de octubre. Lo fija un acuerdo de empresa o, en su defecto, de sector; sin acuerdo, lo fija el empleador, tras consultar al comité social y económico (CSE) si lo hay. Los empleados lo conocen al menos dos meses antes de que empiece: las fechas de una solicitud de vacaciones pagadas se sitúan dentro de ese periodo.',
        sourceName: LEAVE_PERIOD_SOURCE.name,
        sourceUrl: LEAVE_PERIOD_SOURCE.url,
      },
      {
        contextLabel: 'Código de Trabajo francés, L3141-16 y D3141-6',
        title: 'El orden de salidas, conocido un mes antes',
        text: 'Si ningún acuerdo colectivo lo decide, el empleador fija el orden de salidas teniendo en cuenta la situación familiar, la antigüedad en la empresa y la actividad con uno o varios otros empleadores. Cada empleado lo recibe, por cualquier medio, un mes antes de su salida. Después, salvo circunstancias excepcionales, el empleador ya no puede cambiar el orden ni las fechas de salida a menos de un mes de la fecha prevista; un acuerdo colectivo puede fijar otros plazos.',
        sourceName: DEPARTURE_ORDER_SOURCE.name,
        sourceUrl: DEPARTURE_ORDER_SOURCE.url,
      },
      {
        contextLabel: 'Denegación del empleador',
        title: 'Puede negarse, si la negativa no es abusiva',
        text: 'El empleador puede denegar las fechas pedidas, pero su negativa no debe ser abusiva: la continuidad del servicio, un periodo de mucha actividad en la empresa o circunstancias excepcionales pueden justificarla, respetando el convenio colectivo. Las vacaciones se toman entonces en otra fecha. Un permiso por motivo familiar, como una boda, un nacimiento o un fallecimiento, no se puede denegar. De ahí las casillas «refusé» (denegado) y «reporté» (aplazado), con un motivo y otras fechas.',
        sourceName: LEAVE_REFUSAL_SOURCE.name,
        sourceUrl: LEAVE_REFUSAL_SOURCE.url,
      },
      {
        contextLabel: 'Permiso sin sueldo',
        title: 'No lo prevé la ley: decide el acuerdo del empleador',
        text: 'El permiso sin sueldo (congé sans solde) no está previsto en la ley francesa. Si tu convenio colectivo lo organiza, el empleador sigue sus reglas; si no, hace falta su acuerdo, y puede negarse sin justificarlo. Durante el permiso, el contrato de trabajo queda suspendido sin romperse, no se cobra salario y el empleado no puede ejercer una actividad que compita con la de su empleador. Al terminar, recupera su puesto o uno similar, con una remuneración al menos equivalente.',
        sourceName: UNPAID_LEAVE_SOURCE.name,
        sourceUrl: UNPAID_LEAVE_SOURCE.url,
      },
      {
        contextLabel: 'Jours ouvrables o jours ouvrés',
        title: 'Un festivo no trabajado no se descuenta de las vacaciones',
        text: 'Una semana tiene 6 jours ouvrables, en general de lunes a sábado, o 5 jours ouvrés, en general de lunes a viernes. Las vacaciones pueden contarse en jours ouvrés si los derechos son al menos iguales a los calculados en jours ouvrables. Un festivo que normalmente no se trabaja en la empresa y cae durante las vacaciones pagadas no se descuenta; si normalmente se trabaja, sí se descuenta. En el Excel, una columna junto a cada festivo indica si tu empresa cierra ese día.',
        sourceName: PUBLIC_HOLIDAY_DURING_LEAVE_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAY_DURING_LEAVE_SOURCE.url,
      },
      {
        contextLabel: 'Código de Trabajo francés, L3142-4',
        title: 'Motivos familiares: duraciones mínimas en jours ouvrables',
        text: 'Un acuerdo colectivo fija la duración de estos permisos, sin bajar de los mínimos del Código: 4 días por tu boda o un PACS, 1 día por la boda de un hijo, 3 días por un nacimiento o la llegada de un niño en acogida con vistas a su adopción, 3 días por el fallecimiento del cónyuge, de la pareja de PACS, de la pareja de hecho, de un progenitor, de un suegro o una suegra, de un hermano o una hermana. Por el fallecimiento de un hijo, 12 días, o 14 si tenía menos de 25 años o si era a su vez padre o madre; por el anuncio de una discapacidad, de una enfermedad crónica que requiere aprendizaje terapéutico o de un cáncer en un hijo, 10 días. Son jours ouvrables.',
        sourceName: FAMILY_EVENT_LEAVE_SOURCE.name,
        sourceUrl: FAMILY_EVENT_LEAVE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Solicitud de vacaciones: tus preguntas',
    questions: [
      {
        question: '¿La plantilla de solicitud de vacaciones es realmente gratuita?',
        answer:
          'Sí. El Word, el PDF y el Excel se descargan sin registro ni dirección de e-mail, y puedes modificarlos, imprimirlos y reutilizarlos tanto como quieras. Única contrapartida: una línea «plantilla propuesta por Dibodev» al pie de página, que puedes quitar.',
      },
      {
        question: 'Solicitud de vacaciones o de ausencia: ¿qué formulario?',
        answer:
          'El mismo. La página 1 cubre cualquier ausencia prevista: vacaciones pagadas, es decir, las vacaciones anuales, días de RTT, permiso sin sueldo, motivo familiar u otra ausencia, como una recuperación de horas. Para las vacaciones pagadas, no encontré ningún texto francés que imponga una forma: Service-Public solo dice que el empleado informa al empleador de las fechas que desea tomar. El formulario firmado por las dos partes deja constancia de las fechas pedidas y de la respuesta. Haz una solicitud por periodo de ausencia, con un solo tipo marcado.',
      },
      {
        question: '¿Cómo redactar una carta de solicitud de permiso sin sueldo?',
        answer:
          'Indica las fechas de inicio y de fin, la fecha de vuelta y, si quieres, la posibilidad de prorrogarlo: son los puntos que Service-Public aconseja poner por escrito, junto con las condiciones de la vuelta. No tienes que dar ningún motivo, y no hay plazo de preaviso, salvo que tu convenio colectivo organice este permiso. Entrega la carta en mano contra firma o envíala por correo, y guarda una copia: el escrito servirá de prueba. La página 2 de la plantilla trae esta carta, en francés, y la respuesta del empleador para marcar: aceptación, denegación u otro periodo.',
      },
      {
        question: '¿Con cuánta antelación hay que pedir las vacaciones?',
        answer:
          'No encontré ningún plazo legal en Francia para la solicitud en sí, ni para la respuesta del empleador: mira tu convenio colectivo, los acuerdos de tu empresa o la nota interna que abre el periodo. Hay dos referencias: el periodo de disfrute se conoce al menos dos meses antes de que empiece, y el orden de salidas se comunica a cada empleado un mes antes de su salida. Pedirlas pronto deja al empleador tiempo para responder antes de esas fechas.',
      },
      {
        question: '¿Y si el empleador no responde?',
        answer:
          'Según el Code du travail numérique, la web oficial francesa del derecho laboral, si el empleador conocía las fechas pedidas y no formuló ninguna negativa, el empleado que se va de vacaciones no comete ninguna falta, y su ausencia no es un abandono del puesto. Aun así, es mejor una respuesta por escrito: el recuadro «Décision de l’employeur» y el acuse de recibo de la página 1 sirven para eso. Guarda una copia fechada de tu solicitud.',
      },
      {
        question: '¿Cuántos días de vacaciones pagadas hay al año en Francia?',
        answer:
          'Cada mes de trabajo efectivo da 2,5 jours ouvrables, es decir, 30 jours ouvrables, 5 semanas, por un año completo, y un resultado con decimales se redondea al número entero superior. El periodo de referencia va del 1 de junio al 31 de mayo, salvo otras fechas fijadas por acuerdo, y las vacaciones se pueden disfrutar desde la contratación, respetando el periodo de disfrute y el orden de salidas. Durante una baja por enfermedad no profesional, el empleado también adquiere vacaciones, con un límite de 2 jours ouvrables al mes, 24 al año. La hoja «Compteur» del Excel hace este cálculo, con los ajustes en casillas amarillas.',
      },
      {
        question: '¿Se pueden tomar las vacaciones en varias veces?',
        answer:
          'Sí, con límites. No se pueden tomar más de 24 jours ouvrables seguidos, salvo excepciones individuales previstas por el Código de Trabajo francés (artículo L3141-17), y unas vacaciones de al menos 12 jours ouvrables se toman de forma continua entre el 1 de mayo y el 31 de octubre. Más allá de 12 días, las vacaciones principales pueden fraccionarse con el acuerdo del empleado, que no hace falta cuando el establecimiento cierra. Según Service-Public, los días de las vacaciones principales tomados fuera de ese periodo dan 1 día más por 3 a 5 días, y 2 por 6 días o más. El registro del Excel avisa de una solicitud de más de 24 jours ouvrables.',
      },
      {
        question: '¿Cómo funciona la versión Excel?',
        answer:
          'Tres hojas enlazadas. En «Planning des congés», eliges el primer mes en una casilla amarilla, si cuentas en jours ouvrables o en jours ouvrés y los festivos que no se trabajan en tu empresa, y luego escribes los nombres: pasan al contador y a la lista desplegable del registro. En «Journal des demandes», una línea por solicitud: los días se calculan, y una solicitud marcada «Accordé» (concedido) rellena el planificador y el contador. «Compteur» da los derechos, los días concedidos y el saldo de cada uno, con un aviso si el saldo queda en negativo. Las líneas «Exemple» muestran el cálculo: bórralas.',
      },
      {
        question: '¿Y para todo un equipo?',
        answer:
          'Para unos pocos empleados, el formulario y el Excel bastan. Más allá, volver a escribir cada solicitud, comprobar los solapamientos y mantener los saldos al día lleva tiempo, sobre todo cuando las vacaciones también tienen que aparecer en el planning semanal y en las hojas de fichaje. El test «¿Qué software de planificación y control horario?» parte de tu equipo y de tus horarios para decirte qué tipo de programa elegir, vacaciones incluidas, y cuánto prever.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando las solicitudes llegan por e-mail, por SMS y en papel, cada aprobación se copia en el planificador y luego en el contador, y ya nadie sabe qué saldo es el bueno, una herramienta donde el empleado pide, el responsable aprueba y el planificador se actualiza solo te evita volver a escribirlo todo. Descríbeme tu organización: te respondo en 24 horas, y si un programa del mercado basta, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Comparar el software de planificación y control horario',
  },
}
