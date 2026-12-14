import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  BLIND_COPY_ADVICE_SOURCE,
  CHANGE_OF_ADDRESS_DECLARATION_SOURCE,
  EMAIL_ADDRESS_CHANGE_TEMPLATE_DOCX_PATH,
  EMAIL_ADDRESS_CHANGE_TEMPLATE_PDF_PATH,
  EMAIL_ADDRESS_CHANGE_TEMPLATE_UPDATED_AT,
  EMAIL_ADDRESS_CHANGE_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/emailAddressChange/pageShared'
import { GMAIL_HELP_PAGE_URLS } from '~/core/constants/gmailSendAsCheck/pageShared'
import { NBSP } from '~/core/constants/typography'

export const EMAIL_ADDRESS_CHANGE_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Changement d’adresse mail${NBSP}: modèle de message Word et PDF`,
    description: `Mail pour informer de votre changement d’adresse mail, réponse automatique et liste des comptes à mettre à jour${NBSP}: modèle gratuit Word, PDF et Excel.`,
    inLanguage: 'fr-FR',
    schemaAbout:
      'Modèle de message pour annoncer un changement d’adresse mail, texte de réponse automatique et liste des comptes à mettre à jour',
  },
  breadcrumbLabel: 'Changement d’adresse mail',
  shareImage: {
    titleLines: ['Changement d’adresse mail', 'messages prêts à copier'],
    highlight: 'Changement d’adresse mail',
    subtitle: 'Message aux contacts, réponse automatique et liste des comptes à mettre à jour, en Word, PDF et Excel',
    badge: 'Gratuit, sans inscription',
    icon: 'fileText',
    alt: `Modèle gratuit pour un changement d’adresse mail${NBSP}: messages pour prévenir ses contacts, réponse automatique et liste des comptes à mettre à jour en Word, PDF et Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Changement d’adresse mail',
    titleAfter: `${NBSP}: modèle de message gratuit Word, PDF et Excel (+ liste des comptes à mettre à jour)`,
    reassurances: ['3 messages prêts à copier', '38 comptes à cocher, par familles', 'Sans inscription ni e-mail'],
    aboutTitle: 'À propos du modèle',
    description: `On change d’adresse mail pour trois raisons${NBSP}: on quitte son fournisseur d’accès et l’adresse qui allait avec, on passe à une adresse à son nom de domaine pour son activité, ou l’ancienne est devenue gênante (un pseudonyme d’adolescent, une boîte noyée sous la publicité). Dans les trois cas, deux choses restent à faire${NBSP}: prévenir ses contacts, et remplacer l’ancienne adresse partout où elle sert d’identifiant. La page 1 du modèle donne les messages à envoyer, la page 2 la liste des comptes à passer en revue, et l’Excel compte ce qui reste.`,
    authorIntro: 'Modèle préparé par',
    authorBio:
      'développeur d’applications métier près de Rennes. Avant d’écrire cette page, j’ai relu le 14 décembre 2026 la page d’aide de Google sur Gmailify et l’accès POP, et la fiche Service-Public sur la déclaration de changement d’adresse.',
    updatedAt: EMAIL_ADDRESS_CHANGE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les indépendants, les artisans et les petites entreprises qui changent d’adresse professionnelle, et pour les particuliers qui quittent l’adresse de leur fournisseur d’accès. Trois fichiers, aucun formulaire à remplir${NBSP}: le Word se copie et se modifie, le PDF s’imprime pour cocher au stylo, l’Excel suit les comptes et complète les messages.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: EMAIL_ADDRESS_CHANGE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: EMAIL_ADDRESS_CHANGE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, compteur calculé',
      },
      {
        label: 'Télécharger la version Word',
        href: EMAIL_ADDRESS_CHANGE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, modifiable',
      },
    ],
    footnote: `Modèle libre d’utilisation, à adapter à votre situation. La liste donne des noms de familles et d’organismes, pas la marche à suivre de chaque site, qui change souvent. Ce n’est pas un conseil juridique.`,
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Trois messages à copier, une liste de comptes à cocher et, dans l’Excel, un compteur',
    intro: `Le PDF et le Word tiennent sur deux pages A4${NBSP}: les messages au recto, la liste des comptes au verso. Dans les messages, chaque mention entre crochets se remplace par la vôtre${NBSP}: [nouvelle adresse], [date], [nom de l’entreprise]. L’Excel reprend la liste en tableau de suivi et remplit les messages à partir de quelques cases jaunes.`,
    documents: [
      {
        title: 'Les messages pour prévenir',
        format: `Page 1 du PDF et du Word, feuille «${NBSP}Messages à copier${NBSP}» de l’Excel`,
        items: [
          `Un cadre «${NBSP}Vos repères${NBSP}»${NBSP}: ancienne adresse, nouvelle adresse, date à partir de laquelle la nouvelle sert, date jusqu’à laquelle l’ancienne est lue`,
          `Message à vos clients et à vos fournisseurs, avec son objet${NBSP}: la nouvelle adresse, la date, les fichiers à corriger chez eux (commandes, factures, relances) et une phrase qui dit que rien d’autre ne change, coordonnées bancaires comprises`,
          `Message à vos proches, plus court, qui pense aux groupes et aux listes où quelqu’un vous a inscrit${NBSP}: association, école, famille`,
          `Réponse automatique à poser sur l’ancienne adresse, en deux versions${NBSP}: «${NBSP}votre message m’est bien parvenu${NBSP}» tant que le transfert marche, «${NBSP}merci de le renvoyer${NBSP}» quand la boîte n’est plus lue`,
          `Une ligne à ajouter à votre signature pendant quelques mois${NBSP}: «${NBSP}Nouvelle adresse${NBSP}: …${NBSP}»`,
          'L’ordre conseillé en cinq cases à cocher, avec la date de chaque étape',
        ],
      },
      {
        title: 'La liste des comptes à mettre à jour',
        format: `Page 2 du PDF et du Word, feuille «${NBSP}Comptes à mettre à jour${NBSP}» de l’Excel`,
        items: [
          `38 lignes en 8 familles, chacune avec sa case et sa colonne «${NBSP}fait le${NBSP}»`,
          `En premier, l’identité et la sécurité${NBSP}: compte Apple, Google ou Microsoft, gestionnaire de mots de passe, identité numérique`,
          `Administrations${NBSP}: impots.gouv.fr, Ameli, CAF ou MSA, France Travail, Urssaf, caisse de retraite, ANTS, mairie et école`,
          `Banque et assurances, énergie, téléphone et box, santé (Doctolib, mutuelle, Mon espace santé), employeur ou clients, sites marchands, abonnements et réseaux sociaux`,
          `Pour un professionnel${NBSP}: signature de mail, cartes de visite, devis et factures, site internet, fiche Google, annuaires, nom de domaine et hébergeur, logiciels de facturation`,
          `Quatre lignes libres, le compteur «${NBSP}comptes mis à jour … sur …${NBSP}» et un encadré pour retrouver les comptes oubliés`,
        ],
      },
      {
        title: 'Le tableau de suivi',
        format: `Feuilles «${NBSP}Comptes à mettre à jour${NBSP}» et «${NBSP}Par famille${NBSP}» de l’Excel, sans équivalent dans le PDF`,
        items: [
          `Une ligne par compte${NBSP}: compte ou organisme, famille, «${NBSP}ancienne adresse remplacée${NBSP}» (oui, non, sans objet), date, remarque${NBSP}; 38 lignes préremplies et 22 libres`,
          `En tête, le compteur «${NBSP}fait / total${NBSP}», ce qui reste à faire et la part déjà faite${NBSP}; une ligne passée en «${NBSP}sans objet${NBSP}» sort du total`,
          `Une alerte sur les lignes marquées «${NBSP}oui${NBSP}» sans date`,
          `Feuille «${NBSP}Par famille${NBSP}»${NBSP}: pour chacune, les comptes à faire, faits et restants`,
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment s’en servir',
    title: 'Changer d’adresse mail dans le bon ordre, en quatre étapes',
    intro: `L’erreur classique est de fermer l’ancienne adresse trop tôt${NBSP}: tant qu’un compte y est encore rattaché, c’est elle qui reçoit le lien pour changer un mot de passe. L’ordre ci-dessous l’évite.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Garder l’ancienne adresse ouverte, la faire suivre',
        description: `Créez la nouvelle adresse et ne touchez pas à l’ancienne. Sur l’ancienne, réglez un transfert des messages vers la nouvelle, puis une réponse automatique avec la version A du modèle. Ces deux réglages se trouvent dans les paramètres de votre ancienne messagerie et ne marchent que tant que cette boîte existe.`,
      },
      {
        label: 'Étape 2',
        title: 'Prévenir vos contacts',
        description: `Envoyez le message 1 à vos clients et à vos fournisseurs, le message 2 à vos proches, depuis la nouvelle adresse pour qu’ils puissent répondre dessus. Pour un envoi à plusieurs personnes, mettez les adresses en copie cachée. Ajoutez la ligne «${NBSP}Nouvelle adresse${NBSP}» à votre signature.`,
      },
      {
        label: 'Étape 3',
        title: 'Mettre à jour les comptes, un par un',
        description: `Commencez par la famille «${NBSP}En premier${NBSP}»${NBSP}: les comptes qui servent à vous identifier ou à récupérer un mot de passe. Puis les administrations, la banque, et le reste. Cochez, notez la date${NBSP}; dans l’Excel, choisissez «${NBSP}oui${NBSP}» et le compteur avance. Chaque message qui arrive encore par le transfert vous montre un compte oublié.`,
      },
      {
        label: 'Étape 4',
        title: 'Fermer l’ancienne adresse après plusieurs mois',
        description: `Quand plus rien d’utile n’arrive sur l’ancienne adresse depuis plusieurs mois, passez la réponse automatique en version B, puis fermez la boîte. Si elle vient d’un fournisseur d’accès que vous quittez, demandez-lui, avant de résilier, combien de temps et à quelles conditions elle reste accessible.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce qu’il faut savoir',
    title: `Janvier 2027${NBSP}: si vous lisiez cette adresse dans Gmail`,
    intro: `Beaucoup de gens lisent dans Gmail une adresse hébergée ailleurs. Google a annoncé la fin de deux fonctions qui servaient à cela${NBSP}: c’est une des raisons de changer d’adresse, ou de montage. Deux faits lus sur la page d’aide de Google le 14${NBSP}décembre 2026, puis deux repères pour prévenir tout le monde.`,
    facts: [
      {
        contextLabel: 'Gmail, janvier 2027',
        title: `Fin de Gmailify et de «${NBSP}Consulter d’autres comptes de messagerie${NBSP}»`,
        text: `La page d’aide de Google sur les modifications de Gmailify et de l’accès POP annonce que Gmail arrête deux fonctions${NBSP}: Gmailify, et la relève des messages d’un autre compte par POP, «${NBSP}Consulter d’autres comptes de messagerie${NBSP}». Elles n’acceptent plus de nouveaux utilisateurs après le premier trimestre 2026, et Google écrit${NBSP}: «${NBSP}Les utilisateurs existants pourront continuer à utiliser cette fonctionnalité jusqu’en janvier 2027.${NBSP}»`,
        sourceName: 'Aide Gmail',
        sourceUrl: `${GMAIL_HELP_PAGE_URLS.gmailifyAndPop}?hl=fr`,
      },
      {
        contextLabel: 'Gmail, ce qui reste',
        title: 'Ce que Google propose à la place',
        text: `D’après la même page, les messages déjà synchronisés restent dans Gmail. Pour la suite, elle cite deux voies${NBSP}: régler un transfert automatique depuis l’autre messagerie vers Gmail, ou ajouter l’autre compte dans l’application mobile Gmail, qui s’y connecte en IMAP. Pour un compte professionnel ou scolaire, elle renvoie vers l’administrateur et Google Workspace.`,
        sourceName: 'Aide Gmail',
        sourceUrl: `${GMAIL_HELP_PAGE_URLS.gmailifyAndPop}?hl=fr`,
      },
      {
        contextLabel: 'En France, Service-Public',
        title: 'Une déclaration pour plusieurs organismes',
        text: `Le service en ligne «${NBSP}Déclaration de changement d’adresse${NBSP}» sert d’abord aux déménagements, mais sa fiche précise qu’il permet aussi de signaler un changement d’adresse électronique et de numéro de téléphone. Elle liste les organismes destinataires, dont le service des impôts, France Travail et des caisses de retraite, et indique que ce signalement ne vaut pas pour certains, dont la Caf, la MSA, la CPAM et EDF${NBSP}: chez eux, l’adresse se corrige dans l’espace en ligne.`,
        sourceName: CHANGE_OF_ADDRESS_DECLARATION_SOURCE.name,
        sourceUrl: CHANGE_OF_ADDRESS_DECLARATION_SOURCE.url,
      },
      {
        contextLabel: 'Envoi à plusieurs personnes',
        title: 'Les adresses en copie cachée',
        text: `Prévenir tout son carnet d’adresses d’un seul message montre l’adresse de chacun à tous les autres si elles sont dans «${NBSP}À${NBSP}» ou «${NBSP}Cc${NBSP}». Dans ses conseils aux professionnels du secteur social, la CNIL recommande de mettre les adresses en copie cachée quand on écrit à plusieurs personnes, pour ne pas révéler leurs noms et leurs adresses aux autres. Je fais de même pour tout envoi groupé, et le message 1 du modèle le rappelle.`,
        sourceName: BLIND_COPY_ADVICE_SOURCE.name,
        sourceUrl: BLIND_COPY_ADVICE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Changement d’adresse mail${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle est-il vraiment gratuit${NBSP}?`,
        answer: `Oui. Le Word, le PDF et l’Excel se téléchargent sans inscription ni adresse e-mail, et vous pouvez les modifier, les imprimer et les réutiliser autant que vous voulez. Seule contrepartie${NBSP}: une ligne «${NBSP}modèle proposé par Dibodev${NBSP}» en pied de page, que vous pouvez retirer.`,
      },
      {
        question: `Comment informer ses contacts d’un changement d’adresse mail${NBSP}?`,
        answer: `Par un message court, envoyé depuis la nouvelle adresse, qui dit quatre choses${NBSP}: la nouvelle adresse, la date à partir de laquelle l’utiliser, jusqu’à quand l’ancienne est lue, et que rien d’autre ne change. Pour un message professionnel, ajoutez les fichiers à corriger chez le destinataire (envoi des factures, des commandes) et précisez que vos coordonnées bancaires restent les mêmes${NBSP}: un message qui annonce un changement de coordonnées rend prudent, autant lever le doute. Les deux textes sont en page 1 du modèle.`,
      },
      {
        question: `Quelle réponse automatique mettre sur l’ancienne adresse${NBSP}?`,
        answer: `Tant que vos messages sont transférés vers la nouvelle adresse, dites-le${NBSP}: «${NBSP}Votre message m’est bien parvenu, vous n’avez pas à le renvoyer. Pour la suite, merci d’écrire à…${NBSP}». Quand l’ancienne boîte n’est plus lue, changez de texte${NBSP}: «${NBSP}Cette adresse n’est plus relevée, merci de renvoyer votre message à…${NBSP}». Le modèle donne les deux versions. Évitez d’y mettre un numéro de portable personnel${NBSP}: une réponse automatique part aussi vers les expéditeurs de publicité.`,
      },
      {
        question: `Quand faut-il changer d’adresse mail${NBSP}?`,
        answer: `Trois cas reviennent. Vous changez de fournisseur d’accès à internet et votre adresse porte son nom. Vous lancez ou développez une activité et vous passez à une adresse à votre nom de domaine, qui ne dépend plus d’un opérateur. Ou l’adresse est devenue gênante, par son nom ou par la publicité qu’elle reçoit. Depuis l’annonce de Google sur Gmail, un quatrième s’ajoute${NBSP}: l’adresse que vous lisiez dans Gmail par «${NBSP}Consulter d’autres comptes de messagerie${NBSP}» n’y arrivera plus par ce moyen.`,
      },
      {
        question: `Combien de temps garder l’ancienne adresse${NBSP}?`,
        answer: `Plusieurs mois, et plutôt une année entière si vous le pouvez${NBSP}: certains messages n’arrivent qu’une fois par an, comme un avis d’échéance d’assurance ou un renouvellement de nom de domaine. Le bon signal n’est pas une date mais le silence${NBSP}: quand plus rien d’utile n’arrive par le transfert depuis longtemps, vous pouvez fermer. Si l’adresse dépend d’un fournisseur que vous quittez, demandez-lui avant de résilier ce qu’elle devient.`,
      },
      {
        question: `Quels comptes mettre à jour en premier${NBSP}?`,
        answer: `Ceux qui ouvrent les autres${NBSP}: le compte Apple, Google ou Microsoft de votre téléphone et de votre ordinateur, votre gestionnaire de mots de passe, votre identité numérique. Vérifiez à la fois l’adresse de connexion et l’adresse de secours. Viennent ensuite la banque et les administrations, puis tout ce qui envoie des factures. Pour un professionnel, n’oubliez pas le contact du titulaire de votre nom de domaine${NBSP}: c’est à cette adresse qu’arrivent les avis de renouvellement.`,
      },
      {
        question: `Je lisais cette adresse dans Gmail${NBSP}: suis-je concerné par janvier 2027${NBSP}?`,
        answer: `Si Gmail allait chercher les messages de votre autre boîte avec «${NBSP}Consulter d’autres comptes de messagerie${NBSP}» ou avec Gmailify, oui${NBSP}: Google indique que les utilisateurs existants gardent ces fonctions jusqu’en janvier 2027. Le transfert automatique depuis l’autre messagerie vers Gmail est l’une des deux voies que Google cite pour la suite. Pour savoir où votre adresse est hébergée et ce qui s’arrête pour vous, faites le test «${NBSP}Gmail, janvier 2027${NBSP}: mon adresse est-elle concernée${NBSP}?${NBSP}».`,
      },
      {
        question: `Comment fonctionne la version Excel${NBSP}?`,
        answer: `Trois feuilles. «${NBSP}Comptes à mettre à jour${NBSP}»${NBSP}: une ligne par compte, vous choisissez oui, non ou sans objet, et le compteur «${NBSP}fait / total${NBSP}» se calcule. «${NBSP}Par famille${NBSP}» montre où vous en êtes pour les administrations, la banque, la santé et les autres. «${NBSP}Messages à copier${NBSP}»${NBSP}: vous remplissez dix cases jaunes (adresses, dates, nom) et les trois messages se complètent seuls, prêts à coller dans votre messagerie.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand une liste à cocher ne suffit plus${NBSP}?`,
    description: `Quand le changement touche toute une entreprise, avec plusieurs boîtes, un nom de domaine, un site et des logiciels qui envoient des devis et des factures, il faut régler la messagerie, le domaine et les envois dans le bon ordre pour ne perdre aucun message. Décrivez-moi votre situation${NBSP}: je vous réponds sous 24${NBSP}h, et si un réglage simple suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: `Gmail, janvier 2027${NBSP}: mon adresse est-elle concernée${NBSP}?`,
  },
}
