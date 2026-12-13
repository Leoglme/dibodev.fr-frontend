import type { DibodevSpfRecordGeneratorPageContent } from '~/core/types/DibodevSpfRecordGeneratorPage'
import {
  DMARC_RFC_SOURCE,
  GOOGLE_SENDER_FAQ_SOURCE,
  GOOGLE_SENDER_GUIDELINES_SOURCE,
  SPF_RFC_SOURCE,
} from '~/core/constants/spfRecordGenerator/pageShared'
import { NBSP } from '~/core/constants/typography'

/** Spanish content of the SPF and DMARC generator page. */
export const SPF_RECORD_GENERATOR_PAGE_ES: DibodevSpfRecordGeneratorPageContent = {
  meta: {
    title: 'Generador SPF y DMARC gratis: registro TXT listo',
    description:
      'Marca tu correo y tus programas de envío: la herramienta escribe tu SPF, cuenta las consultas DNS (límite de 10) y añade un registro DMARC inicial.',
    inLanguage: 'es-ES',
    schemaAbout: 'Registros SPF y DMARC de un nombre de dominio, límite de 10 consultas DNS',
  },
  breadcrumbLabel: 'Generador SPF y DMARC',
  applicationName: 'Generador de registros SPF y DMARC',
  shareImage: {
    titleLines: ['Generador SPF', 'y DMARC gratis'],
    highlight: 'SPF',
    subtitle: 'Marca tu correo y tus programas, y copia el registro TXT listo para pegar en tu proveedor',
    badge: 'Gratis, sin registro',
    alt: 'Generador SPF y DMARC gratis: registro TXT listo para copiar, consultas DNS contadas, en dibodev.fr',
  },
  hero: {
    titleBefore: 'Generador ',
    titleHighlight: 'SPF y DMARC',
    titleAfter: ' gratis',
    intro:
      'Marca todo lo que envía correos en tu nombre: la herramienta de Léo Guillaume, desarrollador en Dibodev, escribe tu registro SPF y un registro DMARC inicial, listos para pegar en tu proveedor de dominio.',
    reassurances: [
      'Valores sacados de la ayuda oficial',
      'Límite de 10 consultas DNS contado',
      'No se envía ni se guarda nada',
    ],
    aboutTitle: 'Sobre el generador',
    description:
      'El SPF es un registro TXT de tu nombre de dominio que lista los servidores autorizados a enviar correos con tu dirección. Solo puede haber uno, que reúna tu correo y cada programa que escribe en tu nombre (newsletters, facturas, tienda online). El generador usa el valor que cada proveedor da en su ayuda oficial, añade tus direcciones IP, cuenta las consultas DNS que tendrán que hacer los destinatarios (10 como máximo según la RFC 7208) y escribe también un registro DMARC en observación (p=none), el primer paso que Google pide a los grandes remitentes.',
    authorIntro: 'Generador preparado por',
    authorBio: `desarrollador freelance cerca de Rennes (Francia). Configuro el envío de correos de las webs, tiendas online y programas de gestión que entrego a pequeñas empresas. Para este generador, el 13${NBSP}de${NBSP}diciembre de 2026 releí la ayuda oficial de cada proveedor, las RFC 7208 y 7489 y los requisitos de envío de Google.`,
  },
  generator: {
    providerGroupTitles: {
      mailbox: 'Tu correo',
      sendingService: 'Tus programas de envío',
    },
    providerGroupHints: {
      mailbox: 'El buzón desde el que escribes con la dirección de tu propio dominio.',
      sendingService: 'Newsletters, correos de tus facturas, de tu tienda o de tu programa, enviados con tu dirección.',
    },
    providerNotes: {
      ovh: 'MX Plan, Email Pro y Exchange alojado. Exchange privado: sus direcciones IP, en el campo libre.',
      ionos: 'Ya está puesto si el DNS de tu dominio se gestiona en IONOS.',
      zoho: 'Valor de la ayuda de Zoho. Si tu consola de Zoho muestra otro, ponlo en el campo libre.',
      sendgrid: 'Solo si la seguridad automática está desactivada; si no, SendGrid gestiona el SPF con un CNAME.',
      brevo: 'Brevo no pide entrada SPF, salvo con IP dedicada: configura su código, DKIM y DMARC.',
      mailchimp: 'Mailchimp pide dos CNAME (DKIM) y un registro DMARC, ninguna entrada SPF.',
    },
    noSpfEntryLabel: 'Nada que añadir al SPF',
    customEntriesLabel: 'Otro servidor o programa (opcional)',
    customEntriesPlaceholder: '203.0.113.10\ninclude:spf.ejemplo.com',
    customEntriesHint:
      'Una dirección IP (servidor de tu web, programa instalado en tu oficina) o un include: que te da otro programa, uno por línea. También puedes pegar tu SPF actual: el inicio v=spf1 y el final (~all, -all) se ignoran.',
    invalidCustomEntriesTemplate:
      'Descartado, formato no reconocido: {entries}. Los mecanismos ptr y redirect no se aceptan.',
    allQualifierLabel: 'Final del registro',
    allQualifierLabels: {
      softfail: '~all (recomendado)',
      fail: '-all (estricto)',
    },
    allQualifierHints: {
      softfail: `Un correo que llega de un servidor no listado se considera sospechoso («softfail», RFC${NBSP}7208). Es la buena opción para empezar: un olvido no bloquea tus envíos.`,
      fail: 'Un correo que llega de un servidor no listado se declara no autorizado («fail») y puede rechazarse. Elígelo solo cuando estés seguro de haber listado todo lo que envía en tu nombre.',
    },
    reportAddressLabel: 'Dirección que recibe los informes DMARC (opcional)',
    reportAddressPlaceholder: 'dmarc@tu-empresa.es',
    reportAddressHint: `Los proveedores de correo envían allí informes sobre los correos recibidos en tu nombre. Una dirección dedicada evita llenar tu buzón. Si está en otro dominio, ese dominio debe autorizarla (RFC${NBSP}7489, sección 7.1).`,
    invalidReportAddressText: 'Esta dirección no parece completa: el registro DMARC se escribe sin informes.',
    clearButton: 'Borrar todo',
    spfResultLabel: 'Tu registro SPF',
    dmarcResultLabel: 'Tu registro DMARC inicial',
    recordTypeLabel: 'Tipo',
    recordHostLabel: 'Nombre / host',
    spfHostHint: '(o déjalo vacío)',
    recordValueLabel: 'Valor',
    emptySpfText: 'Marca tu correo y tus programas, o escribe una dirección IP: tu SPF aparece aquí.',
    dnsLookupCountTemplate: `Consultas DNS en el primer nivel: {count}${NBSP}de${NBSP}{limit}`,
    dnsLookupNestedNote:
      'Cada include puede pedir otras consultas en el proveedor (Infomaniak indica 4 para el suyo). Una vez publicado el registro, la herramienta de comprobación cuenta el total real.',
    dnsLookupLimitWarningTemplate:
      'Más de {limit} consultas DNS ({count}): los destinatarios devuelven un error permanente y tu SPF deja de contar. Quita los programas que ya no usas, o cambia un include por las direcciones IP del servidor.',
    txtStringLengthWarning: `Más de 255 caracteres: si tu proveedor rechaza la línea, córtala en dos trozos entre comillas dentro del mismo registro (RFC${NBSP}7208, sección 3.3).`,
    onlyNoSpfEntryProvidersText:
      'Los programas marcados no piden entrada SPF. Marca también tu correo para escribir el SPF de tus propios correos.',
    dmarcWithoutReportsNote:
      'Sin dirección de informes el registro es válido, pero no sabrás quién envía en tu nombre. Añade una dirección en el formulario.',
    copySpfButton: 'Copiar el SPF',
    copyDmarcButton: 'Copiar el registro DMARC',
    copiedStatus: 'Copiado.',
    copyFailedStatus: 'No se ha podido copiar: selecciona el texto a mano.',
    checkLinkText: 'Cuando los registros estén publicados (cuenta unas horas):',
    checkLinkLabel: 'comprobar mi dominio con la herramienta «¿Mis correos llegan a spam?»',
    privacyNote: 'Todo se calcula en tu navegador: nada de lo que escribes se envía ni se guarda.',
  },
  method: {
    eyebrow: 'Dónde pegarlos',
    title: 'Cuatro pasos, de la zona DNS a la comprobación',
    intro:
      'Los dos registros se pegan donde se gestiona el DNS de tu dominio: casi siempre en la empresa que te lo vendió (OVHcloud, IONOS, o2switch, Gandi, LWS…), a veces en Cloudflare.',
    steps: [
      {
        label: 'Zona DNS',
        title: 'Abre la zona DNS del dominio',
        description:
          'En el área de cliente de tu proveedor, busca «Zona DNS», «DNS» o «Registros DNS». Mira si ya existe un registro TXT que empiece por v=spf1.',
      },
      {
        label: 'SPF',
        title: 'Modifica o crea el SPF',
        description:
          'Si ya hay uno, sustituye su valor en lugar de añadir una segunda línea: dos SPF equivalen a un error. Si no, crea un registro de tipo TXT, con nombre @ (o vacío), y el valor copiado.',
      },
      {
        label: 'DMARC',
        title: 'Añade el registro DMARC',
        description: 'Crea un registro TXT con nombre _dmarc y el valor copiado, y guarda la zona.',
      },
      {
        label: 'Comprobación',
        title: 'Compruébalo unas horas después',
        description:
          'El DNS tarda unas horas en actualizarse. Después, prueba tu dominio con la herramienta «¿Mis correos llegan a spam?»: vuelve a leer tu SPF y tu DMARC en el DNS público.',
      },
    ],
  },
  rules: {
    anchorId: 'reglas',
    eyebrow: 'Las reglas',
    title: 'Lo que dicen las RFC y Google',
    intro: `Releído el 13${NBSP}de${NBSP}diciembre de 2026 en rfc-editor.org y support.google.com.`,
    facts: [
      {
        contextLabel: 'RFC 7208, sección 4.6.4',
        title: '10 consultas DNS como máximo',
        text: 'include, a, mx, ptr, exists y redirect piden cada uno una consulta DNS, incluidos los que se esconden dentro de cada include. Por encima de 10, el resultado es un error permanente («permerror»). ip4, ip6 y all no cuentan.',
        sourceName: SPF_RFC_SOURCE.name,
        sourceUrl: SPF_RFC_SOURCE.url,
      },
      {
        contextLabel: 'RFC 7208, sección 3.2',
        title: 'Un solo SPF por dominio',
        text: 'Un dominio no debe publicar varios registros v=spf1. Con dos, el destinatario devuelve un error permanente, como si no hubiera ninguno: todo se junta en una sola línea.',
        sourceName: SPF_RFC_SOURCE.name,
        sourceUrl: SPF_RFC_SOURCE.url,
      },
      {
        contextLabel: 'RFC 7208, secciones 2.6.4 y 2.6.5',
        title: '-all o ~all',
        text: '-all («fail») afirma que un servidor no listado no está autorizado. ~all («softfail») solo dice que probablemente no lo está: el correo se acepta, pero se mira con más cuidado.',
        sourceName: SPF_RFC_SOURCE.name,
        sourceUrl: SPF_RFC_SOURCE.url,
      },
      {
        contextLabel: 'RFC 7489, secciones 6.1 y 6.3',
        title: 'DMARC, un registro bajo _dmarc',
        text: `La política se publica en un registro TXT bajo _dmarc.tu-dominio. Empieza por v=DMARC1, lleva p= (none, quarantine o reject) y, para recibir informes, rua=mailto:. La página de la RFC indica que ahora la sustituyen las RFC${NBSP}9989 a${NBSP}9991.`,
        sourceName: DMARC_RFC_SOURCE.name,
        sourceUrl: DMARC_RFC_SOURCE.url,
      },
      {
        contextLabel: 'Google, desde febrero de 2024',
        title: 'Lo que pide Gmail',
        text: `Todo remitente hacia Gmail necesita SPF o DKIM. Por encima de 5${NBSP}000 correos al día: SPF y DKIM, más un DMARC, con p=none suficiente, alineado con la dirección de envío.`,
        sourceName: GOOGLE_SENDER_GUIDELINES_SOURCE.name,
        sourceUrl: GOOGLE_SENDER_GUIDELINES_SOURCE.url,
      },
      {
        contextLabel: 'Google, desde noviembre de 2025',
        title: 'Rechazos cada vez más claros',
        text: 'Google aplica estas reglas con más rigor desde noviembre de 2025: un correo que no las cumple puede retrasarse o rechazarse, y sin DMARC el remitente pierde la ayuda de Google.',
        sourceName: GOOGLE_SENDER_FAQ_SOURCE.name,
        sourceUrl: GOOGLE_SENDER_FAQ_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'El SPF no basta:',
    calloutText:
      'activa también DKIM en tu correo y en cada programa de envío. El generador no puede escribirlo por ti, porque cada proveedor crea su propia clave.',
  },
  providers: {
    anchorId: 'proveedores',
    eyebrow: 'Los valores',
    title: 'El include de cada proveedor y su fuente',
    intro: `Cada valor viene de la ayuda oficial del proveedor, leída el 13${NBSP}de${NBSP}diciembre de 2026. Un proveedor sin valor oficial no se propone: HubSpot, por ejemplo, da un valor propio de cada cuenta, que se copia en el campo libre.`,
    nameColumnLabel: 'Proveedor',
    detailColumnLabel: 'Lo que pide en el SPF',
    linkColumnLabel: 'Fuente',
    linkLabel: 'Ayuda oficial',
    details: {
      googleWorkspace: 'include:_spf.google.com, con ~all en el ejemplo de Google.',
      microsoft365: 'include:spf.protection.outlook.com para los buzones de Microsoft 365.',
      ovh: 'include:mx.ovh.com para MX Plan, Email Pro y Exchange alojado; Exchange privado usa sus direcciones IP.',
      ionos: 'include:_spf-eu.ionos.com, solo si el DNS del dominio se gestiona fuera de IONOS.',
      o2switch: 'include:spf.jabatus.fr, el único valor que hay que usar según las FAQ de o2switch.',
      gandi: 'include:_mailcust.gandi.net para los buzones de Gandi.',
      lws: 'include:_spf.lws.fr, según el tutorial SPF, DKIM y DMARC de LWS.',
      infomaniak: 'include:spf.infomaniak.ch, que se pone solo con un servicio Mail de Infomaniak.',
      proton: 'include:_spf.protonmail.ch, que se añade al SPF existente.',
      zoho: 'include:zoho.com (o include:one.zoho.com si usas varios servicios de Zoho).',
      hostinger: 'include:_spf.mail.hostinger.com para los buzones de Hostinger Email.',
      mailjet: 'include:spf.mailjet.com, junto con tus otros include en una sola línea.',
      sendgrid: 'include:sendgrid.net cuando la seguridad automática está desactivada; si no, se encarga un CNAME.',
      brevo: 'Ninguna entrada SPF, salvo con IP dedicada: bastan un código de Brevo, DKIM y DMARC.',
      mailchimp: 'No pide entrada SPF, solo dos CNAME para DKIM y un registro DMARC.',
    },
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'SPF y DMARC, explicados',
    questions: [
      {
        question: '¿Qué es un registro SPF?',
        answer:
          'Un registro TXT de tu nombre de dominio que empieza por v=spf1, lista los servidores autorizados a enviar correos con tu dirección y termina en ~all o -all. El destinatario lo lee para saber si el servidor que le habla puede escribir en tu nombre.',
      },
      {
        question: '¿Por qué un solo SPF por dominio?',
        answer: `Porque lo exige la RFC${NBSP}7208 (sección 3.2). Con dos registros v=spf1, el destinatario devuelve un error permanente y tu SPF deja de contar. Cuando un programa nuevo te dé su include, añádelo a la línea existente, o márcalo todo aquí y sustituye la línea antigua por la nueva.`,
      },
      {
        question: '~all o -all: ¿cuál elijo?',
        answer:
          'Empieza con ~all. Un correo que llegue de un servidor olvidado se considerará sospechoso, pero no necesariamente se rechazará. Pasa a -all cuando los informes DMARC muestren que todo lo que envía en tu nombre está listado.',
      },
      {
        question: '¿Por qué empezar DMARC en p=none?',
        answer:
          'p=none no bloquea nada: solo pide a los proveedores de correo que te envíen informes. Es el nivel que Google acepta de los grandes remitentes. Tras unas semanas de informes limpios, se pasa a p=quarantine y luego a p=reject para que nadie más pueda enviar en tu nombre.',
      },
      {
        question: '¿Qué hago si paso de 10 consultas DNS?',
        answer:
          'Quita primero los programas que ya no usas. Si un programa envía desde un servidor fijo, su dirección IP (ip4:) no cuesta ninguna consulta. Algunos programas, como Brevo o Mailchimp, no necesitan entrada SPF y no cuestan nada.',
      },
      {
        question: 'Mi programa no está en la lista: ¿qué hago?',
        answer:
          'Busca «SPF» en su ayuda o en su ajuste de autenticación de dominio: te dará un include o una dirección IP. Cópialo en el campo libre. HubSpot, por ejemplo, muestra en sus ajustes un include propio de tu cuenta.',
      },
      {
        question: '¿Puedes configurar SPF, DKIM y DMARC por mí?',
        answer: `Sí. Soy Léo Guillaume, desarrollador freelance (Dibodev): apunto todo lo que envía en tu nombre, configuro SPF, DKIM y DMARC en tu proveedor y en cada programa, y después envío correos de prueba. La configuración cuesta 90${NBSP}€, precio fijo, y doy una primera opinión gratuita en 24${NBSP}h.`,
      },
    ],
  },
  contactCta: {
    title: '¿Tus correos siguen llegando a spam?',
    description: `Pásame tu dominio y los programas que envían en tu nombre: primera opinión gratuita en 24${NBSP}h, configuración de SPF, DKIM y DMARC a 90${NBSP}€, precio fijo.`,
    button: 'Pedir una primera opinión',
    checkToolLabel: 'Comprobar mi dominio',
  },
  mobileBar: {
    text: `SPF, DKIM y DMARC configurados por${NBSP}90${NBSP}€`,
    button: 'Pedir',
  },
}
