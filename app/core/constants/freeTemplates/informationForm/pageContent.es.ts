import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  APPLICANT_INFORMATION_SOURCE,
  IMAGE_RIGHTS_SOURCE,
  INFORMATION_FORM_TEMPLATE_DOCX_PATH,
  INFORMATION_FORM_TEMPLATE_PDF_PATH,
  INFORMATION_FORM_TEMPLATE_UPDATED_AT,
  INFORMATION_FORM_TEMPLATE_XLSX_PATH,
  PEOPLE_INFORMATION_SOURCE,
  PRE_HIRING_DECLARATION_SOURCE,
  RECRUITMENT_DATA_SOURCE,
  STAFF_MANAGEMENT_DATA_SOURCE,
} from '~/core/constants/freeTemplates/informationForm/pageShared'

export const INFORMATION_FORM_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Ficha de datos (Francia): plantilla gratis PDF, Word, Excel',
    description:
      'Ficha de datos francesa gratis en PDF, Word y Excel: empleado nuevo, cliente, socio o alumno en Francia. Documentos a entregar, autorizaciones, aviso RGPD.',
    inLanguage: 'es',
    schemaAbout: 'Plantilla francesa de ficha de datos para un empleado nuevo y para un cliente, un socio o un alumno',
  },
  breadcrumbLabel: 'Ficha de datos',
  shareImage: {
    titleLines: ['Ficha de datos', 'plantilla gratis'],
    highlight: 'Ficha de datos',
    subtitle: 'Empleado nuevo, cliente, socio o alumno, en PDF, Word y Excel, con el seguimiento de los documentos',
    badge: 'Gratis, sin registro',
    icon: 'fileText',
    alt: 'Plantilla francesa de ficha de datos gratis: ficha del empleado nuevo y ficha de un cliente, un socio o un alumno en PDF, Word y Excel, descargada sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Ficha de datos',
    titleAfter: ': plantilla francesa gratis, PDF, Word y Excel (empleado, cliente, socio, alumno)',
    reassurances: [
      'Empleado nuevo, cliente, socio o alumno',
      'Nada que la CNIL considere excesivo',
      'Sin registro ni e-mail',
    ],
    aboutTitle: 'Sobre la plantilla',
    description:
      'Una ficha de datos (fiche de renseignements en francés) reúne en una página lo que necesitas saber de una persona para trabajar con ella: quién es, cómo localizarla, a quién avisar en caso de urgencia, qué autoriza. La plantilla, escrita en francés para las empresas y organizaciones en Francia, contiene dos. La primera se entrega a un empleado una vez decidida la contratación, y reúne lo que piden la declaración previa a la contratación y la nómina. La segunda sirve para un cliente, un socio o un alumno, menor o no. Cada una tiene su recuadro de información sobre los datos, y ninguna pide lo que no sirve para nada.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. Leí el artículo del Código de Trabajo francés sobre las preguntas hechas a un candidato, la ficha de Service-Public sobre la declaración previa a la contratación y las páginas de la CNIL, la autoridad francesa de protección de datos, sobre la selección y la gestión del personal, para que cada apartado tenga su razón de ser.',
    updatedAt: INFORMATION_FORM_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para los artesanos, los comerciantes y las pequeñas empresas en Francia que contratan, y para las asociaciones, los clubes, las escuelas y los centros de formación que inscriben a gente cada septiembre. Tres archivos en francés, sin formulario: el PDF se imprime, el Word se modifica apartado por apartado, el Excel sigue las fichas recibidas y los documentos que faltan.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: INFORMATION_FORM_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: INFORMATION_FORM_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, documentos pendientes contados, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: INFORMATION_FORM_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, hecha a partir de los textos y de las páginas oficiales franceses leídos el día de su actualización. No es asesoramiento jurídico: para un caso concreto, pregunta a un jurista o a tu gestor de nóminas.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title: 'La ficha del empleado, la ficha del cliente, del socio o del alumno, y el seguimiento de los documentos',
    intro:
      'El PDF y el Word ocupan dos páginas A4: una ficha por página, que se imprimen por separado según la necesidad. El Excel no repite el formulario: lleva la lista de las fichas recibidas y dice, persona por persona, qué documento queda por pedir.',
    documents: [
      {
        title: 'Ficha de datos del empleado',
        format: 'Página 1 del PDF y del Word',
        items: [
          'Cabecera de la empresa, puesto y fecha de entrada',
          'Identidad: apellido de nacimiento y apellido de uso, nombres, sexo, fecha y lugar de nacimiento, nacionalidad, número de la seguridad social francesa en 15 casillas, con una casilla «todavía sin número»',
          'Para un empleado extranjero, el tipo, el número y la fecha de fin del permiso que le autoriza a trabajar',
          'Dirección, teléfono, e-mail personal, y una o dos personas a quienes avisar en caso de urgencia, apartado marcado como opcional',
          'Para la nómina y el puesto, IBAN, BIC y titular de la cuenta, permiso de conducir y título o habilitación solo si el puesto los exige',
          'Documentos a entregar, con una casilla «recibido» y una fecha: documento de identidad o permiso de trabajo, certificado de derechos o Carte Vitale, datos bancarios, título, permiso de conducir',
          'Recuadro «Vos données» (tus datos) ya redactado (para qué sirven los datos, quién accede, cuánto tiempo, a quién dirigirse), firma del empleado y acuse de recibo de la empresa',
        ],
      },
      {
        title: 'Ficha de datos de un cliente, un socio o un alumno',
        format: 'Página 2 del PDF y del Word',
        items: [
          'Organización, año o temporada, y cuatro casillas para decir de quién se trata: cliente, socio, alumno u otro',
          'Apellido, nombre, fecha de nacimiento si la actividad lo exige, dirección, teléfono, e-mail, actividad o curso, grupo u horario',
          'Si la persona es menor, dos líneas para sus responsables legales: nombre, calidad, teléfono, e-mail',
          'Tres personas a quienes avisar en caso de urgencia, con la casilla que dice, para un niño, si pueden venir a recogerlo',
          'Cinco autorizaciones para marcar con sí o no: información práctica por e-mail o SMS, boletín, foto o vídeo con su objetivo, su soporte y su fecha de fin, salida solo de un menor, y una línea libre',
          'Recuadro «Vos données» para completar (quién guarda la ficha, para qué, quién la lee, hasta cuándo), firma de la persona o de su responsable legal',
        ],
      },
      {
        title: 'Lista de personas, ficha para imprimir y documentos pendientes',
        format: 'Las tres hojas del Excel, sin equivalente en el PDF',
        items: [
          '«Liste des personnes»: una fila por ficha recibida (60 filas), tipo de persona, datos de contacto, persona a quien avisar, fecha de la ficha, y para cada documento Oui, Non o Sans objet (sí, no, no procede)',
          'Para cada fila, el número de documentos por pedir, cuáles, y el estado del expediente, completo o no',
          'Una fecha «conservar hasta» por ficha: una vez pasada, la fila te dice que la destruyas o la archives',
          '«Fiche à imprimer»: escribes un número de la lista, la ficha recoge lo que ya tienes y muestra, documento por documento, «recibido» o «por entregar»',
          '«Pièces manquantes»: los expedientes completos e incompletos por tipo de persona, la cuenta por documento, y la lista de personas a quienes reclamar con su teléfono y lo que les falta',
          'Ninguna columna para el número de la seguridad social, el IBAN o la salud, que se quedan en la ficha en papel o en el programa de nóminas',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'rellenar',
    eyebrow: 'Cómo rellenarla',
    title: 'Usar la ficha de datos en cuatro pasos',
    intro:
      'La ficha la rellena la propia persona, a mano en el PDF o en pantalla en el Word. Tu parte del trabajo se resume en cuatro gestos, antes y después.',
    steps: [
      {
        label: 'Paso 1',
        title: 'Antes de imprimirla, quita lo que no te sirve',
        description:
          'Abre el Word y borra los apartados que no vas a usar: el permiso de conducir si nadie conduce, la fecha de nacimiento si tu actividad no tiene límite de edad, las líneas de los responsables legales si solo recibes a adultos. Un apartado que nunca leerás es un dato de más.',
      },
      {
        label: 'Paso 2',
        title: 'Completa el recuadro «Vos données» de una vez por todas',
        description:
          'En la ficha del empleado, escribe el nombre de tu gestoría de nóminas y la persona a quien dirigirse. En la otra, escribe quién guarda la ficha, para qué sirve, quién la lee y hasta qué fecha la conservas, el final de la temporada o del curso escolar, por ejemplo. Ese recuadro es lo que la persona lee antes de firmar.',
      },
      {
        label: 'Paso 3',
        title: 'Entrega la ficha en el momento adecuado',
        description:
          'Al empleado, una vez decidida la contratación y con tiempo para hacer la declaración previa antes de su primer día; nunca a un candidato. A un cliente, un socio o un padre, el día de la inscripción. Haz que la fechen y la firmen, marca los documentos recibidos y da una copia si te la piden.',
      },
      {
        label: 'Paso 4',
        title: 'Pasa la ficha a la lista y luego guárdala',
        description:
          'En el Excel, una fila por ficha: nombre, teléfono, persona a quien avisar, y Oui, Non o Sans objet para cada documento. La hoja «Pièces manquantes» te da enseguida la lista de personas a quienes reclamar. La ficha en papel va a un archivador cerrado con llave, o a una carpeta que solo abren las personas que la necesitan.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que exigen las normas francesas',
    title: 'Qué se puede pedir en Francia, y en qué momento',
    intro:
      'Ningún texto francés impone una ficha de datos, pero varios dicen qué se puede poner en ella. Seis reglas, leídas en Légifrance, Service-Public y el sitio de la CNIL el día de la actualización; no sustituyen el consejo de un jurista.',
    facts: [
      {
        contextLabel: 'Código de Trabajo francés, L1221-6',
        title: 'A un candidato, solo lo que sirve para juzgar si puede ocupar el puesto',
        text: 'Los datos que se piden a un candidato, sea cual sea la forma, solo pueden servir para valorar su capacidad para ocupar el empleo o sus aptitudes profesionales, y deben tener un vínculo directo y necesario con el empleo ofrecido. Una ficha de datos completa no tiene sitio, por tanto, en un expediente de candidatura: se entrega después, cuando la contratación está decidida.',
        sourceName: APPLICANT_INFORMATION_SOURCE.name,
        sourceUrl: APPLICANT_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'CNIL, selección de personal',
        title: 'Lo que no se pide durante la selección',
        text: 'Entre lo que no debe pedirse a un candidato salvo caso particular, la CNIL cita el número de la seguridad social, la dirección anterior, el entorno familiar, el estado de salud y los datos bancarios. Está prohibido recoger lo que revele el origen, las opiniones políticas o religiosas, la afiliación sindical, la salud o la vida sexual, y el candidato puede negarse a responder.',
        sourceName: RECRUITMENT_DATA_SOURCE.name,
        sourceUrl: RECRUITMENT_DATA_SOURCE.url,
      },
      {
        contextLabel: 'Declaración previa a la contratación (DPAE)',
        title: 'Los datos que necesitas antes del primer día',
        text: 'Antes de cualquier contratación, sean cuales sean el tipo y la duración del contrato, el empleador envía una declaración a la Urssaf, o a la MSA para un empleado agrícola, como muy pronto 8 días antes de la contratación. Recoge el apellido, los nombres, el sexo, la fecha y el lugar de nacimiento del empleado, y su número de la seguridad social si ya lo tiene. Son las primeras líneas de la ficha. Service-Public detalla las sanciones, que no copio aquí: sus importes cambian.',
        sourceName: PRE_HIRING_DECLARATION_SOURCE.name,
        sourceUrl: PRE_HIRING_DECLARATION_SOURCE.url,
      },
      {
        contextLabel: 'CNIL, gestión del personal',
        title: 'Después de contratar, lo necesario, para pocos lectores',
        text: 'Una vez contratado el empleado, el empleador recoge lo que exigen sus obligaciones legales, como las declaraciones sociales, y lo que necesita la gestión administrativa, por ejemplo el tipo de permiso de conducir o las personas a quienes avisar en caso de urgencia. Solo las personas encargadas del personal consultan estos datos. Se conservan mientras el empleado está en la organización; algunos se archivan después, las nóminas cinco años tras su salida.',
        sourceName: STAFF_MANAGEMENT_DATA_SOURCE.name,
        sourceUrl: STAFF_MANAGEMENT_DATA_SOURCE.url,
      },
      {
        contextLabel: 'CNIL, información a las personas',
        title: 'Decir para qué sirven los datos, en el momento de pedirlos',
        text: 'Cuando los datos se recogen directamente, con un formulario por ejemplo, se informa a la persona en ese momento: quién lleva el fichero, para qué sirve, si la respuesta es obligatoria u opcional, quién leerá los datos, cuánto tiempo se conservan, sus derechos y la posibilidad de reclamar ante la CNIL. Con palabras sencillas, y no en letra pequeña ilegible debajo del formulario: es el recuadro «Vos données» de las dos fichas.',
        sourceName: PEOPLE_INFORMATION_SOURCE.name,
        sourceUrl: PEOPLE_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'Derecho a la imagen',
        title: 'Foto o vídeo: un consentimiento escrito y preciso',
        text: 'Difundir la imagen de una persona reconocible exige su consentimiento escrito, que precise el soporte, el objetivo y la duración; aceptar ser fotografiado no basta. Para un menor, la autorización escrita de los padres o del responsable legal es obligatoria, también para el periódico de una escuela. La línea «foto o vídeo» de la plantilla tiene esos tres huecos para rellenar.',
        sourceName: IMAGE_RIGHTS_SOURCE.name,
        sourceUrl: IMAGE_RIGHTS_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Ficha de datos: tus preguntas',
    questions: [
      {
        question: '¿La plantilla de ficha de datos es realmente gratuita?',
        answer:
          'Sí. El PDF, el Word y el Excel se descargan sin registro ni dirección de e-mail, y puedes modificarlos, imprimirlos y reutilizarlos tanto como quieras. Única contrapartida: una línea «plantilla propuesta por Dibodev» al pie de página, que puedes quitar.',
      },
      {
        question: '¿Para qué sirve una ficha de datos?',
        answer:
          'Para tener en un mismo sitio, escrito por la propia persona, lo que necesitas para trabajar con ella: su identidad, sus datos de contacto, a quién avisar si le pasa algo, y lo que te autoriza a hacer. Con un empleado, te evita ir detrás del número de la seguridad social la víspera del primer día. En una asociación o una escuela, sustituye el montón de papeles de septiembre por una página firmada.',
      },
      {
        question: '¿Qué puede pedir un empleador en Francia a un empleado nuevo?',
        answer:
          'Lo que sirve para un trámite o para la gestión del personal. La declaración previa a la contratación pide el apellido, los nombres, el sexo, la fecha y el lugar de nacimiento y el número de la seguridad social; la nómina pide una cuenta bancaria; la CNIL cita también el tipo de permiso de conducir y las personas a quienes avisar en caso de urgencia. La plantilla se queda ahí, y marca como opcional lo que lo es.',
      },
      {
        question: '¿Se puede pedir el número de la seguridad social?',
        answer:
          'A un empleado, sí, una vez decidida la contratación: la declaración previa lo pide si ya lo tiene. A un candidato, no: la CNIL lo incluye entre los datos que no deben pedirse durante la selección. También recomienda reservar su acceso, como el de los datos bancarios, a las personas habilitadas: por eso el Excel no tiene columna para él. En la ficha de un cliente, un socio o un alumno no pinta nada.',
      },
      {
        question: '¿Se puede preguntar por la situación familiar o la salud?',
        answer:
          'La plantilla no pide ni una ni otra. Para la CNIL, un empleador no puede conocer los datos de salud de sus empleados: el expediente médico lo lleva el servicio de salud laboral. La situación familiar no forma parte de los datos de la declaración previa a la contratación; si algún día una prestación depende de los beneficiarios, un caso que cita la CNIL, se pide en ese momento, solo para eso. Para una actividad con niños, la ficha tampoco tiene apartado médico.',
      },
      {
        question: '¿Quién firma la ficha de un menor?',
        answer:
          'Su responsable legal, que escribe su nombre y su calidad encima de la firma. Para las fotos y los vídeos, Service-Public recuerda que la autorización escrita de los padres es obligatoria, que en un grupo de niños los padres de cada uno dan la suya, y que también se pregunta al niño si tiene edad para entenderlo. La ficha tiene dos líneas para los responsables legales y una casilla por cada persona autorizada a recoger al niño.',
      },
      {
        question: '¿Cuánto tiempo conservar una ficha de datos?',
        answer:
          'No indefinidamente: la CNIL pide fijar un plazo según el fin del fichero. Para un empleado, indica que los datos se conservan mientras está en la organización, y que después algunos se archivan, las nóminas cinco años tras su salida. Para un socio o un alumno, no encontré un plazo oficial único: fíjalo tú, escríbelo en el recuadro de la ficha y pásalo al Excel, que te avisa de las fichas cuya fecha ha pasado.',
      },
      {
        question: 'Ficha de datos y registro de personal: ¿cuál es la diferencia?',
        answer:
          'La ficha es un documento de recogida, rellenado por el empleado, que nada impone. El registro único de personal (registre unique du personnel) es una obligación del Código de Trabajo francés, lo lleva el empleador y sus menciones las fija un decreto. La ficha sirve justamente para rellenar el registro sin errores, porque da la nacionalidad, la fecha de nacimiento y el permiso de trabajo. Para el registro en sí, usa nuestra plantilla de registro único de personal.',
      },
      {
        question: '¿Cómo funciona la versión Excel?',
        answer:
          'Tres hojas. «Liste des personnes»: una fila por ficha, y para cada documento Oui, Non o Sans objet; el número de documentos por pedir y el estado del expediente se calculan solos. «Fiche à imprimer»: escribes un número en la casilla amarilla, y la ficha muestra lo recibido y lo que falta, para repasarlo con la persona. «Pièces manquantes» cuenta los expedientes incompletos y lista a quién reclamar. Las filas «exemple» muestran el cálculo: bórralas, y protege el archivo con una contraseña.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando las fichas vuelven a medio rellenar, los mismos datos de contacto se copian en tres archivos y reclamar los documentos que faltan te cuesta una tarde cada inicio de curso, un formulario en línea que ordena solo las respuestas te devuelve ese tiempo. Descríbeme tu organización: te respondo en 24 horas, y si un programa del mercado basta, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Comparar los programas para centros de formación',
  },
}
