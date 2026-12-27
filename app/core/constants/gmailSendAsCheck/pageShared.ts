import type {
  DibodevGmailSendAsHostGuideArticle,
  DibodevGmailSendAsVerdict,
} from '~/core/types/DibodevGmailSendAsCheck'
import type { DibodevToolTeaserContent } from '~/core/types/DibodevToolTeaser'
import { NBSP } from '~/core/constants/typography'

/** Day the Google help page on third-party accounts was last re-read: move it at each re-read. */
export const GMAIL_SEND_AS_CHECK_PAGE_UPDATED_AT: string = '2026-12-27'

export const GMAIL_SEND_AS_CHECK_API_PATH: string = '/api/tools/gmail-send-as-check'

export const GMAIL_SEND_AS_CHECKER_ANCHOR_ID: string = 'verification'

export const GMAIL_SEND_AS_CHECK_ROUTE_NAME: string = 'tools-gmail-send-as-check'

/** `topic` query value that makes the contact form open with the Gmail message. */
export const GMAIL_SEND_AS_CONTACT_TOPIC: string = 'gmail-send-as'

export const GMAIL_SEND_AS_VERDICTS: DibodevGmailSendAsVerdict[] = [
  'bothAffected',
  'sendingAffected',
  'receivingAffected',
  'notAffected',
  'toCheck',
  'notInGmail',
  'googleHosted',
  'gmailAddress',
  'noMailSetup',
  'invalidDomain',
]

/** Verdicts that leave something to do before January 2027 (the POP fetch stops, or may stop): the card then shows the guide of the host and the alert form. */
export const GMAIL_SEND_AS_VERDICTS_WITH_SOLUTIONS: DibodevGmailSendAsVerdict[] = [
  'bothAffected',
  'receivingAffected',
  'toCheck',
]

export const GMAIL_SEND_AS_VERDICT_ICONS: Record<DibodevGmailSendAsVerdict, string> = {
  bothAffected: 'AlertCircle',
  sendingAffected: 'CheckCircle',
  receivingAffected: 'AlertCircle',
  notAffected: 'CheckCircle',
  toCheck: 'Info',
  notInGmail: 'CheckCircle',
  googleHosted: 'CheckCircle',
  gmailAddress: 'CheckCircle',
  noMailSetup: 'Info',
  invalidDomain: 'XCircle',
}

/** Blog guide of each mail host; a guide not published yet is left out by the page. */
export const GMAIL_SEND_AS_HOST_GUIDE_ARTICLES: DibodevGmailSendAsHostGuideArticle[] = [
  { mailHost: 'ovh', slug: 'mail-ovh-sur-gmail-janvier-2027-que-faire' },
  { mailHost: 'o2switch', slug: 'mail-o2switch-sur-gmail-janvier-2027-que-faire' },
  { mailHost: 'ionos', slug: 'mail-ionos-sur-gmail-janvier-2027-que-faire' },
  { mailHost: 'infomaniak', slug: 'mail-infomaniak-sur-gmail-janvier-2027-que-faire' },
  { mailHost: 'hostinger', slug: 'mail-hostinger-sur-gmail-janvier-2027-que-faire' },
  { mailHost: 'lws', slug: 'mail-lws-sur-gmail-janvier-2027-que-faire' },
  { mailHost: 'gandi', slug: 'mail-gandi-sur-gmail-janvier-2027-que-faire' },
]

/** Blog guide shown for an address of an internet provider (Orange, Free, SFR, La Poste). */
export const GMAIL_SEND_AS_CONSUMER_MAILBOX_GUIDE_SLUG: string =
  'adresse-fournisseur-internet-gmail-janvier-2027-que-faire'

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const GMAIL_SEND_AS_RELATED_ARTICLE_SLUGS: string[] = [
  'gmail-janvier-2027-ce-qui-change',
  'gmail-janvier-2027-entreprise-que-faire',
  'gmail-n-envoie-plus-avec-mon-adresse-professionnelle-que-faire',
  'passer-gmail-gratuit-google-workspace-adresse-professionnelle',
  ...GMAIL_SEND_AS_HOST_GUIDE_ARTICLES.map((guide: DibodevGmailSendAsHostGuideArticle): string => guide.slug),
  GMAIL_SEND_AS_CONSUMER_MAILBOX_GUIDE_SLUG,
  'gmail-fin-pop3-janvier-2026-ou-2027',
  'gmail-devient-il-payant-en-2027',
  'mail-orange-sur-gmail-janvier-2027-que-faire',
  'mail-sfr-sur-gmail-janvier-2027-que-faire',
  'mail-free-sur-gmail-janvier-2027-que-faire',
  'laposte-net-sur-gmail-janvier-2027-que-faire',
  'fin-de-gmailify-janvier-2027-que-faire',
  'adresse-mail-association-gmail-janvier-2027',
]

/** Google help pages; each language adds its own `?hl=` and quotes the wording of that version. */
export const GMAIL_HELP_PAGE_URLS: Record<
  'thirdPartyChanges' | 'gmailifyAndPop' | 'sendMailAs' | 'addAccount' | 'forwarding',
  string
> = {
  thirdPartyChanges: 'https://support.google.com/mail/answer/17101213',
  gmailifyAndPop: 'https://support.google.com/mail/answer/16604719',
  sendMailAs: 'https://support.google.com/mail/answer/22370',
  addAccount: 'https://support.google.com/mail/answer/21289',
  forwarding: 'https://support.google.com/mail/answer/175365',
}

/** Google Workspace price page for France, read on 19 November 2026. */
export const GOOGLE_WORKSPACE_PRICING_URL: string = 'https://workspace.google.com/intl/fr/pricing'

/** The Gmail check, teased from the tools hub, the mail deliverability tool and the articles of the series. */
export const GMAIL_SEND_AS_CHECK_TEASER: DibodevToolTeaserContent = {
  toolId: 'gmail-send-as-check',
  routeName: GMAIL_SEND_AS_CHECK_ROUTE_NAME,
  icon: 'Mail',
  wording: {
    fr: {
      emphasizedIntro: `Votre adresse professionnelle est-elle concernée${NBSP}?`,
      text: `À partir de janvier 2027, Gmail ne va plus chercher les mails d’une adresse hébergée ailleurs. «${NBSP}Envoyer en tant que${NBSP}», lui, reste. Entrez votre adresse${NBSP}: l’outil dit où elle est hébergée et ce qui s’arrête pour vous.`,
      linkLabel: 'Tester mon adresse',
      listLabel: `Gmail, janvier 2027${NBSP}: mon adresse est-elle concernée${NBSP}?`,
      hubDescription: `«${NBSP}Envoyer en tant que${NBSP}» reste, «${NBSP}Consulter d’autres comptes de messagerie${NBSP}» s’arrête dans Gmail en janvier 2027${NBSP}: l’outil lit où votre adresse est hébergée, pose trois questions et dit ce qui s’arrête pour vous, avec les solutions et leur coût.`,
      hubMeta: '1 adresse · 3 questions',
    },
    en: {
      emphasizedIntro: 'Is your business address affected?',
      text: 'In January 2027, Gmail stops fetching the mail of an address hosted elsewhere. “Send mail as” stays. Enter your address: the tool tells you where it is hosted and what stops for you.',
      linkLabel: 'Test my address',
      listLabel: 'Gmail, January 2027: is my address affected?',
      hubDescription:
        '“Send mail as” stays, “Check mail from other accounts” stops in Gmail in January 2027: the tool reads where your address is hosted, asks three questions and tells you what stops for you, with the ways out and their cost.',
      hubMeta: '1 address · 3 questions',
    },
    es: {
      emphasizedIntro: '¿Tu dirección profesional está afectada?',
      text: 'A partir de enero de 2027, Gmail ya no recoge los correos de una dirección alojada en otro proveedor. «Enviar como», en cambio, se mantiene. Escribe tu dirección: la herramienta te dice dónde está alojada y qué deja de funcionar.',
      linkLabel: 'Probar mi dirección',
      listLabel: 'Gmail, enero de 2027: ¿mi dirección está afectada?',
      hubDescription:
        '«Enviar como» se mantiene, «Consultar el correo de otras cuentas» deja de funcionar en Gmail en enero de 2027: la herramienta lee dónde está alojada tu dirección, hace tres preguntas y te dice qué deja de funcionar para ti, con las soluciones y su coste.',
      hubMeta: '1 dirección · 3 preguntas',
    },
  },
}
