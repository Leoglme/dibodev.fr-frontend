import type { DibodevGmailSendAsCheckPageContent } from '~/core/types/DibodevGmailSendAsCheckPage'
import { GMAIL_HELP_PAGE_URLS } from '~/core/constants/gmailSendAsCheck/pageShared'
import { NBSP } from '~/core/constants/typography'

const THIRD_PARTY_CHANGES_URL: string = `${GMAIL_HELP_PAGE_URLS.thirdPartyChanges}?hl=fr`
const THIRD_PARTY_CHANGES_SOURCE_NAME: string = 'Aide Gmail, comptes de messagerie tiers'

export const GMAIL_SEND_AS_CHECK_PAGE_FR: DibodevGmailSendAsCheckPageContent = {
  meta: {
    title: `Gmail 2027${NBSP}: «${NBSP}Envoyer en tant que${NBSP}» reste, test gratuit`,
    description: `Google a changé d’avis${NBSP}: «${NBSP}Envoyer en tant que${NBSP}» reste dans Gmail. Seule la relève POP3 d’une autre adresse s’arrête en janvier 2027. Testez votre adresse.`,
    inLanguage: 'fr-FR',
    schemaAbout:
      'Maintien de « Envoyer en tant que », fin de « Consulter d’autres comptes de messagerie » et de Gmailify dans Gmail en janvier 2027',
  },
  breadcrumbLabel: `Gmail, janvier 2027${NBSP}: mon adresse est-elle concernée${NBSP}?`,
  shareImage: {
    titleLines: ['Gmail 2027 : mon adresse', 'est-elle concernée ?'],
    highlight: 'concernée',
    subtitle: '« Envoyer en tant que » reste, la relève s’arrête : test gratuit',
    badge: 'Test gratuit',
    alt: 'Gmail, janvier 2027 : mon adresse est-elle concernée ? Test gratuit par Dibodev',
  },
  hero: {
    titleBefore: `«${NBSP}Envoyer en tant que${NBSP}» reste dans Gmail, la relève s’arrête${NBSP}: votre adresse est-elle `,
    titleHighlight: 'concernée',
    titleAfter: `${NBSP}?`,
    reassurances: ['Gratuit, sans inscription', 'Résultat en une minute', 'Page de Google relue le 27 décembre 2026'],
    description: `Google est revenu sur sa décision. Le 14 décembre 2026, sa page d’aide annonçait encore la fin du réglage «${NBSP}Envoyer des e-mails en tant que${NBSP}» pour les adresses hébergées ailleurs. Depuis sa mise à jour du 16 décembre 2026, elle écrit le contraire${NBSP}: ce réglage reste. Ce qui s’arrête à partir de janvier 2027, c’est la relève${NBSP}: Gmail n’ira plus chercher les mails d’une autre adresse (réglage «${NBSP}Consulter d’autres comptes de messagerie${NBSP}»). Sont concernées les adresses professionnelles à votre nom de domaine hébergées chez OVHcloud, o2switch, IONOS ou un autre hébergeur, et les adresses Orange, Free, SFR, Outlook ou Yahoo, quand Gmail va chercher leurs mails. Entrez votre adresse${NBSP}: l’outil lit où elle est hébergée, vous pose trois questions, et vous dit ce qui s’arrête pour vous et quoi faire.`,
    authorIntro: 'Outil réalisé par',
    authorBio: `développeur freelance près de Rennes. Mon adresse professionnelle est elle-même hébergée chez o2switch et lue dans un Gmail gratuit${NBSP}: j’ai testé les solutions le 19 novembre 2026. Je règle la messagerie des TPE et des PME à distance et je réponds sous 24${NBSP}h.`,
  },
  checker: {
    addressLabel: 'Votre adresse e-mail professionnelle',
    addressPlaceholder: 'contact@monentreprise.fr',
    addressHint: `Seul le nom de domaine (ce qui suit le @) est envoyé à l’outil, jamais le début de l’adresse. L’outil lit les serveurs de messagerie publics de ce domaine${NBSP}: aucun mail envoyé, aucun mot de passe demandé. Seuls le domaine et son résultat sont gardés, pour des statistiques.`,
    submit: 'Tester mon adresse',
    checking: 'Lecture du domaine…',
    questionsTitle: 'Trois questions pour finir',
    questionsIntro: `L’hébergement de votre adresse ne dit pas comment vous l’utilisez. Répondez à ce que vous savez${NBSP}: «${NBSP}je ne sais pas${NBSP}» est une réponse.`,
    questions: {
      reading: {
        label: `Où lisez-vous les mails de cette adresse${NBSP}?`,
        hint: '',
        options: {
          inGmail: 'Dans Gmail, avec mon compte @gmail.com',
          elsewhere: 'Ailleurs (webmail, Outlook, Thunderbird…)',
        },
      },
      sending: {
        label: `Quand vous écrivez depuis Gmail, quelle adresse voient vos destinataires${NBSP}?`,
        hint: `C’est l’adresse de la ligne «${NBSP}De${NBSP}» d’un nouveau message.`,
        options: {
          domainAddress: 'Mon adresse @{domain}',
          gmailAddress: 'Mon adresse @gmail.com',
          unknown: 'Je ne sais pas',
        },
      },
      receiving: {
        label: `Dans Gmail, votre adresse est-elle à la ligne «${NBSP}Consulter d’autres comptes de messagerie${NBSP}»${NBSP}?`,
        hint: `Sur ordinateur${NBSP}: roue dentée, «${NBSP}Afficher tous les paramètres${NBSP}», onglet «${NBSP}Comptes et importation${NBSP}».`,
        options: {
          listed: 'Oui, elle y est',
          notListed: 'Non, la ligne est vide',
          unknown: 'Je n’ai pas regardé',
        },
      },
    },
    resultLabel: 'Votre résultat',
    idleTitle: 'Entrez votre adresse pour commencer',
    idleText: `L’outil dit où vos mails sont hébergés, chez Google ou ailleurs, puis, après trois questions, ce qui s’arrête pour vous à partir de janvier 2027${NBSP}: la réception dans Gmail, ou rien. L’envoi avec votre adresse, lui, continue.`,
    loadingTitle: 'Lecture du domaine…',
    loadingText: 'Je lis les serveurs de messagerie de ce nom de domaine. Quelques secondes.',
    errorTitles: {
      invalid: 'Adresse à corriger',
      unreachable: 'Domaine injoignable',
      rateLimited: 'Trop de vérifications',
      failed: 'Vérification impossible',
    },
    errorTexts: {
      invalid: `Entrez une adresse e-mail, comme contact@monentreprise.fr, ou un nom de domaine${NBSP}: seul ce qui suit le @ est utilisé.`,
      unreachable: `Les serveurs de {domain} n’ont pas répondu${NBSP}: réessayez dans un instant.`,
      rateLimited: 'Vous avez lancé beaucoup de vérifications en peu de temps. Réessayez dans quelques minutes.',
      failed: 'Une erreur est survenue de mon côté. Réessayez dans un instant, ou écrivez-moi votre adresse.',
    },
    hostingTitle: 'Où sont vos mails',
    hostingLines: {
      gmailAddress: `{domain} est une adresse Gmail${NBSP}: elle est hébergée par Google.`,
      googleHosted: 'Les mails de {domain} sont hébergés chez Google (Google Workspace).',
      consumerMailbox: '{domain} est une messagerie hébergée ailleurs que chez Google.',
      thirdParty: 'Les mails de {domain} sont hébergés chez {host}, pas chez Google.',
      noMailSetup: `{domain} n’a aucun serveur de messagerie${NBSP}: ce domaine ne reçoit pas de mail.`,
      invalidDomain: '',
    },
    unknownHostName: 'un hébergeur que l’outil ne reconnaît pas (serveur {mxHost})',
    pendingTitle: 'Adresse hébergée hors de Google',
    pendingText: `Elle peut être concernée, selon la façon dont ses mails arrivent dans Gmail. Répondez aux trois questions${NBSP}: le verdict s’affiche ici.`,
    verdictTitles: {
      bothAffected: `Concernée${NBSP}: la réception s’arrête, l’envoi continue`,
      sendingAffected: `Pas concernée${NBSP}: «${NBSP}Envoyer en tant que${NBSP}» reste`,
      receivingAffected: `Concernée${NBSP}: la réception dans Gmail s’arrête`,
      notAffected: 'Pas concernée, avec vos réglages actuels',
      toCheck: `À vérifier dans Gmail${NBSP}: une minute`,
      notInGmail: `Pas concernée${NBSP}: vous n’utilisez pas Gmail pour cette adresse`,
      googleHosted: `Pas concernée${NBSP}: adresse hébergée chez Google`,
      gmailAddress: `Pas concernée${NBSP}: c’est une adresse Gmail`,
      noMailSetup: 'Aucune messagerie sur ce domaine',
      invalidDomain: 'Domaine introuvable',
    },
    verdictTexts: {
      bothAffected: `À partir de janvier 2027, d’après Google, Gmail n’ira plus chercher les mails de votre adresse @{domain} chez {host}${NBSP}: le réglage «${NBSP}Consulter d’autres comptes de messagerie${NBSP}» s’arrête. Les nouveaux mails resteront chez {host}, sans arriver dans Gmail. Les mails déjà arrivés restent. L’envoi avec @{domain}, lui, continue${NBSP}: le réglage «${NBSP}Envoyer des e-mails en tant que${NBSP}» reste, d’après la page d’aide de Google mise à jour le 16 décembre 2026.`,
      sendingAffected: `Bonne nouvelle${NBSP}: vous pouvez continuer à écrire depuis Gmail avec votre adresse @{domain}. Google avait annoncé la fin du réglage «${NBSP}Envoyer des e-mails en tant que${NBSP}». Sa page d’aide, mise à jour le 16 décembre 2026, écrit maintenant qu’il reste. Et Gmail ne va pas chercher vos mails chez {host}${NBSP}: s’ils arrivent dans Gmail, c’est par un transfert, qui continue. Rien à faire.`,
      receivingAffected: `À partir de janvier 2027, d’après Google, Gmail n’ira plus chercher les mails de votre adresse @{domain} chez {host}${NBSP}: le réglage «${NBSP}Consulter d’autres comptes de messagerie${NBSP}» s’arrête. Les nouveaux mails resteront chez {host}, sans arriver dans Gmail. Les mails déjà arrivés restent. Et si vous voulez écrire avec votre adresse @{domain} depuis Gmail, le réglage «${NBSP}Envoyer des e-mails en tant que${NBSP}» reste disponible.`,
      notAffected: `Votre adresse n’est pas à la ligne «${NBSP}Consulter d’autres comptes de messagerie${NBSP}»${NBSP}: si vos mails @{domain} arrivent dans Gmail, c’est par un transfert automatique réglé chez {host}, auquel Google ne touche pas. Rien à faire. Et si vous voulez un jour écrire à vos clients avec votre adresse @{domain} depuis Gmail, le réglage «${NBSP}Envoyer des e-mails en tant que${NBSP}» reste disponible.`,
      toCheck: `Votre adresse est hébergée chez {host}${NBSP}: elle est concernée si Gmail va chercher ses mails. Ouvrez Gmail sur un ordinateur, la roue dentée, «${NBSP}Afficher tous les paramètres${NBSP}», onglet «${NBSP}Comptes et importation${NBSP}», et lisez la ligne «${NBSP}Consulter d’autres comptes de messagerie${NBSP}».`,
      notInGmail: `Le changement de janvier 2027 ne touche que Gmail. Si vous lisez et envoyez vos mails @{domain} dans le webmail de votre hébergeur, dans Outlook, Thunderbird ou Apple Mail, rien ne change pour vous.`,
      googleHosted: `Les mails de {domain} sont déjà chez Google${NBSP}: Gmail n’a pas à aller les chercher ailleurs, et la relève qui s’arrête en janvier 2027 ne vous concerne pas. Google écrit aussi que «${NBSP}Envoyer en tant que${NBSP}» reste disponible pour les comptes Google Workspace. Rien à faire pour {domain}.`,
      gmailAddress: `Google l’écrit${NBSP}: envoyer avec une autre adresse Gmail reste possible. Le changement de janvier 2027 concerne la relève des adresses hébergées ailleurs. Si vous avez aussi une adresse à votre nom de domaine, testez celle-là.`,
      noMailSetup: `Aucune adresse en @{domain} ne peut recevoir de mail. Vérifiez ce qui suit le @ dans votre adresse professionnelle et relancez le test.`,
      invalidDomain: `Aucun serveur ne répond pour {domain}${NBSP}: le nom est mal écrit, expiré, ou pas encore enregistré. Vérifiez ce qui suit le @ dans votre adresse.`,
    },
    stepsTitle: 'Quoi faire, dans l’ordre',
    verdictSteps: {
      bothAffected: [
        `Avant janvier${NBSP}: créez chez {host} un transfert automatique de votre adresse @{domain} vers votre adresse Gmail, pour continuer à recevoir.`,
        `Ne changez rien à la ligne «${NBSP}Envoyer des e-mails en tant que${NBSP}»${NBSP}: vous continuez d’écrire avec @{domain} depuis Gmail.`,
        'Envoyez-vous un mail d’essai depuis une autre adresse, et regardez aussi le dossier Spam de Gmail.',
      ],
      receivingAffected: [
        `Créez chez {host} un transfert automatique de votre adresse @{domain} vers votre adresse Gmail${NBSP}: Google confirme que le transfert continue de fonctionner.`,
        'Envoyez-vous un mail d’essai depuis une autre adresse, et regardez aussi le dossier Spam de Gmail.',
        `Gardez l’accès au webmail de votre hébergeur${NBSP}: c’est là que restent les mails si le transfert s’arrête un jour.`,
      ],
      toCheck: [
        `Ligne «${NBSP}Consulter d’autres comptes de messagerie${NBSP}»${NBSP}: si votre adresse @{domain} y figure, la réception s’arrête en janvier 2027. Si elle n’y est pas et que vos mails arrivent, c’est un transfert${NBSP}: il continue.`,
        `Revenez ici et changez votre réponse à la troisième question${NBSP}: l’outil vous donne la marche à suivre.`,
      ],
    },
    hostGuideTitle: 'Le guide pour votre messagerie',
    disclaimer: `L’outil lit où le domaine est hébergé${NBSP}; il ne voit pas les réglages de votre Gmail. Le verdict repose sur vos réponses et sur la page d’aide de Google relue le 27 décembre 2026. Google n’a pas donné de jour précis.`,
    idleCtaIntro: `Vous préférez que je regarde${NBSP}? Envoyez-moi votre adresse${NBSP}: je vous dis sous 24${NBSP}h ce qui est touché et quelle solution vous convient.`,
    idleCtaLabel: 'Demander un avis gratuit',
    ctaIntro: `Je peux m’en occuper à distance${NBSP}: transfert, réglages du nom de domaine, passage à Google Workspace, essais d’envoi. Premier avis gratuit sous 24${NBSP}h, et si un réglage gratuit vous suffit, je vous le dis.`,
    ctaLabel: 'Envoyer mon résultat',
  },
  mobileContactBar: {
    text: `Besoin d’aide pour votre adresse${NBSP}?`,
    buttonLabel: 'Demander un avis gratuit',
  },
  summary: {
    eyebrow: 'En bref',
    text: `Google est revenu sur sa décision${NBSP}: sa page d’aide, mise à jour le 16 décembre 2026, écrit que «${NBSP}Envoyer en tant que${NBSP}» reste disponible dans Gmail pour les adresses hébergées ailleurs. Ce qui s’arrête en janvier 2027, c’est la relève${NBSP}: Gmail n’ira plus chercher les mails d’une autre boîte («${NBSP}Consulter d’autres comptes de messagerie${NBSP}»), et Gmailify s’arrête. Une adresse professionnelle hébergée chez OVHcloud, o2switch ou IONOS et relevée par un Gmail gratuit est donc concernée pour la réception seulement. Un transfert automatique créé chez l’hébergeur suffit${NBSP}: vous recevez dans Gmail et vous continuez d’y répondre avec votre adresse.`,
    dateLabel: 'Page d’aide de Google relue le 27 décembre 2026. Google ne donne pas de jour précis.',
  },
  facts: {
    anchorId: 'ce-qui-s-arrete',
    eyebrow: 'Ce que dit Google',
    title: 'Ce qui s’arrête dans Gmail en janvier 2027, et ce qui reste',
    intro: 'Six faits, chacun lu le 27 décembre 2026 sur la page d’aide de Google, mise à jour le 16 décembre 2026.',
    facts: [
      {
        contextLabel: 'Depuis le 16 décembre 2026',
        title: `«${NBSP}Envoyer en tant que${NBSP}» reste pour les adresses hébergées ailleurs`,
        text: `Google écrit${NBSP}: «${NBSP}la fonctionnalité “Envoyer en tant que” restera finalement disponible pour les adresses autres que Gmail${NBSP}». Le 14 décembre 2026, la même page annonçait encore la fin de ce réglage. Dans Gmail, il s’appelle «${NBSP}Envoyer des e-mails en tant que${NBSP}», dans l’onglet «${NBSP}Comptes et importation${NBSP}».`,
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Envoi',
        title: 'Rien à modifier si vous écrivez déjà avec votre adresse',
        text: `«${NBSP}Si vous envoyez actuellement des e-mails depuis une autre adresse dans Gmail, vous n’avez pas besoin de modifier votre configuration existante.${NBSP}» Google précise que cela vaut aussi pour les «${NBSP}domaines personnalisés qui utilisent un serveur de courrier sortant (SMTP) externe${NBSP}»${NBSP}: c’est le cas d’une adresse à votre nom de domaine qui envoie par le serveur de son hébergeur.`,
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Janvier 2027',
        title: `«${NBSP}Consulter d’autres comptes de messagerie${NBSP}» (relève POP3) s’arrête`,
        text: `Google écrit${NBSP}: «${NBSP}Gmail sur le Web ne récupérera plus les e-mails de comptes tiers avec l’accès POP.${NBSP}» Gmail n’ira donc plus chercher les mails d’une autre boîte. Gmailify s’arrête en même temps.`,
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Depuis janvier 2026',
        title: 'Les nouveaux réglages sont déjà fermés',
        text: `D’après le calendrier de Google, depuis janvier 2026, on ne peut plus créer de relève POP ni activer Gmailify, mais «${NBSP}les configurations existantes continuent de fonctionner${NBSP}». Une relève qui marche aujourd’hui marche donc jusqu’à sa suppression, en janvier 2027.`,
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Calendrier',
        title: 'Aucun jour précis n’est annoncé',
        text: `Le calendrier de Google a quatre étapes${NBSP}: annonce en septembre 2025, fermeture des nouveaux réglages en janvier 2026, confirmation en décembre 2026 que «${NBSP}Envoyer en tant que${NBSP}» reste, puis suppression de Gmailify et de la relève POP en janvier 2027. La page ne donne aucun jour.`,
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
      {
        contextLabel: 'Solutions',
        title: 'Google recommande quatre solutions, dont le transfert',
        text: `À qui lit une autre adresse dans Gmail sur ordinateur, Google recommande${NBSP}: le site ou l’application de son fournisseur de messagerie, une application de messagerie pour ordinateur, l’application Gmail du téléphone, ou le transfert automatique des e-mails vers Gmail. Et comme «${NBSP}Envoyer en tant que${NBSP}» reste, on continue de répondre depuis Gmail avec son adresse.`,
        sourceName: THIRD_PARTY_CHANGES_SOURCE_NAME,
        sourceUrl: THIRD_PARTY_CHANGES_URL,
      },
    ],
    calloutEmphasizedIntro: 'Ce que Google n’écrit pas.',
    calloutText: `Google ne donne aucun jour précis de janvier 2027, et ne dit pas si tous les comptes seront coupés le même jour. Je corrigerai cette page si Google précise.`,
  },
  unchanged: {
    anchorId: 'ce-qui-continue',
    eyebrow: 'Ce qui continue',
    title: 'Ce qui ne change pas en janvier 2027',
    intro: 'Écrit par Google sur la même page d’aide, relue le 27 décembre 2026.',
    items: [
      {
        title: `«${NBSP}Envoyer en tant que${NBSP}», pour toutes vos adresses`,
        description: `Dans Gmail sur ordinateur et dans l’application Gmail, vous continuez d’écrire avec une autre adresse Gmail, un alias, ou une adresse hébergée ailleurs. Google cite les «${NBSP}domaines personnalisés, y compris pour les adresses configurées avec un serveur de courrier sortant (SMTP) externe${NBSP}».`,
      },
      {
        title: 'Le transfert automatique vers Gmail',
        description: `Un transfert réglé chez votre hébergeur continue d’apporter vos mails dans Gmail. Google${NBSP}: «${NBSP}Vous pouvez configurer votre fournisseur de messagerie tiers pour qu’il transfère automatiquement les messages entrants vers votre adresse Gmail.${NBSP}»`,
      },
      {
        title: 'L’application Gmail du téléphone',
        description: `Sur Android, iPhone et iPad, vous pouvez toujours ajouter l’adresse d’un autre fournisseur comme un compte à part, la lire et écrire avec elle. Seules les fonctions de Gmailify, comme la protection antispam de Gmail, ne s’appliquent plus à ces comptes.`,
      },
      {
        title: 'Les mails déjà arrivés',
        description: `«${NBSP}Tous les messages déjà importés dans Gmail depuis un compte tiers resteront dans votre boîte de réception.${NBSP}»`,
      },
      {
        title: 'Gmail dans Outlook, Thunderbird ou Apple Mail',
        description: `Si vous lisez votre adresse Gmail dans un logiciel de messagerie, Google l’écrit${NBSP}: «${NBSP}rien ne change${NBSP}».`,
      },
      {
        title: 'La relève POP dans l’application Gmail pour Android',
        description: `Google écrit que «${NBSP}vous pouvez continuer à consulter des comptes de messagerie tiers avec l’accès POP dans l’application Gmail pour Android${NBSP}». C’est dans Gmail sur le Web, celui du navigateur, que la relève s’arrête.`,
      },
    ],
  },
  gmailSteps: {
    eyebrow: 'Vérifier soi-même',
    title: 'Comment vérifier dans Gmail en une minute',
    intro: `Sur un ordinateur, pas sur le téléphone${NBSP}: ces réglages ne sont pas dans l’application.`,
    steps: [
      {
        label: 'Paramètres',
        title: 'Ouvrez les paramètres de Gmail',
        description: `Dans Gmail sur ordinateur, cliquez sur la roue dentée en haut à droite, puis sur «${NBSP}Afficher tous les paramètres${NBSP}».`,
      },
      {
        label: 'Onglet',
        title: `Allez dans «${NBSP}Comptes et importation${NBSP}»`,
        description: `L’onglet s’appelle «${NBSP}Comptes${NBSP}» sur certains comptes.`,
      },
      {
        label: 'Envoi',
        title: `Lisez la ligne «${NBSP}Envoyer des e-mails en tant que${NBSP}»`,
        description:
          'Si votre adresse professionnelle y figure, sous votre adresse Gmail, vous écrivez avec elle depuis Gmail. Ce réglage reste : rien à changer sur cette ligne.',
      },
      {
        label: 'Réception',
        title: `Lisez la ligne «${NBSP}Consulter d’autres comptes de messagerie${NBSP}»`,
        description: `Si votre adresse y figure, Gmail va chercher vos mails chez l’hébergeur${NBSP}: cette réception s’arrête en janvier 2027. Si la ligne est vide et que vos mails arrivent quand même, ils viennent d’un transfert, qui continue.`,
      },
      {
        label: 'Résultat',
        title: 'Reportez vos réponses dans le test',
        description: 'Le test en haut de cette page vous dit alors quoi faire, et dans quel ordre.',
      },
    ],
  },
  solutions: {
    anchorId: 'solutions',
    eyebrow: 'Les solutions',
    title: `Cinq façons de continuer à recevoir vos mails, de gratuite à 8,10${NBSP}€ par mois`,
    intro: 'Ce que chacune garde, ce qu’elle coûte, et pour qui elle convient. Prix de Google lus le 19 novembre 2026.',
    solutionColumnLabel: 'Solution',
    coverageColumnLabel: 'Ce que vous gardez',
    costColumnLabel: 'Coût',
    rows: [
      {
        name: 'Transfert automatique vers Gmail',
        coverage: `Vous recevez toujours dans Gmail, et vous y répondez avec votre adresse professionnelle grâce à «${NBSP}Envoyer en tant que${NBSP}», qui reste. C’est la solution gratuite complète.`,
        price: `0${NBSP}€`,
        priceCondition: 'Réglage chez l’hébergeur, à faire avant janvier',
      },
      {
        name: 'Webmail de l’hébergeur',
        coverage:
          'Vous lisez et vous écrivez avec votre adresse professionnelle sur le site de votre hébergeur. Rien ne passe par Gmail, et rien ne dépend de Google.',
        price: `0${NBSP}€`,
        priceCondition: 'Compris dans votre hébergement',
      },
      {
        name: 'Logiciel de messagerie',
        coverage:
          'Thunderbird, Outlook ou Apple Mail lisent et envoient avec votre adresse professionnelle. Vous quittez l’écran de Gmail pour cette adresse.',
        price: `0${NBSP}€`,
        priceCondition: 'Thunderbird et Apple Mail sont gratuits',
      },
      {
        name: 'Application Gmail du téléphone',
        coverage: `Votre adresse ajoutée comme un compte à part${NBSP}: lecture et envoi, sur le téléphone seulement.`,
        price: `0${NBSP}€`,
        priceCondition: 'Android, iPhone et iPad',
      },
      {
        name: 'Google Workspace',
        coverage: `Votre adresse professionnelle devient une boîte hébergée par Google${NBSP}: même écran que Gmail, aucun transfert à surveiller, et des adresses pour une équipe.`,
        price: `6,80 à 8,10${NBSP}€ HT par mois`,
        priceCondition: `Par boîte${NBSP}: 6,80${NBSP}€ avec un an d’engagement, 8,10${NBSP}€ sans. Essai de 14 jours`,
      },
    ],
    calloutEmphasizedIntro: 'Mon avis.',
    calloutText: `Pour une personne seule, le transfert gratuit suffit${NBSP}: vous recevez dans Gmail et vous continuez d’y écrire avec votre adresse professionnelle. Google Workspace n’est plus un passage obligé. C’est un choix, utile si vous voulez une boîte hébergée par Google, sans transfert à surveiller, ou des adresses pour une équipe, pour 81,60 à 97,20${NBSP}€ HT par an et par boîte.`,
  },
  hosts: {
    anchorId: 'hebergeurs',
    eyebrow: 'Chez votre hébergeur',
    title: 'Où créer le transfert vers Gmail, hébergeur par hébergeur',
    intro:
      'Le transfert se règle chez celui qui héberge l’adresse, jamais dans Gmail. Pages officielles lues le 19 novembre 2026.',
    hostColumnLabel: 'Hébergeur',
    detailColumnLabel: 'Où ça se règle',
    guideColumnLabel: 'Page officielle',
    rows: [
      {
        name: 'OVHcloud',
        detail: `Espace client, «${NBSP}Web Cloud${NBSP}», «${NBSP}Emails${NBSP}», onglet «${NBSP}Redirections${NBSP}», bouton «${NBSP}Créer une redirection${NBSP}», avec la case «${NBSP}Conserver une copie locale${NBSP}».`,
        linkLabel: 'Guide des redirections, OVHcloud',
        linkUrl:
          'https://docs.ovhcloud.com/fr/guides/web-cloud/email-and-collaborative-solutions/common-email-features/feature-redirections',
      },
      {
        name: 'o2switch',
        detail: `Dans cPanel, outil «${NBSP}Redirecteurs${NBSP}»${NBSP}; une copie reste dans la boîte d’origine. o2switch déconseille lui-même de rediriger vers une adresse externe comme Gmail, à cause du risque de spam, et recommande un logiciel de messagerie.`,
        linkLabel: 'Redirecteurs de mails, o2switch',
        linkUrl: 'https://faq.o2switch.fr/cpanel/emails/redirecteur-email/',
      },
      {
        name: 'IONOS',
        detail: `Espace client, section «${NBSP}Email${NBSP}», l’adresse, ligne «${NBSP}Redirection${NBSP}», «${NBSP}Ajouter une redirection${NBSP}». La boîte IONOS garde le mail et une copie part vers Gmail.`,
        linkLabel: 'Configurer une redirection, IONOS',
        linkUrl:
          'https://www.ionos.fr/assistance/email/mail-basic-setup-configuration-de-base-de-la-messagerie/configurer-une-redirection-de-mails/',
      },
      {
        name: 'Orange',
        detail: `Dans Mail Orange${NBSP}: paramètres, «${NBSP}généralités${NBSP}», «${NBSP}transfert de mails${NBSP}», «${NBSP}Transférer tous les mails vers une autre boîte mail${NBSP}».`,
        linkLabel: 'Rediriger ses mails, Orange',
        linkUrl:
          'https://assistance.orange.fr/ordinateurs-peripheriques/installer-et-utiliser/l-utilisation-du-mail-et-services-associes/mail-orange/parametrer-la-boite-mail/mail-orange-rediriger-vos-emails-vers-une-autre-boite-mail_196861-741574',
      },
      {
        name: 'La Poste',
        detail: `Pas de transfert${NBSP}: «${NBSP}La messagerie laposte.net ne permet pas de rediriger vos messages vers une autre boîte aux lettres.${NBSP}» Restent son webmail, son application et l’application Gmail du téléphone.`,
        linkLabel: 'Aide laposte.net',
        linkUrl:
          'https://aide.laposte.net/contents/comment-transferer-automatiquement-les-courriers-de-ma-boite-laposte-net-vers-une-autre-adresse-e-mail',
      },
      {
        name: 'Free',
        detail:
          'Je n’ai pas trouvé de transfert automatique dans l’assistance officielle de Free. Restent le webmail de Free, un logiciel de messagerie et l’application Gmail du téléphone.',
        linkLabel: 'Réglages de la messagerie, Free',
        linkUrl: 'https://assistance.free.fr/articles/609',
      },
      {
        name: 'SFR',
        detail:
          'Je n’ai pas trouvé de transfert automatique dans l’assistance officielle de SFR. Restent SFR Mail, un logiciel de messagerie et l’application Gmail du téléphone.',
        linkLabel: 'Configurer sa messagerie, SFR',
        linkUrl: 'https://assistance.sfr.fr/sfrmail-appli/sfrmail/configurer-messagerie-recevoir-email-sfr.html',
      },
    ],
    calloutEmphasizedIntro: `Votre hébergeur n’est pas dans la liste${NBSP}?`,
    calloutText: `Le principe est le même partout${NBSP}: le transfert (ou «${NBSP}redirection${NBSP}», «${NBSP}faire suivre${NBSP}») se règle dans l’espace client de l’hébergeur. Le test en haut de page reconnaît aussi Infomaniak, Gandi, Hostinger, LWS, Microsoft 365, Zoho et Proton.`,
  },
  pitfalls: {
    anchorId: 'pieges',
    eyebrow: 'Les pièges',
    title: 'Quatre pièges à éviter en changeant',
    intro: 'Rencontrés ou vérifiés le 19 novembre 2026, en faisant le passage sur un compte de test.',
    pitfallLabel: 'L’erreur fréquente',
    items: [
      {
        title: 'Vos mails partent en spam après le changement',
        text: `Quand une adresse change de serveur d’envoi, le nom de domaine doit l’autoriser, par une ligne appelée SPF dans ses réglages. Sans elle, mon premier mail envoyé depuis Google Workspace est arrivé en spam. Une fois la ligne ajoutée, le suivant est arrivé en boîte de réception.`,
        pitfall: `Tester une minute après le réglage${NBSP}: il faut attendre quelques minutes qu’il soit lu partout.`,
      },
      {
        title: 'Les autres adresses du domaine',
        text: `Si vous passez à Google Workspace, tout le courrier du domaine part chez Google, qui prévient${NBSP}: «${NBSP}Vous devrez inclure toutes les adresses e-mail déjà configurées avec votre domaine.${NBSP}» Chaque adresse existante (contact@, devis@, facturation@) doit être recréée avant la bascule, en boîte ou en alias.`,
        pitfall: `Oublier une adresse qui ne sert qu’aux formulaires du site ou aux factures${NBSP}: ses mails se perdent sans message d’erreur.`,
      },
      {
        title: 'Un transfert n’est pas une boîte',
        text: `Un transfert automatique peut être refusé ou classé en spam par Gmail. Google l’écrit${NBSP}: «${NBSP}Transférer les e-mails peut avoir un impact sur leur authentification.${NBSP}» Gardez la boîte chez l’hébergeur et son webmail sous la main.`,
        pitfall: 'Supprimer la boîte chez l’hébergeur une fois le transfert créé.',
      },
      {
        title: 'Les outils qui demandent votre mot de passe',
        text: `Des extensions et des services promettent de relever votre boîte à la place de Gmail. Mon conseil${NBSP}: méfiez-vous de ceux qui demandent le mot de passe de votre messagerie. Aucune des cinq solutions de cette page n’en a besoin.`,
        pitfall: 'Donner le mot de passe de sa messagerie à un service inconnu pour gagner dix minutes.',
      },
    ],
  },
  experience: {
    eyebrow: 'Vécu',
    title: 'Ce que j’ai testé le 19 novembre 2026',
    emphasizedIntro: 'Je suis concerné moi aussi.',
    text: `Mon adresse professionnelle est hébergée chez o2switch et je la lis dans un Gmail gratuit, avec les deux réglages, dont un seul s’arrête finalement${NBSP}: la relève. Le 19 novembre 2026, quand Google annonçait encore la fin des deux, j’ai fait le passage à Google Workspace sur un compte Gmail de test${NBSP}: le bouton «${NBSP}Mettre à niveau ce compte${NBSP}» de Google Workspace a gardé la même boîte, le même mot de passe et les 1${NBSP}799 conversations, avec l’ancienne adresse et la nouvelle dans la même boîte. Du premier écran à «${NBSP}Gmail est activé${NBSP}», environ 40 minutes, réglages du nom de domaine compris. Ce que je n’ai pas vérifié${NBSP}: le retour en arrière.`,
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Gmail et votre adresse professionnelle en 2027',
    questions: [
      {
        question: `Gmail supprime-t-il «${NBSP}Envoyer en tant que${NBSP}»${NBSP}?`,
        answer: `Non. Le 14 décembre 2026, la page d’aide de Google annonçait encore la fin de ce réglage pour les adresses hébergées ailleurs. Depuis sa mise à jour du 16 décembre 2026, elle écrit le contraire${NBSP}: «${NBSP}la fonctionnalité “Envoyer en tant que” restera finalement disponible pour les adresses autres que Gmail${NBSP}». Si vous écrivez déjà avec votre adresse professionnelle depuis Gmail, vous n’avez rien à modifier.`,
      },
      {
        question: `À quelle date Gmail arrête-t-il «${NBSP}Envoyer en tant que${NBSP}» et la récupération des autres comptes${NBSP}?`,
        answer: `«${NBSP}Envoyer en tant que${NBSP}» ne s’arrête plus${NBSP}: la page d’aide de Google, mise à jour le 16 décembre 2026, écrit qu’il reste. Pour la récupération des autres comptes, Google écrit «${NBSP}à partir de janvier 2027${NBSP}», sans donner de jour, et ne dit pas si tous les comptes seront coupés le même jour. Cette page est mise à jour si Google précise ou déplace la date.`,
      },
      {
        question: `Gmail arrête-t-il le POP3 en 2027${NBSP}?`,
        answer: `Oui pour la relève${NBSP}: à partir de janvier 2027, d’après Google, Gmail sur le Web n’ira plus récupérer par POP3 les mails d’une adresse hébergée ailleurs (réglage «${NBSP}Consulter d’autres comptes de messagerie${NBSP}»). Lire son adresse Gmail dans Outlook ou Thunderbird ne change pas, et l’application Gmail du téléphone peut toujours lire une autre adresse, ajoutée comme un compte à part. L’envoi avec «${NBSP}Envoyer en tant que${NBSP}» n’est pas touché.`,
      },
      {
        question: `La fin était annoncée pour janvier 2026${NBSP}: pourquoi ma relève marche-t-elle encore${NBSP}?`,
        answer: `Plusieurs articles avaient annoncé janvier 2026. D’après le calendrier de Google, relu le 27 décembre 2026, janvier 2026 est le moment où les nouveaux réglages ont été fermés${NBSP}: «${NBSP}les configurations existantes continuent de fonctionner${NBSP}». Une relève déjà réglée marche donc jusqu’à sa suppression, en janvier 2027.`,
      },
      {
        question: `Mon adresse professionnelle OVH, o2switch ou IONOS est-elle concernée${NBSP}?`,
        answer: `Oui, si Gmail va chercher ses mails par le réglage «${NBSP}Consulter d’autres comptes de messagerie${NBSP}»${NBSP}: cette réception s’arrête en janvier 2027. Non, si ses mails arrivent dans Gmail par un transfert, si vous l’utilisez dans le webmail de l’hébergeur, dans Outlook ou Thunderbird, ou si les mails du domaine sont chez Google Workspace. Dans tous les cas, vous pouvez continuer d’écrire avec elle depuis Gmail${NBSP}: «${NBSP}Envoyer en tant que${NBSP}» reste.`,
      },
      {
        question: `Vais-je perdre les mails déjà reçus dans Gmail${NBSP}?`,
        answer: `Non. Google l’écrit${NBSP}: «${NBSP}Tous les messages déjà importés dans Gmail depuis un compte tiers resteront dans votre boîte de réception.${NBSP}» Ce qui s’arrête, c’est l’arrivée des nouveaux mails par «${NBSP}Consulter d’autres comptes de messagerie${NBSP}».`,
      },
      {
        question: `Comment continuer à recevoir les mails de mon adresse professionnelle dans Gmail${NBSP}?`,
        answer: `En créant un transfert automatique chez votre hébergeur, de votre adresse professionnelle vers votre adresse Gmail. C’est l’une des quatre solutions que Google recommande. Gardez la boîte chez l’hébergeur${NBSP}: d’après Google, un mail transféré peut être classé en spam. Google conseille aussi d’ajouter l’adresse d’origine au réglage «${NBSP}Envoyer des e-mails en tant que${NBSP}».`,
      },
      {
        question: `Comment continuer à envoyer avec mon adresse professionnelle depuis Gmail${NBSP}?`,
        answer: `Vous n’avez rien à faire${NBSP}: le réglage «${NBSP}Envoyer des e-mails en tant que${NBSP}» reste, y compris pour une adresse à votre nom de domaine qui envoie par le serveur de son hébergeur. Google Workspace (6,80 à 8,10${NBSP}€ HT par mois et par boîte, prix lus le 19 novembre 2026) n’est plus nécessaire pour cela${NBSP}: c’est un choix, si vous voulez une boîte hébergée par Google.`,
      },
      {
        question: `L’application Gmail du téléphone est-elle concernée${NBSP}?`,
        answer: `Non pour l’envoi${NBSP}: «${NBSP}Envoyer en tant que${NBSP}» reste aussi dans l’application mobile Gmail. Et Google écrit qu’on peut toujours y ajouter l’adresse d’un autre fournisseur comme un compte à part, la lire et écrire avec elle. Seules les fonctions de Gmailify, comme la protection antispam de Gmail, ne s’appliquent plus à ces comptes.`,
      },
      {
        question: `Mon adresse Orange, Free, SFR ou laposte.net lue dans Gmail est-elle concernée${NBSP}?`,
        answer: `Oui, si Gmail va chercher ses mails par le réglage «${NBSP}Consulter d’autres comptes de messagerie${NBSP}»${NBSP}: cette réception s’arrête en janvier 2027. Les mails déjà arrivés restent. Pour la suite${NBSP}: un transfert automatique quand le fournisseur le propose (Orange le propose, laposte.net écrit que non), son webmail, ou l’application Gmail du téléphone. Et vous pouvez toujours écrire avec cette adresse depuis Gmail.`,
      },
      {
        question: `Gmailify, c’est quoi, et qu’est-ce qui change${NBSP}?`,
        answer: `Gmailify applique les fonctions de Gmail (antispam, catégories, recherche) à une boîte Yahoo, Outlook ou autre reliée à Gmail. Google l’arrête en même temps que la récupération des autres comptes, en janvier 2027.`,
      },
      {
        question: `Gmail devient-il payant en janvier 2027${NBSP}?`,
        answer: `Non. Le Gmail gratuit reste gratuit${NBSP}: seuls s’arrêtent «${NBSP}Consulter d’autres comptes de messagerie${NBSP}» et Gmailify. «${NBSP}Envoyer en tant que${NBSP}» reste. Google Workspace (6,80${NBSP}€ HT par mois avec un an d’engagement) n’est qu’une des cinq solutions, et les quatre autres sont gratuites.`,
      },
      {
        question: `Combien coûte Google Workspace pour une seule adresse${NBSP}?`,
        answer: `Sur la page des prix de Google pour la France, lue le 19 novembre 2026${NBSP}: Business Starter à 6,80${NBSP}€ hors taxes par utilisateur et par mois avec un engagement d’un an, soit 81,60${NBSP}€ HT par an. Sans engagement, j’ai lu 8,10${NBSP}€ par mois dans la console d’administration, soit 97,20${NBSP}€ HT par an. Essai gratuit de 14 jours. Une boîte suffit pour une personne${NBSP}: les autres adresses du domaine peuvent en être des alias.`,
      },
      {
        question: `Passer à Google Workspace fait-il perdre les anciens mails du Gmail gratuit${NBSP}?`,
        answer: `Non, dans mon essai du 19 novembre 2026${NBSP}: avec le bouton «${NBSP}Mettre à niveau ce compte${NBSP}», le compte Gmail gratuit est devenu un compte Google Workspace en gardant la même boîte, le même mot de passe et tous les mails. L’adresse de connexion devient celle du nom de domaine, et Google Family, Google Fit et Google Nest ne sont plus disponibles sur ce compte. Je n’ai pas vérifié le retour en arrière.`,
      },
      {
        question: `Pouvez-vous faire le réglage à ma place${NBSP}?`,
        answer: `Oui, à distance${NBSP}: je regarde ce qui est en place chez votre hébergeur et dans Gmail, je vous propose la solution la plus simple, puis je fais les réglages et les essais d’envoi avec vous. Le diagnostic est gratuit, sous 24${NBSP}h. Ensuite, à partir de 90${NBSP}€ pour garder votre Gmail gratuit avec un transfert, à partir de 190${NBSP}€ pour le passer en Google Workspace, prix annoncé avant de commencer. Et si un réglage gratuit vous suffit, je vous le dis.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Les guides de la série',
    intro:
      'Le pas à pas par hébergeur, le dépannage si vos mails ne partent déjà plus, et le passage à Google Workspace raconté étape par étape.',
  },
  nextTools: {
    eyebrow: 'Autres vérifications',
    title: 'Tant que vous y êtes',
  },
  contactCta: {
    title: 'Envoyez-moi votre adresse professionnelle',
    description: `Je vous dis sous 24${NBSP}h ce qui est touché et quelle solution vous convient. Premier avis gratuit.`,
    button: 'Demander un avis gratuit',
  },
}
