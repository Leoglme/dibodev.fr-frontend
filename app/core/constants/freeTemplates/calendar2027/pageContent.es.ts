import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  ALSACE_MOSELLE_HOLIDAYS_SOURCE,
  CALENDAR_2027_TEMPLATE_PDF_PATH,
  CALENDAR_2027_TEMPLATE_UPDATED_AT,
  CALENDAR_2027_TEMPLATE_XLSX_PATH,
  PUBLIC_HOLIDAYS_2027_SOURCE,
  PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE,
  SCHOOL_HOLIDAYS_SOURCE,
  SOLIDARITY_DAY_SOURCE,
} from '~/core/constants/freeTemplates/calendar2027/pageShared'

export const CALENDAR_2027_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Festivos en Francia 2027: calendario Excel y PDF gratis',
    description:
      'Calendario 2027 de Francia gratis en Excel y PDF: festivos, números de semana, 254 días laborables, vacaciones escolares A, B, C y planificador de vacaciones.',
    inLanguage: 'es',
    schemaAbout:
      'Calendario 2027 de Francia con festivos, números de semana, días laborables, vacaciones escolares y planificador de vacaciones',
  },
  breadcrumbLabel: 'Calendario 2027',
  shareImage: {
    titleLines: ['Calendario 2027', 'Francia, Excel y PDF gratis'],
    highlight: 'Calendario 2027',
    subtitle: 'Festivos, números de semana, días laborables, vacaciones escolares y planificador de vacaciones',
    badge: 'Gratis, sin registro',
    icon: 'fileText',
    alt: 'Calendario 2027 de Francia gratis: festivos, números de semana, días laborables, vacaciones escolares de las zonas A, B y C y planificador de vacaciones en Excel y PDF, descargado sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Festivos en Francia 2027',
    titleAfter:
      ': calendario gratis en Excel y PDF, con números de semana, días laborables, vacaciones escolares y planificador de vacaciones',
    reassurances: [
      '11 festivos, 254 días laborables',
      'Vacaciones escolares de las zonas A, B y C',
      'Sin registro ni e-mail',
    ],
    aboutTitle: 'Sobre la plantilla',
    description:
      'Un calendario 2027 de Francia, escrito en francés, pensado para la oficina y no para decorar. Los doce meses caben en una página A4 en horizontal, con los números de semana, los fines de semana en gris, los festivos en violeta, los dos puentes del año y las vacaciones escolares de las tres zonas. La segunda página da los jours ouvrés y jours ouvrables de cada mes, y el Excel los calcula y añade un planificador de vacaciones con una línea por persona y una columna por cada día de 2027.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, Francia. Tomé cada festivo y cada fecha de vacaciones escolares de Service-Public, la web oficial de la administración francesa, y del Código de Trabajo francés, y luego conté los días laborables de 2027 mes a mes, para que el calendario te sirva para prever el año.',
    updatedAt: CALENDAR_2027_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para gerentes, asistentes de dirección, responsables de nóminas y jefes de equipo en Francia que preparan el año. Dos archivos en francés, sin formulario: el PDF se imprime para la pared de la oficina, el Excel calcula los días laborables y lleva el planificador de vacaciones del equipo.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: CALENDAR_2027_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas A4, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: CALENDAR_2027_TEMPLATE_XLSX_PATH,
        format: 'Excel, 4 hojas, días laborables calculados, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tu empresa. Qué festivos no se trabajan y qué puentes se conceden depende también de tu convenio colectivo o de tu empleador; este calendario no es un consejo jurídico.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title: 'Un calendario del año, los días laborables, las vacaciones escolares y un planificador de vacaciones',
    intro:
      'El PDF ocupa dos páginas A4 en horizontal: el año entero en la primera, las vacaciones escolares y los días laborables en la segunda. El Excel lo recoge todo en cuatro hojas, con los cálculos, y añade un planificador de vacaciones para rellenar.',
    documents: [
      {
        title: 'El calendario 2027 en una página',
        format: 'Página 1 del PDF, hoja «Calendrier 2027» del Excel',
        items: [
          'Los doce meses uno al lado del otro, un día por línea, en una sola página A4 en horizontal',
          'El número de semana cada lunes: la semana 1 empieza el lunes 4 de enero de 2027, y el año tiene 52 semanas',
          'Los 11 festivos en violeta con su nombre, los fines de semana en gris, y el Viernes Santo y el 26 de diciembre marcados aparte para Alsacia-Mosela',
          'Los dos puentes de 2027 señalados, el viernes 7 de mayo y el viernes 12 de noviembre',
          'Las vacaciones escolares de las zonas A, B y C en barras de color a lo largo de cada mes',
          'El número de días laborables bajo el nombre de cada mes',
        ],
      },
      {
        title: 'Días laborables, festivos y vacaciones escolares',
        format: 'Página 2 del PDF, hojas «Jours ouvrés» y «Vacances scolaires» del Excel',
        items: [
          'Los jours ouvrés (de lunes a viernes) y jours ouvrables (de lunes a sábado) de cada mes, festivos descontados, con el total del año y una línea para Alsacia-Mosela',
          'Los días laborables de cada trimestre, de 62 a 65',
          'Los 11 festivos y los 2 de Alsacia-Mosela, con su fecha y su número de semana, y en el PDF lo que cambia cada uno: fin de semana de tres días, puente posible, festivo que cae en sábado o en domingo',
          'Las vacaciones escolares desde Navidad de 2026 hasta el verano de 2028 por zona, con el día de salida y el día en que se reanudan las clases',
          'Las académies (circunscripciones educativas) de cada zona, para encontrar la tuya',
          'En el Excel, totales que se recalculan si quitas un festivo de la lista, por ejemplo un lunes de Pentecostés que se trabaja',
        ],
      },
      {
        title: 'Planificador de vacaciones 2027',
        format: 'Hoja «Planning des congés» del Excel, sin equivalente en el PDF',
        items: [
          'Una persona por línea (20 líneas), los 365 días de 2027 en columnas, los fines de semana en gris y los festivos en violeta',
          'Las vacaciones escolares de las tres zonas encima de los nombres, para ver llegar las semanas más pedidas',
          'Un código por día de ausencia, elegido en una lista: CP para las vacaciones pagadas, RTT, ABS para otra ausencia',
          'Para cada persona, los días de CP, de RTT y de ausencia tomados, contados en jours ouvrés o jours ouvrables según tu ajuste, festivos excluidos, y también los de Alsacia-Mosela si eliges «oui» arriba de la hoja',
          'Una línea «Absents ce jour» que se pone en rojo cuando falta demasiada gente el mismo día, con un umbral que tú fijas',
          'Impresión de un mes por página, con los nombres repetidos',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'rellenar',
    eyebrow: 'Cómo rellenarla',
    title: 'Preparar tu año 2027 en cuatro pasos',
    intro:
      'El calendario y las tablas ya están rellenos: solo queda adaptarlos a tu empresa. En el Excel solo escribes en el planificador de vacaciones, y en la lista de festivos si alguno se trabaja.',
    steps: [
      {
        label: 'Paso 1',
        title: 'Localiza tu zona y tus festivos',
        description:
          'Busca tu académie en la lista de zonas y sigue su color en el calendario. Si tu empresa trabaja algunos festivos, anótalos: solo el 1 de mayo es obligatoriamente no laborable. En Alsacia-Mosela, todos los festivos son no laborables, y se añade el 26 de diciembre. Si tu municipio tiene un templo protestante o una iglesia mixta, también el Viernes Santo: elige entonces «oui» arriba de la hoja «Planning des congés».',
      },
      {
        label: 'Paso 2',
        title: 'Fija los puentes y la jornada de solidaridad',
        description:
          'Decide si concedes el puente del viernes 7 de mayo y el del viernes 12 de noviembre, y en qué fecha cae la jornada de solidaridad. Si el lunes de Pentecostés se trabaja, borra su fecha en la hoja «Jours ouvrés»: mayo pasa a 20 días laborables.',
      },
      {
        label: 'Paso 3',
        title: 'Rellena el planificador de vacaciones',
        description:
          'En la hoja «Planning des congés», elige arriba si cuentas en jours ouvrés o jours ouvrables, escribe un nombre por línea y luego un código en la casilla de cada día de ausencia: CP, RTT o ABS. Las columnas de cada persona se calculan solas.',
      },
      {
        label: 'Paso 4',
        title: 'Vigila los días más cargados',
        description:
          'La línea «Absents ce jour» cuenta los ausentes de cada fecha y se pone en rojo por encima del umbral que fijas. Imprime el mes en curso para colgarlo, y el PDF del año para la pared de la oficina.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que exigen las normas francesas',
    title: 'Festivos, puentes, Alsacia-Mosela: lo que dice la ley francesa para 2027',
    intro:
      'Las fechas del calendario vienen de Service-Public y del Código de Trabajo francés, consultados el 21 de diciembre de 2026. Seis reglas dicen lo que cambian estas fechas para una empresa en Francia; no sustituyen tu convenio colectivo ni un consejo jurídico.',
    facts: [
      {
        contextLabel: 'Código de Trabajo francés, L3133-1',
        title: 'Once festivos en 2027, cuatro de ellos en sábado o domingo',
        text: 'El Código de Trabajo francés fija once festivos. Para 2027, Service-Public los fecha así: viernes 1 de enero, lunes de Pascua el 29 de marzo, sábado 1 de mayo, Ascensión el jueves 6 de mayo, sábado 8 de mayo, lunes de Pentecostés el 17 de mayo, miércoles 14 de julio, domingo 15 de agosto, lunes 1 de noviembre, jueves 11 de noviembre y sábado 25 de diciembre. Siete caen entre semana, de ahí los 254 días laborables del año.',
        sourceName: PUBLIC_HOLIDAYS_2027_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_2027_SOURCE.url,
      },
      {
        contextLabel: 'Sector privado',
        title: 'Fuera de Alsacia-Mosela, solo el 1 de mayo es obligatoriamente no laborable',
        text: 'Los demás festivos no se trabajan si lo decide un convenio, un acuerdo colectivo o, en su defecto, el empleador. No trabajar un festivo no supone ninguna pérdida de salario para un empleado con al menos 3 meses de antigüedad, y quien trabaja el 1 de mayo cobra el doble. Un festivo que cae en un día en que normalmente no se trabaja no da derecho a ningún día libre de más, salvo convenio más favorable.',
        sourceName: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.url,
      },
      {
        contextLabel: 'Puentes',
        title: 'Dos puentes posibles en 2027, ninguno obligatorio',
        text: 'El viernes 7 de mayo, después de la Ascensión, y el viernes 12 de noviembre, después del 11 de noviembre, se prestan a un puente (pont). Ninguna norma lo impone: lo prevé un convenio, un acuerdo colectivo, o lo decide el empleador. Las horas no trabajadas pueden recuperarse en los 12 meses anteriores o posteriores al puente, sin recargo salarial.',
        sourceName: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAYS_PRIVATE_SECTOR_SOURCE.url,
      },
      {
        contextLabel: 'Alsacia-Mosela, L3134-13',
        title: 'Dos festivos más en Bajo Rin, Alto Rin y Mosela',
        text: 'El Código de Trabajo añade el Viernes Santo, en los municipios que tienen un templo protestante o una iglesia mixta, y el segundo día de Navidad. Además, allí todos los festivos son no laborables, no solo el 1 de mayo. En 2027, el Viernes Santo cae el 26 de marzo y el 26 de diciembre en domingo: donde el Viernes Santo es festivo, el año tiene 253 días laborables en lugar de 254. El calendario y el Excel los marcan aparte.',
        sourceName: ALSACE_MOSELLE_HOLIDAYS_SOURCE.name,
        sourceUrl: ALSACE_MOSELLE_HOLIDAYS_SOURCE.url,
      },
      {
        contextLabel: 'Jornada de solidaridad',
        title: 'No necesariamente el lunes de Pentecostés',
        text: 'Cada empleado del sector privado trabaja 7 horas más al año, en proporción para un tiempo parcial, sin cobrar más si tiene salario mensual. La fecha la fija un acuerdo o, en su defecto, el empleador tras consultar al comité social y económico (CSE) si lo hay: un festivo antes no laborable distinto del 1 de mayo (en Alsacia-Mosela, ni el Viernes Santo ni el 25 y el 26 de diciembre), un día de RTT u horas fraccionadas. La ley no impone el lunes de Pentecostés; si se trabaja, mayo tiene 20 días laborables.',
        sourceName: SOLIDARITY_DAY_SOURCE.name,
        sourceUrl: SOLIDARITY_DAY_SOURCE.url,
      },
      {
        contextLabel: 'Vacaciones escolares',
        title: 'Tres zonas, vacaciones que empiezan después de clase',
        text: 'La Francia metropolitana se divide en tres zonas de académies, que salen de vacaciones en fechas escalonadas en invierno y en primavera. Las vacaciones empiezan después de las clases del día indicado, el viernes para los alumnos que no tienen clase el sábado, y las clases se reanudan la mañana del día de vuelta. Córcega y los territorios de ultramar tienen su propio calendario.',
        sourceName: SCHOOL_HOLIDAYS_SOURCE.name,
        sourceUrl: SCHOOL_HOLIDAYS_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Calendario 2027 de Francia: tus preguntas',
    questions: [
      {
        question: '¿El calendario 2027 es realmente gratuito?',
        answer:
          'Sí. El PDF y el Excel se descargan sin registro ni dirección de e-mail, y puedes imprimirlos y compartirlos tanto como quieras. El Excel se modifica libremente, línea «plantilla propuesta por Dibodev» incluida.',
      },
      {
        question: '¿Cuántos días laborables hay en Francia en 2027?',
        answer:
          '254 jours ouvrés, de lunes a viernes, una vez descontados los 7 festivos que caen entre semana, y 303 jours ouvrables, de lunes a sábado. En Alsacia-Mosela, en los municipios donde el Viernes Santo del 26 de marzo es festivo, se resta uno: 253 jours ouvrés y 302 jours ouvrables. Mayo es el mes que menos tiene, 19, y diciembre el que más, 23. Si el lunes de Pentecostés se trabaja como jornada de solidaridad, cuenta 255 jours ouvrés.',
      },
      {
        question: '¿Qué festivos franceses caen en fin de semana en 2027?',
        answer:
          'Cuatro de once: el 1 de mayo, el 8 de mayo y Navidad caen en sábado, la Asunción (15 de agosto) en domingo. Para un empleado que no trabaja esos días, Service-Public es claro: ningún día libre de más, salvo que el convenio colectivo prevea algo mejor. Los otros siete caen entre semana, tres de ellos en lunes: el lunes de Pascua, el lunes de Pentecostés y Todos los Santos.',
      },
      {
        question: '¿Cuáles son los puentes de 2027?',
        answer:
          'Dos: el viernes 7 de mayo, entre la Ascensión del jueves 6 y el fin de semana, y el viernes 12 de noviembre, después del 11 de noviembre, que cae en jueves. Los alumnos no tienen clase el viernes 7 de mayo. El 14 de julio cae en miércoles, sin puente de un día, y el 1 de enero, el lunes de Pascua, el lunes de Pentecostés y Todos los Santos dan fines de semana de tres días sin tomar ningún día de vacaciones. El puente no es un derecho: lo prevé un acuerdo o lo decide el empleador.',
      },
      {
        question: '¿Cuáles son las fechas de las vacaciones escolares de 2027 en Francia?',
        answer:
          'En invierno, la zona C sale la primera, el sábado 6 de febrero de 2027, luego la zona A el 13 de febrero y la zona B el 20 de febrero, durante dos semanas. En primavera, el mismo orden: zona C el 3 de abril, zona A el 10 de abril, zona B el 17 de abril. Las vacaciones de verano empiezan el sábado 3 de julio de 2027 para todos, y los alumnos vuelven al colegio el jueves 2 de septiembre. Las tres zonas salen después juntas el sábado 23 de octubre por Todos los Santos y el sábado 18 de diciembre por Navidad.',
      },
      {
        question: '¿En qué zona de vacaciones escolares está mi ciudad?',
        answer:
          'La zona depende de la académie de tu departamento: Brest, por ejemplo, depende de la académie de Rennes, y Saint-Étienne de la de Lyon. Zona A: Besançon, Bordeaux, Clermont-Ferrand, Dijon, Grenoble, Limoges, Lyon y Poitiers. Zona B: Aix-Marseille, Amiens, Lille, Nancy-Metz, Nantes, Nice, Normandie, Orléans-Tours, Reims, Rennes y Strasbourg. Zona C: Créteil, Montpellier, Paris, Toulouse y Versailles. Córcega y los territorios de ultramar tienen su propio calendario, aún no publicado para 2027-2028.',
      },
      {
        question: '¿Cómo se numeran las semanas en 2027?',
        answer:
          'El calendario sigue la norma ISO 8601: la semana empieza el lunes, y la semana 1 es la que contiene el primer jueves de enero. En 2027 empieza, por tanto, el lunes 4 de enero, y el 1, 2 y 3 de enero pertenecen a la semana 53 de 2026. El año tiene 52 semanas: el viernes 31 de diciembre está en la semana 52.',
      },
      {
        question: '¿Cómo se rellena el planificador de vacaciones?',
        answer:
          'En la hoja «Planning des congés» del Excel, elige primero arriba si las vacaciones se cuentan en jours ouvrés o jours ouvrables, y luego escribe un nombre por línea. En la casilla de cada día de ausencia, elige CP, RTT o ABS: las columnas de la persona cuentan los días tomados, sin los domingos ni los festivos, y sin los sábados si cuentas en jours ouvrés. En jours ouvrables, pon también CP el sábado, porque una semana de vacaciones cuenta entonces seis días. Para la solicitud en sí, usa nuestra plantilla de solicitud de vacaciones.',
      },
      {
        question: '¿Y cuando el planificador ya no cabe en Excel?',
        answer:
          'Un archivo compartido basta para un equipo pequeño. Cuando las solicitudes llegan por varios canales, varias personas modifican el planificador a la vez y además hay que seguir las horas, un programa de planificación hace ese trabajo por ti. El test «¿Qué software de planificación y control horario?» te dice cuál elegir en seis preguntas.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo Excel ya no basta?',
    description:
      'Cuando el planificador de vacaciones se copia de un archivo a otro, cada uno guarda su propia versión y las ausencias, las horas y los turnos viven en tres herramientas distintas, una aplicación que lo reúne todo te devuelve horas. Descríbeme tu organización: te respondo en 24 horas, y si un programa del mercado basta, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Comparar el software de planificación y control horario',
  },
}
