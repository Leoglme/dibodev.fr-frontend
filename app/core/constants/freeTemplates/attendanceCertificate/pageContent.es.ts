import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  ATTENDANCE_CERTIFICATE_TEMPLATE_DOCX_PATH,
  ATTENDANCE_CERTIFICATE_TEMPLATE_PDF_PATH,
  ATTENDANCE_CERTIFICATE_TEMPLATE_UPDATED_AT,
  ATTENDANCE_CERTIFICATE_TEMPLATE_XLSX_PATH,
  FALSE_CERTIFICATE_PENALTY_SOURCE,
  FUNDED_TRAINING_EVIDENCE_SOURCE,
  INTERNSHIP_CERTIFICATE_MODEL_SOURCE,
  INTERNSHIP_HOST_DUTIES_SOURCE,
  MANDATORY_TRAINING_WORKING_TIME_SOURCE,
} from '~/core/constants/freeTemplates/attendanceCertificate/pageShared'
import { NBSP } from '~/core/constants/typography'

export const ATTENDANCE_CERTIFICATE_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Certificado de asistencia: plantilla gratis Word, PDF, Excel',
    description:
      'Certificado de asistencia a una formación, reunión, evento o prácticas en Francia: plantilla gratis en francés, en Word, PDF y Excel, horas calculadas.',
    inLanguage: 'es',
    schemaAbout:
      'Plantilla francesa de certificado de asistencia a una formación, una reunión o un evento, con un certificado de fin de prácticas y un registro de certificados',
  },
  breadcrumbLabel: 'Certificado de asistencia',
  shareImage: {
    titleLines: ['Certificado de asistencia', 'plantilla gratis en francés'],
    highlight: 'Certificado de asistencia',
    subtitle: 'Certificado de asistencia y de prácticas en Word, PDF y Excel, con las horas calculadas',
    badge: 'Gratis, sin registro',
    icon: 'clipboard',
    alt: 'Plantilla gratuita de certificado de asistencia en francés: formación, reunión o prácticas en Word, PDF y Excel, para descargar sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Certificado de asistencia',
    titleAfter: `: plantilla gratis en francés, Word, PDF y Excel (+${NBSP}certificado de prácticas)`,
    reassurances: ['Asistencia + fin de prácticas', 'Horas y duración calculadas', 'Sin registro ni e-mail'],
    aboutTitle: 'Sobre la plantilla',
    description:
      'Un participante te pide una prueba de que asistió a tu formación, tu reunión o tu jornada: para su empresa, su expediente o sus horas. Esta plantilla (attestation de présence), en francés y basada en el derecho francés, está pensada para el organizador que la firma y que quiere certificar solo lo que puede probar: fechas, horas, asistencia completa o parcial. La página 1 es el certificado de asistencia, la página 2 el certificado de fin de prácticas que la entidad de acogida debe entregar; el Excel calcula las horas y lleva el registro de los certificados entregados.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. Antes de escribir esta plantilla, leí lo que dice Service-Public sobre el certificado y la duración de las prácticas, y lo que dice el Código de Trabajo francés sobre las formaciones financiadas y obligatorias.',
    updatedAt: ATTENDANCE_CERTIFICATE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para formadores, centros de formación, empresas que organizan una reunión, una jornada o un seminario, y las que acogen a un estudiante en prácticas en Francia. Tres archivos en francés, ningún formulario que rellenar: el Word se modifica libremente, el PDF se imprime, el Excel cuenta las horas.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: ATTENDANCE_CERTIFICATE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: ATTENDANCE_CERTIFICATE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 2 hojas, horas calculadas, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: ATTENDANCE_CERTIFICATE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tu actividad. Si un financiador paga tu formación, puede pedir su propio documento: compruébalo antes. Sigue el derecho francés y no es un asesoramiento jurídico: para un caso concreto, consulta a un jurista.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title: 'Un certificado de asistencia, un certificado de prácticas y, en el Excel, las horas calculadas',
    intro:
      'El PDF y el Word ocupan dos páginas A4: el certificado de asistencia en el anverso, el de prácticas y una nota en el reverso. El Excel hace las cuentas que el papel no hace: la duración de cada jornada, el total, el porcentaje de asistencia y el registro de todos los certificados entregados.',
    documents: [
      {
        title: 'Certificado de asistencia',
        format: 'Página 1 del PDF y del Word, hoja «Attestation» del Excel',
        items: [
          'Encabezado: organizador, número y fecha del certificado, referencia del convenio, presupuesto o expediente',
          'La acción: formación, reunión, evento, taller u otra, su título, quién la dirige, presencial o a distancia, el lugar y un recuadro para el programa',
          'El participante, su puesto, su empresa y su situación',
          'Una tabla de diez jornadas: mañana y tarde, de qué hora a qué hora, duración y una columna para retrasos, salidas anticipadas y ausencias',
          'El total de horas frente a las previstas, luego el texto del certificado con dos casillas, asistencia completa o parcial, y el documento que guarda el organizador',
          'La firma y el sello, y el recordatorio de lo que arriesga un certificado inexacto',
        ],
      },
      {
        title: 'Certificado de prácticas y nota',
        format: 'Página 2 del PDF y del Word',
        items: [
          'Los apartados del modelo de Service-Public: entidad de acogida, estudiante, formación seguida y centro, fechas de inicio y de fin',
          `La duración efectiva total, con la conversión: horas de presencia, días (7 horas = 1 día), meses (22${NBSP}días = 1 mes)`,
          'El importe total de la gratificación pagada, o «sans objet» (no procede)',
          'Un recuadro opcional para las tareas confiadas al estudiante',
          'Una nota en cuatro puntos: lo que prueba un certificado, las formaciones financiadas, las obligatorias y las prácticas',
        ],
      },
      {
        title: 'Horas calculadas y registro de certificados',
        format: 'Hojas «Attestation» y «Registre des attestations» del Excel',
        items: [
          'Escribes las horas de inicio y fin; la duración de cada jornada y el total se calculan, con el porcentaje de asistencia y un aviso si es parcial',
          'Abajo, las horas de presencia de un estudiante en prácticas se convierten en días y meses',
          'El registro guarda una línea por certificado entregado (participante, acción, fechas, horas previstas y asistidas, fecha de entrega, documento guardado)',
          'Arriba del registro: número de certificados, total de horas, asistencias parciales y certificados sin documento guardado',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'como-rellenar',
    eyebrow: 'Cómo rellenarla',
    title: 'Hacer un certificado de asistencia en cuatro pasos',
    intro:
      'El PDF se rellena a mano, el Word y el Excel en pantalla. Una regla sencilla guía todo lo demás: certifica solo lo que pueda probar un registro hecho durante la acción.',
    steps: [
      {
        label: 'Paso 1',
        title: 'Hacer firmar una hoja durante la acción',
        description:
          'El certificado se basa en un registro hecho en el momento: una hoja de firmas firmada por los participantes en cada sesión, o el registro de conexión de una sesión a distancia. Sin ella, certificas de memoria. La hoja de asistencia y la hoja de firmas de formación son otras dos plantillas gratuitas del sitio.',
      },
      {
        label: 'Paso 2',
        title: 'Anotar las horas reales',
        description:
          'Anota, día por día, la hora real de llegada y de salida, no la del programa. En el Excel, el total se calcula y se compara con las horas previstas; un retraso o una salida anticipada van en la columna «Observation».',
      },
      {
        label: 'Paso 3',
        title: 'Marcar completa o parcial y firmar',
        description:
          'Marca «sur toute la durée prévue» (asistencia completa) solo si el total lo dice. Indica el documento que guardas, firma con tu nombre y tu cargo y pon el sello. Un certificado por participante.',
      },
      {
        label: 'Paso 4',
        title: 'Entregar y guardar constancia',
        description:
          'Entrega el certificado al participante y anótalo en el registro del Excel, con la fecha de entrega y el documento guardado. Para un estudiante en prácticas, rellena la página 2 al final de las prácticas: la entidad de acogida debe entregárselo.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que exigen las normas francesas',
    title: 'Lo que dice la ley francesa del certificado de asistencia',
    intro:
      'Firmar un certificado compromete a quien lo firma, y las prácticas tienen sus propias normas. En Francia cuentan seis puntos; resumen las páginas oficiales leídas el día de la actualización y no sustituyen la opinión de un jurista.',
    facts: [
      {
        contextLabel: 'Código Penal francés, 441-7',
        title: 'Un certificado inexacto es un delito',
        text: 'El Código Penal francés castiga con un año de prisión y 15 000 € de multa redactar un certificado que recoja hechos materialmente inexactos. Service-Public lo recuerda en su formulario de declaración de testigo. Para un certificado de asistencia, eso significa: ninguna hora que nadie haya seguido, ninguna jornada completa por media jornada.',
        sourceName: FALSE_CERTIFICATE_PENALTY_SOURCE.name,
        sourceUrl: FALSE_CERTIFICATE_PENALTY_SOURCE.url,
      },
      {
        contextLabel: 'Fin de las prácticas',
        title: 'El certificado de prácticas es obligatorio',
        text: 'Al final de las prácticas, la entidad de acogida entrega al estudiante un certificado de prácticas. Indica la duración total de las prácticas y, si procede, el importe total de la gratificación pagada. El empleador también lleva al día la lista de convenios de prácticas e inscribe a los estudiantes en una parte aparte del registro único de personal.',
        sourceName: INTERNSHIP_HOST_DUTIES_SOURCE.name,
        sourceUrl: INTERNSHIP_HOST_DUTIES_SOURCE.url,
      },
      {
        contextLabel: 'Duración de las prácticas',
        title: `7 horas hacen un día, 22${NBSP}días hacen un mes`,
        text: `La duración de las prácticas se cuenta en presencia efectiva del estudiante en la entidad de acogida: 7 horas de presencia, seguidas o no, equivalen a un día, y 22${NBSP}días de presencia a un mes. El máximo de 6 meses se alcanza a las 924 horas de presencia efectiva en el año académico. El Excel hace la conversión.`,
        sourceName: INTERNSHIP_HOST_DUTIES_SOURCE.name,
        sourceUrl: INTERNSHIP_HOST_DUTIES_SOURCE.url,
      },
      {
        contextLabel: 'Modelo de Service-Public',
        title: 'Lo que contiene el certificado de prácticas',
        text: 'El modelo de certificado de prácticas de Service-Public pide la entidad de acogida y su firmante, el estudiante, la formación seguida y el centro, y luego las fechas de inicio y fin de las prácticas, su duración total en meses o semanas y el importe total de la gratificación. La página 2 de la plantilla sigue esos apartados y añade el detalle del cálculo.',
        sourceName: INTERNSHIP_CERTIFICATE_MODEL_SOURCE.name,
        sourceUrl: INTERNSHIP_CERTIFICATE_MODEL_SOURCE.url,
      },
      {
        contextLabel: 'Código de Trabajo francés, R6332-26',
        title: 'Una formación financiada tiene sus propios justificantes',
        text: 'Un operador de competencias (OPCO) comprueba que una acción que financia se ha realizado a partir de justificantes fijados por orden ministerial, y puede pedir otros. Si faltan, no se hace cargo del gasto. Un certificado de asistencia a tu manera no sustituye, por tanto, el documento que pide tu financiador: pregúntale cuál antes de la formación.',
        sourceName: FUNDED_TRAINING_EVIDENCE_SOURCE.name,
        sourceUrl: FUNDED_TRAINING_EVIDENCE_SOURCE.url,
      },
      {
        contextLabel: 'Código de Trabajo francés, L6321-2',
        title: 'Una formación obligatoria es tiempo de trabajo',
        text: 'Una formación que condiciona el ejercicio de una actividad o de una función, en aplicación de un convenio internacional o de una ley o un reglamento, es tiempo de trabajo efectivo, y la empresa mantiene el salario mientras dura. El certificado de asistencia guarda entonces constancia de las horas seguidas por el trabajador.',
        sourceName: MANDATORY_TRAINING_WORKING_TIME_SOURCE.name,
        sourceUrl: MANDATORY_TRAINING_WORKING_TIME_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Certificado de asistencia: tus preguntas',
    questions: [
      {
        question: '¿La plantilla de certificado de asistencia es realmente gratis?',
        answer:
          'Sí. El Word, el PDF y el Excel se descargan sin registro ni dirección de e-mail, y puedes modificarlos, imprimirlos y reutilizarlos tanto como quieras. Solo una contrapartida: una línea «modèle proposé par Dibodev» en el pie de página, que puedes quitar.',
      },
      {
        question: '¿Qué debe contener un certificado de asistencia?',
        answer:
          'Quién certifica (el organizador, el firmante y su cargo), quién asistió, a qué acción, en qué fechas y durante cuántas horas, si la asistencia fue completa o parcial, y luego la fecha, la firma y el sello. Añade una referencia (convenio, presupuesto, expediente) para vincular el documento a la acción. La página 1 de la plantilla sigue este orden.',
      },
      {
        question: '¿Quién firma el certificado de asistencia?',
        answer:
          'El organizador de la acción, o quien lo representa: el responsable del centro de formación, el formador, el presidente de la reunión. El firmante certifica un hecho que puede probar: el Código Penal francés castiga el certificado que recoge hechos materialmente inexactos. El participante firma la hoja de firmas durante la acción, no el certificado.',
      },
      {
        question: 'Certificado de asistencia y hoja de firmas: ¿qué diferencia hay?',
        answer:
          'La hoja de firmas la firman los participantes durante la acción: es el registro. El certificado lo redacta después el organizador, para una persona, a partir de ese registro: es la prueba que se entrega. Guarda los dos juntos. La hoja de firmas de formación es otra plantilla gratuita del sitio.',
      },
      {
        question: '¿Basta el certificado para una formación financiada por un OPCO o el CPF?',
        answer:
          'No necesariamente. El Código de Trabajo francés prevé que el operador de competencias controle las acciones que financia a partir de justificantes fijados por orden ministerial, y que pueda pedir otros. Cada financiador dice cuáles espera: pídele la lista y su modelo antes de la acción, y usa este certificado además, para el participante.',
      },
      {
        question: '¿Hay que entregar un certificado al final de las prácticas?',
        answer:
          'Sí, la entidad de acogida lo entrega al estudiante al final de las prácticas. Indica la duración total de las prácticas y, si procede, el importe total de la gratificación pagada. La página 2 de la plantilla sigue los apartados del modelo de Service-Public y añade la conversión de las horas de presencia en días y meses.',
      },
      {
        question: '¿Cómo se calcula la duración de unas prácticas en días y meses?',
        answer: `Se parte de las horas de presencia efectiva. 7 horas de presencia, seguidas o no, hacen un día, y 22${NBSP}días de presencia hacen un mes: 308 horas, por ejemplo, son 44${NBSP}días, es decir 2 meses. El límite de 6 meses se alcanza a las 924 horas en el año académico. El Excel hace el cálculo al pie de la primera hoja.`,
      },
      {
        question: '¿Cómo funciona la versión Excel?',
        answer:
          'Dos hojas. «Attestation»: escribes las horas de mañana y tarde de cada jornada, y la duración, el total y el porcentaje de asistencia se calculan, con la conversión en días y meses para unas prácticas. «Registre des attestations»: una línea por certificado entregado, y la parte de arriba cuenta los certificados, las horas, las asistencias parciales y los que no tienen documento guardado.',
      },
      {
        question: '¿Y cuando los certificados se cuentan por decenas?',
        answer:
          'Para una formación de vez en cuando, el registro basta. Cuando organizas sesiones cada semana, las hojas de firmas se copian a mano y cada financiador quiere sus documentos, un programa que recoge las firmas en línea y genera los certificados te ahorra tiempo. El test «¿Qué software para mi centro de formación?» te dice en seis preguntas cuál elegir.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando cada sesión se firma en papel, las horas se copian en el Excel y luego en cada certificado, y un financiador pide sus propios documentos, una herramienta que recoge las firmas en línea y genera los certificados con un clic te evita volver a teclearlo todo. Cuéntame tu actividad: te respondo en 24 horas, y si basta con un programa del mercado, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Comparar los programas para centros de formación',
  },
}
