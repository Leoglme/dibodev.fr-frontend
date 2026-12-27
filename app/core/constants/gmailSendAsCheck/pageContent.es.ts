import type { DibodevGmailSendAsCheckPageContent } from '~/core/types/DibodevGmailSendAsCheckPage'
import { GMAIL_HELP_PAGE_URLS } from '~/core/constants/gmailSendAsCheck/pageShared'
import { NBSP } from '~/core/constants/typography'

const THIRD_PARTY_CHANGES_URL: string = `${GMAIL_HELP_PAGE_URLS.thirdPartyChanges}?hl=es`
const THIRD_PARTY_CHANGES_SOURCE_NAME: string = 'Ayuda de Gmail, cuentas de correo de terceros'

export const GMAIL_SEND_AS_CHECK_PAGE_ES: DibodevGmailSendAsCheckPageContent = {
  meta: {
    title: 'Gmail 2027: «Enviar como» se mantiene, prueba gratuita',
    description:
      'Google cambió de opinión: «Enviar como» se mantiene en Gmail. Solo la recogida por POP3 de otra dirección se retira en enero de 2027. Prueba tu dirección.',
    inLanguage: 'es',
    schemaAbout:
      'Mantenimiento de «Enviar como», fin de «Consultar el correo de otras cuentas» y de Gmailify en Gmail en enero de 2027',
  },
  breadcrumbLabel: 'Gmail, enero de 2027: ¿mi dirección está afectada?',
  shareImage: {
    titleLines: ['Gmail 2027: ¿mi dirección', 'está afectada?'],
    highlight: 'afectada',
    subtitle: '«Enviar como» se mantiene, la recogida se retira: prueba gratuita',
    badge: 'Prueba gratuita',
    alt: 'Gmail, enero de 2027: ¿mi dirección está afectada? Prueba gratuita de Dibodev',
  },
  hero: {
    titleBefore: '«Enviar como» se mantiene en Gmail, la recogida de correo se retira: ¿tu dirección está ',
    titleHighlight: 'afectada',
    titleAfter: '?',
    reassurances: [
      'Gratis, sin registro',
      'Resultado en un minuto',
      'Página de Google revisada el 27 de diciembre de 2026',
    ],
    description:
      'Google ha dado marcha atrás. El 14 de diciembre de 2026, su página de ayuda todavía anunciaba el fin del ajuste «Enviar como» para las direcciones alojadas en otros proveedores. Desde su actualización del 16 de diciembre de 2026, dice lo contrario: ese ajuste se mantiene. Lo que deja de funcionar a partir de enero de 2027 es la recogida: Gmail ya no irá a buscar los correos de otra dirección (ajuste «Consultar el correo de otras cuentas»). Están afectadas las direcciones profesionales con tu nombre de dominio alojadas en OVHcloud, o2switch, IONOS u otro proveedor de hosting, y las direcciones de los operadores franceses Orange, Free y SFR, de Outlook o de Yahoo, cuando Gmail recoge sus correos. Escribe tu dirección: la herramienta lee dónde está alojada, te hace tres preguntas y te dice qué deja de funcionar para ti y qué hacer.',
    authorIntro: 'Herramienta creada por',
    authorBio: `desarrollador freelance cerca de Rennes, Francia. Mi propia dirección profesional está alojada en o2switch y la leo en un Gmail gratuito: probé las soluciones el 19 de noviembre de 2026. Configuro el correo de pequeñas empresas a distancia y respondo en 24${NBSP}h.`,
  },
  checker: {
    addressLabel: 'Tu dirección de correo profesional',
    addressPlaceholder: 'contacto@miempresa.es',
    addressHint:
      'A la herramienta solo se le envía el nombre de dominio (lo que va después de la @), nunca el principio de la dirección. La herramienta lee los servidores de correo públicos de ese dominio: no se envía ningún correo ni se pide ninguna contraseña. Solo se guardan el dominio y su resultado, para estadísticas.',
    submit: 'Probar mi dirección',
    checking: 'Leyendo el dominio…',
    questionsTitle: 'Tres preguntas para terminar',
    questionsIntro:
      'Saber dónde está alojada tu dirección no dice cómo la usas. Responde a lo que sepas: «no lo sé» es una respuesta.',
    questions: {
      reading: {
        label: '¿Dónde lees los correos de esta dirección?',
        hint: '',
        options: {
          inGmail: 'En Gmail, con mi cuenta @gmail.com',
          elsewhere: 'En otro sitio (webmail, Outlook, Thunderbird…)',
        },
      },
      sending: {
        label: 'Cuando escribes desde Gmail, ¿qué dirección ven tus destinatarios?',
        hint: 'Es la dirección de la línea «De» de un mensaje nuevo.',
        options: {
          domainAddress: 'Mi dirección @{domain}',
          gmailAddress: 'Mi dirección @gmail.com',
          unknown: 'No lo sé',
        },
      },
      receiving: {
        label: 'En Gmail, ¿tu dirección aparece en la línea «Consultar el correo de otras cuentas»?',
        hint: 'En el ordenador: rueda dentada, «Ver todos los ajustes», pestaña «Cuentas e importación».',
        options: {
          listed: 'Sí, aparece',
          notListed: 'No, la línea está vacía',
          unknown: 'No lo he mirado',
        },
      },
    },
    resultLabel: 'Tu resultado',
    idleTitle: 'Escribe tu dirección para empezar',
    idleText:
      'La herramienta dice dónde están alojados tus correos, en Google o en otro proveedor, y luego, tras tres preguntas, qué deja de funcionar para ti a partir de enero de 2027: la recepción en Gmail, o nada. El envío con tu dirección, en cambio, sigue.',
    loadingTitle: 'Leyendo el dominio…',
    loadingText: 'Leo los servidores de correo de este nombre de dominio. Unos segundos.',
    errorTitles: {
      invalid: 'Dirección a corregir',
      unreachable: 'Dominio inaccesible',
      rateLimited: 'Demasiadas comprobaciones',
      failed: 'Comprobación imposible',
    },
    errorTexts: {
      invalid:
        'Escribe una dirección de correo, como contacto@miempresa.es, o un nombre de dominio: solo se usa lo que va después de la @.',
      unreachable: 'Los servidores de {domain} no respondieron: inténtalo de nuevo en un momento.',
      rateLimited: 'Has lanzado muchas comprobaciones en poco tiempo. Inténtalo de nuevo en unos minutos.',
      failed: 'Algo ha fallado de mi lado. Inténtalo de nuevo en un momento, o escríbeme tu dirección.',
    },
    hostingTitle: 'Dónde están tus correos',
    hostingLines: {
      gmailAddress: '{domain} es una dirección de Gmail: está alojada en Google.',
      googleHosted: 'Los correos de {domain} están alojados en Google (Google Workspace).',
      consumerMailbox: '{domain} es un servicio de correo alojado fuera de Google.',
      thirdParty: 'Los correos de {domain} están alojados en {host}, no en Google.',
      noMailSetup: '{domain} no tiene ningún servidor de correo: este dominio no recibe correo.',
      invalidDomain: '',
    },
    unknownHostName: 'un proveedor que la herramienta no reconoce (servidor {mxHost})',
    pendingTitle: 'Dirección alojada fuera de Google',
    pendingText:
      'Puede estar afectada, según cómo lleguen sus correos a Gmail. Responde a las tres preguntas: el veredicto aparece aquí.',
    verdictTitles: {
      bothAffected: 'Afectada: la recepción deja de funcionar, el envío sigue',
      sendingAffected: 'No afectada: «Enviar como» se mantiene',
      receivingAffected: 'Afectada: la recepción en Gmail deja de funcionar',
      notAffected: 'No afectada, con tus ajustes actuales',
      toCheck: 'Por comprobar en Gmail: un minuto',
      notInGmail: 'No afectada: no usas Gmail para esta dirección',
      googleHosted: 'No afectada: dirección alojada en Google',
      gmailAddress: 'No afectada: es una dirección de Gmail',
      noMailSetup: 'Ningún servicio de correo en este dominio',
      invalidDomain: 'Dominio no encontrado',
    },
    verdictTexts: {
      bothAffected:
        'A partir de enero de 2027, según Google, Gmail ya no recogerá los correos de tu dirección @{domain} en {host}: el ajuste «Consultar el correo de otras cuentas» deja de funcionar. Los correos nuevos se quedarán en {host}, sin llegar a Gmail. Los que ya han llegado se quedan. El envío con @{domain}, en cambio, sigue: el ajuste «Enviar como» se mantiene, según la página de ayuda de Google actualizada el 16 de diciembre de 2026.',
      sendingAffected:
        'Buena noticia: puedes seguir escribiendo desde Gmail con tu dirección @{domain}. Google había anunciado el fin del ajuste «Enviar como». Su página de ayuda, actualizada el 16 de diciembre de 2026, dice ahora que se mantiene. Y Gmail no recoge tus correos en {host}: si llegan a Gmail, es por un reenvío, que sigue funcionando. No hay nada que hacer.',
      receivingAffected:
        'A partir de enero de 2027, según Google, Gmail ya no recogerá los correos de tu dirección @{domain} en {host}: el ajuste «Consultar el correo de otras cuentas» deja de funcionar. Los correos nuevos se quedarán en {host}, sin llegar a Gmail. Los que ya han llegado se quedan. Y si quieres escribir con tu dirección @{domain} desde Gmail, el ajuste «Enviar como» sigue disponible.',
      notAffected:
        'Tu dirección no aparece en la línea «Consultar el correo de otras cuentas»: si tus correos @{domain} llegan a Gmail, es por un reenvío automático configurado en {host}, que Google no toca. No hay nada que hacer. Y si algún día quieres escribir a tus clientes con tu dirección @{domain} desde Gmail, el ajuste «Enviar como» sigue disponible.',
      toCheck:
        'Tu dirección está alojada en {host}: está afectada si Gmail recoge sus correos. Abre Gmail en un ordenador, la rueda dentada, «Ver todos los ajustes», pestaña «Cuentas e importación», y lee la línea «Consultar el correo de otras cuentas».',
      notInGmail:
        'El cambio de enero de 2027 solo afecta a Gmail. Si lees y envías tus correos @{domain} en el webmail de tu proveedor, en Outlook, Thunderbird o Apple Mail, nada cambia para ti.',
      googleHosted:
        'Los correos de {domain} ya están en Google: Gmail no tiene que ir a buscarlos a otro sitio, y la recogida que se retira en enero de 2027 no te afecta. Google escribe también que «Enviar como» sigue estando disponible para las cuentas de Google Workspace. No hay nada que hacer para {domain}.',
      gmailAddress:
        'Google lo escribe: enviar con otra dirección de Gmail sigue siendo posible. El cambio de enero de 2027 afecta a la recogida de las direcciones alojadas en otros proveedores. Si también tienes una dirección con tu nombre de dominio, prueba esa.',
      noMailSetup:
        'Ninguna dirección @{domain} puede recibir correo. Comprueba lo que va después de la @ en tu dirección profesional y repite la prueba.',
      invalidDomain:
        'Ningún servidor responde para {domain}: el nombre está mal escrito, caducado o aún sin registrar. Comprueba lo que va después de la @ en tu dirección.',
    },
    stepsTitle: 'Qué hacer, en orden',
    verdictSteps: {
      bothAffected: [
        'Antes de enero: crea en {host} un reenvío automático de tu dirección @{domain} a tu dirección de Gmail, para seguir recibiendo.',
        'No cambies nada en la línea «Enviar como»: sigues escribiendo con @{domain} desde Gmail.',
        'Envíate un correo de prueba desde otra dirección, y mira también la carpeta Spam de Gmail.',
      ],
      receivingAffected: [
        'Crea en {host} un reenvío automático de tu dirección @{domain} a tu dirección de Gmail: Google confirma que el reenvío sigue funcionando.',
        'Envíate un correo de prueba desde otra dirección, y mira también la carpeta Spam de Gmail.',
        'Conserva el acceso al webmail de {host}: ahí se quedan los correos si el reenvío deja de funcionar algún día.',
      ],
      toCheck: [
        'Línea «Consultar el correo de otras cuentas»: si tu dirección @{domain} aparece ahí, la recepción deja de funcionar en enero de 2027. Si no aparece y tus correos llegan, es un reenvío: sigue funcionando.',
        'Vuelve aquí y cambia tu respuesta a la tercera pregunta: la herramienta te indica los pasos que seguir.',
      ],
    },
    hostGuideTitle: 'La guía para tu correo',
    disclaimer:
      'La herramienta lee dónde está alojado el dominio; no ve los ajustes de tu Gmail. El veredicto se basa en tus respuestas y en la página de ayuda de Google revisada el 27 de diciembre de 2026. Google no ha dado un día concreto.',
    idleCtaIntro: `¿Prefieres que lo mire yo? Envíame tu dirección: te digo en 24${NBSP}h qué está afectado y qué solución te conviene.`,
    idleCtaLabel: 'Pedir una opinión gratuita',
    ctaIntro: `Puedo ocuparme a distancia: reenvío, ajustes del nombre de dominio, paso a Google Workspace, pruebas de envío. Primera opinión gratuita en 24${NBSP}h, y si te basta con un ajuste gratuito, te lo digo.`,
    ctaLabel: 'Enviar mi resultado',
  },
  mobileContactBar: {
    text: '¿Necesitas ayuda con tu dirección?',
    buttonLabel: 'Pedir una opinión gratuita',
  },
  summary: {
    eyebrow: 'En resumen',
    text: 'Google ha dado marcha atrás: su página de ayuda, actualizada el 16 de diciembre de 2026, dice que «Enviar como» sigue disponible en Gmail para las direcciones alojadas en otros proveedores. Lo que deja de funcionar en enero de 2027 es la recogida: Gmail ya no irá a buscar los correos de otro buzón («Consultar el correo de otras cuentas»), y Gmailify se retira. Una dirección profesional alojada en OVHcloud, o2switch o IONOS y recogida por un Gmail gratuito está, por tanto, afectada solo en la recepción. Basta con un reenvío automático creado en el proveedor: recibes en Gmail y sigues respondiendo ahí con tu dirección.',
    dateLabel: 'Página de ayuda de Google revisada el 27 de diciembre de 2026. Google no da un día concreto.',
  },
  facts: {
    anchorId: 'que-deja-de-funcionar',
    eyebrow: 'Lo que dice Google',
    title: 'Qué deja de funcionar en Gmail en enero de 2027, y qué se mantiene',
    intro:
      'Seis hechos, cada uno leído el 27 de diciembre de 2026 en la página de ayuda de Google, actualizada el 16 de diciembre de 2026.',
    facts: [
      {
        contextLabel: 'Desde el 16 de diciembre de 2026',
        title: '«Enviar como» se mantiene para las direcciones alojadas en otros proveedores',
        text: 'Google escribe: «Gmail ha decidido mantener la compatibilidad con la función “Enviar como” para direcciones que no sean de Gmail». El 14 de diciembre de 2026, la misma página todavía anunciaba el fin de este ajuste. En Gmail, se llama «Enviar como», en la pestaña «Cuentas e importación».',
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Envío',
        title: 'Nada que cambiar si ya escribes con tu dirección',
        text: '«Si actualmente envías correos desde otra dirección en Gmail, no tienes que hacer nada en tu configuración actual». Google precisa que esto incluye «los dominios personalizados que usen un servidor de correo saliente (SMTP) externo»: es el caso de una dirección con tu nombre de dominio que envía por el servidor de su proveedor.',
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Enero de 2027',
        title: '«Consultar el correo de otras cuentas» (recogida por POP3) deja de funcionar',
        text: 'Google escribe: «Gmail en la Web dejará de recibir correos de cuentas de terceros mediante POP». Gmail ya no irá, pues, a buscar los correos de otro buzón. Gmailify se retira al mismo tiempo.',
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Desde enero de 2026',
        title: 'Los ajustes nuevos ya están cerrados',
        text: 'Según el calendario de Google, desde enero de 2026 ya no se puede crear una recogida por POP ni activar Gmailify, y Google añade: «Las configuraciones actuales seguirán funcionando mientras cambias a otra opción». Una recogida que funciona hoy funciona, por tanto, hasta su eliminación, en enero de 2027.',
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Calendario',
        title: 'No se anuncia ningún día concreto',
        text: 'El calendario de Google tiene cuatro etapas: anuncio en septiembre de 2025, cierre de los ajustes nuevos en enero de 2026, confirmación en diciembre de 2026 de que «Enviar como» se mantiene, y luego eliminación de Gmailify y de la recogida por POP en enero de 2027. La página no da ningún día.',
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Soluciones',
        title: 'Google recomienda cuatro opciones, entre ellas el reenvío',
        text: 'A quien lee otra dirección en Gmail en el ordenador, Google le recomienda: el sitio web o la aplicación de su proveedor de correo, una aplicación de correo para ordenadores, la aplicación Gmail del móvil, o el reenvío automático del correo a Gmail. Y como «Enviar como» se mantiene, sigues respondiendo desde Gmail con tu dirección.',
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
    ],
    calloutEmphasizedIntro: 'Lo que Google no escribe.',
    calloutText:
      'Google no da ningún día concreto de enero de 2027, y no dice si todas las cuentas se cortarán el mismo día. Corregiré esta página si Google lo aclara.',
  },
  unchanged: {
    anchorId: 'que-sigue-igual',
    eyebrow: 'Lo que sigue',
    title: 'Qué no cambia en enero de 2027',
    intro: 'Escrito por Google en la misma página de ayuda, revisada el 27 de diciembre de 2026.',
    items: [
      {
        title: '«Enviar como», para todas tus direcciones',
        description:
          'En Gmail en el ordenador y en la aplicación Gmail, sigues escribiendo con otra dirección de Gmail, un alias o una dirección alojada en otro proveedor. Google cita los «dominios personalizados, incluidas las direcciones configuradas con un servidor de correo saliente (SMTP) externo».',
      },
      {
        title: 'El reenvío automático a Gmail',
        description:
          'Un reenvío configurado en tu proveedor sigue llevando tus correos a Gmail. Google: «Puedes configurar tu proveedor de correo de terceros para que reenvíe automáticamente los mensajes recibidos a tu dirección de Gmail».',
      },
      {
        title: 'La aplicación Gmail del móvil',
        description:
          'En Android, iPhone y iPad, puedes seguir añadiendo la dirección de otro proveedor como una cuenta aparte, leerla y escribir con ella. Solo las funciones de Gmailify, como la protección contra el spam de Gmail, dejan de aplicarse a esas cuentas.',
      },
      {
        title: 'Los correos que ya han llegado',
        description:
          '«Los mensajes que ya hayas importado de una cuenta de terceros a Gmail permanecerán en tu bandeja de entrada».',
      },
      {
        title: 'Gmail en Outlook, Thunderbird o Apple Mail',
        description: 'Si lees tu dirección de Gmail en un programa de correo, Google lo escribe: «no cambiará nada».',
      },
      {
        title: 'La recogida por POP en la aplicación Gmail para Android',
        description:
          'Google escribe que «puedes seguir consultando cuentas de correo de terceros mediante POP en la aplicación Gmail para Android». Es en Gmail en la Web, el del navegador, donde la recogida deja de funcionar.',
      },
    ],
  },
  gmailSteps: {
    eyebrow: 'Compruébalo tú mismo',
    title: 'Cómo comprobarlo en Gmail en un minuto',
    intro: 'En un ordenador, no en el móvil: estos ajustes no están en la aplicación.',
    steps: [
      {
        label: 'Ajustes',
        title: 'Abre los ajustes de Gmail',
        description:
          'En Gmail en el ordenador, haz clic en la rueda dentada, arriba a la derecha, y luego en «Ver todos los ajustes».',
      },
      {
        label: 'Pestaña',
        title: 'Ve a «Cuentas e importación»',
        description: 'En algunas cuentas, la pestaña se llama «Cuentas».',
      },
      {
        label: 'Envío',
        title: 'Lee la línea «Enviar como»',
        description:
          'Si tu dirección profesional aparece ahí, debajo de tu dirección de Gmail, escribes con ella desde Gmail. Ese ajuste se mantiene: no hay nada que cambiar en esa línea.',
      },
      {
        label: 'Recepción',
        title: 'Lee la línea «Consultar el correo de otras cuentas»',
        description:
          'Si tu dirección aparece ahí, Gmail recoge tus correos en tu proveedor: esa recepción deja de funcionar en enero de 2027. Si la línea está vacía y tus correos llegan igualmente, vienen de un reenvío, que sigue funcionando.',
      },
      {
        label: 'Resultado',
        title: 'Traslada tus respuestas a la prueba',
        description: 'La prueba del principio de esta página te dice entonces qué hacer, y en qué orden.',
      },
    ],
  },
  solutions: {
    anchorId: 'soluciones',
    eyebrow: 'Las soluciones',
    title: `Cinco formas de seguir recibiendo tus correos, desde gratis hasta 8,10${NBSP}€ al mes`,
    intro:
      'Qué conserva cada una, cuánto cuesta y a quién le conviene. Precios de Google para Francia, leídos el 19 de noviembre de 2026.',
    solutionColumnLabel: 'Solución',
    coverageColumnLabel: 'Lo que conservas',
    costColumnLabel: 'Coste',
    rows: [
      {
        name: 'Reenvío automático a Gmail',
        coverage:
          'Sigues recibiendo en Gmail, y respondes ahí con tu dirección profesional gracias a «Enviar como», que se mantiene. Es la solución gratuita completa.',
        price: `0${NBSP}€`,
        priceCondition: 'Ajuste en tu proveedor, antes de enero',
      },
      {
        name: 'Webmail del proveedor',
        coverage:
          'Lees y escribes con tu dirección profesional en la web de tu proveedor. Nada pasa por Gmail, y nada depende de Google.',
        price: `0${NBSP}€`,
        priceCondition: 'Incluido en tu hosting',
      },
      {
        name: 'Programa de correo',
        coverage:
          'Thunderbird, Outlook o Apple Mail leen y envían con tu dirección profesional. Dejas la pantalla de Gmail para esa dirección.',
        price: `0${NBSP}€`,
        priceCondition: 'Thunderbird y Apple Mail son gratuitos',
      },
      {
        name: 'Aplicación Gmail del móvil',
        coverage: 'Tu dirección añadida como una cuenta aparte: lectura y envío, solo en el móvil.',
        price: `0${NBSP}€`,
        priceCondition: 'Android, iPhone y iPad',
      },
      {
        name: 'Google Workspace',
        coverage:
          'Tu dirección profesional pasa a ser un buzón alojado en Google: misma pantalla que Gmail, ningún reenvío que vigilar, y direcciones para un equipo.',
        price: `De 6,80 a 8,10${NBSP}€ sin IVA al mes`,
        priceCondition: `Por buzón: 6,80${NBSP}€ con un año de compromiso, 8,10${NBSP}€ sin él. Prueba de 14 días`,
      },
    ],
    calloutEmphasizedIntro: 'Mi opinión.',
    calloutText: `Para una sola persona, el reenvío gratuito basta: recibes en Gmail y sigues escribiendo ahí con tu dirección profesional. Google Workspace ya no es un paso obligado. Es una elección, útil si quieres un buzón alojado en Google, sin reenvío que vigilar, o direcciones para un equipo, por 81,60 a 97,20${NBSP}€ sin IVA al año y por buzón.`,
  },
  hosts: {
    anchorId: 'proveedores',
    eyebrow: 'En tu proveedor',
    title: 'Dónde crear el reenvío a Gmail, proveedor por proveedor',
    intro:
      'El reenvío se configura en quien aloja la dirección, nunca en Gmail. Páginas oficiales (en francés, como los nombres de los menús) leídas el 19 de noviembre de 2026.',
    hostColumnLabel: 'Proveedor',
    detailColumnLabel: 'Dónde se configura',
    guideColumnLabel: 'Página oficial',
    // Menu labels stay in French: only the French interfaces of these hosts were read.
    rows: [
      {
        name: 'OVHcloud',
        detail:
          'Área de cliente, «Web Cloud», «Emails», pestaña «Redirections», botón «Créer une redirection», con la casilla «Conserver une copie locale».',
        linkLabel: 'Guía de las redirecciones, OVHcloud (en francés)',
        linkUrl:
          'https://docs.ovhcloud.com/fr/guides/web-cloud/email-and-collaborative-solutions/common-email-features/feature-redirections',
      },
      {
        name: 'o2switch',
        detail:
          'En cPanel, herramienta «Redirecteurs»; se queda una copia en el buzón de origen. El propio o2switch desaconseja redirigir a una dirección externa como Gmail, por el riesgo de spam, y recomienda un programa de correo.',
        linkLabel: 'Redirecciones de correo, o2switch (en francés)',
        linkUrl: 'https://faq.o2switch.fr/cpanel/emails/redirecteur-email/',
      },
      {
        name: 'IONOS',
        detail:
          'Área de cliente, sección «Email», la dirección, línea «Redirection», «Ajouter une redirection». El buzón de IONOS conserva el correo y una copia sale hacia Gmail.',
        linkLabel: 'Configurar una redirección, IONOS (en francés)',
        linkUrl:
          'https://www.ionos.fr/assistance/email/mail-basic-setup-configuration-de-base-de-la-messagerie/configurer-une-redirection-de-mails/',
      },
      {
        name: 'Orange',
        detail:
          'En Mail Orange: ajustes, «généralités», «transfert de mails», «Transférer tous les mails vers une autre boîte mail».',
        linkLabel: 'Redirigir tus correos, Orange (en francés)',
        linkUrl:
          'https://assistance.orange.fr/ordinateurs-peripheriques/installer-et-utiliser/l-utilisation-du-mail-et-services-associes/mail-orange/parametrer-la-boite-mail/mail-orange-rediriger-vos-emails-vers-une-autre-boite-mail_196861-741574',
      },
      {
        name: 'La Poste',
        detail:
          'Sin reenvío: La Poste indica que el correo de laposte.net no permite redirigir tus mensajes a otro buzón. Quedan su webmail, su aplicación y la aplicación Gmail del móvil.',
        linkLabel: 'Ayuda de laposte.net (en francés)',
        linkUrl:
          'https://aide.laposte.net/contents/comment-transferer-automatiquement-les-courriers-de-ma-boite-laposte-net-vers-une-autre-adresse-e-mail',
      },
      {
        name: 'Free',
        detail:
          'No he encontrado ningún reenvío automático en la asistencia oficial de Free. Quedan el webmail de Free, un programa de correo y la aplicación Gmail del móvil.',
        linkLabel: 'Ajustes del correo, Free (en francés)',
        linkUrl: 'https://assistance.free.fr/articles/609',
      },
      {
        name: 'SFR',
        detail:
          'No he encontrado ningún reenvío automático en la asistencia oficial de SFR. Quedan SFR Mail, un programa de correo y la aplicación Gmail del móvil.',
        linkLabel: 'Configurar tu correo, SFR (en francés)',
        linkUrl: 'https://assistance.sfr.fr/sfrmail-appli/sfrmail/configurer-messagerie-recevoir-email-sfr.html',
      },
    ],
    calloutEmphasizedIntro: '¿Tu proveedor no está en la lista?',
    calloutText:
      'El principio es el mismo en todas partes: el reenvío (o «redirección»; en francés, «transfert» o «faire suivre») se configura en el área de cliente del proveedor. La prueba del principio de la página también reconoce Infomaniak, Gandi, Hostinger, LWS, Microsoft 365, Zoho y Proton.',
  },
  pitfalls: {
    anchorId: 'trampas',
    eyebrow: 'Las trampas',
    title: 'Cuatro trampas que evitar al cambiar',
    intro: 'Encontradas o comprobadas el 19 de noviembre de 2026, al hacer el cambio en una cuenta de prueba.',
    pitfallLabel: 'El error frecuente',
    items: [
      {
        title: 'Tus correos llegan a spam después del cambio',
        text: 'Cuando una dirección cambia de servidor de envío, el nombre de dominio tiene que autorizarlo, con una línea llamada SPF en sus ajustes. Sin ella, mi primer correo enviado desde Google Workspace llegó a spam. Una vez añadida la línea, el siguiente llegó a la bandeja de entrada.',
        pitfall: 'Probar un minuto después del ajuste: hay que esperar unos minutos a que se lea en todas partes.',
      },
      {
        title: 'Las demás direcciones del dominio',
        text: 'Si pasas a Google Workspace, todo el correo del dominio se va a Google, que avisa de que tendrás que incluir todas las direcciones de correo ya configuradas con tu dominio. Cada dirección existente (contacto@, presupuestos@, facturacion@) tiene que volver a crearse antes del cambio, como buzón o como alias.',
        pitfall:
          'Olvidar una dirección que solo sirve para los formularios de la web o para las facturas: sus correos se pierden sin mensaje de error.',
      },
      {
        title: 'Un reenvío no es un buzón',
        text: 'Gmail puede rechazar un reenvío automático o clasificarlo como spam. Google lo escribe: «El reenvío de correo puede afectar a la autenticación de los mensajes». Conserva el buzón en tu proveedor y ten su webmail a mano.',
        pitfall: 'Eliminar el buzón del proveedor una vez creado el reenvío.',
      },
      {
        title: 'Las herramientas que te piden la contraseña',
        text: 'Hay extensiones y servicios que prometen recoger tu buzón en lugar de Gmail. Mi consejo: desconfía de los que piden la contraseña de tu correo. Ninguna de las cinco soluciones de esta página la necesita.',
        pitfall: 'Dar la contraseña de tu correo a un servicio desconocido para ganar diez minutos.',
      },
    ],
  },
  experience: {
    eyebrow: 'Experiencia',
    title: 'Lo que probé el 19 de noviembre de 2026',
    emphasizedIntro: 'A mí también me afecta.',
    text: 'Mi dirección profesional está alojada en o2switch y la leo en un Gmail gratuito, con los dos ajustes, de los que al final solo uno deja de funcionar: la recogida. El 19 de noviembre de 2026, cuando Google todavía anunciaba el fin de los dos, hice el paso a Google Workspace en una cuenta de Gmail de prueba: la opción de Google Workspace de mejorar la cuenta de Gmail que ya tienes («Mettre à niveau ce compte» en la página francesa) conservó el mismo buzón, la misma contraseña y las 1799 conversaciones, con la dirección antigua y la nueva en el mismo buzón. Desde la primera pantalla hasta que Gmail quedó activado, unos 40 minutos, ajustes del nombre de dominio incluidos. Lo que no he comprobado: la vuelta atrás.',
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Gmail y tu dirección profesional en 2027',
    questions: [
      {
        question: '¿Gmail elimina «Enviar como»?',
        answer:
          'No. El 14 de diciembre de 2026, la página de ayuda de Google todavía anunciaba el fin de este ajuste para las direcciones alojadas en otros proveedores. Desde su actualización del 16 de diciembre de 2026, dice lo contrario: «Gmail ha decidido mantener la compatibilidad con la función “Enviar como” para direcciones que no sean de Gmail». Si ya escribes con tu dirección profesional desde Gmail, no tienes nada que cambiar.',
      },
      {
        question: '¿En qué fecha deja Gmail de ofrecer «Enviar como» y la recogida del correo de otras cuentas?',
        answer:
          '«Enviar como» ya no se retira: la página de ayuda de Google, actualizada el 16 de diciembre de 2026, dice que se mantiene. Para la recogida del correo de otras cuentas, Google escribe «En enero del 2027», sin dar el día, y no dice si todas las cuentas se cortarán el mismo día. Esta página se actualiza si Google concreta o mueve la fecha.',
      },
      {
        question: '¿Gmail deja de usar POP3 en 2027?',
        answer:
          'Sí, para la recogida: a partir de enero de 2027, según Google, Gmail en la Web ya no recogerá por POP3 los correos de una dirección alojada en otro proveedor (ajuste «Consultar el correo de otras cuentas»). Leer tu dirección de Gmail en Outlook o Thunderbird no cambia, y la aplicación Gmail del móvil puede seguir leyendo otra dirección, añadida como una cuenta aparte. El envío con «Enviar como» no cambia.',
      },
      {
        question: 'El final estaba anunciado para enero de 2026: ¿por qué mi recogida de correo sigue funcionando?',
        answer:
          'Varios artículos habían anunciado enero de 2026. Según el calendario de Google, revisado el 27 de diciembre de 2026, enero de 2026 es el momento en que se cerraron los ajustes nuevos: «Las configuraciones actuales seguirán funcionando mientras cambias a otra opción». Una recogida ya configurada funciona, por tanto, hasta su eliminación, en enero de 2027.',
      },
      {
        question: '¿Mi dirección profesional de OVH, o2switch o IONOS está afectada?',
        answer:
          'Sí, si Gmail recoge sus correos con el ajuste «Consultar el correo de otras cuentas»: esa recepción deja de funcionar en enero de 2027. No, si sus correos llegan a Gmail por un reenvío, si la usas en el webmail del proveedor, en Outlook o Thunderbird, o si los correos del dominio están en Google Workspace. En todos los casos, puedes seguir escribiendo con ella desde Gmail: «Enviar como» se mantiene.',
      },
      {
        question: '¿Voy a perder los correos que ya he recibido en Gmail?',
        answer:
          'No. Google lo escribe: «Los mensajes que ya hayas importado de una cuenta de terceros a Gmail permanecerán en tu bandeja de entrada». Lo que deja de funcionar es la llegada de los correos nuevos por «Consultar el correo de otras cuentas».',
      },
      {
        question: '¿Cómo sigo recibiendo en Gmail los correos de mi dirección profesional?',
        answer:
          'Creando un reenvío automático en tu proveedor, de tu dirección profesional a tu dirección de Gmail. Es una de las cuatro opciones que Google recomienda. Conserva el buzón en tu proveedor: según Google, un correo reenviado puede clasificarse como spam. Google aconseja también añadir la dirección de origen al ajuste «Enviar como».',
      },
      {
        question: '¿Cómo sigo enviando con mi dirección profesional desde Gmail?',
        answer: `No tienes que hacer nada: el ajuste «Enviar como» se mantiene, también para una dirección con tu nombre de dominio que envía por el servidor de su proveedor. Google Workspace (de 6,80 a 8,10${NBSP}€ sin IVA al mes y por buzón, precios leídos el 19 de noviembre de 2026) ya no hace falta para eso: es una elección, si quieres un buzón alojado en Google.`,
      },
      {
        question: '¿La aplicación Gmail del móvil está afectada?',
        answer:
          'No para el envío: «Enviar como» también se mantiene en la aplicación móvil Gmail. Y Google escribe que se puede seguir añadiendo la dirección de otro proveedor como una cuenta aparte, leerla y escribir con ella. Solo las funciones de Gmailify, como la protección contra el spam de Gmail, dejan de aplicarse a esas cuentas.',
      },
      {
        question: '¿Mi dirección de Orange, Free, SFR o laposte.net leída en Gmail está afectada?',
        answer:
          'Sí, si Gmail recoge sus correos con el ajuste «Consultar el correo de otras cuentas»: esa recepción deja de funcionar en enero de 2027. Los correos que ya han llegado se quedan. Para después: un reenvío automático cuando el proveedor lo ofrece (Orange lo ofrece, laposte.net escribe que no), su webmail o la aplicación Gmail del móvil. Y puedes seguir escribiendo con esa dirección desde Gmail.',
      },
      {
        question: '¿Qué es Gmailify y qué cambia?',
        answer:
          'Gmailify aplica las funciones de Gmail (antispam, categorías, búsqueda) a un buzón de Yahoo, Outlook u otro conectado a Gmail. Google lo retira al mismo tiempo que la recogida del correo de otras cuentas, en enero de 2027.',
      },
      {
        question: '¿Gmail pasa a ser de pago en enero de 2027?',
        answer: `No. El Gmail gratuito sigue siendo gratuito: solo dejan de funcionar «Consultar el correo de otras cuentas» y Gmailify. «Enviar como» se mantiene. Google Workspace (6,80${NBSP}€ sin impuestos al mes con un año de compromiso, precio leído para Francia) es solo una de las cinco soluciones, y las otras cuatro son gratuitas.`,
      },
      {
        question: '¿Cuánto cuesta Google Workspace para una sola dirección?',
        answer: `En la página de precios de Google para Francia, leída el 19 de noviembre de 2026: Business Starter a 6,80${NBSP}€ sin IVA por usuario y mes con un compromiso de un año, es decir, 81,60${NBSP}€ sin IVA al año. Sin compromiso, leí 8,10${NBSP}€ al mes en la consola de administración, es decir, 97,20${NBSP}€ sin IVA al año. Prueba gratuita de 14 días. Un buzón basta para una persona: las demás direcciones del dominio pueden ser alias suyos.`,
      },
      {
        question: '¿Pasar a Google Workspace hace perder los correos antiguos del Gmail gratuito?',
        answer:
          'No, en mi prueba del 19 de noviembre de 2026: con la opción de mejorar la cuenta de Gmail que ya tienes («Mettre à niveau ce compte» en la página francesa), la cuenta de Gmail gratuita se convirtió en una cuenta de Google Workspace conservando el mismo buzón, la misma contraseña y todos los correos. La dirección de inicio de sesión pasa a ser la del nombre de dominio, y Google Family, Google Fit y Google Nest dejan de estar disponibles en esa cuenta. No he comprobado la vuelta atrás.',
      },
      {
        question: '¿Puedes hacer el ajuste por mí?',
        answer: `Sí, a distancia: miro lo que hay en tu proveedor y en Gmail, te propongo la solución más sencilla, y luego hago los ajustes y las pruebas de envío contigo. El diagnóstico es gratuito, en 24${NBSP}h. Después, desde 90${NBSP}€ para conservar tu Gmail gratuito con un reenvío, desde 190${NBSP}€ para pasarlo a Google Workspace, con el precio anunciado antes de empezar. Y si te basta con un ajuste gratuito, te lo digo.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Las guías de la serie',
    intro:
      'El paso a paso por proveedor, la solución de problemas si tus correos ya no salen, y el paso a Google Workspace contado etapa por etapa.',
  },
  nextTools: {
    eyebrow: 'Otras comprobaciones',
    title: 'Ya que estás',
  },
  contactCta: {
    title: 'Envíame tu dirección profesional',
    description: `Te digo en 24${NBSP}h qué está afectado y qué solución te conviene. Primera opinión gratuita.`,
    button: 'Pedir una opinión gratuita',
  },
}
