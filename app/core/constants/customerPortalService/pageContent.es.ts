import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: the CNIL pages on passwords, authentication, access rights and logging, the impots.gouv.fr FAQ and the DGFiP practical guide on electronic invoicing (see `CUSTOMER_PORTAL_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance offers of the site.
export const CUSTOMER_PORTAL_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién crea un área de clientes con pedidos y facturas?',
    description: `Un área de clientes donde siguen sus pedidos y descargan sus facturas: Léo Guillaume (Dibodev) la crea desde 2.500${NBSP}€. Primera opinión gratis en 48${NBSP}h.`,
    serviceName:
      'Creación de un área de clientes en línea a medida, conectada al programa de la empresa, con el seguimiento de los pedidos, las facturas y los documentos para descargar, y mensajes',
  },
  breadcrumbLabel: 'Área de clientes',
  shareImage: {
    titleLines: ['Tus clientes siguen', 'sus pedidos en línea'],
    highlight: 'sus pedidos en línea',
    subtitle: 'Una cuenta por cliente, facturas y documentos para descargar, mensajes',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede crear un área de clientes en línea donde mis clientes sigan sus pedidos y descarguen sus facturas? Léo Guillaume la crea, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: '¿Quién puede crear un área de clientes en línea donde mis clientes ',
    titleHighlight1: 'sigan sus pedidos y descarguen sus facturas',
    titlePart2: ', y cuánto cuesta?',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, y creo áreas de clientes en línea a medida, a distancia, en toda Francia. Cada cliente tiene su cuenta: sigue sus pedidos, leídos en el programa que ya usas, descarga sus facturas y sus documentos, y te escribe sobre un pedido concreto. Cada uno ve solo lo que le corresponde, los accesos siguen las recomendaciones de la CNIL, la autoridad francesa de protección de datos, y los datos siguen siendo tuyos. Empieza con una primera opinión gratuita en 48${NBSP}h, por correo; un complemento conectado a tu programa cuesta de 2.500 a 7.000${NBSP}€, un área de clientes a medida de 5.000 a 15.000${NBSP}€, con presupuesto por opciones, y no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    ctaText: 'Describir mi área de clientes',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Conectada al programa que ya tienes',
      'Nada se desarrolla sin tu acuerdo',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'El precio depende de lo que tus clientes deben encontrar en ella',
    intro:
      'No puedo poner precio a un área de clientes sin saber dónde están hoy tus pedidos y tus facturas, cuántos clientes tendrán una cuenta y qué deben poder hacer en ella. La primera opinión es gratuita. Después recibes un presupuesto por opciones y eliges. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices con qué programa gestionas los pedidos y las facturas, cuántos clientes tendrían una cuenta, y qué te preguntan más a menudo. En 48${NBSP}h te digo por correo lo que tu programa permite leer, lo que habría que construir, y un orden de precio. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Complemento conectado a tu programa',
        price: `De 2.500 a 7.000${NBSP}€`,
        description:
          'Tu programa de gestión se queda: el área de clientes lee sus pedidos y sus facturas, por su API o por una exportación automática, y se los muestra a cada cliente. Se paga una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Área de clientes a medida',
        price: `De 5.000 a 15.000${NBSP}€`,
        description:
          'Cuando el área de clientes hace algo más que mostrar: mensajes por pedido, documentos que suben tus clientes, solicitudes que validar, varios programas que conectar. Es el precio de la mayoría de las herramientas de gestión, más para una plataforma completa.',
        isHighlighted: false,
        link: { label: 'La oferta de software de gestión a medida', to: '/es/software-de-gestion-a-medida-rennes' },
      },
      {
        title: 'Mantenimiento después',
        price: `De 100 a 300${NBSP}€ al mes`,
        description:
          'Alojamiento, copias de seguridad, actualizaciones de seguridad y correcciones, y la conexión adaptada si tu programa cambia su API o su exportación. El área de clientes sigue siendo tuya, con o sin mantenimiento.',
        isHighlighted: false,
        link: { label: 'Todos los precios públicos de Dibodev', to: '/es/tarifas' },
      },
    ],
    notes: [
      'Algunos programas de gestión o de facturación ya ofrecen un área de clientes: si el tuyo muestra lo que tus clientes necesitan, te lo diré en la primera opinión, y no necesitarás un desarrollo.',
      'Son precios orientativos, no un presupuesto: el precio de tu área de clientes está escrito en el presupuesto por opciones, después del primer intercambio.',
      'Precios netos, IVA no aplicable (art. 293 B del CGI francés). Intervención a distancia, en toda Francia.',
    ],
    ctaLabel: 'Describir mi área de clientes',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero mi pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que encuentran tus clientes',
    title: 'Una cuenta por cliente, y todo lo que le corresponde',
    intro:
      'Los pedidos y las facturas se siguen haciendo en tu programa. El área de clientes los lee y se los muestra al cliente correcto, y solo a él.',
    items: [
      {
        title: 'Una cuenta por cliente, un usuario por persona',
        description:
          'En un cliente profesional, el comprador, el departamento de contabilidad y la dirección tienen cada uno su usuario, nunca una cuenta compartida, como recomienda la CNIL. Tú eliges quién ve qué: los pedidos para uno, las facturas para otro.',
      },
      {
        title: 'Los pedidos seguidos sin llamar',
        description:
          'El estado de cada pedido (recibido, en preparación, enviado, entregado) se lee en tu programa, por su API o por una exportación automática. El cliente lo ve a cualquier hora, sin llamar a tu equipo.',
      },
      {
        title: 'Facturas y documentos para descargar',
        description:
          'Facturas, abonos, albaranes, certificados, fichas técnicas, contratos: cada cliente encuentra los suyos, ordenados por pedido, sin volver a pedírtelos.',
      },
      {
        title: 'Mensajes vinculados al pedido',
        description:
          'El cliente hace su pregunta desde el pedido en cuestión, tu equipo responde desde la misma pantalla, y el intercambio queda visible para los dos. Un correo avisa de cada mensaje nuevo.',
      },
      {
        title: 'Accesos protegidos',
        description:
          'Contraseñas nunca guardadas en claro, acceso bloqueado un tiempo después de varios intentos fallidos, autenticación en dos pasos para tu equipo, un registro de las conexiones y las descargas del que tus clientes están informados: aplico las recomendaciones de la CNIL.',
      },
      {
        title: 'Los datos y el código son tuyos',
        description:
          'El área de clientes funciona en un servidor en Francia o en Europa, elegido contigo. El código está en un repositorio a tu nombre, los datos se exportan cuando quieras, y puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Para quién',
    title: 'Para quién es, y para quién no',
    intro:
      'Una pyme que vende a empresas o a particulares, gestiona sus pedidos en un programa de gestión y recibe cada día las mismas preguntas por teléfono o por correo.',
    items: [
      {
        title: '«¿Dónde está mi pedido?», diez veces al día',
        description:
          'Cada llamada obliga a abrir el programa, buscar el pedido y devolver la llamada. El cliente encuentra la respuesta solo, y tu equipo ya solo responde a las preguntas de verdad.',
      },
      {
        title: 'Facturas reenviadas una y otra vez',
        description:
          'El departamento de contabilidad de un cliente ha perdido la factura de marzo; alguien la busca y la reenvía. En el área de clientes, la descarga directamente.',
      },
      {
        title: 'Documentos que enviar con cada pedido',
        description:
          'Certificados de conformidad, fichas técnicas, actas, planos o fotos: se guardan con el pedido en lugar de salir como adjuntos, y se encuentran meses después.',
      },
      {
        title: 'Información repartida en varios programas',
        description:
          'Los pedidos en uno, las facturas en otro, los documentos en una carpeta compartida: el área de clientes los reúne para cada cliente, sin volver a teclear nada.',
      },
      {
        title: 'Tus clientes son distribuidores que te hacen pedidos',
        description:
          'Cuando tus clientes piden en línea con sus propios precios y descargan tus imágenes, es un portal de distribuidores: la misma base, con el catálogo y el pedido en línea además.',
        link: { label: 'La oferta de portal de distribuidores', to: '/es/portal-distribuidores-a-medida' },
      },
      {
        title: 'No es para: una necesidad que tu programa ya cubre',
        description:
          'Algunos programas de gestión o de facturación ya tienen un área de clientes, a veces como opción. Si muestra lo que tus clientes necesitan, te lo diré en la primera opinión en lugar de venderte un desarrollo.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: los clientes de una tienda online',
        description:
          'Si tus clientes piden en tu tienda online, su apartado «Mi cuenta» suele mostrar ya sus pedidos, y a menudo sus facturas. Un área de clientes a medida tiene sentido cuando los pedidos pasan por tu equipo y tu programa de gestión.',
        isOutOfScope: true,
      },
      {
        title: 'No es para: la urgencia y la intervención in situ',
        description: `Trabajo solo a distancia, sin guardias. Respondo en 48${NBSP}h, por correo primero, por teléfono después.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Cómo funciona',
    title: 'Cuatro pasos, del teléfono al área de clientes',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me dices con qué programa gestionas los pedidos y las facturas, cuántos clientes tendrían una cuenta y qué te preguntan más. Te respondo por correo: lo que tu programa permite leer, lo que habría que construir, un orden de precio.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada pantalla tiene su precio',
        description:
          'El seguimiento de los pedidos, las facturas, los documentos, los mensajes, los permisos por persona: eliges lo que sirve a tus clientes, y el precio se fija antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'Probada por algunos clientes',
        description:
          'Construyo el área de clientes sobre una copia de tus datos y te enseño cada etapa. Después algunos clientes de confianza la prueban con sus pedidos reales, y lo que molesta se corrige antes de abrirla a todos.',
      },
      {
        label: 'Apertura',
        title: 'Las invitaciones, y después el informe',
        description:
          'Cada cliente recibe su invitación por correo y elige su contraseña. Recibes un informe escrito: lo que está conectado, cómo abrir o cerrar una cuenta, dónde están las copias de seguridad.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question:
          '¿Quién puede crear un área de clientes en línea donde mis clientes sigan sus pedidos y descarguen sus facturas, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, crea áreas de clientes en línea a medida, a distancia, en toda Francia. Cada cliente tiene su cuenta, con un usuario por persona: sigue sus pedidos, leídos en tu programa de gestión, descarga sus facturas y sus documentos, y te escribe sobre un pedido. Un complemento conectado a tu programa cuesta de 2.500 a 7.000${NBSP}€, un área de clientes a medida de 5.000 a 15.000${NBSP}€, con presupuesto por opciones. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios netos, IVA no aplicable (art. 293 B del CGI francés).`,
      },
      {
        question: '¿El área de clientes puede leer los pedidos de nuestro programa de gestión?',
        answer:
          'Sí, si el programa lo permite: por su API cuando la tiene, si no por una exportación automática (un archivo CSV o Excel) recogida a intervalos regulares. El área de clientes lee esos datos; no modifica nada en tu programa sin que lo hayas decidido. Compruebo lo que permite tu programa en la primera opinión, antes de cualquier presupuesto, y si el editor cambia su API o su exportación, el mantenimiento adapta la conexión.',
      },
      {
        question: '¿Podemos poner nuestras facturas en el área de clientes con la factura electrónica?',
        answer:
          'Sí, respetando una regla. Según las preguntas frecuentes de la DGFiP (versión del 1 de septiembre de 2026, leída el 20 de diciembre de 2026), la factura a un cliente profesional establecido en Francia pasa por una plataforma homologada, a más tardar el 1 de septiembre de 2027 para las pymes y las microempresas, y un simple PDF enviado por vía electrónica no es una factura electrónica en el sentido de la reforma. El área de clientes no sustituye, por tanto, ese circuito: muestra la lista de facturas y, si un PDF sigue siendo útil, una copia marcada «copie» (copia) o «duplicata» (duplicado), sin convertirla en un envío sistemático, como pide la guía práctica de la DGFiP de diciembre de 2026. Para tus clientes particulares o establecidos en el extranjero, las mismas preguntas frecuentes indican que puedes seguir enviándoles la factura por el canal que elijas: el área de clientes es uno de ellos.',
      },
      {
        question: '¿Cómo proteger los datos de nuestros clientes en un área de clientes?',
        answer:
          'Aplico las recomendaciones de la CNIL, la autoridad francesa de protección de datos (leídas el 20 de diciembre de 2026). Cada persona tiene su propio usuario, las contraseñas nunca se guardan en claro y el acceso se bloquea un tiempo después de varios intentos fallidos. La CNIL aconseja dar preferencia a la autenticación multifactor cuando la conexión se hace desde fuera: la pongo en las cuentas de tu equipo y se la propongo a tus clientes. Quien deja de estar autorizado pierde su acceso, y los permisos se revisan al menos una vez al año. Las conexiones y las descargas quedan anotadas en un registro, conservado entre seis meses y un año como recomienda la CNIL.',
      },
      {
        question: '¿De quién son el área de clientes y los datos de nuestros clientes?',
        answer:
          'Tuyos. El área de clientes funciona en un servidor en Francia o en Europa, elegido contigo, el código está en un repositorio a tu nombre, y los datos se exportan cuando quieras. Puedes cambiar de desarrollador cuando quieras, yo incluido: el informe escrito dice dónde está todo.',
      },
      {
        question: '¿Trabajas a distancia?',
        answer:
          'Sí, únicamente. Estoy en Saint-Erblon, cerca de Rennes, y trabajo con empresas de toda Francia. Hablamos primero por correo y después por teléfono o videollamada si hace falta. No intervengo in situ: para un área de clientes, todo se hace sobre una copia de tus datos, con accesos creados a tu nombre.',
      },
      {
        question: '¿Ya has construido herramientas que los propios clientes usan?',
        answer:
          'Sí. He trabajado en Izidoor, un programa de reservas adoptado por una treintena de organizaciones: cada una tiene un módulo integrado en su web, donde sus clientes reservan y pagan en línea, y el back-office gestiona la agenda, los pagos y la facturación. También diseñé Driving School durante mi formación en Epitech, una aplicación de autoescuela donde cada alumno tiene su cuenta y ve su agenda y sus horas de conducción restantes.',
      },
      {
        question: '¿Cuánto tiempo lleva, y cuánto cuesta una vez en marcha?',
        answer: `El plazo está escrito en el presupuesto, junto al precio: depende sobre todo de lo que tu programa permite leer y del número de pantallas. Mientras tanto, tus clientes siguen llamándote como hoy. El área de clientes se paga una sola vez; después, si quieres, el mantenimiento (alojamiento, copias de seguridad, actualizaciones de seguridad y correcciones) cuesta de 100 a 300${NBSP}€ al mes según la herramienta. Todos mis precios públicos están en la página de tarifas.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro:
      'Programa del mercado o a medida, el precio de una herramienta de gestión, la reserva en línea, la factura electrónica, la seguridad de una base de datos: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme tu área de clientes',
    description: `Dónde están hoy tus pedidos y tus facturas, cuántos clientes tendrían una cuenta, y qué te preguntan más a menudo. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir mi área de clientes',
  },
  mobileContactBar: {
    text: '¿Tus clientes llaman por sus pedidos?',
    buttonLabel: 'Describir mi proyecto',
  },
}
