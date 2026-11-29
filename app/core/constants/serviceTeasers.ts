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
