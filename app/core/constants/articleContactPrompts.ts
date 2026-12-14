import type { DibodevContactPromptContent } from '~/core/types/DibodevContactPrompt'
import { E_INVOICING_CONTACT_TOPIC } from '~/core/constants/eInvoicingCheck/pageShared'
import { GMAIL_SEND_AS_CONTACT_TOPIC } from '~/core/constants/gmailSendAsCheck/pageShared'
import { JOOMLA_UPDATE_CONTACT_TOPIC } from '~/core/constants/joomlaUpdateService/pageShared'
import { PHP_VULNERABILITY_CONTACT_TOPIC } from '~/core/constants/phpVulnerabilityCheck/pageShared'
import { WORDPRESS_HACK_CONTACT_TOPIC } from '~/core/constants/wordpressHackCheck/pageShared'
import { NBSP } from '~/core/constants/typography'

const PHP_VULNERABILITY_CONTACT_PROMPT: DibodevContactPromptContent = {
  icon: 'MessageCircle',
  contactQuery: { topic: PHP_VULNERABILITY_CONTACT_TOPIC },
  wording: {
    fr: {
      emphasizedIntro: `Pas le temps de tout lire${NBSP}?`,
      text: `Je suis Léo Guillaume, développeur freelance (Dibodev). Envoyez-moi le lien de votre site${NBSP}: je vous dis gratuitement, sous 24${NBSP}h, s’il est concerné et quoi faire. Si vous préférez que je fasse la mise à jour, c’est 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique.`,
      linkLabel: 'Envoyer le lien de mon site',
      barText: `Un doute sur votre site${NBSP}?`,
      barButtonLabel: 'Envoyer le lien de mon site',
    },
    en: {
      emphasizedIntro: 'No time to read it all?',
      text: 'I am Léo Guillaume, a freelance developer (Dibodev). Send me the link to your site: I’ll tell you for free, within 24 hours, whether it is affected and what to do. If you would rather have me do the update, it costs €190 for a brochure site and €390 for an online shop.',
      linkLabel: 'Send my website link',
      barText: 'Worried about your site?',
      barButtonLabel: 'Send my website link',
    },
    es: {
      emphasizedIntro: '¿Sin tiempo para leerlo todo?',
      text: `Soy Léo Guillaume, desarrollador freelance (Dibodev). Envíame el enlace de tu web: te digo gratis, en 24${NBSP}h, si está afectada y qué hacer. Si prefieres que haga yo la actualización, cuesta 190${NBSP}€ para una web corporativa y 390${NBSP}€ para una tienda.`,
      linkLabel: 'Enviar el enlace de mi web',
      barText: '¿Dudas sobre tu web?',
      barButtonLabel: 'Enviar el enlace de mi web',
    },
  },
}

const E_INVOICING_CONTACT_PROMPT: DibodevContactPromptContent = {
  icon: 'MessageCircle',
  contactQuery: { topic: E_INVOICING_CONTACT_TOPIC },
  wording: {
    fr: {
      emphasizedIntro: `Vous ne savez pas si votre logiciel est prêt${NBSP}?`,
      text: `Dites-moi son nom et votre activité, je vous dis sous 24${NBSP}h ce qu’il reste à faire pour recevoir et émettre vos factures électroniques. Gratuit, sans engagement.`,
      linkLabel: 'Décrire mon cas',
      barText: `Votre logiciel est-il prêt pour 2027${NBSP}?`,
      barButtonLabel: 'Décrire mon cas',
    },
    en: {
      emphasizedIntro: 'Not sure your software is ready?',
      text: 'Tell me its name and your business, and within 24 hours I’ll tell you what is left to do to receive and issue your electronic invoices. Free, no commitment.',
      linkLabel: 'Describe my case',
      barText: 'Is your software ready for 2027?',
      barButtonLabel: 'Describe my case',
    },
    es: {
      emphasizedIntro: '¿No sabes si tu software está listo?',
      text: 'Dime su nombre y tu actividad, y en 24 h te digo qué queda por hacer para recibir y emitir tus facturas electrónicas. Gratis, sin compromiso.',
      linkLabel: 'Describir mi caso',
      barText: '¿Tu software está listo para 2027?',
      barButtonLabel: 'Describir mi caso',
    },
  },
}

const WORDPRESS_HACK_CONTACT_PROMPT: DibodevContactPromptContent = {
  icon: 'MessageCircle',
  contactQuery: { topic: WORDPRESS_HACK_CONTACT_TOPIC },
  wording: {
    fr: {
      emphasizedIntro: `Pas le temps de tout vérifier${NBSP}?`,
      text: `Je suis Léo Guillaume, développeur freelance (Dibodev). Envoyez-moi le lien de votre site WordPress${NBSP}: je vous dis gratuitement, sous 24${NBSP}h, s’il présente des signes de piratage et quoi faire. S’il est touché, je le nettoie à distance, à un prix annoncé avant de commencer.`,
      linkLabel: 'Envoyer le lien de mon site',
      barText: `Un doute sur votre WordPress${NBSP}?`,
      barButtonLabel: 'Envoyer le lien de mon site',
    },
    en: {
      emphasizedIntro: 'No time to check everything?',
      text: 'I am Léo Guillaume, a freelance developer (Dibodev). Send me the link to your WordPress site: I’ll tell you for free, within 24 hours, whether it shows signs of hacking and what to do. If it is hacked, I clean it up remotely, at a price given before I start.',
      linkLabel: 'Send my website link',
      barText: 'Worried about your WordPress?',
      barButtonLabel: 'Send my website link',
    },
    es: {
      emphasizedIntro: '¿Sin tiempo para comprobarlo todo?',
      text: `Soy Léo Guillaume, desarrollador freelance (Dibodev). Envíame el enlace de tu web WordPress: te digo gratis, en 24${NBSP}h, si muestra señales de hackeo y qué hacer. Si está hackeada, la limpio a distancia, con un precio anunciado antes de empezar.`,
      linkLabel: 'Enviar el enlace de mi web',
      barText: '¿Dudas sobre tu WordPress?',
      barButtonLabel: 'Enviar el enlace de mi web',
    },
  },
}

const GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT: DibodevContactPromptContent = {
  icon: 'MessageCircle',
  contactQuery: { topic: GMAIL_SEND_AS_CONTACT_TOPIC },
  wording: {
    fr: {
      emphasizedIntro: `Vous préférez ne pas toucher aux réglages${NBSP}?`,
      text: `Je suis Léo Guillaume, développeur freelance (Dibodev). Envoyez-moi votre adresse professionnelle${NBSP}: je vous dis gratuitement, sous 24${NBSP}h, ce qui s’arrête pour vous en janvier 2027. Et je fais le réglage à distance, à partir de 90${NBSP}€.`,
      linkLabel: 'Envoyer mon adresse professionnelle',
      barText: `Votre adresse est-elle concernée${NBSP}?`,
      barButtonLabel: 'Envoyer mon adresse',
    },
    en: {
      emphasizedIntro: 'Rather not touch the settings?',
      text: 'I am Léo Guillaume, a freelance developer (Dibodev). Send me your business address: I’ll tell you for free, within 24 hours, what stops for you in January 2027. And I do the set-up remotely, from €90.',
      linkLabel: 'Send my business address',
      barText: 'Is your address affected?',
      barButtonLabel: 'Send my address',
    },
    es: {
      emphasizedIntro: '¿Prefieres no tocar los ajustes?',
      text: `Soy Léo Guillaume, desarrollador freelance (Dibodev). Envíame tu dirección profesional: te digo gratis, en 24${NBSP}h, qué deja de funcionar para ti en enero de 2027. Y hago la configuración a distancia, desde 90${NBSP}€.`,
      linkLabel: 'Enviar mi dirección profesional',
      barText: '¿Tu dirección está afectada?',
      barButtonLabel: 'Enviar mi dirección',
    },
  },
}

const JOOMLA_UPDATE_CONTACT_PROMPT: DibodevContactPromptContent = {
  icon: 'MessageCircle',
  contactQuery: { topic: JOOMLA_UPDATE_CONTACT_TOPIC },
  wording: {
    fr: {
      emphasizedIntro: `Pas envie de le faire vous-même${NBSP}?`,
      text: `Je suis Léo Guillaume, développeur freelance (Dibodev). Envoyez-moi le lien de votre site Joomla${NBSP}: je vous dis gratuitement, sous 24${NBSP}h, ce que demande son passage à Joomla 6. La montée de version coûte 190${NBSP}€ pour un site simple, 390${NBSP}€ quand le modèle ou des extensions sont à reprendre.`,
      linkLabel: 'Envoyer le lien de mon site',
      barText: `Un site Joomla à mettre à jour${NBSP}?`,
      barButtonLabel: 'Envoyer le lien de mon site',
    },
    en: {
      emphasizedIntro: 'Rather not do it yourself?',
      text: 'I am Léo Guillaume, a freelance developer (Dibodev). Send me the link to your Joomla site: I’ll tell you for free, within 24 hours, what its move to Joomla 6 takes. The upgrade costs €190 for a simple site, €390 when the template or extensions need rework.',
      linkLabel: 'Send my website link',
      barText: 'A Joomla site to update?',
      barButtonLabel: 'Send my website link',
    },
    es: {
      emphasizedIntro: '¿Prefieres no hacerlo tú?',
      text: `Soy Léo Guillaume, desarrollador freelance (Dibodev). Envíame el enlace de tu web Joomla: te digo gratis, en 24${NBSP}h, qué requiere su paso a Joomla 6. La actualización cuesta 190${NBSP}€ para una web sencilla y 390${NBSP}€ cuando hay que rehacer la plantilla o las extensiones.`,
      linkLabel: 'Enviar el enlace de mi web',
      barText: '¿Una web Joomla por actualizar?',
      barButtonLabel: 'Enviar el enlace de mi web',
    },
  },
}

/** Articles that carry a contact prompt after their introduction and a contact bar on small screens. */
export const CONTACT_PROMPTS_BY_ARTICLE_SLUG: Record<string, DibodevContactPromptContent> = {
  'faille-php-octobre-2026-site-boutique-logiciel-que-faire': PHP_VULNERABILITY_CONTACT_PROMPT,
  'changer-version-php-ovh-faille-octobre-2026': PHP_VULNERABILITY_CONTACT_PROMPT,
  'changer-version-php-o2switch-faille-octobre-2026': PHP_VULNERABILITY_CONTACT_PROMPT,
  'changer-version-php-ionos-faille-octobre-2026': PHP_VULNERABILITY_CONTACT_PROMPT,
  'changer-version-php-hostinger-faille-octobre-2026': PHP_VULNERABILITY_CONTACT_PROMPT,
  'changer-version-php-infomaniak-faille-octobre-2026': PHP_VULNERABILITY_CONTACT_PROMPT,
  'changer-version-php-planethoster-faille-octobre-2026': PHP_VULNERABILITY_CONTACT_PROMPT,
  'facture-electronique-artisan-ce-qui-change': E_INVOICING_CONTACT_PROMPT,
  'site-wordpress-pirate-verifications-a-faire-aujourd-hui': WORDPRESS_HACK_CONTACT_PROMPT,
  'updraftplus-revoquer-updraftcentral-verifier-sauvegardes': WORDPRESS_HACK_CONTACT_PROMPT,
  'restaurer-site-wordpress-apres-piratage': WORDPRESS_HACK_CONTACT_PROMPT,
  'gmail-n-envoie-plus-avec-mon-adresse-professionnelle-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'passer-gmail-gratuit-google-workspace-adresse-professionnelle': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'mail-ovh-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'mail-o2switch-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'mail-ionos-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'adresse-fournisseur-internet-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'gmail-fin-pop3-janvier-2026-ou-2027': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'gmail-devient-il-payant-en-2027': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'mail-infomaniak-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'mail-hostinger-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'mail-lws-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'mail-gandi-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'gmail-janvier-2027-ce-qui-change': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'gmail-janvier-2027-entreprise-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'mail-orange-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'mail-sfr-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'laposte-net-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'mail-free-sur-gmail-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'fin-de-gmailify-janvier-2027-que-faire': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'adresse-mail-association-gmail-janvier-2027': GMAIL_BUSINESS_EMAIL_CONTACT_PROMPT,
  'mettre-a-jour-site-joomla-vers-joomla-6': JOOMLA_UPDATE_CONTACT_PROMPT,
  'php-82-fin-de-vie-31-decembre-2026-que-faire': PHP_VULNERABILITY_CONTACT_PROMPT,
  'hebergeur-arrete-anciennes-versions-php-que-faire': PHP_VULNERABILITY_CONTACT_PROMPT,
  'php-86-date-de-sortie-nouveautes-faut-il-mettre-a-jour-son-site': PHP_VULNERABILITY_CONTACT_PROMPT,
}
