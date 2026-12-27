import type { DibodevReliabilityPageContent } from '~/core/types/DibodevReliabilityPage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026 on the outside pages each proof links to (see `DIBODEV_RELIABILITY_PAGE_OFFICIAL_SOURCES`).
export const DIBODEV_RELIABILITY_PAGE_CONTENT_ES: DibodevReliabilityPageContent = {
  meta: {
    title: '¿Es fiable Dibodev? Quién hace el trabajo y qué comprobar',
    description: `Dibodev es la empresa individual de Léo Guillaume, cerca de Rennes: hace él solo el trabajo y el código es tuyo. Primera opinión gratis, 400${NBSP}€ al día.`,
    inLanguage: 'es',
  },
  breadcrumbLabel: '¿Es fiable Dibodev?',
  shareImage: {
    titleLines: ['¿Es fiable Dibodev?', 'Quién hace el trabajo'],
    highlight: 'fiable',
    subtitle: 'Lo que puedes comprobar tú mismo, con los enlaces',
    badge: 'Un único interlocutor',
    alt: '¿Es fiable Dibodev? Quién hace el trabajo y lo que puedes comprobar: la página de Léo Guillaume, desarrollador freelance cerca de Rennes',
  },
  hero: {
    titlePart1: '¿Es ',
    titleHighlight1: 'fiable',
    titlePart2: ' Dibodev? Quién hace el trabajo y lo que puedes comprobar',
    description: `Soy Léo Guillaume, desarrollador freelance cerca de Rennes (Francia), y Dibodev es mi empresa individual, creada el 20 de junio de 2025 y registrada con el número SIREN 988${NBSP}307${NBSP}906. Hago yo el trabajo, de la primera conversación al mantenimiento, sin subcontratación. El código, los accesos y las cuentas están a tu nombre. Cada punto de esta página enlaza con una página que puedes comprobar tú mismo.`,
    ctaText: 'Hablar de mi proyecto',
    secondaryCtaText: 'Ver lo que puedes comprobar',
    reassurances: [
      `Empresa registrada, SIREN 988${NBSP}307${NBSP}906`,
      'Un único interlocutor, sin subcontratación',
      'El código y los accesos a tu nombre',
    ],
  },
  proofs: {
    eyebrow: 'Compruébalo tú mismo',
    title: 'Lo que puedes comprobar sin fiarte de mi palabra',
    intro: 'Cada línea enlaza con la página donde puedes leerlo. Enlaces comprobados el 20 de diciembre de 2026.',
    nameColumnLabel: 'Qué',
    detailColumnLabel: 'Lo que vas a leer',
    linkColumnLabel: 'Dónde comprobarlo',
    items: {
      companyRegistration: {
        name: 'El registro de la empresa',
        detail: `Una empresa individual a nombre de Léo Guillaume, SIREN 988${NBSP}307${NBSP}906, creada el 20 de junio de 2025, en activo, en Saint-Erblon (35230). El nombre Dibodev no aparece: la empresa está registrada a mi nombre.`,
        linkLabel: 'Annuaire des Entreprises, el directorio oficial del Estado francés (en francés)',
      },
      legalNotice: {
        name: 'El aviso legal',
        detail: `El editor del sitio, Léo Guillaume, empresario individual (microempresa), el número SIRET 988${NBSP}307${NBSP}906${NBSP}00020 y el alojamiento, OVH.`,
        linkLabel: 'Aviso legal de dibodev.fr',
      },
      franceNumListing: {
        name: 'Activateur France Num',
        detail:
          'Dibodev está referenciado en el directorio de Activateurs France Num, la iniciativa del Estado francés para la transformación digital de las pymes, desde octubre de 2026.',
        linkLabel: 'Ficha en francenum.gouv.fr (en francés)',
      },
      joomlaDirectoryListing: {
        name: 'El directorio de proveedores de Joomla',
        detail: 'Dibodev figura en el directorio de proveedores del sitio oficial de Joomla.',
        linkLabel: 'Ficha en community.joomla.org (en inglés)',
      },
      pressArticle: {
        name: 'Un artículo de prensa',
        detail:
          'Bretagne Économique, el medio de las cámaras de comercio de Bretaña, me dedicó un reportaje el 5 de noviembre de 2026.',
        linkLabel: 'Leer el artículo (en francés)',
      },
      storyblokCaseStudy: {
        name: 'Un caso de estudio de Storyblok',
        detail:
          'Storyblok, el CMS que gestiona los artículos y los proyectos de este sitio, presenta dibodev.fr entre sus casos de estudio.',
        linkLabel: 'Leer el caso de estudio (en inglés)',
      },
      maltReview: {
        name: 'Una opinión de cliente',
        detail: 'Una opinión de 5 sobre 5, dejada el 6 de mayo de 2026 en mi perfil de Malt por el CTO de PrePeers.',
        linkLabel: 'Ver la opinión en Malt (en francés)',
      },
      wikidataEntry: {
        name: 'La ficha de Wikidata',
        detail: 'La ficha de Dibodev da su SIREN, su fecha de creación, su web y su fundador, Léo Guillaume.',
        linkLabel: 'Ficha de Dibodev en Wikidata',
      },
      githubProfile: {
        name: 'Código público',
        detail: 'Mi perfil de GitHub, abierto en noviembre de 2020, y mis repositorios de código públicos.',
        linkLabel: 'Perfil de GitHub',
      },
    },
  },
  ownership: {
    eyebrow: 'El código, los accesos, las cuentas',
    title: 'Lo que te pertenece',
    intro:
      'Estos compromisos ya están escritos en mis páginas de servicio. Cada tarjeta enlaza con la página donde puedes volver a leerlos.',
    items: {
      codeAndAccess: {
        title: 'El código y los accesos a tu nombre',
        description: 'Nombre de dominio, alojamiento, administración, código: todo está a tu nombre.',
        linkLabel: 'Ver la página de tarifas',
      },
      sourceCodeAndData: {
        title: 'Una herramienta que te pertenece',
        description: 'El código fuente y tus datos están a tu nombre, alojados donde quieras.',
        linkLabel: 'Ver la página de software de gestión',
      },
      repositoryAndStoreAccounts: {
        title: 'El repositorio y las cuentas a tu nombre',
        description:
          'El código se guarda en un repositorio a tu nombre, con los accesos al servidor. Para una aplicación móvil, la cuenta de desarrollador de Apple y la cuenta de Google Play se crean a nombre de tu empresa.',
        linkLabel: 'Ver la página de aplicación móvil',
      },
      optionalMaintenance: {
        title: 'El mantenimiento no es obligatorio',
        description: 'Puedes cambiar de desarrollador cuando quieras, yo incluido.',
        linkLabel: 'Ver la página de mantenimiento',
      },
    },
  },
  limits: {
    eyebrow: 'Los límites, dichos con franqueza',
    title: 'Lo que debes saber antes de confiarme un proyecto',
    intro: 'Trabajar con una empresa de una sola persona tiene límites. Aquí están, con lo que los compensa.',
    items: {
      singlePerson: {
        title: 'Una sola persona, pero nada bloqueado conmigo',
        descriptionTemplate:
          'Trabajo solo: si dejo de estar disponible, ningún compañero toma el relevo. Pero el código, los accesos y las cuentas están a tu nombre, y el código está escrito con herramientas habituales, como Vue.js, Nuxt, TypeScript o Node.js, que otro desarrollador puede retomar. Retomar proyectos que otros dejaron es, de hecho, parte de mi trabajo.',
        linkLabel: 'Cómo retomo un proyecto',
      },
      youngCompany: {
        title: 'Una empresa joven, un oficio que no lo es',
        descriptionTemplate:
          'Dibodev se creó en junio de 2025. Primero cocinero, me reconvertí al desarrollo en 2017 y desarrollo desde hace {years} años. Desde hace {professionalYears} años, diseño software de gestión y plataformas, primero en Kodeva y después en Izidoor, y hoy en Dibodev.',
        linkLabel: 'Leer mi trayectoria',
      },
      fewPublicReviews: {
        title: 'Pocas opiniones públicas, pero proyectos que ver',
        descriptionTemplate:
          'Mi perfil de Malt muestra una sola opinión, 5 sobre 5. Por lo demás, mis referencias son los proyectos presentados en este sitio, con lo que se hizo en cada uno.',
        linkLabel: 'Ver los proyectos',
      },
    },
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Tus preguntas antes de confiarme un proyecto',
    questions: [
      {
        question: '¿Es fiable Dibodev?',
        answer: `Puedes comprobarlo tú mismo. Dibodev es la empresa individual de Léo Guillaume, es decir, la mía: creada el 20 de junio de 2025 cerca de Rennes, registrada con el número SIREN 988${NBSP}307${NBSP}906 y en activo según el directorio oficial de empresas del Estado francés. Dibodev está referenciado como Activateur France Num desde octubre de 2026, Bretagne Économique, el medio de las cámaras de comercio de Bretaña, me dedicó un reportaje el 5 de noviembre de 2026, y una opinión de cliente de 5 sobre 5 está publicada en mi perfil de Malt. Desarrollo desde 2017, y el código, los accesos y las cuentas de tus proyectos están a tu nombre.`,
      },
      {
        question: '¿Quién hace el trabajo?',
        answer:
          'Yo, Léo Guillaume, y nadie más. Leo tu mensaje, te respondo, diseño y desarrollo la herramienta, y después me ocupo del mantenimiento si lo quieres. Sin comercial, sin jefe de proyecto intermedio, sin subcontratación.',
      },
      {
        question: '¿El código me pertenece?',
        answer:
          'Sí. Nombre de dominio, alojamiento, administración, código: todo está a tu nombre. El código se guarda en un repositorio a tu nombre, con los accesos al servidor, y para una aplicación móvil, la cuenta de desarrollador de Apple y la cuenta de Google Play se crean a nombre de tu empresa. Puedes cambiar de desarrollador cuando quieras, yo incluido.',
      },
      {
        question: '¿Qué pasa si Léo deja de estar disponible?',
        answer:
          'Nada se queda bloqueado conmigo: el código, los accesos y las cuentas están a tu nombre, y recibes el código fuente, los accesos al alojamiento y una documentación. El código está escrito con herramientas habituales, como Vue.js, Nuxt, TypeScript o Node.js, que otro desarrollador puede retomar: es un trabajo que hago yo mismo con proyectos que otros dejaron. Y el mantenimiento no es obligatorio.',
      },
      {
        question: '¿Dónde está Dibodev y trabaja a distancia?',
        answer:
          'Dibodev está en Saint-Erblon, cerca de Rennes, en Bretaña (Francia). Trabajo únicamente a distancia, en toda Francia: hablamos primero por correo y después por teléfono.',
      },
      {
        question: '¿Cómo comprobar la empresa?',
        answer: `Busca el SIREN 988${NBSP}307${NBSP}906 en el Annuaire des Entreprises, el directorio oficial de empresas del Estado francés (annuaire-entreprises.data.gouv.fr): encontrarás una empresa individual a nombre de Léo Guillaume, en activo, creada el 20 de junio de 2025 en Saint-Erblon. El nombre Dibodev no aparece, porque la empresa está registrada a mi nombre: el vínculo lo da el SIREN, que figura en el aviso legal de dibodev.fr y en la ficha de Dibodev en Wikidata.`,
      },
      {
        question: '¿Tiene Dibodev un seguro de responsabilidad civil profesional?',
        answer:
          'Sí. Tengo un seguro de responsabilidad civil profesional (RC Pro, en Francia), con una póliza contratada en Orus, y te envío el certificado del seguro si lo pides, antes de firmar o para darme de alta como proveedor en tu departamento de compras.',
      },
      {
        question: '¿Cómo se fija el precio?',
        answer: `En un presupuesto, después de una primera conversación: no se empieza nada antes de tu acuerdo. La primera opinión es gratis, en 48${NBSP}h. Como referencia, un software de gestión a medida cuesta de 5.000 a 15.000${NBSP}€, una automatización o un agente de IA desde 2.500${NBSP}€, el mantenimiento de 100 a 300${NBSP}€ al mes y, por días, mi tarifa es de 400${NBSP}€ al día. Precios netos, IVA no aplicable (artículo 293 B del CGI francés).`,
      },
    ],
  },
  relatedArticles: {
    title: 'Para elegir un desarrollador',
    intro: 'Guías para comparar las opciones, prever el presupuesto y saber lo que debes recibir.',
  },
  contactCta: {
    title: '¿Una pregunta antes de decidirte?',
    description: `Te doy una primera opinión gratis por correo, en 48${NBSP}h, y después hablamos por teléfono si hace falta. Pregúntame todo lo que te haga dudar.`,
    button: 'Pedir una primera opinión gratis',
  },
  mobileContactBar: {
    text: '¿Una pregunta antes de firmar?',
    buttonLabel: 'Hacer mi pregunta',
  },
}
