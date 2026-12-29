import type { DibodevToolTeaserContent } from '~/core/types/DibodevToolTeaser'
import { NBSP } from '~/core/constants/typography'

/** Teaser of the hacked WordPress clean-up service, shown under the articles about a hacked WordPress site. */
export const HACKED_WORDPRESS_SERVICE_TEASER: DibodevToolTeaserContent = {
  toolId: 'hacked-wordpress-service',
  routeName: 'hacked-wordpress-service',
  icon: 'ShieldCheck',
  wording: {
    fr: {
      emphasizedIntro: `Vous préférez que je m’en occupe${NBSP}?`,
      text: `Je nettoie votre site WordPress piraté à distance${NBSP}: copie complète, fichiers et comptes ajoutés retirés, mots de passe et clés changés, mises à jour, compte rendu écrit. Premier avis gratuit sous 48${NBSP}h, prix annoncé avant de commencer.`,
      linkLabel: 'Voir l’offre de nettoyage',
      listLabel: 'Site WordPress piraté : nettoyage à distance',
    },
    en: {
      emphasizedIntro: 'Rather have me handle it?',
      text: 'I clean up your hacked WordPress site remotely: full copy, added files and accounts removed, passwords and keys changed, updates, written report. Free first opinion within 48 hours, price given before I start.',
      linkLabel: 'See the clean-up offer',
      listLabel: 'Hacked WordPress site: remote clean-up',
    },
    es: {
      emphasizedIntro: '¿Prefieres que me ocupe yo?',
      text: `Limpio tu web WordPress hackeada a distancia: copia completa, archivos y cuentas añadidos eliminados, contraseñas y claves cambiadas, actualizaciones e informe escrito. Primera opinión gratuita en 48${NBSP}h, precio anunciado antes de empezar.`,
      linkLabel: 'Ver la oferta de limpieza',
      listLabel: 'WordPress hackeado: limpieza a distancia',
    },
  },
}

/** Teaser of the service that connects two software tools, shown on the trade tests for readers who keep their software. */
export const SOFTWARE_INTEGRATION_SERVICE_TEASER: DibodevToolTeaserContent = {
  toolId: 'software-integration-service',
  routeName: 'software-integration-service',
  icon: 'SlidersHorizontal',
  wording: {
    fr: {
      emphasizedIntro: `Vous gardez votre logiciel, mais vous ressaisissez tout${NBSP}?`,
      text: `Je relie les logiciels que vous utilisez déjà (stock, devis, factures, planning, tableur) pour que la même information ne soit saisie qu’une fois. Premier avis gratuit sous 48${NBSP}h, de 2${NBSP}500 à 7${NBSP}000${NBSP}€ payés une seule fois.`,
      linkLabel: 'Relier deux logiciels',
      listLabel: 'Relier deux logiciels pour ne plus ressaisir',
    },
    en: {
      emphasizedIntro: 'Keeping your software, but retyping everything?',
      text: 'I connect the software you already use (inventory, quotes, invoices, schedule, spreadsheet) so the same information is typed only once. Free first opinion within 48 hours, €2,500 to €7,000 paid once.',
      linkLabel: 'Connect two software tools',
      listLabel: 'Connect two software tools and stop retyping',
    },
    es: {
      emphasizedIntro: '¿Conservas tu programa, pero lo tecleas todo dos veces?',
      text: `Conecto los programas que ya usas (stock, presupuestos, facturas, agenda, hoja de cálculo) para que el mismo dato se teclee una sola vez. Primera opinión gratuita en 48${NBSP}h, de 2500 a 7000${NBSP}€ en un solo pago.`,
      linkLabel: 'Conectar dos programas',
      listLabel: 'Conectar dos programas para no teclear dos veces',
    },
  },
}

/** Teaser of the AI automation service, shown under the articles about AI in a small business. */
export const AI_AUTOMATION_SERVICE_TEASER: DibodevToolTeaserContent = {
  toolId: 'ai-automation-service',
  routeName: 'ai-automation-service',
  icon: 'Zap',
  wording: {
    fr: {
      emphasizedIntro: `Une tâche revient sans cesse dans votre entreprise${NBSP}?`,
      text: `J’automatise les tâches répétitives des petites entreprises avec l’IA${NBSP}: l’outil lit et prépare, une personne valide. Premier avis gratuit sous 48${NBSP}h, à partir de 2${NBSP}500${NBSP}€.`,
      linkLabel: 'Voir l’offre d’automatisation',
      listLabel: 'Automatiser une tâche avec l’IA',
    },
    en: {
      emphasizedIntro: 'A task that keeps coming back in your business?',
      text: 'I automate the repetitive tasks of small businesses with AI: the tool reads and prepares, a person approves. Free first opinion within 48 hours, from €2,500.',
      linkLabel: 'See the automation offer',
      listLabel: 'Automate a task with AI',
    },
    es: {
      emphasizedIntro: '¿Una tarea que vuelve una y otra vez en tu empresa?',
      text: `Automatizo las tareas repetitivas de las pequeñas empresas con IA: la herramienta lee y prepara, una persona valida. Primera opinión gratuita en 48${NBSP}h, desde 2500${NBSP}€.`,
      linkLabel: 'Ver la oferta de automatización',
      listLabel: 'Automatizar una tarea con IA',
    },
  },
}

/** Teaser of the AI agent and chatbot service, shown under the articles about custom AI agents. */
export const AI_AGENT_SERVICE_TEASER: DibodevToolTeaserContent = {
  toolId: 'ai-agent-service',
  routeName: 'ai-agent-service',
  icon: 'MessageCircle',
  wording: {
    fr: {
      emphasizedIntro: `Un assistant IA qui répond à vos clients${NBSP}?`,
      text: `Je crée des agents IA et des chatbots sur mesure pour les petites entreprises (site, e-mail, WhatsApp)${NBSP}: l’assistant répond à ce qu’il sait et passe la main à une personne quand il ne sait pas. Premier avis gratuit sous 48${NBSP}h, à partir de 2${NBSP}500${NBSP}€.`,
      linkLabel: 'Voir l’offre agent IA et chatbot',
      listLabel: 'Agent IA ou chatbot pour vos clients',
    },
    en: {
      emphasizedIntro: 'An AI assistant that answers your customers?',
      text: 'I build custom AI agents and chatbots for small businesses (website, email, WhatsApp): the assistant answers what it knows and hands over to a person when it does not. Free first opinion within 48 hours, from €2,500.',
      linkLabel: 'See the AI agent and chatbot offer',
      listLabel: 'AI agent or chatbot for your customers',
    },
    es: {
      emphasizedIntro: '¿Un asistente de IA que responda a tus clientes?',
      text: `Creo agentes de IA y chatbots a medida para pequeñas empresas (web, correo, WhatsApp): el asistente responde a lo que sabe y pasa la conversación a una persona cuando no sabe. Primera opinión gratuita en 48${NBSP}h, desde 2500${NBSP}€.`,
      linkLabel: 'Ver la oferta de agente IA y chatbot',
      listLabel: 'Agente IA o chatbot para tus clientes',
    },
  },
}

/** Teaser of the mobile app service, shown under the articles about building a mobile app. */
export const MOBILE_APP_SERVICE_TEASER: DibodevToolTeaserContent = {
  toolId: 'mobile-app-service',
  routeName: 'mobile-app-service',
  icon: 'Phone',
  wording: {
    fr: {
      emphasizedIntro: `Une application mobile pour votre entreprise${NBSP}?`,
      text: `Je vous dis d’abord si une application web suffit. Sinon, je développe la même application pour iPhone, Android et le web à partir d’une seule base de code. Premier avis gratuit sous 48${NBSP}h, à partir de 3${NBSP}500${NBSP}€.`,
      linkLabel: 'Voir l’offre application mobile',
      listLabel: 'Application mobile pour votre entreprise',
    },
    en: {
      emphasizedIntro: 'A mobile app for your business?',
      text: 'I first tell you whether a web app is enough. If not, I build the same app for iPhone, Android and the web from a single codebase. Free first opinion within 48 hours, from €3,500.',
      linkLabel: 'See the mobile app offer',
      listLabel: 'Mobile app for your business',
    },
    es: {
      emphasizedIntro: '¿Una aplicación móvil para tu empresa?',
      text: `Primero te digo si basta con una aplicación web. Si no, desarrollo la misma aplicación para iPhone, Android y la web a partir de una sola base de código. Primera opinión gratuita en 48${NBSP}h, desde 3500${NBSP}€.`,
      linkLabel: 'Ver la oferta de aplicación móvil',
      listLabel: 'Aplicación móvil para tu empresa',
    },
  },
}

/** Teaser of the website repair service, shown under the free website health check. */
export const WEBSITE_REPAIR_SERVICE_TEASER: DibodevToolTeaserContent = {
  toolId: 'website-repair-service',
  routeName: 'website-repair-service',
  icon: 'Wrench',
  wording: {
    fr: {
      emphasizedIntro: `Votre site ne s’affiche plus${NBSP}?`,
      text: `Erreur critique WordPress, page blanche, erreur 500, site cassé après un changement de version de PHP${NBSP}: je cherche la cause et je répare à distance, avec une copie du site avant tout. Premier avis gratuit sous 24${NBSP}h, réparation à partir de 190${NBSP}€.`,
      linkLabel: 'Voir l’offre de dépannage',
      listLabel: `Site en panne${NBSP}: dépannage à distance`,
    },
    en: {
      emphasizedIntro: 'Your website no longer loads?',
      text: 'WordPress critical error, blank page, 500 error, site broken after a PHP version change: I find the cause and repair it remotely, with a copy of the site before anything. Free first opinion within 24 hours, repair from €190.',
      linkLabel: 'See the repair offer',
      listLabel: 'Broken website: remote repair',
    },
    es: {
      emphasizedIntro: '¿Tu web ya no se muestra?',
      text: `Error crítico de WordPress, página en blanco, error 500, web rota tras un cambio de versión de PHP: busco la causa y la reparo a distancia, con una copia de la web antes de nada. Primera opinión gratuita en 24${NBSP}h, reparación desde 190${NBSP}€.`,
      linkLabel: 'Ver la oferta de reparación',
      listLabel: 'Web caída: reparación a distancia',
    },
  },
}

/** Teaser of the SPF, DKIM and DMARC setup service, shown under the free email deliverability check. */
export const EMAIL_DELIVERABILITY_SERVICE_TEASER: DibodevToolTeaserContent = {
  toolId: 'email-deliverability-service',
  routeName: 'email-deliverability-service',
  icon: 'Mail',
  wording: {
    fr: {
      emphasizedIntro: `Vous préférez que je règle vos mails${NBSP}?`,
      text: `Je liste tout ce qui envoie en votre nom, je règle SPF, DKIM et DMARC chez votre hébergeur et dans chaque logiciel, puis j’envoie des mails de test. Premier avis gratuit sous 24${NBSP}h, réglage à 90${NBSP}€, prix fixe.`,
      linkLabel: 'Voir l’offre mails en spam',
      listLabel: `Mails en spam${NBSP}: réglage SPF, DKIM, DMARC`,
    },
    en: {
      emphasizedIntro: 'Rather have me fix your emails?',
      text: 'I list everything that sends in your name, set up SPF, DKIM and DMARC at your host and in each software tool, then send test emails. Free first opinion within 24 hours, setup at €90, fixed price.',
      linkLabel: 'See the emails-in-spam offer',
      listLabel: 'Emails in spam: SPF, DKIM, DMARC setup',
    },
    es: {
      emphasizedIntro: '¿Prefieres que configure yo tus correos?',
      text: `Apunto todo lo que envía en tu nombre, configuro SPF, DKIM y DMARC en tu hosting y en cada programa, y después envío correos de prueba. Primera opinión gratuita en 24${NBSP}h, configuración a 90${NBSP}€, precio fijo.`,
      linkLabel: 'Ver la oferta de correos en spam',
      listLabel: 'Correos en spam: configuración SPF, DKIM, DMARC',
    },
  },
}

/** Teaser of the service that replaces a shared Excel file with a web app, shown under the two free tools about spreadsheets. */
export const EXCEL_MIGRATION_SERVICE_TEASER: DibodevToolTeaserContent = {
  toolId: 'excel-migration-service',
  routeName: 'excel-migration-service',
  icon: 'FileSpreadsheet',
  wording: {
    fr: {
      emphasizedIntro: `Votre fichier Excel mérite une vraie application${NBSP}?`,
      text: `Je remplace le fichier partagé et ses macros par une application web, règles comprises, avec vos données reprises et vérifiées. Premier avis gratuit sous 48${NBSP}h, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT payés une seule fois.`,
      linkLabel: 'Remplacer mon fichier Excel',
      listLabel: 'Remplacer un fichier Excel partagé',
    },
    en: {
      emphasizedIntro: 'Does your Excel file deserve a real app?',
      text: 'I replace the shared file and its macros with a web app, rules included, with your data taken over and checked. Free first opinion within 48 hours, €5,000 to €15,000 excl. VAT, paid once.',
      linkLabel: 'Replace my Excel file',
      listLabel: 'Replace a shared Excel file',
    },
    es: {
      emphasizedIntro: '¿Tu archivo Excel merece una aplicación de verdad?',
      text: `Sustituyo el archivo compartido y sus macros por una aplicación web, reglas incluidas, con tus datos recuperados y comprobados. Primera opinión gratuita en 48${NBSP}h, de 5000 a 15${NBSP}000${NBSP}€ sin IVA en un solo pago.`,
      linkLabel: 'Sustituir mi archivo Excel',
      listLabel: 'Sustituir un archivo Excel compartido',
    },
  },
}
