import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  CANDIDATE_INFORMATION_SOURCE,
  EMPLOYEE_WRITTEN_INFORMATION_SOURCE,
  EMPLOYMENT_CONTRACT_CHANGE_SOURCE,
  JOB_ADAPTATION_SOURCE,
  JOB_DESCRIPTION_TEMPLATE_DOCX_PATH,
  JOB_DESCRIPTION_TEMPLATE_PDF_PATH,
  JOB_DESCRIPTION_TEMPLATE_UPDATED_AT,
  JOB_DESCRIPTION_TEMPLATE_XLSX_PATH,
  JOB_OFFER_CONTENT_SOURCE,
  WORKPLACE_DISCRIMINATION_SOURCE,
} from '~/core/constants/freeTemplates/jobDescription/pageShared'

export const JOB_DESCRIPTION_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Descripción de puesto: plantilla gratis (Word, Excel, PDF)',
    description:
      'Descripción de puesto y perfil del puesto para empleadores en Francia: plantilla francesa gratis en Word, PDF y Excel, con tabla de competencias y ejemplo.',
    inLanguage: 'es',
    schemaAbout: 'Plantilla francesa de descripción de puesto y de perfil del puesto, con una tabla de competencias',
  },
  breadcrumbLabel: 'Descripción de puesto',
  shareImage: {
    titleLines: ['Descripción de puesto', 'plantilla gratis'],
    highlight: 'Descripción de puesto',
    subtitle: 'Descripción y perfil del puesto en Word, PDF y Excel, con una tabla de competencias que calcula',
    badge: 'Gratis, sin registro',
    icon: 'clipboard',
    alt: 'Plantilla francesa de descripción de puesto gratis: descripción y perfil del puesto en Word, PDF y Excel, descargada sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Descripción de puesto',
    titleAfter: ': plantilla francesa gratis, Word, PDF y Excel (+ perfil del puesto y ejemplo)',
    reassurances: ['Descripción + perfil del puesto', 'Tabla de competencias calculada', 'Sin registro ni e-mail'],
    aboutTitle: 'Sobre la plantilla',
    description:
      'Una descripción de puesto (fiche de poste), escrita en francés para los empleadores en Francia, dice en una página qué hace la persona que ocupa un puesto: su misión, sus actividades, lo que decide sola, con qué medios y bajo la responsabilidad de quién. Esta plantilla está escrita para el dueño de una pequeña empresa que contrata, o que quiere dejar claro quién hace qué, no para un departamento de recursos humanos. La página 1 describe el puesto, la página 2 el perfil que pide; el Excel añade una tabla de competencias y la lista de todos tus puestos.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. Antes de dibujar las casillas, leí en Légifrance, Service-Public y el Code du travail numérique lo que el derecho laboral francés dice del puesto, del contrato y de lo que no se puede exigir a un candidato.',
    updatedAt: JOB_DESCRIPTION_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para artesanos, comerciantes, empresas de servicios y asociaciones en Francia que contratan, acogen a alguien nuevo o reorganizan un equipo. Tres archivos en francés, sin formulario: el Word se modifica libremente, el PDF se imprime en blanco, el Excel controla los repartos de tiempo y calcula las diferencias de competencias.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: JOB_DESCRIPTION_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: JOB_DESCRIPTION_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, diferencias calculadas, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: JOB_DESCRIPTION_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tu empresa y a tu convenio colectivo. No es un consejo jurídico: para un caso concreto, pregunta a un jurista.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title: 'Una descripción de puesto, un perfil del puesto y, en el Excel, una tabla de competencias',
    intro:
      'El PDF y el Word ocupan dos páginas A4: el puesto en el anverso, el perfil y las firmas en el reverso. El Excel recoge la descripción con un ejemplo relleno y añade dos hojas que el papel no sabe hacer: una tabla de competencias que calcula las diferencias y la lista de los puestos de la empresa.',
    documents: [
      {
        title: 'Descripción de puesto',
        format: 'Página 1 del PDF y del Word, hoja «Fiche de poste» del Excel',
        items: [
          'Nombre del puesto en femenino y en masculino, servicio o equipo, lugar de trabajo, clasificación del convenio colectivo, número y versión de la ficha',
          'Dependencia: la función del responsable, las personas a su cargo, quién sustituye en caso de ausencia',
          'Misión principal en dos o tres frases, la razón de ser del puesto',
          '8 líneas de actividades (10 en el Excel), cada una con su frecuencia y su parte del tiempo; el Excel suma las partes y dice lo que falta o sobra para llegar al 100 %',
          'Responsabilidades y autonomía: lo que la persona decide sola, lo que hace validar, de lo que responde (material, vehículo, llaves, caja)',
          'Medios puestos a disposición y equipos de protección, horario habitual con siete casillas (turnos, fin de semana, noche, guardia, desplazamientos…), relaciones dentro y fuera de la empresa',
        ],
      },
      {
        title: 'Perfil del puesto',
        format: 'Página 2 del PDF y del Word',
        items: [
          '10 líneas de competencias en tres grupos, conocimientos, saber hacer y forma de trabajar, con un nivel esperado de 1 a 4 y una casilla «indispensable» o «deseable»',
          'Formación y experiencia útiles, permisos y habilitaciones que exige el puesto, lo que se aprenderá en el sitio y con quién',
          'Condiciones particulares en nueve casillas (carga de pesos, trabajo en altura, trabajo en solitario, productos químicos, conducción…) y consignas de seguridad que hay que conocer',
          'Dos recuadros: lo que no se escribe en un perfil, y lo que la ficha cambia o no en el contrato de trabajo',
          'Tabla de actualizaciones (versión, fecha, qué ha cambiado), firma del empleador y de la persona que ocupa el puesto, que se da por enterada',
        ],
      },
      {
        title: 'Tabla de competencias y lista de puestos',
        format: 'Hojas «Grille de compétences» y «Liste des postes» del Excel, sin equivalente en el PDF',
        items: [
          '20 líneas de competencias: tipo, indispensable o no, nivel esperado para el puesto, nivel observado en la persona, diferencia calculada',
          'Una columna «À faire» (por hacer) que se rellena sola: al nivel, por acompañar, o por formar con prioridad cuando la competencia es indispensable',
          'Arriba, el número de competencias al nivel, por debajo, y la parte del puesto ya cubierta',
          'Lista de puestos: una fila por puesto con sus titulares, su estado (cubierto, por cubrir) y la fecha de la última actualización de la ficha',
          'Fecha de revisión calculada según el ritmo que eliges en la casilla amarilla, y un seguimiento que señala las fichas por revisar, sin fecha o duplicadas',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'como-rellenar',
    eyebrow: 'Cómo rellenarla',
    title: 'Redactar una descripción de puesto en cuatro pasos',
    intro:
      'El PDF se rellena a mano, el Word y el Excel en pantalla. Lo más sencillo es rellenar la ficha con la persona que ocupa el puesto, o que lo ocupaba: sabe lo que de verdad lleva tiempo.',
    steps: [
      {
        label: 'Paso 1',
        title: 'Partir del trabajo real, no del título',
        description:
          'Anota primero la misión en dos frases: para qué sirve este puesto, qué pasaría si estuviera vacío un mes. Luego el nombre, escrito en femenino y en masculino, el responsable directo y el lugar de trabajo. Copia la clasificación de tu convenio colectivo tal como figura en el contrato.',
      },
      {
        label: 'Paso 2',
        title: 'Listar las actividades, con su parte del tiempo',
        description:
          'Una línea por actividad, que empieza por un verbo: preparar, entregar, controlar, facturar. Bastan de cinco a ocho líneas. Da a cada una una frecuencia y una parte del tiempo; en el Excel el total debe sumar el 100 %, y ahí suele aparecer una tarea olvidada.',
      },
      {
        label: 'Paso 3',
        title: 'Decir lo que la persona decide sola',
        description:
          'Es la parte que evita más malentendidos: lo que se hace sin preguntar, lo que se valida antes, de lo que responde la persona. Añade los medios, el horario habitual y los interlocutores. Para los horarios de cada semana, la ficha no basta: ese es el papel de un planning.',
      },
      {
        label: 'Paso 4',
        title: 'Sacar el perfil, y luego hacerla leer y firmar',
        description:
          'Para cada actividad, pregúntate qué hay que saber o saber hacer, a qué nivel, y si es indispensable desde el primer día. Escribe solo lo que el trabajo exige. Haz que la persona afectada lea la ficha, féchala, fírmala y anota la versión: la retomarás en el próximo cambio.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que exigen las normas francesas',
    title: 'Lo que el derecho laboral francés dice de una descripción de puesto',
    intro:
      'La descripción de puesto es una herramienta de organización, no un formulario oficial. Aun así la rodean seis normas francesas, de la contratación a la formación; resumen los textos leídos el día de la actualización y no sustituyen ni tu convenio colectivo ni el consejo de un jurista.',
    facts: [
      {
        contextLabel: 'Código de Trabajo francés, R1221-34 y R1221-35',
        title: 'Ninguna ficha obligatoria, pero el puesto por escrito en siete días',
        text: 'No he encontrado ningún artículo del Código de Trabajo francés que imponga una descripción de puesto. En cambio, el empleador debe entregar al empleado, por escrito, varias informaciones sobre la relación laboral. El nombre del puesto, las funciones, la categoría socioprofesional o la categoría de empleo y el lugar de trabajo están entre ellas, como muy tarde el séptimo día natural desde la contratación. Una descripción de puesto entregada el primer día, con el contrato, cubre esa parte.',
        sourceName: EMPLOYEE_WRITTEN_INFORMATION_SOURCE.name,
        sourceUrl: EMPLOYEE_WRITTEN_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'Descripción de puesto y contrato',
        title: 'Las tareas pueden cambiar, la cualificación no',
        text: 'La remuneración, la cualificación profesional y la duración del trabajo son elementos esenciales del contrato: el empleador los propone, el empleado debe dar su acuerdo. Encargar nuevas tareas que corresponden a la cualificación del empleado es un simple cambio de las condiciones de trabajo. Quitar sus responsabilidades a un empleado que dirige a otros, en cambio, modifica el contrato. Una descripción de puesto actualizada nunca basta para cambiar la cualificación.',
        sourceName: EMPLOYMENT_CONTRACT_CHANGE_SOURCE.name,
        sourceUrl: EMPLOYMENT_CONTRACT_CHANGE_SOURCE.url,
      },
      {
        contextLabel: 'Código de Trabajo francés, L1132-1',
        title: 'Ningún criterio ajeno al trabajo',
        text: 'Origen, sexo, edad, situación familiar, embarazo, apariencia física, apellido, lugar de residencia, estado de salud, discapacidad, opiniones políticas, actividades sindicales, religión: Service-Public cuenta 25 criterios en los que no puede basarse ninguna decisión. Las decisiones se apoyan en criterios profesionales. Condicionar una oferta de empleo a uno de esos criterios se castiga con hasta tres años de prisión y 45 000 € de multa. El perfil de la plantilla solo describe competencias.',
        sourceName: WORKPLACE_DISCRIMINATION_SOURCE.name,
        sourceUrl: WORKPLACE_DISCRIMINATION_SOURCE.url,
      },
      {
        contextLabel: 'Oferta de empleo',
        title: 'Ni sexo ni edad en el anuncio que sale de la ficha',
        text: 'En Francia la oferta de empleo se redacta en francés, fechada, sin afirmaciones falsas o engañosas sobre el puesto. No menciona el sexo, salvo para un papel de artista, un maniquí o un modelo, ni una edad o una franja de edad, salvo condición de edad impuesta por la ley. Las menciones falsas se castigan con hasta un año de prisión y 37 500 € de multa. De ahí el nombre en femenino y en masculino desde la ficha.',
        sourceName: JOB_OFFER_CONTENT_SOURCE.name,
        sourceUrl: JOB_OFFER_CONTENT_SOURCE.url,
      },
      {
        contextLabel: 'Código de Trabajo francés, L1221-6',
        title: 'Un vínculo directo y necesario con el empleo',
        text: 'Las informaciones que se piden a un candidato solo pueden servir para valorar su capacidad de ocupar el empleo propuesto o sus aptitudes profesionales, y deben tener un vínculo directo y necesario con ese empleo. Un perfil escrito antes de contratar sirve de barrera: lo que no figura en él no hay por qué preguntarlo en la entrevista. «Carné de conducir, rutas en vehículo» tiene ese vínculo; «joven y dinámico» no lo tiene.',
        sourceName: CANDIDATE_INFORMATION_SOURCE.name,
        sourceUrl: CANDIDATE_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'Código de Trabajo francés, L6321-1',
        title: 'Adaptar al empleado a su puesto',
        text: 'El empleador asegura la adaptación de los empleados a su puesto de trabajo y vela por que mantengan su capacidad de ocupar un empleo, en particular ante la evolución de los empleos, las tecnologías y las organizaciones. Para eso sirve la tabla de competencias del Excel: compara el nivel esperado con el nivel observado, y una diferencia negativa se convierte en una formación o un acompañamiento que prever.',
        sourceName: JOB_ADAPTATION_SOURCE.name,
        sourceUrl: JOB_ADAPTATION_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Descripción de puesto: tus preguntas',
    questions: [
      {
        question: '¿La plantilla de descripción de puesto es de verdad gratis?',
        answer:
          'Sí. El Word, el PDF y el Excel se descargan sin registro ni dirección de e-mail, y puedes modificarlos, imprimirlos y reutilizarlos cuanto quieras. Única contrapartida: una línea «plantilla propuesta por Dibodev» en el pie de página, que puedes quitar.',
      },
      {
        question: '¿Es obligatoria la descripción de puesto en Francia?',
        answer:
          'No he encontrado ningún artículo del Código de Trabajo francés que la imponga a una empresa privada; tu convenio colectivo puede mencionarla, léelo. Lo obligatorio es comunicar por escrito al empleado, en los siete días naturales siguientes a la contratación, el nombre de su puesto, sus funciones, su categoría de empleo y su lugar de trabajo (artículos R1221-34 y R1221-35). La descripción de puesto es la forma más clara de hacerlo.',
      },
      {
        question: '¿Qué debe contener una descripción de puesto?',
        answer:
          'Ningún texto fija su contenido. En la práctica: el nombre, el servicio y el responsable directo, la misión en dos o tres frases, las actividades, las responsabilidades y el margen de decisión, los medios, el horario habitual y el lugar, los interlocutores. Luego el perfil: competencias, formación, experiencia, condiciones particulares. La plantilla sigue ese orden, un apartado por título.',
      },
      {
        question: '¿Tienes un ejemplo de descripción de puesto rellena?',
        answer:
          'Sí, en el Excel: la primera hoja está rellena para un puesto de limpieza. La misión cabe en una frase, y luego cuatro actividades con su parte del tiempo: limpiar suelos, aseos y superficies (70 %), vaciar papeleras y separar los residuos (15 %), dejar a punto un local a petición (10 %), avisar de lo que falta o está roto (5 %). La tabla de competencias da cinco líneas de ejemplo. Sustitúyelas por las tuyas.',
      },
      {
        question: 'Descripción de puesto, perfil del puesto, oferta de empleo: ¿qué diferencia hay?',
        answer:
          'La descripción de puesto (fiche de poste) describe el trabajo: qué se hace, con quién, con qué. El perfil del puesto (profil de poste) describe lo que hay que saber para hacerlo. La oferta de empleo es el anuncio que sacas de ellos para contratar, con el tipo de contrato y la forma de presentarse. Una vez contratada, la persona se inscribe en el registro único del personal, que es otro documento, y ese sí es obligatorio.',
      },
      {
        question: '¿La descripción de puesto vale lo mismo que el contrato de trabajo?',
        answer:
          'No, lo completa. El contrato fija la cualificación, la remuneración y la duración del trabajo, que el empleador no puede cambiar sin el acuerdo del empleado. La ficha describe la organización: las tareas pueden cambiar mientras correspondan a la cualificación. Por eso la plantilla hace firmar a la persona para decir que se ha «dado por enterada» (pris connaissance), no para aceptar un contrato nuevo.',
      },
      {
        question: '¿Qué no hay que escribir en una descripción de puesto?',
        answer:
          'Nada que hable de la persona en lugar del trabajo: ni sexo, ni edad, ni situación familiar, ni origen, ni estado de salud. Escribe en su lugar la exigencia real: «carga de pesos» describe el puesto, «hombre fuerte» descarta candidatos por un motivo prohibido. Si pides un título o un permiso, comprueba que el puesto lo exige de verdad.',
      },
      {
        question: '¿Cómo funciona la versión Excel?',
        answer:
          'Tres hojas. «Fiche de poste»: rellenas las casillas blancas y el total de las partes del tiempo se controla solo. «Grille de compétences»: puntúas de 1 a 4 el nivel esperado y el nivel observado, y la diferencia y la columna «À faire» se calculan. «Liste des postes»: una fila por puesto, con la fecha de revisión de cada ficha. Para un segundo puesto, duplica la primera hoja.',
      },
      {
        question: '¿Y cuando los puestos se multiplican?',
        answer:
          'Para cinco o diez puestos, una carpeta de fichas Word y la lista del Excel bastan. Cuando las mismas personas rotan por varios centros, con consignas distintas en cada dirección, la descripción de puesto ya no lo dice todo: hacen falta también el planning y la consigna del día. Si diriges una empresa de limpieza, el test de la página de herramientas te dice qué programa elegir.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando las descripciones de puesto, los plannings y las consignas de cada centro viven en archivos separados, y un sustituto descubre el puesto esa misma mañana, una herramienta que guarda en un mismo sitio quién hace qué, dónde y con qué consignas te evita volver a explicarlo todo. Cuéntame tu organización: te respondo en 24 horas, y si basta con un programa del mercado, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Comparar los programas para empresas de limpieza',
  },
}
