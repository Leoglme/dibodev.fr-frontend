import type { DibodevSoftwareEndOfLifeCalendarPageContent } from '~/core/types/DibodevSoftwareEndOfLifeCalendarPage'
import { SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES } from '~/core/constants/softwareEndOfLifeCalendar/pageShared'
import { NBSP } from '~/core/constants/typography'

/** Spanish content of the calendar; every date was read on its official page on 29 December 2026 (addresses in `pageShared.ts`). */
export const SOFTWARE_END_OF_LIFE_CALENDAR_PAGE_CONTENT_ES: DibodevSoftwareEndOfLifeCalendarPageContent = {
  meta: {
    title: 'Fin de soporte 2027: PHP, Windows, Joomla, WordPress',
    description: `PHP${NBSP}8.2, Windows${NBSP}10, Joomla${NBSP}5, Office, Node.js, Ubuntu: cuándo deja de recibir parches de seguridad cada uno, según las fuentes oficiales.`,
    inLanguage: 'es-ES',
    schemaAbout:
      'Fin de los parches de seguridad de PHP, WordPress, Joomla, Drupal, PrestaShop, Windows, Office, Node.js, MySQL, Ubuntu, Dynamics NAV, SAP ERP 6.0 y VBScript',
  },
  breadcrumbLabel: 'Calendario de fin de soporte',
  hero: {
    titlePart1: 'Fin de soporte 2027: ',
    titleHighlight: 'PHP, WordPress, Joomla, Windows…',
    titlePart2: ' el calendario para pequeñas empresas',
    description: `Soy Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia. Actualizo PHP, WordPress y Joomla a distancia, en toda Francia. Aquí tienes, en una sola página, el día en que cada software habitual deja de recibir parches de seguridad, leído el 29${NBSP}de${NBSP}diciembre de 2026 en la página oficial del desarrollador, con lo que cambia para tu web o tus ordenadores. La página está pensada sobre todo para empresas francesas, pero las fechas valen en todas partes.`,
    cta: 'Ver el calendario',
    ctaSecondary: 'Ver la versión de PHP de mi web',
    reassurances: [
      `Fechas leídas el 29${NBSP}de${NBSP}diciembre de 2026`,
      'Una fuente oficial por fila',
      'Ordenado por fecha, de 2025 a 2028',
    ],
    stats: [
      { value: '29', label: 'versiones de software' },
      { value: '31/12/2026', label: `fin de PHP${NBSP}8.2` },
      { value: '12/10/2027', label: `fin de Joomla${NBSP}5 y del ESU de Windows${NBSP}10` },
    ],
  },
  table: {
    softwareColumnLabel: 'Software y versión',
    whatChangesColumnLabel: 'Qué cambia',
    endDateColumnLabel: 'Fin de los parches',
    sourceLinkTemplate: 'Fuente: {publisherName}',
    readingNoteEmphasizedIntro: 'Cómo leer esta tabla:',
    readingNoteText:
      '«fin de soporte» significa aquí el fin de los parches de seguridad del desarrollador. Al día siguiente, la web o el ordenador siguen funcionando. Pero un fallo descubierto después ya no se corregirá en esa versión.',
    readingNoteFootnote: `Cada fecha viene de la página oficial del desarrollador, enlazada en su fila, leída el 29${NBSP}de${NBSP}diciembre de 2026. Cuando el fabricante ofrece parches ampliados (Microsoft, Ubuntu), se indica en la fila.`,
  },
  periods: {
    endedOrEndingIn2026: {
      eyebrow: 'Ya terminado, o fin en 2026',
      title: 'Estas versiones ya no tienen soporte, o les queda poco',
      intro: `Si tu web, tu tienda o tus ordenadores usan alguna de ellas, es lo primero. PHP${NBSP}8.2 ya no recibe parches después del 31${NBSP}de${NBSP}diciembre de 2026.`,
    },
    endingIn2027: {
      eyebrow: 'Fin en 2027',
      title: 'Los fines de soporte de 2027',
      intro: 'Una actualización se prepara unos meses antes de la fecha, no la víspera. Estas conviene prepararlas ya.',
    },
    endingIn2028: {
      eyebrow: 'Fin en 2028',
      title: 'Las versiones a las que conviene actualizar',
      intro: 'Estas versiones tienen soporte al menos hasta 2028. Son a las que conviene pasar si actualizas hoy.',
    },
    withoutFixedDate: {
      eyebrow: 'Sin fecha anunciada',
      title: `WordPress, PrestaShop${NBSP}8.2 y VBScript no tienen fecha fija`,
      intro: 'Sus desarrolladores no dan un día exacto. Esto es lo que escriben realmente.',
    },
  },
  entries: {
    drupal7: {
      softwareName: `Drupal${NBSP}7`,
      endOfSecurityFixesLabel: `5${NBSP}de${NBSP}enero de 2025`,
      endOfSecurityFixesNote: 'Fin de vida',
      whatChanges: `Ningún parche desde hace casi dos años. Pasar a Drupal${NBSP}11 es una migración de la web, no una simple actualización.`,
    },
    ubuntu2004: {
      softwareName: `Ubuntu${NBSP}20.04 LTS (servidor)`,
      endOfSecurityFixesLabel: 'Mayo de 2025',
      endOfSecurityFixesNote: 'Parches ampliados con Ubuntu Pro hasta mayo de 2030',
      whatChanges:
        'Sin Ubuntu Pro, el servidor ya no recibe los parches estándar. Pregunta la versión a tu proveedor de hosting o de informática.',
    },
    prestashop17: {
      softwareName: `PrestaShop${NBSP}1.7`,
      endOfSecurityFixesLabel: `Con la salida de PrestaShop${NBSP}9`,
      endOfSecurityFixesNote: `PrestaShop${NBSP}9 anunciado el 10${NBSP}de${NBSP}junio de 2025`,
      whatChanges:
        'PrestaShop escribió que la 1.7 dejaría de mantenerse al salir la 9. Una tienda en 1.7 debe pasar a la 8.2 o a la 9: hay que revisar módulos y plantilla.',
    },
    windows10: {
      softwareName: `Windows${NBSP}10 (Home y${NBSP}Pro)`,
      endOfSecurityFixesLabel: `14${NBSP}de${NBSP}octubre de 2025`,
      endOfSecurityFixesNote: 'Parches ampliados (ESU) posibles, ver 2027',
      whatChanges: `El ordenador sigue funcionando, pero sin ESU ya no recibe parches. Pasa a Windows${NBSP}11 si el equipo lo permite; si no, inscríbelo en el ESU.`,
    },
    office2016And2019: {
      softwareName: `Office${NBSP}2016 y Office${NBSP}2019`,
      endOfSecurityFixesLabel: `14${NBSP}de${NBSP}octubre de 2025`,
      endOfSecurityFixesNote: 'Fin del soporte extendido',
      whatChanges:
        'Word, Excel y Outlook siguen abriéndose, sin parches. Abrir un adjunto con trampa es más arriesgado.',
    },
    joomla4: {
      softwareName: `Joomla${NBSP}4`,
      endOfSecurityFixesLabel: `14${NBSP}de${NBSP}octubre de 2025`,
      endOfSecurityFixesNote: 'Ningún parche',
      whatChanges: `La web debe pasar a Joomla${NBSP}5 y luego a Joomla${NBSP}6, una versión tras otra, revisando la plantilla y las extensiones.`,
    },
    php81: {
      softwareName: `PHP${NBSP}8.1`,
      endOfSecurityFixesLabel: `31${NBSP}de${NBSP}diciembre de 2025`,
      endOfSecurityFixesNote: 'Fin de vida, como todas las versiones anteriores',
      whatChanges: `Una web en PHP${NBSP}8.1 o anterior ya no recibe parches. Tu proveedor de hosting también puede dejar de ofrecer esta versión.`,
    },
    mysql80: {
      softwareName: `MySQL${NBSP}8.0`,
      endOfSecurityFixesLabel: `21${NBSP}de${NBSP}abril de 2026`,
      endOfSecurityFixesNote: 'Pasado a «Sustaining Support» en Oracle',
      whatChanges: `Es la base de datos de muchas webs. Oracle recomienda MySQL${NBSP}8.4 LTS. En un hosting compartido, suele cambiarla el proveedor: pregúntale la fecha.`,
    },
    node20: {
      softwareName: `Node.js${NBSP}20`,
      endOfSecurityFixesLabel: `30${NBSP}de${NBSP}abril de 2026`,
      endOfSecurityFixesNote: 'Fin de vida',
      whatChanges: `Afecta a las aplicaciones web escritas en JavaScript de servidor. Pasa a Node.js${NBSP}24 o 26, tras una prueba.`,
    },
    windows11Version24h2: {
      softwareName: `Windows${NBSP}11 versión 24H2 (Home y${NBSP}Pro)`,
      endOfSecurityFixesLabel: `13${NBSP}de${NBSP}octubre de 2026`,
      endOfSecurityFixesNote: 'Fin de las actualizaciones de esta versión',
      whatChanges: `Windows${NBSP}11 sigue con soporte, pero cada versión tiene su fecha. Instala la versión 25H2 o 26H2 desde Windows Update.`,
    },
    office2021: {
      softwareName: `Office${NBSP}2021`,
      endOfSecurityFixesLabel: `13${NBSP}de${NBSP}octubre de 2026`,
      endOfSecurityFixesNote: 'Fin del soporte',
      whatChanges: `Igual que Office${NBSP}2016: sigue abriéndose, sin parches. Prevé una versión de Office todavía con soporte, o Microsoft 365.`,
    },
    drupal10: {
      softwareName: `Drupal${NBSP}10`,
      endOfSecurityFixesLabel: `11${NBSP}de${NBSP}diciembre de 2026`,
      endOfSecurityFixesNote: 'Fin de vida',
      whatChanges: `Pasar a Drupal${NBSP}11, con soporte hasta principios de diciembre de 2028.`,
    },
    php82: {
      softwareName: `PHP${NBSP}8.2`,
      endOfSecurityFixesLabel: `31${NBSP}de${NBSP}diciembre de 2026`,
      endOfSecurityFixesNote: 'Fin de los parches de seguridad',
      whatChanges: `La web sigue funcionando, pero un fallo descubierto después de esta fecha ya no se corregirá. Actualiza la web y luego pasa a PHP${NBSP}8.4.`,
    },
    dynamicsNav2017And2018: {
      softwareName: `Dynamics NAV${NBSP}2017 y 2018 (Navision)`,
      endOfSecurityFixesLabel: `11${NBSP}de${NBSP}enero de 2027`,
      endOfSecurityFixesNote: `NAV${NBSP}2018: 11${NBSP}de${NBSP}enero de 2028`,
      whatChanges:
        'El ERP se sigue abriendo, sin parches. El paso previsto por Microsoft es Business Central: una migración que preparar con tu integrador.',
    },
    windowsServer2016: {
      softwareName: 'Windows Server 2016',
      endOfSecurityFixesLabel: `12${NBSP}de${NBSP}enero de 2027`,
      endOfSecurityFixesNote: 'Parches ampliados (ESU) de pago hasta enero de 2030',
      whatChanges:
        'El servidor de la oficina (archivos, software de gestión) dejará de recibir parches. Su sustitución o migración se prepara ya.',
    },
    node22: {
      softwareName: `Node.js${NBSP}22`,
      endOfSecurityFixesLabel: `30${NBSP}de${NBSP}abril de 2027`,
      endOfSecurityFixesNote: 'Versión LTS en mantenimiento',
      whatChanges: `Pasar a Node.js${NBSP}24, con soporte hasta el 30${NBSP}de${NBSP}abril de 2028, o a Node.js${NBSP}26, con soporte hasta el 30${NBSP}de${NBSP}abril de 2029.`,
    },
    ubuntu2204: {
      softwareName: `Ubuntu${NBSP}22.04 LTS (servidor)`,
      endOfSecurityFixesLabel: 'Mayo de 2027',
      endOfSecurityFixesNote: 'Parches ampliados con Ubuntu Pro hasta mayo de 2032',
      whatChanges: `Fin del mantenimiento estándar. Pasar a Ubuntu${NBSP}24.04 LTS, con soporte hasta mayo de 2029.`,
    },
    windows10ConsumerEsu: {
      softwareName: `Windows${NBSP}10 con ESU (programa para particulares)`,
      endOfSecurityFixesLabel: `12${NBSP}de${NBSP}octubre de 2027`,
      endOfSecurityFixesNote: 'Fin de los parches ampliados para particulares',
      whatChanges: `Último plazo para un ordenador con Windows${NBSP}10 inscrito en el ESU para particulares. Después, hace falta Windows${NBSP}11 u otro ordenador.`,
    },
    joomla5: {
      softwareName: `Joomla${NBSP}5`,
      endOfSecurityFixesLabel: `12${NBSP}de${NBSP}octubre de 2027`,
      endOfSecurityFixesNote: `Solo parches de seguridad desde el 13${NBSP}de${NBSP}octubre de 2026`,
      whatChanges: `Pasar a Joomla${NBSP}6, con soporte hasta el 16${NBSP}de${NBSP}octubre de 2029, revisando la plantilla y las extensiones.`,
    },
    windows11Version25h2: {
      softwareName: `Windows${NBSP}11 versión 25H2 (Home y${NBSP}Pro)`,
      endOfSecurityFixesLabel: `12${NBSP}de${NBSP}octubre de 2027`,
      endOfSecurityFixesNote: 'Fin de las actualizaciones de esta versión',
      whatChanges: 'Basta con dejar que Windows Update instale la versión siguiente, si el ordenador la recibe.',
    },
    php83: {
      softwareName: `PHP${NBSP}8.3`,
      endOfSecurityFixesLabel: `31${NBSP}de${NBSP}diciembre de 2027`,
      endOfSecurityFixesNote: 'Solo parches de seguridad desde finales de 2025',
      whatChanges: `Sigue con soporte todo 2027. Pasa a PHP${NBSP}8.4 en la próxima actualización de la web.`,
    },
    sapErp60: {
      softwareName: `SAP ERP${NBSP}6.0 (ECC)`,
      endOfSecurityFixesLabel: `31${NBSP}de${NBSP}diciembre de 2027`,
      endOfSecurityFixesNote: 'Mantenimiento ampliado de pago hasta finales de 2030',
      whatChanges:
        'Vale para los tres últimos «enhancement packages». Pasar a SAP S/4HANA es un proyecto largo, que se hace con un integrador de SAP.',
    },
    node24: {
      softwareName: `Node.js${NBSP}24`,
      endOfSecurityFixesLabel: `30${NBSP}de${NBSP}abril de 2028`,
      endOfSecurityFixesNote: 'Versión LTS en mantenimiento',
      whatChanges: `Sigue con soporte en 2027. Para una actualización hecha ahora, Node.js${NBSP}26 tiene un año más de soporte.`,
    },
    windows11Version26h2: {
      softwareName: `Windows${NBSP}11 versión 26H2 (Home y${NBSP}Pro)`,
      endOfSecurityFixesLabel: `10${NBSP}de${NBSP}octubre de 2028`,
      endOfSecurityFixesNote: 'Versión más reciente',
      whatChanges: `La versión que hay que instalar hoy en un ordenador compatible con Windows${NBSP}11.`,
    },
    drupal11: {
      softwareName: `Drupal${NBSP}11`,
      endOfSecurityFixesLabel: 'Principios de diciembre de 2028',
      endOfSecurityFixesNote: 'Día exacto aún no publicado',
      whatChanges: `La versión de destino para una web todavía en Drupal${NBSP}10. Drupal${NBSP}12, publicado el 9${NBSP}de${NBSP}diciembre de 2026, tiene soporte hasta principios de diciembre de 2030.`,
    },
    php84: {
      softwareName: `PHP${NBSP}8.4`,
      endOfSecurityFixesLabel: `31${NBSP}de${NBSP}diciembre de 2028`,
      endOfSecurityFixesNote: `PHP${NBSP}8.5 con soporte hasta el 31${NBSP}de${NBSP}diciembre de 2029`,
      whatChanges: 'La versión de destino para una web actualizada ahora, si sus extensiones la admiten.',
    },
    wordpress: {
      softwareName: 'WordPress',
      endOfSecurityFixesLabel: 'Sin fecha por versión',
      endOfSecurityFixesNote: 'Solo la última versión tiene soporte oficial',
      whatChanges:
        'El equipo de seguridad lleva parches a versiones antiguas «por cortesía», sin decir a cuáles. Quédate en la última versión, plugins incluidos.',
    },
    prestashop82: {
      softwareName: `PrestaShop${NBSP}8.2`,
      endOfSecurityFixesLabel: `Con la salida de PrestaShop${NBSP}10`,
      endOfSecurityFixesNote: 'Solo parches críticos y de seguridad',
      whatChanges: `En mantenimiento ampliado desde la salida de PrestaShop${NBSP}9. Terminará cuando salga PrestaShop${NBSP}10, sin fecha anunciada: prepara el paso a la 9.`,
    },
    vbscript: {
      softwareName: `VBScript en Windows${NBSP}11`,
      endOfSecurityFixesLabel: 'Desactivado por defecto en 2027',
      endOfSecurityFixesNote: 'Después, retirado de las versiones posteriores a 2027',
      whatChanges: `Algunas macros de Excel y scripts .vbs todavía lo usan. Comprueba tus archivos antes de instalar la versión de 2027 de Windows${NBSP}11.`,
    },
  },
  actions: {
    eyebrow: 'Qué hacer',
    title: 'Tu web o tu software está afectado',
    intro:
      'Primero saber qué versión usa, luego planificar la actualización antes de la fecha. Los precios son públicos.',
    items: {
      phpVersionCheck: {
        title: 'Ver la versión de PHP de tu web',
        description:
          'Escribe la dirección de la web: la herramienta gratuita lee la versión de PHP cuando el servidor la muestra, y te dice si hay que actualizar.',
        linkLabel: 'Comprobar mi web',
      },
      phpUpdate: {
        title: 'Actualizar WordPress, Joomla o PHP',
        description: `A distancia, tras una copia de seguridad y una prueba en una copia: 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada, desde 690${NBSP}€ para un software de gestión.`,
        linkLabel: 'Ver la actualización de PHP',
      },
      websiteRepair: {
        title: 'Tu web se ha caído tras una actualización',
        description: `Página en blanco, error 500 o «error crítico» tras un cambio de versión en el hosting: reparación desde 190${NBSP}€.`,
        linkLabel: 'Ver la reparación de webs',
      },
      vbscriptMacroCheck: {
        title: 'Saber si tus macros de Excel dependen de VBScript',
        description:
          'Suelta tu archivo: la herramienta gratuita lee las macros en tu navegador y muestra las líneas que hay que sustituir.',
        linkLabel: 'Probar mi archivo',
      },
      erpExportWebTool: {
        title: 'Conservar tu ERP, añadir la herramienta que falta',
        description:
          'No sustituyo ni SAP ni Dynamics NAV. Creo una herramienta web a su lado, a partir de un archivo que exportas: un seguimiento compartido, con estados y comentarios.',
        linkLabel: 'Ver la herramienta web junto a un ERP',
      },
      maintenance: {
        title: 'Dejar de vigilar estas fechas tú mismo',
        description: `Un mantenimiento de 100 a 300${NBSP}€ al mes: actualizaciones periódicas, copias de seguridad y atención a las fechas que afectan a tu web.`,
        linkLabel: 'Ver el mantenimiento',
      },
    },
  },
  sources: {
    eyebrow: 'Fuentes',
    title: 'Lo que dicen realmente los desarrolladores',
    intro: 'Los puntos que necesitan una explicación. Cada fila del calendario enlaza también a su página oficial.',
    facts: [
      {
        contextLabel: `31${NBSP}de${NBSP}diciembre de 2026`,
        title: `PHP${NBSP}8.2, y luego una versión por año`,
        text: `PHP${NBSP}8.2 recibe parches de seguridad hasta el 31${NBSP}de${NBSP}diciembre de 2026, PHP${NBSP}8.3 hasta el 31${NBSP}de${NBSP}diciembre de 2027, PHP${NBSP}8.4 hasta el 31${NBSP}de${NBSP}diciembre de 2028 y PHP${NBSP}8.5 hasta el 31${NBSP}de${NBSP}diciembre de 2029.`,
        sourceName: 'PHP, versiones con soporte',
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.phpSupportedVersions.url,
      },
      {
        contextLabel: 'Microsoft',
        title: 'Cómo leer las fechas de Microsoft',
        text: `Microsoft muestra el fin a las 6:59, hora del Pacífico, del día siguiente al último día de soporte. Este calendario da ese último día, como los anuncios de Microsoft: el 14${NBSP}de${NBSP}octubre de 2025 para Windows${NBSP}10.`,
        sourceName: `Microsoft, ciclo de vida de Windows${NBSP}10`,
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.windows10HomeAndPro.url,
      },
      {
        contextLabel: 'Tres años como máximo',
        title: `Windows${NBSP}10 en una empresa`,
        text: 'Una organización puede comprar el ESU por licencias por volumen: 61 dólares por ordenador el primer año, con el precio duplicado cada año, tres años como máximo tras el fin del soporte.',
        sourceName: `Microsoft, programa ESU para Windows${NBSP}10`,
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.windows10EsuOrganizations.url,
      },
      {
        contextLabel: 'WordPress',
        title: 'Solo la última versión tiene soporte oficial',
        text: 'WordPress.org lo dice en su página de seguridad. Se llevan parches a versiones antiguas «por cortesía», sin lista de versiones ni fecha.',
        sourceName: 'WordPress.org, seguridad',
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.wordpressSecurity.url,
      },
      {
        contextLabel: `10${NBSP}de${NBSP}junio de 2025`,
        title: `PrestaShop${NBSP}9 ha salido, la 1.7 ya no se mantiene`,
        text: `En enero de 2023, PrestaShop escribió que el mantenimiento de la 1.7 terminaría al salir la 9. PrestaShop${NBSP}9 se anunció el 10${NBSP}de${NBSP}junio de 2025. La 8.2 tiene soporte hasta que salga la 10.`,
        sourceName: `PrestaShop, anuncio de PrestaShop${NBSP}9`,
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.prestashop9Release.url,
      },
      {
        contextLabel: `21${NBSP}de${NBSP}abril de 2026`,
        title: `MySQL${NBSP}8.0 pasa a «Sustaining Support»`,
        text: `Oracle ya no publica parches nuevos para MySQL${NBSP}8.0 y recomienda pasar a MySQL${NBSP}8.4 LTS o 9.7 LTS.`,
        sourceName: 'MySQL, avisos de fin de vida',
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.mysqlEndOfLifeNotices.url,
      },
    ],
    authorEmphasizedIntro: 'Quién mantiene este calendario:',
    authorText:
      'yo, Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia. Actualizo webs y software en PHP, WordPress y Joomla para pequeñas empresas, autónomos y asociaciones, a distancia, en toda Francia.',
    authorFootnote: '¿Ha cambiado una fecha? Escríbeme, la corrijo y fecho la corrección.',
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Fin de soporte: tus preguntas',
    questions: [
      {
        question: `¿Hasta cuándo tienen soporte PHP${NBSP}8.2 y PHP${NBSP}8.3?`,
        answer: `PHP${NBSP}8.2 recibe parches de seguridad hasta el 31${NBSP}de${NBSP}diciembre de 2026, PHP${NBSP}8.3 hasta el 31${NBSP}de${NBSP}diciembre de 2027. PHP${NBSP}8.4 llega al 31${NBSP}de${NBSP}diciembre de 2028, PHP${NBSP}8.5 al 31${NBSP}de${NBSP}diciembre de 2029. PHP${NBSP}8.1 y anteriores ya no reciben ninguno. Fuente: php.net, leído el 29${NBSP}de${NBSP}diciembre de 2026.`,
      },
      {
        question: '¿Mi web deja de funcionar el día del fin de soporte?',
        answer:
          'No. La web o el ordenador siguen funcionando. Lo que se acaba son los parches: un fallo descubierto después de la fecha queda abierto. Los problemas suelen llegar más tarde, cuando el hosting retira la versión antigua de PHP o una extensión deja de admitirla.',
      },
      {
        question: `¿Puedo seguir usando Windows${NBSP}10?`,
        answer: `El soporte terminó el 14${NBSP}de${NBSP}octubre de 2025. Microsoft ofrece parches ampliados (ESU): hasta el 12${NBSP}de${NBSP}octubre de 2027 en el programa para particulares, y hasta tres años tras el fin del soporte para las organizaciones. Sin ESU, pasa a Windows${NBSP}11 o cambia de ordenador.`,
      },
      {
        question: '¿Hasta cuándo tiene soporte mi versión de WordPress?',
        answer:
          'WordPress no publica una fecha de fin por versión. Su página de seguridad dice que solo la última versión tiene soporte oficial, y que se llevan parches a versiones antiguas «por cortesía». Lo más seguro: la última versión, con los plugins al día.',
      },
      {
        question: `Joomla${NBSP}4 o Joomla${NBSP}5: ¿qué hago?`,
        answer: `Joomla${NBSP}4 no recibe nada desde el 14${NBSP}de${NBSP}octubre de 2025. Joomla${NBSP}5 recibe parches de seguridad hasta el 12${NBSP}de${NBSP}octubre de 2027. El destino es Joomla${NBSP}6, con soporte hasta el 16${NBSP}de${NBSP}octubre de 2029, pasando una versión tras otra.`,
      },
      {
        question: '¿Cómo sé qué versión uso?',
        answer:
          'PHP: en el área de cliente de tu hosting, o con la herramienta gratuita de esta web, que la lee cuando el servidor la muestra. Windows: Configuración, Sistema, Información. Office: en Word o Excel, menú Archivo y luego Cuenta.',
      },
      {
        question: '¿Quién puede actualizar mi web?',
        answer: `Tu proveedor actual, si tienes uno. Si no, yo: Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia. Hago estas actualizaciones a distancia, en toda Francia. Actualización de WordPress, Joomla o PHP: 190${NBSP}€ para una web corporativa, 390${NBSP}€ para una tienda o una web cargada, desde 690${NBSP}€ para un software de gestión. Web ya caída: desde 190${NBSP}€. Mantenimiento: de 100 a 300${NBSP}€ al mes.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para saber más',
    intro: `Las guías para pasar a una versión de PHP con soporte y a Joomla${NBSP}6.`,
  },
  contactCta: {
    title: '¿Alguna de estas fechas afecta a tu web?',
    description: `Envíame la dirección de tu web. Te digo por escrito en 24${NBSP}horas qué usa y qué hay que prever, sin compromiso.`,
    button: 'Enviar la dirección de la web',
  },
}
