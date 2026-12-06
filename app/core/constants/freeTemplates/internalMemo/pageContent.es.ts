import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  ANNUAL_CLOSURE_SOURCE,
  INTERNAL_MEMO_TEMPLATE_DOCX_PATH,
  INTERNAL_MEMO_TEMPLATE_PDF_PATH,
  INTERNAL_MEMO_TEMPLATE_UPDATED_AT,
  INTERNAL_MEMO_TEMPLATE_XLSX_PATH,
  SAFETY_INSTRUCTIONS_SOURCE,
  WORK_RULES_FILING_REMOVED_SOURCE,
  WORK_RULES_MEMO_SOURCE,
  WORK_RULES_PROCEDURE_SOURCE,
} from '~/core/constants/freeTemplates/internalMemo/pageShared'
import { EMPLOYMENT_CONTRACT_CHANGE_SOURCE } from '~/core/constants/freeTemplates/jobDescription/pageShared'

export const INTERNAL_MEMO_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Comunicado interno: plantilla gratis (Word, Excel, PDF)',
    description:
      'Note de service (comunicado interno) para empleadores en Francia: plantilla francesa gratis en Word, PDF y Excel, con 3 ejemplos y un registro de notas.',
    inLanguage: 'es',
    schemaAbout:
      'Plantilla francesa de comunicado interno (note de service) y de nota informativa, con tres ejemplos redactados y un registro de notas',
  },
  breadcrumbLabel: 'Comunicado interno',
  shareImage: {
    titleLines: ['Comunicado interno', 'plantilla gratis'],
    highlight: 'Comunicado interno',
    subtitle: 'Comunicado interno en Word, PDF y Excel, con tres ejemplos redactados y el registro de notas',
    badge: 'Gratis, sin registro',
    icon: 'fileText',
    alt: 'Plantilla francesa de comunicado interno gratis: nota para rellenar y tres ejemplos en Word, PDF y Excel, descargada sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Comunicado interno',
    titleAfter: ': plantilla francesa gratis, Word, PDF y Excel (+ 3 ejemplos redactados)',
    reassurances: ['Nota para rellenar + 3 ejemplos', 'Registro y firmas calculados', 'Sin registro ni e-mail'],
    aboutTitle: 'Sobre la plantilla',
    description:
      'Un comunicado interno (note de service), escrito en francés para los empleadores en Francia, anuncia al personal lo que cambia o lo que se aplica: un cierre, un horario nuevo, una consigna de seguridad. Esta plantilla está escrita para el dueño de una pequeña empresa que quiere una nota clara, fechada y difundida, y saber en qué momento se convierte en una norma con trámites que seguir. La página 1 es la nota para rellenar, la página 2 da tres ejemplos redactados y el resumen de esos trámites; el Excel añade el registro de notas y una hoja de acuse de recibo.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. Antes de escribir los ejemplos, leí en el Code du travail numérique y en Service-Public lo que el derecho laboral francés dice de las notas de servicio, del reglamento interno y de su depósito en la secretaría del tribunal laboral, suprimido en mayo de 2026.',
    updatedAt: INTERNAL_MEMO_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para artesanos, comerciantes, empresas de servicios y asociaciones en Francia que tienen personal. Tres archivos en francés, sin formulario: el Word se modifica libremente, el PDF se imprime, el Excel lleva el registro de notas y cuenta las firmas.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: INTERNAL_MEMO_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: INTERNAL_MEMO_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, seguimiento calculado, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: INTERNAL_MEMO_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tu empresa y a tu convenio colectivo. Los ejemplos están escritos para una empresa ficticia y no fijan ninguna norma. No es un consejo jurídico: para un caso concreto, pregunta a un jurista.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title: 'Una nota para rellenar, tres ejemplos redactados y, en el Excel, el registro de notas',
    intro:
      'El PDF y el Word ocupan dos páginas A4: la nota en blanco en el anverso, los ejemplos y el resumen de los trámites en el reverso. El Excel recoge la nota en pantalla y añade dos hojas que el papel no sabe hacer: el registro de todas tus notas con su estado, y una hoja de acuse de recibo que cuenta las firmas.',
    documents: [
      {
        title: 'Comunicado interno para rellenar',
        format: 'Página 1 del PDF y del Word, hoja «Note de service» del Excel',
        items: [
          'Encabezado: empresa, centro o servicio, número y fecha de la nota, y dos casillas, «note de service» (comunicado interno) o «note d’information» (nota informativa)',
          'Emisor y cargo, destinatarios (todo el personal, un servicio, un centro o personas con nombre), copia, trabajadores temporales y contratistas externos afectados o no',
          'Asunto en una línea, y luego tres casillas para la naturaleza de la nota: informa, da una consigna puntual o de organización, o fija una norma general y permanente',
          'El texto, los documentos adjuntos y la persona a la que dirigir las preguntas',
          'Aplicación (desde cuándo, hasta cuándo, qué nota sustituye) y difusión: tablón de anuncios, entrega en mano contra firma, correo electrónico, intranet o lectura en una reunión, con la fecha',
          'Un recuadro para los trámites de una norma general y permanente, con la casilla «urgencia»; en el Excel, la fecha posible de entrada en vigor se calcula y un mensaje dice lo que falta',
        ],
      },
      {
        title: 'Tres ejemplos redactados y el resumen de los trámites',
        format: 'Página 2 del PDF y del Word',
        items: [
          'Cierre anual y fechas de vacaciones: tres semanas en agosto, la vuelta, el caso de quien no ha generado bastantes días, la fecha límite de las demás peticiones y la guardia',
          'Cambio de horario: un adelanto de media hora con la misma jornada, el horario colectivo corregido y expuesto, el caso del tiempo parcial',
          'Recordatorio de las consignas de seguridad: cinco consignas ya vigentes, entregadas contra firma y leídas en una reunión, trabajadores temporales incluidos',
          'Bajo cada ejemplo, una línea «Ce que dit la règle» (lo que dice la norma) con su fuente; los ejemplos están escritos para una empresa ficticia, «Entreprise Exemple»',
          'El resumen: cuándo una nota vale como reglamento interno, los trámites en orden, el caso de urgencia y lo que una nota no puede imponer',
        ],
      },
      {
        title: 'Registro de notas y acuse de recibo',
        format: 'Hojas «Registre des notes» y «Prise de connaissance» del Excel, sin equivalente en el PDF',
        items: [
          'Registro: una fila por nota con su número, su fecha, su asunto, sus destinatarios, su naturaleza, el medio y la fecha de difusión, su fecha de entrada en vigor y la nota que sustituye',
          'Un seguimiento calculado: próxima, vigente, terminada, sustituida en cuanto una nota más reciente la cita, o lo que falta (número duplicado, envío a la inspección de trabajo, mes de espera no respetado)',
          'Arriba del registro, el número de notas vigentes, próximas, sustituidas o terminadas, y por completar',
          'Acuse de recibo: tecleas el número de una nota, su asunto y su fecha se toman del registro; 40 filas para el nombre, el servicio, la fecha de entrega, la fecha de firma y la firma',
          'El número de personas de la lista, de firmas recogidas y de firmas que faltan se calcula, con la parte ya firmada',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'como-rellenar',
    eyebrow: 'Cómo rellenarla',
    title: 'Redactar un comunicado interno en cuatro pasos',
    intro:
      'El PDF se rellena a mano, el Word y el Excel en pantalla. Antes de escribir, hazte una sola pregunta: ¿esta nota informa, o impone una norma duradera? La respuesta decide los trámites.',
    steps: [
      {
        label: 'Paso 1',
        title: 'Una nota, un tema, un asunto claro',
        description:
          'Numera la nota (2027-03: el año, y luego el orden), féchala y escribe el asunto como un titular: «Cierre de la empresa del 2 al 20 de agosto». Marca «note d’information» cuando no pide nada, «note de service» cuando da una consigna. Dos temas son dos notas.',
      },
      {
        label: 'Paso 2',
        title: 'Decir qué cambia, para quién, desde cuándo',
        description:
          'El texto responde a cuatro preguntas: qué cambia o qué se aplica, a quién afecta (trabajadores temporales y contratistas externos incluidos o no), desde cuándo, y qué debe hacer cada uno. Frases cortas, una idea por párrafo, en francés: en Francia, un documento con obligaciones para el empleado se redacta en francés, y pueden acompañarlo traducciones.',
      },
      {
        label: 'Paso 3',
        title: 'Comprobar si la nota fija una norma duradera',
        description:
          'Una consigna puntual (cierre, horario, procedimiento) se difunde y se aplica. Una obligación general y permanente de salud, seguridad o disciplina sigue los trámites del reglamento interno (règlement intérieur): dictamen del CSE (comité de empresa) si lo hay, difusión, envío a la inspección de trabajo, entrada en vigor al menos un mes después. El recuadro de abajo de la página 1 sirve para anotar esas fechas.',
      },
      {
        label: 'Paso 4',
        title: 'Difundir, hacer firmar, guardar constancia',
        description:
          'Pon la nota donde el personal la vea, envíala por correo electrónico o entrégala contra firma, y anota la fecha. Inscríbela en el registro del Excel: te dice qué notas están vigentes y cuáles se han sustituido. Para una consigna de seguridad, la hoja de acuse de recibo guarda constancia de la entrega.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que exigen las normas francesas',
    title: 'Lo que el derecho laboral francés dice de un comunicado interno',
    intro:
      'Un comunicado interno es ante todo una herramienta de comunicación; se convierte en norma cuando impone una obligación duradera. Lo rodean seis normas francesas; resumen los textos leídos el día de la actualización y no sustituyen ni tu convenio colectivo ni el consejo de un jurista.',
    facts: [
      {
        contextLabel: 'Código de Trabajo francés, L1321-5',
        title: 'Una norma duradera vale como reglamento interno',
        text: 'Una nota con obligaciones generales y permanentes de salud y seguridad o de disciplina no es una simple información: si existe un reglamento interno (règlement intérieur), se convierte en una adición a él, y en todo caso sigue las mismas reglas. La única excepción es la urgencia: una obligación de salud o de seguridad puede entonces aplicarse en el acto, siempre que se comunique inmediatamente y a la vez al secretario del CSE (comité de empresa) y a la inspección de trabajo.',
        sourceName: WORK_RULES_MEMO_SOURCE.name,
        sourceUrl: WORK_RULES_MEMO_SOURCE.url,
      },
      {
        contextLabel: 'Trámites del reglamento interno',
        title: 'Dictamen del CSE, difusión, inspección y luego un mes',
        text: 'Estos trámites valen en todas las empresas, sea cual sea su plantilla. La nota se somete al dictamen del CSE si lo hay, se da a conocer al personal por cualquier medio (tablón de anuncios, intranet) y se envía en 2 ejemplares a la inspección de trabajo. Entra en vigor al menos un mes después de la difusión. Sin estos trámites, puede no ser oponible a los empleados, y en caso de litigio le toca al empleador probar que los cumplió.',
        sourceName: WORK_RULES_PROCEDURE_SOURCE.name,
        sourceUrl: WORK_RULES_PROCEDURE_SOURCE.url,
      },
      {
        contextLabel: 'Ley del 26 de mayo de 2026',
        title: 'Se acabó el depósito en el tribunal laboral',
        text: 'El reglamento interno, y por tanto sus adiciones, también debía depositarse en la secretaría del conseil de prud’hommes (tribunal laboral). La ley n.º 2026-403 del 26 de mayo de 2026 de simplificación de la vida económica (artículo 5) suprimió ese paso. Quedan el dictamen del CSE, la difusión al personal y el envío a la inspección de trabajo: una plantilla que aún habla de ese depósito es anterior.',
        sourceName: WORK_RULES_FILING_REMOVED_SOURCE.name,
        sourceUrl: WORK_RULES_FILING_REMOVED_SOURCE.url,
      },
      {
        contextLabel: 'Código de Trabajo francés, L4122-1',
        title: 'Las consignas de seguridad vienen del empleador',
        text: 'Cada empleado cuida de su salud y de su seguridad, y de las de las personas afectadas por sus actos, según su formación y siguiendo las instrucciones del empleador. Esas instrucciones precisan, cuando la naturaleza de los riesgos lo justifica, cómo usar los equipos de trabajo, los medios de protección y los productos peligrosos, y se adaptan a las tareas. Una nota de recordatorio las hace visibles; una consigna nueva, general y permanente pasa por los trámites del reglamento interno.',
        sourceName: SAFETY_INSTRUCTIONS_SOURCE.name,
        sourceUrl: SAFETY_INSTRUCTIONS_SOURCE.url,
      },
      {
        contextLabel: 'Cierre por vacaciones',
        title: 'Avisar al menos un mes antes del cierre',
        text: 'El empleador puede cerrar la empresa durante las vacaciones sin el acuerdo de los empleados, tras el dictamen del CSE si lo hay. Los avisa al menos un mes antes, por cualquier medio; sin ese plazo, el cierre no cuenta como vacaciones pagadas y hay que indemnizar los salarios perdidos. El cierre anual no pasa de 24 días laborables (jours ouvrables). El ejemplo de la página 2 lo anuncia con cinco meses de antelación.',
        sourceName: ANNUAL_CLOSURE_SOURCE.name,
        sourceUrl: ANNUAL_CLOSURE_SOURCE.url,
      },
      {
        contextLabel: 'Cambio de horario',
        title: 'Reorganizar el horario, sí; cambiar su naturaleza, no',
        text: 'Reorganizar el horario de trabajo es un simple cambio de las condiciones de trabajo: el empleado no puede negarse. Pasar de un horario fijo a uno variable, de un horario continuo a uno partido, o del día a la noche, afecta en cambio a un elemento esencial del contrato y requiere su acuerdo, como cualquier cambio de la jornada fijada en el contrato. Por eso el ejemplo de la página 2 adelanta el taller media hora, con la misma jornada.',
        sourceName: EMPLOYMENT_CONTRACT_CHANGE_SOURCE.name,
        sourceUrl: EMPLOYMENT_CONTRACT_CHANGE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Comunicado interno: tus preguntas',
    questions: [
      {
        question: '¿La plantilla de comunicado interno es de verdad gratis?',
        answer:
          'Sí. El Word, el PDF y el Excel se descargan sin registro ni dirección de e-mail, y puedes modificarlos, imprimirlos y reutilizarlos cuanto quieras. Única contrapartida: una línea «plantilla propuesta por Dibodev» en el pie de página, que puedes quitar.',
      },
      {
        question: 'Note de service, note d’information, note interne: ¿qué diferencia hay?',
        answer:
          'El uso las distingue: la note de service (comunicado interno) da una consigna o una organización que aplicar, la note d’information (nota informativa) da una noticia sin pedir nada, y note interne (nota interna) designa una u otra. El Código de Trabajo francés no se queda en el título: su artículo L1321-5 habla de «las notas de servicio o cualquier otro documento» con obligaciones generales y permanentes. Una nota informativa que impone una norma de seguridad duradera sigue por tanto los mismos trámites que un comunicado interno.',
      },
      {
        question: '¿Tienes un ejemplo de comunicado interno?',
        answer:
          'Tres, en la página 2 del PDF y del Word, escritos para una empresa ficticia: el cierre anual de la empresa en agosto, un cambio de horario en un taller y un recordatorio de las consignas de seguridad. Cada uno muestra el encabezado, el asunto, el texto, la fecha de aplicación y la firma, y una línea dice lo que exige la norma para ese tema. Sustituye las fechas, los horarios y los lugares por los tuyos.',
      },
      {
        question: '¿Un comunicado interno vale lo mismo que el reglamento interno?',
        answer:
          'Sí, cuando contiene obligaciones generales y permanentes de salud y seguridad o de disciplina: si existe un reglamento interno, se convierte en una adición a él. Sigue entonces sus trámites en todas las empresas, sea cual sea su plantilla: dictamen del CSE si lo hay, difusión, envío de 2 ejemplares a la inspección de trabajo, entrada en vigor al menos un mes después. El reglamento interno en sí solo es obligatorio a partir de 50 empleados, una plantilla alcanzada durante 12 meses consecutivos.',
      },
      {
        question: '¿Hay que hacer firmar un comunicado interno?',
        answer:
          'La firma de los empleados no forma parte de los trámites del reglamento interno, que piden el dictamen del CSE, la difusión y el envío a la inspección de trabajo. Pero en caso de litigio el empleador debe probar que cumplió esos trámites, incluida la difusión: una entrega contra firma guarda constancia. La hoja «Prise de connaissance» del Excel cuenta las firmas; firmar ahí quiere decir «he recibido esta nota y la he leído», no «estoy de acuerdo».',
      },
      {
        question: '¿Cómo redactar un comunicado interno sobre las vacaciones?',
        answer:
          'Da las fechas exactas del cierre y de la vuelta, di de qué vacaciones se descuentan esos días y qué pasa con quien no tiene bastantes, y luego la fecha límite de las demás peticiones. En Francia, un cierre por vacaciones se anuncia al menos un mes antes, por cualquier medio, tras el dictamen del CSE si lo hay. El periodo de vacaciones se da a conocer a los empleados al menos dos meses antes de que empiece, y a cada uno se le comunica su orden de salida un mes antes de irse. Para las peticiones de cada uno, usa la solicitud de vacaciones, otra plantilla gratuita del sitio.',
      },
      {
        question: '¿Cómo anunciar un cambio de horario por comunicado interno?',
        answer:
          'Di qué cambia, desde cuándo y para quién, y si la jornada sigue siendo la misma. Reorganizar el horario es un cambio de las condiciones de trabajo que el empleado no puede rechazar; pasar de fijo a variable, de continuo a partido o de día a noche requiere en cambio el acuerdo de cada empleado afectado. Cuando el equipo sigue un horario colectivo, el horario corregido se expone antes de aplicarse y se envía una copia a la inspección de trabajo: el planning semanal, otra plantilla gratuita del sitio, tiene un recuadro para eso.',
      },
      {
        question: '¿Cómo funciona la versión Excel?',
        answer:
          'Tres hojas. «Note de service»: rellenas la nota, y para una norma general y permanente la fecha posible de entrada en vigor se calcula, con un mensaje que dice lo que falta. «Registre des notes»: una fila por nota, y el seguimiento dice si está próxima, vigente, terminada o sustituida. «Prise de connaissance»: tecleas el número de una nota, haces la lista de personas, y el número de firmas se cuenta solo.',
      },
      {
        question: '¿Y cuando las notas se multiplican?',
        answer:
          'Unas pocas notas al año caben en el registro. Cuando sirven sobre todo para anunciar horarios, cierres y vacaciones, y cada cambio se copia en el planning y luego en las hojas de fichaje, el papel ya no da abasto. El test «¿Qué software de planificación y control horario?» te dice en seis preguntas cuál elegir, con los precios de los programas del mercado francés.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando cada cambio de horario o de vacaciones sale en una nota, se copia luego a mano en el planning y en las hojas de fichaje, y nadie sabe ya qué versión es la buena, una herramienta que publica el horario, lo hace firmar y lo enlaza con el fichaje te evita volver a teclearlo todo. Cuéntame tu organización: te respondo en 24 horas, y si basta con un programa del mercado, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Comparar los programas de planificación y control horario',
  },
}
