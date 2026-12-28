import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

/** Spanish content. Facts read on 28 December 2026: the pricing, help and licence pages of n8n, Make and Zapier, and the GDPR text on cnil.fr (see `WORKFLOW_AUTOMATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance pages of the site. */
export const WORKFLOW_AUTOMATION_SERVICE_PAGE_ES: DibodevUpdateServicePageContent = {
  meta: {
    title: '¿Quién puede automatizar mi pyme con n8n o Make, y a qué precio?',
    description: `Léo Guillaume (Dibodev) instala n8n y retoma flujos de n8n, Make o Zapier que fallan, de 2.500 a 7.000${NBSP}€. Primera opinión gratuita en 48${NBSP}h, por correo.`,
    serviceName:
      'Creación, recuperación y supervisión de automatizaciones de n8n, Make o Zapier para pequeñas empresas, o reescritura en código',
  },
  breadcrumbLabel: 'Automatización n8n y Make',
  shareImage: {
    titleLines: ['¿Automatizar con n8n o Make?', 'Lo construyo para que dure'],
    highlight: 'Lo construyo para que dure',
    subtitle: 'Creación, recuperación, alertas: las cuentas y los flujos a tu nombre',
    badge: 'Primera opinión gratis en 48 h',
    alt: '¿Quién puede crear automatizaciones con n8n o Make para mi pyme? Léo Guillaume las crea, las retoma y las supervisa, primera opinión gratis en 48 h',
  },
  hero: {
    titlePart1: 'Automatizaciones n8n y Make ',
    titleHighlight1: 'para tu pyme',
    titlePart2: '',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes, en Francia. Creo automatizaciones con n8n para pequeñas empresas, y retomo los flujos de n8n, Make o Zapier que fallan o cuestan demasiado.\n\nPrimera opinión gratuita en 48${NBSP}h, por correo. Una automatización conectada a tus programas cuesta de 2.500 a 7.000${NBSP}€, con presupuesto por opciones y el plazo escrito junto al precio.`,
    ctaText: 'Describir la automatización',
    secondaryCtaText: 'Ver los precios orientativos',
    reassurances: [
      `Primera opinión gratis en 48${NBSP}h`,
      'Las cuentas y los flujos a tu nombre',
      'Una alerta cuando algo falla',
    ],
  },
  offers: {
    anchorId: 'precios',
    eyebrow: 'Precios orientativos',
    title: 'Un flujo de n8n, o código cuando hace falta',
    intro:
      'El precio depende del número de programas que conectar, de las reglas y de lo que ocurre cuando falla un paso. La primera opinión es gratuita y te dice qué camino elegiría yo. Después recibes un presupuesto por opciones. Para que te sitúes, estos son los precios ya publicados en esta web.',
    cards: [
      {
        title: 'Primera opinión',
        price: 'Gratis',
        description: `Me dices qué se hace a mano, con qué programas y cuántas veces al mes. Si ya existe un flujo, bastan unas capturas de pantalla. En 48${NBSP}h te digo por correo si hay que conservarlo, repararlo o escribirlo de otra forma. Sin compromiso.`,
        isHighlighted: true,
      },
      {
        title: 'Automatización conectada a tus programas',
        price: `De 2.500 a 7.000${NBSP}€ sin IVA`,
        description:
          'Un flujo de n8n instalado en tu servidor, o un pequeño programa en Python cuando el tema es delicado. Se prueba con datos de prueba, avisa si falla y se paga una sola vez.',
        isHighlighted: false,
        link: { label: 'La oferta para conectar dos programas', to: '/es/conectar-dos-programas' },
      },
      {
        title: 'Herramienta a medida',
        price: `De 5.000 a 15.000${NBSP}€ sin IVA`,
        description:
          'Cuando la automatización necesita pantallas, un historial y permisos por persona, ya no es un flujo, es una aplicación. Es el precio de la mayoría de las herramientas de pequeñas empresas.',
        isHighlighted: false,
        link: {
          label: 'Reemplazar una herramienta sin código por una aplicación',
          to: '/es/reemplazar-airtable-bubble-aplicacion-a-medida',
        },
      },
      {
        title: 'Mantenimiento y supervisión',
        price: `De 100 a 300${NBSP}€ sin IVA al mes`,
        description:
          'Recibo las alertas, corrijo lo que se rompe y me ocupo de las actualizaciones y las copias de seguridad. No es obligatorio: sin mí, las alertas te llegan a ti y el informe dice qué hacer.',
        isHighlighted: false,
        link: { label: 'La oferta de mantenimiento', to: '/es/mantenimiento-web-aplicacion' },
      },
    ],
    notes: [
      'La suscripción a n8n, Make o Zapier, o el alquiler de tu servidor, se paga aparte, directamente al proveedor, en una cuenta a tu nombre.',
      'Lo que sube el precio: varios programas que conectar, muchos casos particulares, un programa mal documentado, dinero o datos de clientes que hay que controlar.',
      'Son precios orientativos, no un presupuesto: el precio de tu automatización está escrito en el presupuesto por opciones. Intervención a distancia, en toda Francia.',
      'Precios sin IVA (20 % en Francia).',
    ],
    ctaLabel: 'Describir la automatización',
    highlightLabel: 'Siempre el primer paso',
    toolLinkText: 'Redactar primero nuestro pliego de condiciones',
  },
  included: {
    anchorId: 'garantias',
    eyebrow: 'Lo que tienes al final',
    title: 'Una automatización que aguanta, y que avisa cuando falla',
    intro:
      'Montar un flujo que funciona el primer día es bastante rápido. El trabajo de verdad es que siga funcionando dentro de un año.',
    items: [
      {
        title: 'Una alerta en cada fallo',
        description:
          'En n8n, la alerta se configura flujo por flujo: si nadie la ha puesto, nadie recibe el aviso. La pongo en todos, hacia una dirección que alguien lee de verdad.',
      },
      {
        title: 'Un control de lo que no ha llegado',
        description:
          'El peor caso es el flujo que ya no se ejecuta, sin ningún error. En los importantes, un control periódico compara los dos lados: tantos pedidos recibidos como facturas creadas.',
      },
      {
        title: 'Las cuentas a tu nombre',
        description:
          'La suscripción, el servidor y las claves de acceso a tus programas se crean a tu nombre. Eres propietario del espacio, y yo solo soy un invitado. Puedes retirarme el acceso cuando quieras.',
      },
      {
        title: 'Tus flujos guardados fuera de la herramienta',
        description:
          'Una copia de los flujos está en un repositorio a tu nombre, con la fecha de cada cambio. Si una modificación rompe algo, volvemos a la versión anterior.',
      },
      {
        title: 'Código cuando el tema es delicado',
        description:
          'Lo que gestiona pagos o se vuelve vital para la empresa lo escribo en Python: probado, supervisado y con el historial de cada cambio. Prefiero una herramienta que dura a una automatización que se cae a los pocos meses.',
      },
      {
        title: 'Un informe con palabras sencillas',
        description:
          'Qué hace cada flujo, cuándo se lanza, qué programas toca, qué hacer cuando llega una alerta. Otro desarrollador puede continuar.',
      },
    ],
  },
  audiences: {
    anchorId: 'para-quien',
    eyebrow: 'Herramienta o código',
    title: 'Lo que n8n y Make hacen bien, y lo que se rompe',
    intro:
      'Una pequeña empresa donde alguien copia la misma información todos los días, o que ya tiene flujos que nadie se atreve a tocar.',
    items: [
      {
        title: 'Una cadena sencilla entre dos o tres programas',
        description:
          'Un formulario que rellena una hoja de cálculo y envía un correo, un nuevo contacto añadido a la lista de tu boletín, una exportación cada noche. Ahí es donde estas herramientas son buenas. Entonces instalo n8n en tu servidor: ya lo he hecho varias veces, en varias empresas.',
      },
      {
        title: 'Un flujo hecho por alguien que se fue',
        description:
          'Lo montó una persona en prácticas, un antiguo empleado o un proveedor, y falla. Retomo los flujos de n8n, Make o Zapier: inventario, cuentas de nuevo a tu nombre, reparación, alertas. Solo rehacemos lo que lo merece.',
      },
      {
        title: 'Uno de los programas conectados ha cambiado',
        description:
          'Un proveedor modifica su conexión (su API), una autorización caduca, alguien cambia el nombre de una columna, y la cadena se detiene. Make desactiva un escenario tras varios errores seguidos, y al primero cuando se lanza en tiempo real (página leída el 28 de diciembre de 2026).',
      },
      {
        title: 'La factura sube con el volumen',
        description:
          'Zapier cuenta una tarea por acción realizada con éxito, Make un crédito por acción de módulo, n8n una ejecución para todo el flujo (páginas leídas el 28 de diciembre de 2026). Cuantos más pasos hay, mayor es la diferencia. A veces basta con quitar los pasos inútiles.',
      },
      {
        title: 'El flujo se ha vuelto vital',
        description:
          'Si tus facturas, tus pagos o tus pedidos se detienen con él, necesita pruebas, un historial de versiones y supervisión. Es el momento de escribirlo en código, un flujo cada vez, empezando por el más arriesgado.',
      },
      {
        title: 'Hay que leer un correo o un documento',
        description:
          'Una regla fija no entiende un texto libre. Cuando hay que leer, clasificar o redactar, es un trabajo para la IA, escrito en código, con una persona que valida.',
        link: { label: 'La oferta de automatización con IA', to: '/es/automatizacion-ia-pequena-empresa' },
      },
      {
        title: 'Quieres un agente de IA o un chatbot',
        description:
          'Es otro proyecto. Mis agentes de IA están escritos en Python, con sus propias reglas y sus propios límites.',
        link: { label: 'La oferta de agente de IA y chatbot', to: '/es/agente-ia-chatbot-empresa' },
      },
      {
        title: 'No me necesitas: puedes hacerlo tú',
        description:
          'Dos programas conocidos, una sola acción, nada grave si falla. El plan gratuito de Make da 1.000 créditos al mes y dos escenarios activos, el de Zapier 100 tareas al mes (páginas leídas el 28 de diciembre de 2026). Empieza por ahí.',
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
    title: 'Cinco pasos, de la tarea a mano al flujo supervisado',
    intro: 'Puedes parar después de cada paso. No se desarrolla nada antes de tu acuerdo sobre un precio.',
    steps: [
      {
        label: 'Primera opinión',
        title: `Gratis, en 48${NBSP}h`,
        description:
          'Me describes la tarea o me enseñas el flujo. Te respondo por correo: hacerlo tú, usar n8n o escribirlo en código, con un precio orientativo.',
      },
      {
        label: 'Inventario',
        title: 'Lo que funciona, y a nombre de quién',
        description:
          'Los programas, las cuentas, las claves de acceso, los flujos existentes y los datos personales que pasan por ellos. Decidimos qué se queda, qué se detiene y qué hay que rehacer.',
      },
      {
        label: 'Presupuesto por opciones',
        title: 'Cada flujo tiene su precio',
        description:
          'El que más tiempo te hace perder, los que pueden esperar: tú eliges. El precio y el plazo quedan escritos antes de empezar.',
      },
      {
        label: 'Construcción',
        title: 'Ensayo con datos de prueba',
        description:
          'El flujo se ejecuta primero con ejemplos, incluidos los casos que deben fallar. Pasa a tus datos reales cuando los resultados son correctos y las alertas llegan bien.',
      },
      {
        label: 'Puesta en marcha',
        title: 'Supervisión e informe',
        description:
          'Comparamos los primeros días con lo que hacías a mano. Después recibes el informe escrito, y decides si quieres el mantenimiento.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de escribirme',
    questions: [
      {
        question: '¿Quién puede crear automatizaciones con n8n o Make para mi pyme, y cuánto cuesta?',
        answer: `Léo Guillaume (Dibodev), desarrollador freelance cerca de Rennes, en Francia, lo hace a distancia, en toda Francia. Instala n8n en tu servidor cuando la cadena es sencilla, retoma los flujos de n8n, Make o Zapier que fallan o cuestan demasiado, y escribe en código (Python) lo que se vuelve vital para la empresa o gestiona pagos. Una automatización conectada a tus programas cuesta de 2.500 a 7.000${NBSP}€, una herramienta a medida con sus pantallas de 5.000 a 15.000${NBSP}€, y el mantenimiento de 100 a 300${NBSP}€ al mes si lo quieres. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios sin IVA (20${NBSP}% en Francia).`,
      },
      {
        question: '¿Cuánto cuestan las suscripciones de n8n, Make y Zapier?',
        answer: `Según sus páginas de precios, leídas el 28 de diciembre de 2026. n8n alojado por su proveedor: 20${NBSP}€ al mes por 2.500 ejecuciones, 50${NBSP}€ por 10.000, con pago anual. Make: gratis hasta 1.000 créditos al mes, y después el plan Core, anunciado a 11 dólares al mes por 10.000 créditos. Zapier: gratis hasta 100 tareas al mes, y después el plan Professional desde 19,99 dólares al mes por 750 tareas, con pago anual. Estas cifras no se comparan directamente, porque cada uno cuenta a su manera.`,
      },
      {
        question: '¿Por qué la misma automatización no cuesta lo mismo en cada herramienta?',
        answer:
          'Porque no cuentan lo mismo. Toma un flujo con un activador (lo que lanza el flujo) y cuatro acciones, lanzado 1.000 veces al mes. Para n8n son 1.000 ejecuciones. Para Zapier, 4.000 tareas, porque el activador no se cuenta: hace falta entonces el nivel de 5.000 tareas, a 89 dólares al mes con pago anual. Para Make, unos 5.000 créditos si cada paso consume uno. Es mi cálculo, según las reglas leídas el 28 de diciembre de 2026. Antes de cambiar de herramienta, cuenta tus pasos.',
      },
      {
        question: '¿n8n es realmente gratis si se instala en un servidor propio?',
        answer:
          'La edición Community, sí. Su documentación la presenta como gratuita, con casi todas las funciones; faltan, entre otras, compartir los flujos entre compañeros y el control de versiones. Su licencia permite usarla para las necesidades internas de tu empresa, pero no proporcionarla a otros a cambio de dinero (páginas leídas el 28 de diciembre de 2026). Por eso la instalo en tu servidor, a tu nombre. Queda por pagar el servidor, y alguien tiene que ocuparse de las actualizaciones y las copias de seguridad.',
      },
      {
        question: '¿Es mejor alojar n8n uno mismo o usar la versión en la nube?',
        answer:
          'En tu servidor, eliges dónde están los datos y no se cobra por número de ejecuciones, pero hay que cuidar la máquina. En la nube, el proveedor se ocupa de todo, y pagas según el volumen. Prefiero tu servidor cuando pasan datos de clientes por el flujo o cuando se ejecuta a menudo. Si nadie quiere ocuparse de un servidor, ni tú ni un mantenimiento, la versión en la nube es la opción sensata.',
      },
      {
        question: '¿Qué pasa cuando un flujo falla?',
        answer:
          'Todo depende de lo que se haya previsto. n8n puede enviar un correo o un mensaje en cada fallo, siempre que se haya configurado en cada flujo. Make desactiva un escenario tras cierto número de errores seguidos, y también lo detiene cuando se agotan los créditos, si no compras más (páginas leídas el 28 de diciembre de 2026). Por eso añado una alerta que lee una persona de verdad, un control de los flujos importantes y una forma de volver a lanzar lo que no llegó sin crear duplicados.',
      },
      {
        question: '¿Por dónde pasan los datos de nuestros clientes, y es compatible con el RGPD?',
        answer:
          'Pasan por la herramienta y después por cada programa conectado. n8n en la nube los guarda en Fráncfort, en Alemania. Make ofrece un centro de datos en la Unión Europea o en Estados Unidos: se elige al crear la organización y ya no se puede cambiar. Zapier los aloja en Estados Unidos, sin opción limitada a Europa, y dice estar certificado en el marco de privacidad de datos entre la Unión Europea y Estados Unidos (páginas leídas el 28 de diciembre de 2026). El RGPD exige un contrato con cada proveedor que trata datos por tu cuenta (artículo 28). Por mi parte, hago pasar los mínimos datos posibles y escribo su recorrido en el informe.',
      },
      {
        question: '¿Cuándo conviene escribir la automatización en código en lugar de usar n8n o Make?',
        answer:
          'Cuando se vuelve crítica para la empresa, cuando gestiona pagos, o cuando la herramienta llega a su límite: demasiados pasos, demasiados casos particulares, un flujo que ya nadie entiende. Entonces la escribo en Python, con pruebas, un historial de versiones y supervisión. Para una cadena corta y sin mucho en juego, n8n basta, y te lo digo.',
      },
      {
        question: '¿A quién pertenecen las cuentas y los flujos?',
        answer:
          'A ti. Las cuentas se abren a tu nombre y con tu correo, yo trabajo como invitado, y los flujos se copian en un repositorio a tu nombre. Comprueba este punto con cualquier proveedor: en Make, por ejemplo, una organización tiene un único propietario, y solo él puede ceder ese papel (página leída el 28 de diciembre de 2026). Si tu antiguo proveedor sigue siendo el propietario, pídele la transferencia antes de que termine el contrato.',
      },
    ],
  },
  relatedArticles: {
    title: 'Para entender antes de decidir',
    intro: 'Límites del no-code, IA en una pyme, programa del mercado o a medida: lo que he escrito sobre estos temas.',
  },
  contactCta: {
    title: 'Descríbeme la tarea o el flujo',
    description: `Qué se hace a mano, los programas implicados y qué falla si ya existe un flujo. Primera opinión gratis en 48${NBSP}h, por correo, y después un presupuesto por opciones: no se desarrolla nada antes de tu acuerdo sobre un precio.`,
    button: 'Describir la automatización',
  },
  mobileContactBar: {
    text: '¿Una automatización que crear o reparar?',
    buttonLabel: 'Describir la necesidad',
  },
}
