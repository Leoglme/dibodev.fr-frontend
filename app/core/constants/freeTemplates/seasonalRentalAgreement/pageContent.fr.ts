import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  ADVANCE_PAYMENT_QUALIFICATION_SOURCE,
  FURNISHED_TOURIST_RENTAL_REGISTRATION_SOURCE,
  SEASONAL_RENTAL_AGREEMENT_TEMPLATE_DOCX_PATH,
  SEASONAL_RENTAL_AGREEMENT_TEMPLATE_PDF_PATH,
  SEASONAL_RENTAL_AGREEMENT_TEMPLATE_UPDATED_AT,
  SEASONAL_RENTAL_AGREEMENT_TEMPLATE_XLSX_PATH,
  SEASONAL_RENTAL_RULES_SOURCE,
  SEASONAL_RENTAL_WRITTEN_CONTRACT_SOURCE,
  TOURIST_TAX_HOST_DUTIES_SOURCE,
} from '~/core/constants/freeTemplates/seasonalRentalAgreement/pageShared'
import { NBSP } from '~/core/constants/typography'

export const SEASONAL_RENTAL_AGREEMENT_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Contrat de location saisonnière gratuit${NBSP}: Word, PDF, Excel`,
    description: `Contrat de location saisonnière gratuit pour gîte ou meublé de tourisme, avec l’état descriptif des lieux, en Word, PDF et Excel. Règles sourcées.`,
    inLanguage: 'fr-FR',
    schemaAbout:
      'Modèle de contrat de location saisonnière pour un gîte ou un meublé de tourisme, avec l’état descriptif des lieux et l’état des lieux d’arrivée et de départ',
  },
  breadcrumbLabel: 'Contrat de location saisonnière',
  shareImage: {
    titleLines: ['Contrat de location saisonnière', 'modèle gratuit à remplir'],
    highlight: 'Contrat de location saisonnière',
    subtitle: 'Contrat et état descriptif des lieux en Word, PDF et Excel, pour un gîte ou un meublé de tourisme',
    badge: 'Gratuit, sans inscription',
    icon: 'fileText',
    alt: `Modèle de contrat de location saisonnière gratuit${NBSP}: contrat et état descriptif des lieux en Word, PDF et Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Contrat de location saisonnière',
    titleAfter: `${NBSP}: modèle gratuit Word, PDF et Excel (+${NBSP}état descriptif des lieux)`,
    reassurances: ['Contrat + état descriptif', 'Taxe de séjour et solde calculés', 'Sans inscription ni e-mail'],
    aboutTitle: 'À propos du modèle',
    description: `Louer un gîte, une maison ou un appartement meublé pour les vacances demande un contrat écrit, avec le prix et un état descriptif des lieux. Ce modèle est écrit pour le propriétaire qui loue lui-même, sans agence, et veut un contrat clair sur ce qui fâche le plus souvent${NBSP}: arrhes ou acompte, annulation, dépôt de garantie et état des lieux. La page${NBSP}1 est le contrat, la page${NBSP}2 l’état descriptif avec l’état des lieux d’arrivée et de départ${NBSP}; l’Excel calcule le séjour et tient le registre de vos locations.`,
    authorIntro: 'Modèle préparé par',
    authorBio:
      'développeur d’applications métier près de Rennes. Avant d’écrire ce contrat, j’ai lu les fiches de Service-Public sur la location de vacances entre particuliers et sur la déclaration en mairie, et celles de la DGCCRF sur la location saisonnière et sur les arrhes.',
    updatedAt: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les propriétaires de gîtes, de maisons et d’appartements meublés loués aux vacanciers, en direct ou en complément d’une plateforme. Trois fichiers, aucun formulaire à remplir${NBSP}: le Word se modifie librement, le PDF s’imprime, l’Excel calcule chaque séjour.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_XLSX_PATH,
        format: 'Excel, 2 feuilles, séjour calculé',
      },
      {
        label: 'Télécharger la version Word',
        href: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, modifiable',
      },
    ],
    footnote: `Modèle libre d’utilisation, à adapter à votre logement et aux règles de votre commune. Ce n’est pas un conseil juridique${NBSP}: pour un cas particulier, demandez à un juriste ou à l’ADIL de votre département.`,
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Un contrat, un état descriptif des lieux et, dans l’Excel, le calcul du séjour',
    intro: `Le PDF et le Word tiennent sur deux pages A4, à remplir en deux exemplaires${NBSP}: le contrat au recto, l’état descriptif et l’état des lieux au verso. L’Excel fait les calculs que le papier ne fait pas${NBSP}: nuits, taxe de séjour, solde, dépôt à rendre, et le suivi de tous vos séjours.`,
    documents: [
      {
        title: 'Contrat de location saisonnière',
        format: 'Page 1 du PDF et du Word',
        items: [
          `En-tête${NBSP}: loueur, numéro et date du contrat, numéro de déclaration ou d’enregistrement du meublé, classement s’il existe`,
          'Les parties (avec le statut du loueur, professionnel ou non), le logement, son type, sa surface, le nombre maximum d’occupants et la règle pour les animaux',
          'Les dates et heures d’arrivée et de départ, le nombre de nuits et la remise des clés',
          `Le prix${NBSP}: location, charges non comprises, ménage, taxe de séjour prévisionnelle et total`,
          `Le paiement${NBSP}: la somme versée à la réservation avec une case «${NBSP}arrhes${NBSP}» ou «${NBSP}acompte${NBSP}», le solde, le dépôt de garantie et son délai de restitution`,
          'Les conditions (annulation de chaque côté, force majeure, usage, état des lieux, assurance, ménage, linge) et les deux signatures',
        ],
      },
      {
        title: 'État descriptif des lieux et état des lieux',
        format: 'Page 2 du PDF et du Word',
        items: [
          `La situation du logement dans la commune${NBSP}: étage et accès, distances des commerces, du centre ou de la plage, de la gare, stationnement, chauffage`,
          `Un tableau pièce par pièce${NBSP}: surface, couchages avec leurs dimensions, mobilier et objets mis à disposition`,
          '18 équipements à cocher, de la literie au matériel de ménage, et deux lignes libres',
          `L’état des lieux d’arrivée et de départ${NBSP}: date et heure, clés remises et rendues, relevés des compteurs, défauts constatés avec le numéro des photos`,
          'Quatre cases de signature, loueur et locataire, à l’arrivée et au départ',
        ],
      },
      {
        title: 'Calcul du séjour et registre des séjours',
        format: `Feuilles «${NBSP}Calcul du séjour${NBSP}» et «${NBSP}Registre des séjours${NBSP}» de l’Excel`,
        items: [
          `Le nombre de nuits se calcule à partir des dates, avec une alerte au-delà de 90${NBSP}nuits`,
          `La taxe de séjour prévisionnelle se calcule${NBSP}: tarif de la commune × nuits × personnes assujetties`,
          `Le total, le solde à payer et le dépôt à rendre après retenues se calculent${NBSP}; le choix «${NBSP}arrhes${NBSP}» ou «${NBSP}acompte${NBSP}» affiche ce qui se passe en cas d’annulation`,
          'Le registre garde une ligne par contrat, avec en tête le nombre de séjours, les nuits louées, le total, le reste dû et la taxe de séjour à reverser',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Préparer un contrat de location saisonnière en quatre étapes',
    intro: `Le PDF se remplit à la main, le Word et l’Excel à l’écran. Commencez par la page${NBSP}2${NBSP}: un état descriptif bien rempli vaut pour toutes les locations du logement.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Décrire le logement une fois pour toutes',
        description: `Remplissez l’état descriptif${NBSP}: la situation, chaque pièce avec ses couchages et son mobilier, les équipements cochés. Gardez ce document à jour et envoyez-le avec chaque contrat, ou plus tôt à tout client qui le demande.`,
      },
      {
        label: 'Étape 2',
        title: 'Fixer le prix et la somme à la réservation',
        description: `Notez le prix, les charges qui ne sont pas comprises, le ménage et la taxe de séjour prévisionnelle, que l’Excel calcule. Puis cochez une seule case${NBSP}: arrhes ou acompte. Les deux n’ont pas les mêmes effets en cas d’annulation, et sans précision, une somme versée à l’avance vaut arrhes.`,
      },
      {
        label: 'Étape 3',
        title: 'Signer en deux exemplaires',
        description: `Complétez les dates, le nombre d’occupants, le dépôt de garantie et son délai de restitution, puis les conditions. Chacun signe, et chacun garde son exemplaire${NBSP}: le loueur et le locataire.`,
      },
      {
        label: 'Étape 4',
        title: 'Faire l’état des lieux ensemble',
        description: `À l’arrivée puis au départ, remplissez le bas de la page${NBSP}2 en présence du locataire, relevez les compteurs et prenez des photos datées. Rendez ensuite le dépôt de garantie selon le contrat, diminué seulement des sommes que vous pouvez justifier.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que la règle impose',
    title: 'Ce que dit la loi sur la location saisonnière d’un meublé',
    intro: `Six règles encadrent la location d’un meublé de tourisme. Elles résument les pages officielles lues le jour de la mise à jour et ne remplacent ni les règles de votre commune ni l’avis d’un juriste.`,
    facts: [
      {
        contextLabel: 'Code du tourisme, L324-2',
        title: 'Un contrat écrit, avec le prix et un état descriptif',
        text: `Toute offre ou tout contrat de location saisonnière est écrit et indique le prix demandé ainsi qu’un état descriptif des lieux. La DGCCRF conseille au locataire de demander par écrit ce que le descriptif ne dit pas, comme l’inventaire de la cuisine ou les transports.`,
        sourceName: SEASONAL_RENTAL_WRITTEN_CONTRACT_SOURCE.name,
        sourceUrl: SEASONAL_RENTAL_WRITTEN_CONTRACT_SOURCE.url,
      },
      {
        contextLabel: 'État descriptif',
        title: 'Ce que l’état descriptif doit dire',
        text: `Le loueur le remet avant la signature au futur client qui le demande. Il indique l’adresse du logement, le nom et les coordonnées du loueur, la situation dans la commune, la description du logement, son mobilier et ses équipements, le prix et ses modalités de paiement, les charges non comprises et, s’ils existent, la taxe de séjour, le dépôt de garantie, le numéro d’enregistrement et le statut du loueur. Un meublé de tourisme contient aussi un minimum de meubles et d’équipements, que la liste à cocher de la page${NBSP}2 reprend.`,
        sourceName: SEASONAL_RENTAL_RULES_SOURCE.name,
        sourceUrl: SEASONAL_RENTAL_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Arrhes ou acompte',
        title: 'Une case à cocher qui change tout en cas d’annulation',
        text: `Si le client annule, il perd les arrhes, ou il doit tout le prix s’il a versé un acompte, sauf si le logement est reloué. Si le loueur annule, il rend le double des arrhes, ou il rembourse l’acompte et indemnise le client de son préjudice. En cas de force majeure, ces règles ne s’appliquent pas. Sans précision sur le contrat ou le reçu, la DGCCRF rappelle que les sommes versées à l’avance sont des arrhes.`,
        sourceName: ADVANCE_PAYMENT_QUALIFICATION_SOURCE.name,
        sourceUrl: ADVANCE_PAYMENT_QUALIFICATION_SOURCE.url,
      },
      {
        contextLabel: 'Dépôt de garantie',
        title: 'Rendu selon le contrat, diminué sur justificatifs',
        text: `Le loueur peut demander un dépôt de garantie à la signature et l’encaisser. Il le rend selon les conditions du contrat, diminué des consommations d’eau, de chauffage et d’électricité si le contrat le prévoit, et des réparations des dégradations causées par le client, hors vétusté et force majeure. Le client peut demander les justificatifs. L’état des lieux d’arrivée et de départ n’est pas obligatoire, mais c’est lui qui permet de comparer.`,
        sourceName: SEASONAL_RENTAL_RULES_SOURCE.name,
        sourceUrl: SEASONAL_RENTAL_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Déclaration en mairie',
        title: `90${NBSP}jours au plus, et un numéro dans chaque annonce`,
        text: `Un même client ne peut pas totaliser plus de 90${NBSP}jours consécutifs de location par année civile. Le meublé se déclare en mairie${NBSP}: déclaration avec enregistrement dans les communes qui l’ont mise en place, qui donne un numéro à 13${NBSP}caractères à afficher dans chaque annonce, ou déclaration simple par le cerfa n°${NBSP}14004 ailleurs. Ne pas déclarer expose à une amende civile pouvant aller jusqu’à 5${NBSP}000${NBSP}€ dans le premier cas et à une amende pouvant aller jusqu’à 450${NBSP}€ dans le second.`,
        sourceName: FURNISHED_TOURIST_RENTAL_REGISTRATION_SOURCE.name,
        sourceUrl: FURNISHED_TOURIST_RENTAL_REGISTRATION_SOURCE.url,
      },
      {
        contextLabel: 'Taxe de séjour',
        title: 'Le client la paie, le loueur la collecte',
        text: `Quand la commune ou l’intercommunalité l’applique, le client paie la taxe de séjour, et le loueur la collecte puis la reverse${NBSP}; quand une plateforme encaisse le paiement, c’est elle qui s’en charge. Au réel, elle se calcule par personne et par nuit, apparaît à part sur la facture, et les mineurs en sont exonérés. Le tarif de chaque commune se lit sur taxesejour.impots.gouv.fr.`,
        sourceName: TOURIST_TAX_HOST_DUTIES_SOURCE.name,
        sourceUrl: TOURIST_TAX_HOST_DUTIES_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Contrat de location saisonnière${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle de contrat de location saisonnière est-il vraiment gratuit${NBSP}?`,
        answer: `Oui. Le Word, le PDF et l’Excel se téléchargent sans inscription ni adresse e-mail, et vous pouvez les modifier, les imprimer et les réutiliser pour chaque location. Seule contrepartie${NBSP}: une ligne «${NBSP}modèle proposé par Dibodev${NBSP}» en pied de page, que vous pouvez retirer.`,
      },
      {
        question: `Un contrat écrit est-il obligatoire pour une location saisonnière${NBSP}?`,
        answer: `Oui. Le Code du tourisme demande que toute offre ou tout contrat de location saisonnière soit écrit et indique le prix et un état descriptif des lieux. Service-Public précise que le contrat est signé en deux exemplaires, un pour chaque partie. Un échange de messages ne remplace pas ce document${NBSP}: envoyez le contrat avec l’état descriptif et gardez un exemplaire signé.`,
      },
      {
        question: `Qu’est-ce que l’état descriptif d’un meublé de tourisme${NBSP}?`,
        answer: `C’est le document qui décrit le logement avant la signature${NBSP}: son adresse, sa situation dans la commune, ses pièces, son mobilier et ses équipements, le prix, les charges, la taxe de séjour et le dépôt de garantie s’ils existent, le numéro d’enregistrement et le statut du loueur. Il ne faut pas le confondre avec l’état des lieux, fait à l’arrivée et au départ. La page${NBSP}2 du modèle réunit les deux.`,
      },
      {
        question: `Arrhes ou acompte${NBSP}: que choisir pour une location de vacances${NBSP}?`,
        answer: `Avec des arrhes, chacun peut se dédire${NBSP}: le client qui annule les perd, le loueur qui annule en rend le double. Avec un acompte, la location est ferme${NBSP}: le client qui annule doit tout le prix, sauf si le logement est reloué, et le loueur qui annule rembourse et indemnise. Cochez une seule case sur le contrat, car sans précision la somme vaut arrhes.`,
      },
      {
        question: `Quel dépôt de garantie demander, et quand le rendre${NBSP}?`,
        answer: `Les pages officielles lues ne fixent ni montant ni délai pour un meublé de tourisme${NBSP}: le contrat les fixe, et le modèle laisse les deux à remplir. Le dépôt se rend selon ce que dit le contrat, diminué seulement des consommations prévues au contrat et des réparations des dégradations causées par le locataire, sur justificatifs. Un état des lieux d’arrivée et de départ signé, avec des photos datées, évite la plupart des désaccords.`,
      },
      {
        question: `Faut-il déclarer sa location saisonnière en mairie${NBSP}?`,
        answer: `Oui, pour un meublé de tourisme. Selon la commune, c’est une déclaration avec enregistrement, faite en ligne, qui donne un numéro à afficher dans chaque annonce, ou une déclaration simple par le cerfa n°${NBSP}14004, envoyée au maire en recommandé. Demandez à votre mairie laquelle s’applique, et refaites une déclaration dès qu’une information déclarée change. Le modèle a une case pour ce numéro en tête du contrat.`,
      },
      {
        question: `Comment calculer la taxe de séjour d’une location${NBSP}?`,
        answer: `Au réel, c’est le tarif de la commune par personne et par nuit, multiplié par le nombre de nuits et le nombre de personnes assujetties, les mineurs étant exonérés. Le tarif se lit sur taxesejour.impots.gouv.fr et change selon la commune et le classement du logement. La feuille «${NBSP}Calcul du séjour${NBSP}» de l’Excel fait la multiplication, et le contrat en reprend le montant prévisionnel.`,
      },
      {
        question: `Comment fonctionne la version Excel${NBSP}?`,
        answer: `Deux feuilles. «${NBSP}Calcul du séjour${NBSP}»${NBSP}: vous tapez les dates, le prix, le tarif de la taxe et les sommes versées, et les nuits, la taxe, le total, le solde et le dépôt à rendre se calculent. «${NBSP}Registre des séjours${NBSP}»${NBSP}: une ligne par contrat, et le haut de la feuille additionne les nuits louées, le total, le reste dû et la taxe de séjour à reverser.`,
      },
      {
        question: `Et quand les réservations se multiplient${NBSP}?`,
        answer: `Quelques séjours par an tiennent dans le registre. Quand les réservations arrivent en direct et par plusieurs plateformes, que les calendriers se recopient à la main et que chaque contrat se refait de zéro, le risque de double réservation grandit. Un logiciel de réservation synchronise les calendriers, prépare le contrat et suit les paiements${NBSP}; le test «${NBSP}Quel logiciel pour mon gîte ou mon hôtel${NBSP}?${NBSP}» vous dit lequel choisir.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand vos séjours se réservent sur plusieurs sites, que chaque contrat se recopie à la main et que le solde, le dépôt et la taxe de séjour se suivent dans trois fichiers, un outil qui relie le calendrier, le contrat et les paiements vous évite les oublis. Décrivez-moi votre location${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: 'Comparer les logiciels de réservation',
  },
}
