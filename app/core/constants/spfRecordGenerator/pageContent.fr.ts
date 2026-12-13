import type { DibodevSpfRecordGeneratorPageContent } from '~/core/types/DibodevSpfRecordGeneratorPage'
import {
  DMARC_RFC_SOURCE,
  GOOGLE_SENDER_FAQ_SOURCE,
  GOOGLE_SENDER_GUIDELINES_SOURCE,
  SPF_RFC_SOURCE,
} from '~/core/constants/spfRecordGenerator/pageShared'
import { NBSP } from '~/core/constants/typography'

/** French content of the SPF and DMARC generator page. */
export const SPF_RECORD_GENERATOR_PAGE_FR: DibodevSpfRecordGeneratorPageContent = {
  meta: {
    title: `Générateur SPF et DMARC gratuit${NBSP}: ligne TXT à copier`,
    description: `Cochez votre messagerie et vos logiciels d’envoi${NBSP}: l’outil écrit votre SPF, compte les recherches DNS (limite de 10) et donne une ligne DMARC.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Enregistrement SPF et DMARC d’un nom de domaine, limite des 10 recherches DNS',
  },
  breadcrumbLabel: 'Générateur SPF et DMARC',
  applicationName: 'Générateur d’enregistrement SPF et DMARC',
  shareImage: {
    titleLines: ['Générateur SPF', 'et DMARC gratuit'],
    highlight: 'SPF',
    subtitle: 'Votre messagerie et vos logiciels cochés, la ligne TXT prête à coller chez votre hébergeur',
    badge: 'Gratuit, sans inscription',
    alt: `Générateur SPF et DMARC gratuit${NBSP}: enregistrement TXT prêt à copier, recherches DNS comptées, sur dibodev.fr`,
  },
  hero: {
    titleBefore: 'Générateur ',
    titleHighlight: 'SPF et DMARC',
    titleAfter: ' gratuit',
    intro: `Cochez ce qui envoie des mails en votre nom${NBSP}: l’outil de Léo Guillaume, développeur chez Dibodev, écrit votre enregistrement SPF et une ligne DMARC de départ, prêts à coller chez votre hébergeur.`,
    reassurances: [
      'Valeurs tirées de l’aide officielle',
      'Limite des 10 recherches DNS comptée',
      'Rien n’est envoyé ni enregistré',
    ],
    aboutTitle: 'À propos du générateur',
    description: `Le SPF est une ligne TXT de votre nom de domaine qui liste les serveurs autorisés à envoyer des mails avec votre adresse. Il en faut un seul, qui réunit votre messagerie et chaque logiciel qui écrit en votre nom (newsletters, factures, boutique). Le générateur reprend la valeur que chaque fournisseur donne dans son aide officielle, ajoute vos adresses IP, compte les recherches DNS que les destinataires devront faire (10 au maximum selon la RFC 7208) et écrit aussi une ligne DMARC en observation (p=none), le premier pas que Gmail demande aux gros expéditeurs.`,
    authorIntro: 'Générateur préparé par',
    authorBio:
      'développeur freelance près de Rennes. Je règle l’envoi des mails des sites, des boutiques et des logiciels que je livre à des TPE et des PME. Pour ce générateur, j’ai relu le 13 décembre 2026 l’aide officielle de chaque fournisseur, les RFC 7208 et 7489 et les exigences d’envoi de Google.',
  },
  generator: {
    providerGroupTitles: {
      mailbox: 'Votre messagerie',
      sendingService: 'Vos logiciels d’envoi',
    },
    providerGroupHints: {
      mailbox: 'La boîte depuis laquelle vous écrivez avec votre adresse à votre nom.',
      sendingService:
        'Newsletters, mails de vos factures, de votre boutique ou de votre logiciel, envoyés avec votre adresse.',
    },
    providerNotes: {
      ovh: `MX Plan, E-mail Pro et Exchange hébergé. Exchange privé${NBSP}: ses adresses IP, dans le champ libre.`,
      ionos: 'Déjà en place si le DNS de votre domaine est géré chez IONOS.',
      zoho: 'Valeur de l’aide Zoho. Si votre console Zoho en affiche une autre, mettez-la dans le champ libre.',
      sendgrid: `Seulement si la sécurité automatique est désactivée${NBSP}; sinon SendGrid gère le SPF par un CNAME.`,
      brevo: `Brevo ne demande pas d’entrée SPF, sauf pour une IP dédiée${NBSP}: réglez son code, DKIM et DMARC.`,
      mailchimp: 'Mailchimp demande deux CNAME (DKIM) et une ligne DMARC, pas d’entrée SPF.',
    },
    noSpfEntryLabel: 'Rien à ajouter au SPF',
    customEntriesLabel: 'Autre serveur ou logiciel (facultatif)',
    customEntriesPlaceholder: '203.0.113.10\ninclude:spf.exemple.com',
    customEntriesHint: `Une adresse IP (serveur de votre site, logiciel installé chez vous) ou un include: donné par un autre logiciel, un par ligne. Vous pouvez aussi coller votre SPF actuel${NBSP}: v=spf1 et la fin en all sont ignorés.`,
    invalidCustomEntriesTemplate: `Non repris, format non reconnu${NBSP}: {entries}. Les mécanismes ptr et redirect ne sont pas acceptés.`,
    allQualifierLabel: 'Fin de l’enregistrement',
    allQualifierLabels: {
      softfail: '~all (conseillé)',
      fail: '-all (strict)',
    },
    allQualifierHints: {
      softfail: `Un mail venu d’un serveur non listé est jugé suspect («${NBSP}softfail${NBSP}», RFC 7208). Le bon choix pour commencer${NBSP}: un oubli ne bloque pas vos envois.`,
      fail: `Un mail venu d’un serveur non listé est déclaré non autorisé («${NBSP}fail${NBSP}») et peut être refusé. À choisir seulement quand vous êtes sûr d’avoir listé tout ce qui envoie en votre nom.`,
    },
    reportAddressLabel: 'Adresse qui reçoit les rapports DMARC (facultatif)',
    reportAddressPlaceholder: 'dmarc@votre-entreprise.fr',
    reportAddressHint: `Les messageries y envoient des rapports sur les mails reçus en votre nom. Une adresse dédiée évite d’encombrer votre boîte. Si elle est sur un autre domaine, ce domaine doit l’autoriser (RFC 7489, section 7.1).`,
    invalidReportAddressText: `Cette adresse ne semble pas complète${NBSP}: la ligne DMARC est écrite sans rapports.`,
    clearButton: 'Tout effacer',
    spfResultLabel: 'Votre enregistrement SPF',
    dmarcResultLabel: 'Votre ligne DMARC de départ',
    recordTypeLabel: 'Type',
    recordHostLabel: 'Nom / hôte',
    spfHostHint: '(ou laissez vide)',
    recordValueLabel: 'Valeur',
    emptySpfText: `Cochez votre messagerie et vos logiciels, ou saisissez une adresse IP${NBSP}: votre SPF s’écrit ici.`,
    dnsLookupCountTemplate: `Recherches DNS au premier niveau${NBSP}: {count} sur {limit}`,
    dnsLookupNestedNote: `Chaque include peut en demander d’autres chez le fournisseur (Infomaniak en annonce 4 pour le sien). Une fois la ligne publiée, l’outil de vérification compte le total réel.`,
    dnsLookupLimitWarningTemplate: `Plus de {limit} recherches DNS ({count})${NBSP}: les destinataires renvoient une erreur permanente et votre SPF ne compte plus. Retirez les logiciels que vous n’utilisez plus, ou remplacez un include par les adresses IP du serveur.`,
    txtStringLengthWarning: `Plus de 255 caractères${NBSP}: si votre hébergeur refuse la ligne, coupez-la en deux morceaux entre guillemets dans le même enregistrement (RFC 7208, section 3.3).`,
    onlyNoSpfEntryProvidersText:
      'Les logiciels cochés ne demandent pas d’entrée SPF. Cochez aussi votre messagerie pour écrire le SPF de vos propres mails.',
    dmarcWithoutReportsNote:
      'Sans adresse de rapports, la ligne est valide, mais vous ne saurez pas qui envoie en votre nom. Ajoutez une adresse dans le formulaire.',
    copySpfButton: 'Copier le SPF',
    copyDmarcButton: 'Copier la ligne DMARC',
    copiedStatus: 'Copié.',
    copyFailedStatus: `Copie impossible${NBSP}: sélectionnez le texte à la main.`,
    checkLinkText: `Une fois les lignes publiées (comptez quelques heures)${NBSP}:`,
    checkLinkLabel: `vérifier mon domaine avec l’outil «${NBSP}Mes mails arrivent en spam${NBSP}?${NBSP}»`,
    privacyNote: `Tout se calcule dans votre navigateur${NBSP}: rien de ce que vous tapez n’est envoyé ni enregistré.`,
  },
  method: {
    eyebrow: 'Où coller ces lignes',
    title: 'Trois étapes chez votre hébergeur de domaine',
    intro: `Les deux lignes se collent là où se gère le DNS de votre domaine${NBSP}: le plus souvent chez celui qui vous l’a vendu (OVHcloud, IONOS, o2switch, Gandi, LWS…), parfois chez Cloudflare.`,
    steps: [
      {
        label: 'Zone DNS',
        title: 'Ouvrez la zone DNS du domaine',
        description: `Dans l’espace client de l’hébergeur, cherchez «${NBSP}Zone DNS${NBSP}», «${NBSP}DNS${NBSP}» ou «${NBSP}Enregistrements DNS${NBSP}». Regardez s’il existe déjà une ligne TXT qui commence par v=spf1.`,
      },
      {
        label: 'SPF',
        title: 'Modifiez ou créez le SPF',
        description: `S’il y en a déjà un, remplacez sa valeur au lieu d’ajouter une deuxième ligne${NBSP}: deux SPF valent une erreur. Sinon, créez une ligne de type TXT, de nom @ (ou vide), avec la valeur copiée.`,
      },
      {
        label: 'DMARC',
        title: 'Ajoutez la ligne DMARC',
        description: `Créez une ligne TXT de nom _dmarc avec la valeur copiée. Attendez quelques heures que le DNS se mette à jour, puis vérifiez avec l’outil «${NBSP}Mes mails arrivent en spam${NBSP}?${NBSP}».`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Les règles',
    title: 'Ce que disent les RFC et Google',
    intro: 'Relu le 13 décembre 2026 sur rfc-editor.org et support.google.com.',
    facts: [
      {
        contextLabel: 'RFC 7208, section 4.6.4',
        title: '10 recherches DNS au maximum',
        text: `include, a, mx, ptr, exists et redirect demandent chacun une recherche DNS, y compris ceux qui se cachent dans chaque include. Au-delà de 10, le résultat est une erreur permanente («${NBSP}permerror${NBSP}»). ip4, ip6 et all ne comptent pas.`,
        sourceName: SPF_RFC_SOURCE.name,
        sourceUrl: SPF_RFC_SOURCE.url,
      },
      {
        contextLabel: 'RFC 7208, section 3.2',
        title: 'Un seul SPF par domaine',
        text: `Un domaine ne doit pas publier plusieurs enregistrements v=spf1. Avec deux, le destinataire renvoie une erreur permanente, comme s’il n’y en avait aucun${NBSP}: on réunit tout dans une seule ligne.`,
        sourceName: SPF_RFC_SOURCE.name,
        sourceUrl: SPF_RFC_SOURCE.url,
      },
      {
        contextLabel: 'RFC 7208, sections 2.6.4 et 2.6.5',
        title: '-all ou ~all',
        text: `-all («${NBSP}fail${NBSP}») affirme qu’un serveur non listé n’est pas autorisé. ~all («${NBSP}softfail${NBSP}») dit seulement qu’il ne l’est probablement pas${NBSP}: le mail est accepté, mais regardé de plus près.`,
        sourceName: SPF_RFC_SOURCE.name,
        sourceUrl: SPF_RFC_SOURCE.url,
      },
      {
        contextLabel: 'RFC 7489, sections 6.1 et 6.3',
        title: 'DMARC, une ligne sous _dmarc',
        text: `La politique se publie dans une ligne TXT sous _dmarc.votre-domaine. Elle commence par v=DMARC1, porte p= (none, quarantine ou reject) et, pour recevoir des rapports, rua=mailto:. La page de la RFC indique qu’elle est désormais remplacée par les RFC 9989 à 9991.`,
        sourceName: DMARC_RFC_SOURCE.name,
        sourceUrl: DMARC_RFC_SOURCE.url,
      },
      {
        contextLabel: 'Google, depuis février 2024',
        title: 'Ce que Gmail demande',
        text: `Tout expéditeur vers Gmail doit avoir SPF ou DKIM. Au-delà de 5${NBSP}000 mails par jour${NBSP}: SPF et DKIM, plus un DMARC, p=none suffisant, aligné sur l’adresse d’envoi.`,
        sourceName: GOOGLE_SENDER_GUIDELINES_SOURCE.name,
        sourceUrl: GOOGLE_SENDER_GUIDELINES_SOURCE.url,
      },
      {
        contextLabel: 'Google, depuis novembre 2025',
        title: 'Des refus de plus en plus nets',
        text: `Google applique ces règles plus durement depuis novembre 2025${NBSP}: un mail qui ne les respecte pas peut être retardé ou refusé, et sans DMARC l’expéditeur n’a plus droit à l’aide de Google.`,
        sourceName: GOOGLE_SENDER_FAQ_SOURCE.name,
        sourceUrl: GOOGLE_SENDER_FAQ_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: `Le SPF ne suffit pas${NBSP}:`,
    calloutText:
      'activez aussi DKIM chez votre messagerie et dans chaque logiciel d’envoi. Le générateur ne peut pas l’écrire à votre place, car chaque fournisseur crée sa propre clé.',
  },
  providers: {
    anchorId: 'fournisseurs',
    eyebrow: 'Les valeurs',
    title: 'L’include de chaque fournisseur et sa source',
    intro: `Chaque valeur vient de l’aide officielle du fournisseur, lue le 13 décembre 2026. Un fournisseur sans valeur officielle n’est pas proposé${NBSP}: HubSpot, par exemple, donne une valeur propre à chaque compte, à copier dans le champ libre.`,
    nameColumnLabel: 'Fournisseur',
    detailColumnLabel: 'Ce qu’il demande dans le SPF',
    linkColumnLabel: 'Source',
    linkLabel: 'Aide officielle',
    details: {
      googleWorkspace: 'include:_spf.google.com, avec ~all dans l’exemple de Google.',
      microsoft365: 'include:spf.protection.outlook.com pour les boîtes Microsoft 365.',
      ovh: `include:mx.ovh.com pour MX Plan, E-mail Pro et Exchange hébergé${NBSP}; Exchange privé passe par ses adresses IP.`,
      ionos: 'include:_spf-eu.ionos.com, à ajouter seulement si le DNS du domaine est géré hors d’IONOS.',
      o2switch: 'include:spf.jabatus.fr, la seule valeur à utiliser selon la FAQ d’o2switch.',
      gandi: 'include:_mailcust.gandi.net pour les boîtes Gandi.',
      lws: 'include:_spf.lws.fr, d’après le tutoriel SPF, DKIM et DMARC de LWS.',
      infomaniak: 'include:spf.infomaniak.ch, posé d’office avec un service Mail d’Infomaniak.',
      proton: 'include:_spf.protonmail.ch, à ajouter dans le SPF existant.',
      zoho: 'include:zoho.com (ou include:one.zoho.com si vous utilisez plusieurs services Zoho).',
      hostinger: 'include:_spf.mail.hostinger.com pour les boîtes Hostinger Email.',
      mailjet: 'include:spf.mailjet.com, à réunir avec vos autres include dans une seule ligne.',
      sendgrid: 'include:sendgrid.net quand la sécurité automatique est désactivée, sinon un CNAME s’en charge.',
      brevo: `Aucune entrée SPF, sauf IP dédiée${NBSP}: un code Brevo, DKIM et DMARC suffisent.`,
      mailchimp: 'Aucune entrée SPF demandée, seulement deux CNAME pour DKIM et une ligne DMARC.',
    },
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'SPF et DMARC, en clair',
    questions: [
      {
        question: `Qu’est-ce qu’un enregistrement SPF${NBSP}?`,
        answer: `Une ligne TXT de votre nom de domaine, qui commence par v=spf1, liste les serveurs autorisés à envoyer des mails avec votre adresse et se termine par ~all ou -all. Le destinataire la lit pour savoir si le serveur qui lui parle a le droit d’écrire en votre nom.`,
      },
      {
        question: `Pourquoi un seul SPF par domaine${NBSP}?`,
        answer: `Parce que la RFC 7208 (section 3.2) l’impose. Avec deux lignes v=spf1, le destinataire renvoie une erreur permanente et votre SPF ne compte plus du tout. Quand un nouveau logiciel vous donne son include, ajoutez-le dans la ligne existante, ou cochez tout ici et remplacez l’ancienne ligne par la nouvelle.`,
      },
      {
        question: `~all ou -all${NBSP}: lequel choisir${NBSP}?`,
        answer: `Commencez par ~all. Un mail venu d’un serveur oublié sera jugé suspect, mais pas forcément refusé. Passez à -all quand les rapports DMARC montrent que tout ce qui envoie en votre nom est bien listé.`,
      },
      {
        question: `Pourquoi commencer DMARC en p=none${NBSP}?`,
        answer: `p=none ne bloque rien${NBSP}: il demande seulement aux messageries de vous envoyer des rapports. C’est le niveau que Google accepte pour les gros expéditeurs. Après quelques semaines de rapports propres, on passe à p=quarantine puis à p=reject pour que plus personne ne puisse envoyer à votre place.`,
      },
      {
        question: `Que faire au-delà de 10 recherches DNS${NBSP}?`,
        answer: `Retirez d’abord les logiciels que vous n’utilisez plus. Si un logiciel envoie depuis un serveur fixe, son adresse IP (ip4:) ne coûte aucune recherche. Certains logiciels, comme Brevo ou Mailchimp, n’ont pas besoin d’entrée SPF du tout et n’en coûtent pas.`,
      },
      {
        question: `Mon logiciel n’est pas dans la liste${NBSP}: comment faire${NBSP}?`,
        answer: `Cherchez «${NBSP}SPF${NBSP}» dans son aide, ou dans son réglage d’authentification de domaine${NBSP}: il donne un include ou une adresse IP. Copiez-le dans le champ libre. HubSpot, par exemple, affiche un include propre à votre compte dans ses réglages.`,
      },
      {
        question: `Pouvez-vous régler SPF, DKIM et DMARC pour moi${NBSP}?`,
        answer: `Oui. Je suis Léo Guillaume, développeur freelance (Dibodev)${NBSP}: je liste tout ce qui envoie en votre nom, je règle SPF, DKIM et DMARC chez votre hébergeur et dans chaque logiciel, puis j’envoie des mails de test. Le réglage coûte 90${NBSP}€, prix fixe, et je donne un premier avis gratuit sous 24${NBSP}h.`,
      },
    ],
  },
  contactCta: {
    title: `Vos mails arrivent encore en spam${NBSP}?`,
    description: `Donnez-moi votre domaine et les logiciels qui envoient en votre nom${NBSP}: premier avis gratuit sous 24${NBSP}h, réglage de SPF, DKIM et DMARC à 90${NBSP}€, prix fixe.`,
    button: 'Demander un premier avis',
    checkToolLabel: 'Vérifier mon domaine',
  },
  mobileBar: {
    text: `SPF, DKIM et DMARC réglés pour 90${NBSP}€`,
    button: 'Demander',
  },
}
