import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  BLIND_COPY_ADVICE_SOURCE,
  CHANGE_OF_ADDRESS_DECLARATION_SOURCE,
  EMAIL_ADDRESS_CHANGE_TEMPLATE_DOCX_PATH,
  EMAIL_ADDRESS_CHANGE_TEMPLATE_PDF_PATH,
  EMAIL_ADDRESS_CHANGE_TEMPLATE_UPDATED_AT,
  EMAIL_ADDRESS_CHANGE_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/emailAddressChange/pageShared'
import { GMAIL_HELP_PAGE_URLS } from '~/core/constants/gmailSendAsCheck/pageShared'

export const EMAIL_ADDRESS_CHANGE_TEMPLATE_CONTENT_ES: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Cambio de correo electrónico: plantilla gratis (Word, PDF)',
    description:
      'Mensaje para avisar de tu cambio de correo, respuesta automática y lista de cuentas que actualizar: plantilla gratis en francés, en Word, PDF y Excel.',
    inLanguage: 'es',
    schemaAbout:
      'Plantilla en francés de un mensaje para anunciar un cambio de dirección de correo, un texto de respuesta automática y una lista de cuentas que actualizar',
  },
  breadcrumbLabel: 'Cambio de dirección de correo',
  shareImage: {
    titleLines: ['Cambio de correo', 'mensajes listos para copiar'],
    highlight: 'Cambio de correo',
    subtitle: 'Mensaje a tus contactos, respuesta automática y lista de cuentas que actualizar, en Word, PDF y Excel',
    badge: 'Gratis, sin registro',
    icon: 'fileText',
    alt: 'Plantilla gratis en francés para un cambio de dirección de correo: mensajes para avisar a tus contactos, respuesta automática y lista de cuentas que actualizar en Word, PDF y Excel, para descargar sin registro en dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Cambio de dirección de correo',
    titleAfter: ': plantilla de mensaje gratis en francés, Word, PDF y Excel (+ lista de cuentas que actualizar)',
    reassurances: ['3 mensajes listos para copiar', '38 cuentas que marcar, por familias', 'Sin registro ni e-mail'],
    aboutTitle: 'Sobre la plantilla',
    description:
      'Se cambia de dirección de correo por tres motivos: dejas a tu proveedor de internet y la dirección que venía con él, pasas a una dirección con tu propio dominio para tu actividad, o la antigua se ha vuelto incómoda (un apodo de adolescente, un buzón ahogado en publicidad). En los tres casos quedan dos tareas: avisar a tus contactos y sustituir la dirección antigua allí donde sirve de identificador. La página 1 de la plantilla, escrita en francés, da los mensajes que enviar, la página 2 las cuentas que repasar, y el Excel cuenta lo que falta. Más abajo tienes el texto de los mensajes en español.',
    authorIntro: 'Plantilla preparada por',
    authorBio:
      'desarrollador de aplicaciones de gestión cerca de Rennes, en Francia. Antes de escribir esta página, el 14 de diciembre de 2026, releí la página de ayuda de Google sobre Gmailify y el acceso POP y la ficha de Service-Public sobre la declaración de cambio de dirección.',
    updatedAt: EMAIL_ADDRESS_CHANGE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Descarga gratuita',
    lead: 'Para autónomos, artesanos y pequeñas empresas que cambian de dirección profesional, y para particulares que dejan la dirección de su proveedor de internet. Tres archivos en francés, sin formulario: el Word se copia y se modifica, el PDF se imprime para marcar a boli, el Excel sigue las cuentas y completa los mensajes.',
    files: [
      {
        label: 'Descargar la plantilla PDF',
        href: EMAIL_ADDRESS_CHANGE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 páginas, en francés',
      },
      {
        label: 'Descargar la versión Excel',
        href: EMAIL_ADDRESS_CHANGE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 hojas, contador calculado, en francés',
      },
      {
        label: 'Descargar la versión Word',
        href: EMAIL_ADDRESS_CHANGE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 páginas, editable, en francés',
      },
    ],
    footnote:
      'Plantilla de uso libre, para adaptar a tu situación. La lista da nombres de familias y de organismos, no los pasos de cada sitio web, que cambian a menudo. No es un consejo jurídico.',
  },
  contents: {
    anchorId: 'contenido',
    eyebrow: 'Qué contiene la plantilla',
    title: 'Tres mensajes para copiar, una lista de cuentas que marcar y, en el Excel, un contador',
    intro:
      'El PDF y el Word ocupan dos páginas A4: los mensajes por delante, la lista de cuentas por detrás. En los mensajes, cada mención entre corchetes se sustituye por la tuya: [nouvelle adresse] (dirección nueva), [date] (fecha), [nom de l’entreprise] (nombre de la empresa). El Excel convierte la lista en una tabla de seguimiento y rellena los mensajes a partir de unas celdas amarillas.',
    documents: [
      {
        title: 'Los mensajes para avisar',
        format: 'Página 1 del PDF y del Word, hoja «Messages à copier» del Excel',
        items: [
          'Un recuadro «Vos repères»: dirección antigua, dirección nueva, fecha desde la que se usa la nueva, fecha hasta la que se lee la antigua',
          'Mensaje a tus clientes y proveedores, con su asunto: la dirección nueva, la fecha, los ficheros que deben corregir (pedidos, facturas, recordatorios) y una frase que dice que nada más cambia, datos bancarios incluidos',
          'Mensaje a familiares y amigos, más corto, que piensa en los grupos y listas donde alguien te apuntó: asociación, colegio, familia',
          'Respuesta automática para la dirección antigua, en dos versiones: «tu mensaje me ha llegado» mientras funciona el reenvío, «vuelve a enviarlo» cuando el buzón ya no se lee',
          'Una línea para añadir a tu firma durante unos meses: «Nouvelle adresse : …» (dirección nueva)',
          'El orden aconsejado en cinco casillas, con la fecha de cada paso',
        ],
      },
      {
        title: 'La lista de cuentas que actualizar',
        format: 'Página 2 del PDF y del Word, hoja «Comptes à mettre à jour» del Excel',
        items: [
          '38 líneas en 8 familias, cada una con su casilla y su columna «fait le» (hecho el)',
          'Primero, identidad y seguridad: cuenta de Apple, Google o Microsoft, gestor de contraseñas, identidad digital',
          'Administraciones, con los nombres que se usan en Francia: impots.gouv.fr (hacienda), Ameli (seguro de salud), CAF o MSA (prestaciones familiares), France Travail (empleo), Urssaf, caja de pensiones, ANTS (permiso de conducir y documentos del vehículo), ayuntamiento y colegio',
          'Banco y seguros, energía, teléfono e internet, salud, empleador o clientes, tiendas en línea, suscripciones y redes sociales',
          'Para un profesional: firma de correo, tarjetas de visita, presupuestos y facturas, sitio web, ficha de Google, directorios, dominio y alojamiento, programas de facturación',
          'Cuatro líneas libres, el contador «cuentas actualizadas … de …» y un recuadro para encontrar las cuentas olvidadas',
        ],
      },
      {
        title: 'La tabla de seguimiento',
        format: 'Hojas «Comptes à mettre à jour» y «Par famille» del Excel, sin equivalente en el PDF',
        items: [
          'Una línea por cuenta: cuenta u organismo, familia, «dirección antigua sustituida» (Oui, Non, Sans objet: sí, no, no procede), fecha, observación; 38 líneas rellenadas y 22 libres',
          'Arriba, el contador «hecho / total», lo que falta y la parte ya hecha; una línea marcada «Sans objet» sale del total',
          'Un aviso en las líneas marcadas «Oui» sin fecha',
          'Hoja «Par famille»: para cada familia, las cuentas por hacer, hechas y pendientes',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'como-rellenar',
    eyebrow: 'Cómo usarla',
    title: 'Cambiar de dirección de correo en el orden correcto, en cuatro pasos',
    intro:
      'El error clásico es cerrar la dirección antigua demasiado pronto: mientras una cuenta siga ligada a ella, es ahí donde llega el enlace para cambiar una contraseña. El orden de abajo lo evita.',
    steps: [
      {
        label: 'Paso 1',
        title: 'Mantener abierta la dirección antigua y reenviarla',
        description:
          'Crea la dirección nueva y no toques la antigua. En la antigua, configura el reenvío de los mensajes a la nueva y luego una respuesta automática con la versión A de la plantilla. Los dos ajustes están en tu buzón antiguo y solo funcionan mientras ese buzón exista.',
      },
      {
        label: 'Paso 2',
        title: 'Avisar a tus contactos',
        description:
          'Envía el mensaje 1 a tus clientes y proveedores y el mensaje 2 a familiares y amigos, desde la dirección nueva para que puedan responder a ella. Si escribes a varias personas a la vez, pon sus direcciones en copia oculta (CCO). Añade a tu firma la línea de la dirección nueva.',
      },
      {
        label: 'Paso 3',
        title: 'Actualizar las cuentas, una a una',
        description:
          'Empieza por la familia «En premier»: las cuentas que sirven para identificarte o para recuperar una contraseña. Después las administraciones, el banco y el resto. Marca la casilla y anota la fecha; en el Excel, elige «Oui» y el contador avanza. Cada mensaje que todavía llega por el reenvío te enseña una cuenta olvidada.',
      },
      {
        label: 'Paso 4',
        title: 'Cerrar la dirección antigua al cabo de varios meses',
        description:
          'Cuando lleve varios meses sin llegar nada útil a la dirección antigua, pasa la respuesta automática a la versión B y cierra el buzón. Si depende de un proveedor de internet que vas a dejar, pregúntale antes de darte de baja cuánto tiempo y en qué condiciones sigue accesible.',
      },
    ],
  },
  rules: {
    anchorId: 'normas',
    eyebrow: 'Lo que conviene saber',
    title: 'Enero de 2027: si leías esta dirección en Gmail',
    intro:
      'Mucha gente lee en Gmail una dirección alojada en otro proveedor. Google ha anunciado el fin de dos funciones que servían para eso: es uno de los motivos para cambiar de dirección, o de montaje. Dos hechos leídos en la página de ayuda de Google el 14 de diciembre de 2026, y después dos pistas para avisar a todo el mundo.',
    facts: [
      {
        contextLabel: 'Gmail, enero de 2027',
        title: 'Fin de Gmailify y de «Consultar el correo de otras cuentas»',
        text: 'La página de ayuda de Google sobre los cambios en Gmailify y POP en Gmail anuncia que Gmail retira dos funciones: Gmailify, y la recogida por POP del correo de otra cuenta, «Consultar el correo de otras cuentas». Dejan de admitir nuevos usuarios después del primer trimestre de 2026, y Google escribe: «Los usuarios que ya tengan la función podrán seguir utilizándola hasta enero del 2027.»',
        sourceName: 'Ayuda de Gmail',
        sourceUrl: `${GMAIL_HELP_PAGE_URLS.gmailifyAndPop}?hl=es`,
      },
      {
        contextLabel: 'Gmail, lo que queda',
        title: 'Lo que Google propone en su lugar',
        text: 'Según la misma página, los mensajes ya sincronizados se conservan en Gmail. Para lo que viene cita dos vías: configurar un reenvío automático desde el otro buzón hacia Gmail, o añadir la otra cuenta en la aplicación móvil de Gmail, que se conecta a ella por IMAP. Para una cuenta de trabajo o de centro educativo, remite al administrador y a Google Workspace.',
        sourceName: 'Ayuda de Gmail',
        sourceUrl: `${GMAIL_HELP_PAGE_URLS.gmailifyAndPop}?hl=es`,
      },
      {
        contextLabel: 'En Francia, Service-Public',
        title: 'Una declaración para varios organismos',
        text: 'En Francia, el servicio en línea «Déclaration de changement d’adresse» está pensado ante todo para las mudanzas, pero su ficha indica que también permite comunicar un cambio de dirección de correo electrónico y de número de teléfono. Enumera los organismos que la reciben, entre ellos hacienda, France Travail y cajas de pensiones, y precisa que no vale para algunos, como la Caf, la MSA, la CPAM y EDF: en ellos la dirección se corrige en el espacio en línea. Otros países tienen sus propios servicios; la lista sirve de recordatorio de las familias que repasar.',
        sourceName: CHANGE_OF_ADDRESS_DECLARATION_SOURCE.name,
        sourceUrl: CHANGE_OF_ADDRESS_DECLARATION_SOURCE.url,
      },
      {
        contextLabel: 'Envío a varias personas',
        title: 'Las direcciones en copia oculta',
        text: 'Avisar a toda tu libreta de direcciones con un solo mensaje enseña la dirección de cada uno a todos los demás si están en «Para» o en «CC». En sus consejos a los profesionales del sector social, la CNIL, la autoridad francesa de protección de datos, recomienda poner las direcciones en copia oculta cuando se escribe a varias personas, para no revelar sus nombres y direcciones a los demás. Yo hago lo mismo en cualquier envío a un grupo, y el mensaje 1 de la plantilla lo recuerda.',
        sourceName: BLIND_COPY_ADVICE_SOURCE.name,
        sourceUrl: BLIND_COPY_ADVICE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Cambio de dirección de correo: tus preguntas',
    questions: [
      {
        question: '¿La plantilla es de verdad gratis?',
        answer:
          'Sí. El Word, el PDF y el Excel se descargan sin registro ni dirección de e-mail, y puedes modificarlos, imprimirlos y reutilizarlos cuanto quieras. Única contrapartida: una línea «plantilla propuesta por Dibodev» en el pie de página, que puedes quitar.',
      },
      {
        question: '¿Cómo aviso a mis contactos de que he cambiado de correo?',
        answer:
          'Con un mensaje corto, enviado desde la dirección nueva, que diga cuatro cosas: la dirección nueva, la fecha desde la que usarla, hasta cuándo se lee la antigua, y que nada más cambia. En un mensaje profesional, añade los ficheros que el destinatario debe corregir (adónde envía facturas y pedidos) y precisa que tus datos bancarios siguen siendo los mismos: un mensaje que anuncia nuevos datos de contacto vuelve prudente a la gente, así que despeja la duda.',
      },
      {
        question: '¿Tienes el mensaje en español?',
        answer:
          'Los archivos están en francés; aquí va el mismo mensaje profesional en español. «Hola: a partir del [fecha], [nombre de la empresa] cambia de dirección de correo. Te agradecemos que escribas desde ahora a [dirección nueva] y que sustituyas la antigua en tus contactos y en tus ficheros (pedidos, facturas, recordatorios). La dirección antigua, [dirección antigua], se seguirá leyendo hasta el [fecha]: ningún mensaje se pierde mientras tanto. Nada más cambia: mismo teléfono, mismas personas de contacto, mismos datos bancarios. Un saludo, [nombre].»',
      },
      {
        question: '¿Qué respuesta automática pongo en la dirección antigua?',
        answer:
          'Mientras tus mensajes se reenvían a la dirección nueva, dilo: «Tu mensaje me ha llegado, no hace falta que lo reenvíes. A partir de ahora, escribe a…». Cuando el buzón antiguo ya no se lee, cambia el texto: «Esta dirección ya no se consulta; vuelve a enviar tu mensaje a…». La plantilla da las dos versiones en francés. Evita poner un número de móvil personal: una respuesta automática también sale hacia los remitentes de publicidad.',
      },
      {
        question: '¿Cuándo conviene cambiar de dirección de correo?',
        answer:
          'Hay tres casos habituales. Cambias de proveedor de internet y tu dirección lleva su nombre. Empiezas o haces crecer una actividad y pasas a una dirección con tu propio dominio, que ya no depende de un operador. O la dirección se ha vuelto incómoda, por su nombre o por la publicidad que recibe. Desde el anuncio de Google sobre Gmail hay un cuarto: la dirección que leías en Gmail con «Consultar el correo de otras cuentas» dejará de llegar allí por esa vía.',
      },
      {
        question: '¿Cuánto tiempo mantengo la dirección antigua?',
        answer:
          'Varios meses, y un año entero si puedes: algunos mensajes solo llegan una vez al año, como el aviso de vencimiento de un seguro o la renovación de un dominio. La buena señal no es una fecha sino el silencio: cuando hace mucho que no llega nada útil por el reenvío, puedes cerrarla. Si la dirección depende de un proveedor que vas a dejar, pregúntale antes de darte de baja qué pasa con ella.',
      },
      {
        question: '¿Qué cuentas actualizo primero?',
        answer:
          'Las que abren las demás: la cuenta de Apple, Google o Microsoft de tu teléfono y de tu ordenador, tu gestor de contraseñas, tu identidad digital. Comprueba tanto la dirección de inicio de sesión como la de recuperación. Después vienen el banco y las administraciones, y luego todo lo que envía facturas. Si eres profesional, no olvides el contacto del titular de tu dominio: a esa dirección llegan los avisos de renovación.',
      },
      {
        question: 'Leía esta dirección en Gmail: ¿me afecta enero de 2027?',
        answer:
          'Si Gmail recogía los mensajes de tu otro buzón con «Consultar el correo de otras cuentas» o con Gmailify, sí: Google indica que los usuarios que ya las tienen conservan estas funciones hasta enero de 2027. El reenvío automático desde el otro buzón hacia Gmail es una de las dos vías que Google cita para lo que viene. Para saber dónde está alojada tu dirección y qué deja de funcionar, haz el test «Gmail, enero de 2027: ¿mi dirección está afectada?».',
      },
      {
        question: '¿Cómo funciona la versión Excel?',
        answer:
          'Tres hojas, en francés. «Comptes à mettre à jour»: una línea por cuenta, eliges Oui, Non o Sans objet, y el contador «hecho / total» se calcula. «Par famille» muestra cómo vas con las administraciones, el banco, la salud y las demás. «Messages à copier»: rellenas diez celdas amarillas (direcciones, fechas, nombre) y los tres mensajes se completan solos, listos para pegar en tu correo.',
      },
    ],
  },
  excelLimits: {
    title: '¿Cuándo una lista ya no basta?',
    description:
      'Cuando el cambio afecta a toda una empresa, con varios buzones, un dominio, un sitio web y programas que envían presupuestos y facturas, hay que configurar el correo, el dominio y los envíos en el orden correcto para no perder ningún mensaje. Cuéntame tu situación: te respondo en 24 horas, y si basta con un ajuste sencillo, te lo digo.',
    button: 'Hablar de mi proyecto',
    toolPageLinkLabel: 'Gmail, enero de 2027: ¿mi dirección está afectada?',
  },
}
