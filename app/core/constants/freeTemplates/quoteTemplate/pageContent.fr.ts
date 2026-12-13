import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  B2B_PAYMENT_TERMS_RULE_SOURCE,
  CONSUMER_ADVANCE_PAYMENT_SOURCE,
  MANDATORY_QUOTE_SOURCE,
  MICRO_BUSINESS_DOCUMENTS_SOURCE,
  QUOTE_PRACTICAL_SHEET_SOURCE,
  QUOTE_TEMPLATE_DOCX_PATH,
  QUOTE_TEMPLATE_PDF_PATH,
  QUOTE_TEMPLATE_UPDATED_AT,
  QUOTE_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/quoteTemplate/pageShared'
import { NBSP } from '~/core/constants/typography'

/** French content of the generic quote template page. */
export const QUOTE_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Modèle de devis gratuit${NBSP}: Word, Excel et PDF`,
    description: `Modèle de devis gratuit en Word, Excel et PDF${NBSP}: TVA par taux, acompte ou arrhes, mentions à vérifier selon votre activité et suivi des devis envoyés.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Modèle de devis, liste des mentions par activité et tableau de suivi des devis',
  },
  breadcrumbLabel: 'Modèle de devis',
  shareImage: {
    titleLines: ['Modèle de devis', 'gratuit'],
    highlight: 'Modèle de devis',
    subtitle: 'Devis en PDF, Word et Excel, TVA par taux et acompte calculés, suivi des devis envoyés',
    badge: 'Gratuit, sans inscription',
    icon: 'fileText',
    alt: `Modèle de devis gratuit${NBSP}: devis, mentions par activité et suivi des devis en PDF, Word et Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Modèle de devis',
    titleAfter: ` gratuit${NBSP}: Word, Excel et PDF (+${NBSP}suivi des devis)`,
    reassurances: ['Devis + mentions par activité', 'Excel avec TVA et suivi calculés', 'Sans inscription ni e-mail'],
    aboutTitle: 'À propos du modèle',
    description: `Un devis en français, pour un artisan, un indépendant ou une petite entreprise, quel que soit le métier. La première page est le devis lui-même${NBSP}: vos coordonnées et votre assurance, le client, le lieu, les lignes avec leur taux de TVA, le taux horaire et les frais de déplacement, les totaux, la somme versée à la commande (acompte ou arrhes, à cocher) et la signature «${NBSP}bon pour accord${NBSP}». La seconde vous fait vérifier, avant l’envoi, les mentions qu’exige votre activité (bâtiment, services à la personne, déménagement), rappelle ce que la signature engage et garde la trace du devis jusqu’à la facture. L’Excel calcule le devis et tient le suivi de tous ceux que vous envoyez.`,
    authorIntro: 'Modèle préparé par',
    authorBio: `développeur d’applications métier près de Rennes. Il n’existe pas une liste unique des mentions d’un devis${NBSP}: j’ai donc repris celles de la fiche Service-Public et de la fiche de la DGCCRF, activité par activité, et lu le jour même les articles de loi sur les arrhes et les pénalités de retard.`,
    updatedAt: QUOTE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les artisans, les auto-entrepreneurs, les indépendants et les petites sociétés qui chiffrent une prestation ou des travaux avant de les faire. Trois fichiers, aucun formulaire à remplir${NBSP}: le PDF s’imprime, l’Excel fait les calculs, le Word se modifie librement pour y mettre votre logo.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: QUOTE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: QUOTE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, totaux calculés',
      },
      {
        label: 'Télécharger la version Word',
        href: QUOTE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, modifiable',
      },
    ],
    footnote:
      'Modèle libre d’utilisation, à adapter à votre activité. Il ne remplace ni la fiche de votre secteur, ni l’avis d’un juriste ou de votre comptable.',
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Un devis, les mentions de votre activité et un suivi jusqu’à la facture',
    intro: `Le PDF et le Word tiennent sur deux pages A4${NBSP}: le devis, puis la page de vérification et de suivi. L’Excel reprend le devis avec ses calculs, et ajoute le suivi de tous vos devis et une feuille de paramètres.`,
    documents: [
      {
        title: 'Devis',
        format: `Page 1 du PDF et du Word, feuille «${NBSP}Devis${NBSP}» de l’Excel`,
        items: [
          `En-tête${NBSP}: le n° du devis, sa date, la date jusqu’à laquelle il est valable, et deux cases${NBSP}: gratuit ou payant, avec son prix`,
          `Vous${NBSP}: nom et prénom suivis de «${NBSP}EI${NBSP}», ou dénomination, forme et capital, adresse, SIREN, n° de TVA et assurance professionnelle si votre métier l’exige`,
          'Le client, son SIREN s’il est professionnel, le lieu d’exécution, l’objet, la date de début et la durée',
          `10 lignes (13 dans l’Excel)${NBSP}: désignation, quantité, unité, prix unitaire HT, taux de TVA, total HT, plus une ligne pour les frais de déplacement, le taux horaire TTC et le décompte du temps`,
          `TVA par taux, total HT, TVA, TTC, somme versée à la commande et reste à payer, et la case «${NBSP}TVA non applicable, art. 293 B du CGI${NBSP}» avec sa nouvelle rédaction`,
          `Conditions${NBSP}: acompte ou arrhes, mode de règlement, solde, pénalités et indemnité de 40${NBSP}€ pour un client professionnel, signature de l’entreprise et «${NBSP}bon pour accord${NBSP}» du client`,
        ],
      },
      {
        title: 'Avant d’envoyer le devis',
        format: 'Page 2 du PDF et du Word',
        items: [
          'Six points que la DGCCRF attend de tout devis, à cocher',
          `Trois colonnes de mentions, une par activité où le devis est obligatoire${NBSP}: travaux et dépannage du bâtiment, services à la personne, déménagement`,
          `Ce que la signature engage${NBSP}: offre de contrat, acompte ou arrhes, rétractation après un démarchage, amende si un devis obligatoire manque`,
          `Le suivi du devis${NBSP}: envoyé le, relancé le, réponse, décision, somme reçue, n° et date de la facture`,
        ],
      },
      {
        title: 'Suivi des devis et paramètres',
        format: `Feuilles «${NBSP}Suivi des devis${NBSP}» et «${NBSP}Paramètres${NBSP}» de l’Excel`,
        items: [
          `80 devis${NBSP}: numéro, date, client, objet, montants HT et TTC, date de validité, statut (envoyé, accepté, refusé, facturé), date de relance, n° de facture`,
          `Un état par ligne${NBSP}: en attente avec les jours qui restent, expiré, accepté à facturer, facturé ou refusé`,
          `Une alerte${NBSP}: numéro en double, devis facturé sans n° de facture, TTC plus petit que le HT, devis qui expire dans 7${NBSP}jours sans relance`,
          'En haut, les devis en attente et leur montant, les devis acceptés, le montant accepté et le taux d’acceptation',
          `Paramètres${NBSP}: vos coordonnées, la validité et la somme à la commande par défaut, la franchise, votre taux horaire, votre délai de paiement, votre taux de pénalités et quatre taux de TVA modifiables`,
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Remplir un devis en quatre étapes',
    intro: `Le PDF se remplit à la main, le Word au clavier. Dans l’Excel, seules les cases jaunes se saisissent${NBSP}: la date de validité, les totaux, la TVA par taux et la somme à verser se calculent. Les lignes «${NBSP}exemple${NBSP}» sont à effacer.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Vérifiez la colonne de votre activité',
        description: `Commencez par la page${NBSP}2${NBSP}: si vous travaillez dans le bâtiment, les services à la personne ou le déménagement, votre devis a sa propre liste de mentions. Dans les autres métiers, les six points de la DGCCRF suffisent comme base.`,
      },
      {
        label: 'Étape 2',
        title: 'Vos coordonnées, le client et la prestation',
        description: `Écrivez votre nom suivi de «${NBSP}EI${NBSP}» si vous êtes entrepreneur individuel, votre SIREN et, si votre métier l’exige, votre assurance professionnelle. Puis le client, le lieu, l’objet, la date de début et la durée. Dans l’Excel, vos coordonnées se remplissent une fois, dans «${NBSP}Paramètres${NBSP}».`,
      },
      {
        label: 'Étape 3',
        title: 'Les lignes, le temps et la TVA',
        description: `Une ligne par fourniture ou par tâche, avec une désignation assez précise pour que le client puisse comparer, la quantité, le prix unitaire HT et le taux de TVA. Notez le taux horaire et la façon de compter le temps. En franchise en base, cochez la case de la mention${NBSP}: aucune TVA ne se calcule.`,
      },
      {
        label: 'Étape 4',
        title: 'La validité, la somme à la commande et la signature',
        description: `Fixez la date jusqu’à laquelle vos prix tiennent, puis cochez acompte ou arrhes pour la somme versée à la commande. Signez, envoyez, et notez l’envoi dans le suivi de l’Excel${NBSP}: il vous signale le devis qui expire dans 7${NBSP}jours. Le client signe avec «${NBSP}bon pour accord${NBSP}».`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que disent les textes',
    title: 'Ce qu’un devis doit dire, et ce qu’il engage',
    intro: `Six règles lues le 13${NBSP}décembre 2026 sur Entreprendre.Service-Public.fr, sur le site de la DGCCRF et sur Légifrance. Chaque activité a ses textes, qui peuvent changer${NBSP}: en cas de doute, relisez la fiche de la vôtre. Ce n’est pas un conseil juridique.`,
    facts: [
      {
        contextLabel: 'DGCCRF',
        title: 'Le devis est une offre de contrat',
        text: `Le devis engage fermement le professionnel sur l’étendue des travaux, leur coût et les délais prévus. Le client, lui, n’est jamais obligé de confier la prestation${NBSP}: il n’est engagé qu’à partir du moment où il exprime sa volonté de la faire exécuter. D’où la date de validité en haut du modèle, et la signature en bas.`,
        sourceName: QUOTE_PRACTICAL_SHEET_SOURCE.name,
        sourceUrl: QUOTE_PRACTICAL_SHEET_SOURCE.url,
      },
      {
        contextLabel: 'Secteurs réglementés',
        title: 'Obligatoire dans certaines activités',
        text: `Le devis est obligatoire, avec une liste de mentions propre à chaque secteur, pour les travaux et le dépannage du bâtiment, le déménagement, les services à la personne (dès 100${NBSP}€ TTC par mois), l’optique, les aides auditives, les obsèques et d’autres. Un devis obligatoire absent expose à une amende administrative jusqu’à 3${NBSP}000${NBSP}€ pour une personne physique, 15${NBSP}000${NBSP}€ pour une société.`,
        sourceName: MANDATORY_QUOTE_SOURCE.name,
        sourceUrl: MANDATORY_QUOTE_SOURCE.url,
      },
      {
        contextLabel: 'Contenu',
        title: 'Ce que tout devis doit montrer',
        text: `La DGCCRF attend les coordonnées des parties, le décompte détaillé de chaque prestation en quantité et en prix unitaire, le taux horaire de la main-d’œuvre, les frais de déplacement et la durée de validité de l’offre, le tout daté et signé par le professionnel. Un devis peut être payant, à condition d’en annoncer le prix au client avant.`,
        sourceName: QUOTE_PRACTICAL_SHEET_SOURCE.name,
        sourceUrl: QUOTE_PRACTICAL_SHEET_SOURCE.url,
      },
      {
        contextLabel: 'Code de la consommation',
        title: 'Sans précision, la somme versée est des arrhes',
        text: `Entre un professionnel et un consommateur, sauf stipulation contraire, les sommes versées d’avance sont des arrhes${NBSP}: chacun peut revenir sur son engagement, le client en les perdant, le professionnel en rendant le double. Un acompte, lui, engage les deux parties. Le modèle vous fait cocher l’un ou l’autre.`,
        sourceName: CONSUMER_ADVANCE_PAYMENT_SOURCE.name,
        sourceUrl: CONSUMER_ADVANCE_PAYMENT_SOURCE.url,
      },
      {
        contextLabel: 'Client professionnel',
        title: `Pénalités de retard et indemnité de 40${NBSP}€`,
        text: `Entre professionnels, le délai convenu ne peut pas dépasser 60${NBSP}jours après la date de la facture, et les conditions de règlement fixent le taux des pénalités de retard, qui ne peut être inférieur à trois fois le taux d’intérêt légal. S’y ajoute une indemnité forfaitaire pour frais de recouvrement, fixée à 40${NBSP}euros. Le modèle les annonce dès le devis.`,
        sourceName: B2B_PAYMENT_TERMS_RULE_SOURCE.name,
        sourceUrl: B2B_PAYMENT_TERMS_RULE_SOURCE.url,
      },
      {
        contextLabel: 'Micro-entreprise',
        title: 'Franchise de TVA, EI et assurance',
        text: `En franchise en base, la mention «${NBSP}TVA non applicable, art. 293 B du CGI${NBSP}» devient «${NBSP}TVA non applicable, art. L.${NBSP}223 et s. du CIBS${NBSP}» depuis le 1er${NBSP}septembre 2026${NBSP}; l’ancienne reste acceptée sur les factures et documents commerciaux jusqu’au 31${NBSP}décembre 2027. L’artisan dont l’assurance est obligatoire l’indique sur ses devis et factures, avec les coordonnées de l’assureur et la zone couverte.`,
        sourceName: MICRO_BUSINESS_DOCUMENTS_SOURCE.name,
        sourceUrl: MICRO_BUSINESS_DOCUMENTS_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Modèle de devis${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle de devis est-il gratuit, et existe-t-il en Word${NBSP}?`,
        answer: `Oui, les trois fichiers sont gratuits et se téléchargent sans inscription ni adresse e-mail. Le Word reprend les deux pages du PDF${NBSP}: tapez sur les lignes, ajoutez votre logo, enregistrez-le comme votre modèle. Le pied de page «${NBSP}modèle proposé par Dibodev${NBSP}» se retire si vous le souhaitez.`,
      },
      {
        question: `Un devis est-il obligatoire${NBSP}?`,
        answer: `Pas toujours. Il l’est dans certains secteurs${NBSP}: travaux et dépannage du bâtiment, déménagement, services à la personne dès 100${NBSP}€ TTC par mois, optique, aides auditives, obsèques, entre autres. Pour les autres prestations conclues dans vos locaux, la DGCCRF indique que vous devez fournir un devis assez détaillé si le client le demande et que le prix ne peut pas être fixé à l’avance. Dans tous les cas, il protège les deux parties.`,
      },
      {
        question: `Quelles sont les mentions obligatoires d’un devis${NBSP}?`,
        answer: `Il n’y a pas une liste unique${NBSP}: elle dépend de votre activité. La base attendue par la DGCCRF${NBSP}: les coordonnées des parties, le détail de chaque prestation en quantité et en prix unitaire, le taux horaire, les frais de déplacement, la durée de validité, la date et la signature du professionnel. La page${NBSP}2 du modèle donne en plus les listes du bâtiment, des services à la personne et du déménagement.`,
      },
      {
        question: `Peut-on faire payer un devis${NBSP}?`,
        answer: `En principe, le devis est gratuit, mais rien n’interdit un devis payant, par exemple quand il demande un déplacement ou une étude poussée${NBSP}: vous devez alors annoncer son prix au client avant de le faire. Il est obligatoirement gratuit pour le déménagement, l’optique et les services à la personne dès 100${NBSP}€ TTC par mois, entre autres. Son prix peut être déduit de la prestation si le client l’accepte${NBSP}: le modèle a les deux cases.`,
      },
      {
        question: `Un devis signé engage-t-il, et peut-on changer le prix ensuite${NBSP}?`,
        answer: `Oui${NBSP}: c’est une offre de contrat. Le professionnel est engagé sur l’étendue des travaux, leur coût et les délais dès que le client l’accepte, et le client à partir du moment où il signe, avec «${NBSP}bon pour accord${NBSP}» ou «${NBSP}bon pour travaux${NBSP}». Dans la pratique, un travail qui n’était pas prévu fait l’objet d’un nouveau devis, signé avant d’être réalisé.`,
      },
      {
        question: `Acompte ou arrhes${NBSP}: que cocher${NBSP}?`,
        answer: `Un acompte engage les deux parties${NBSP}: celle qui se retire peut devoir des dommages et intérêts. Des arrhes permettent à chacun de se dédire${NBSP}: le client perd la somme, le professionnel rend le double. Avec un consommateur, si rien n’est précisé, la loi considère que la somme versée est des arrhes. Cochez donc la case qui correspond à ce que vous voulez.`,
      },
      {
        question: `Auto-entrepreneur${NBSP}: comment faire un devis sans TVA${NBSP}?`,
        answer: `Écrivez votre nom et votre prénom suivis de «${NBSP}EI${NBSP}», votre SIREN, et cochez la case «${NBSP}TVA non applicable, art. 293 B du CGI${NBSP}»${NBSP}: le total HT est le prix à payer. Depuis le 1er${NBSP}septembre 2026, la nouvelle rédaction est «${NBSP}TVA non applicable, art. L.${NBSP}223 et s. du CIBS${NBSP}»${NBSP}; l’ancienne reste acceptée jusqu’au 31${NBSP}décembre 2027. Dans l’Excel, «${NBSP}Oui${NBSP}» dans les paramètres retire la TVA et affiche la mention.`,
      },
      {
        question: `Comment fonctionne la version Excel${NBSP}?`,
        answer: `Trois feuilles. «${NBSP}Devis${NBSP}»${NBSP}: un exemple de quatre lignes à 10${NBSP}% et 20${NBSP}%${NBSP}; la date de validité, la TVA par taux, le TTC, la somme à la commande et le reste à payer se calculent, et les conditions s’adaptent à un client professionnel ou à des arrhes. «${NBSP}Suivi des devis${NBSP}»${NBSP}: un état et une alerte par devis, le montant en attente et le taux d’acceptation. «${NBSP}Paramètres${NBSP}»${NBSP}: vos coordonnées, vos réglages et vos taux.`,
      },
      {
        question: `Après le devis, que faut-il faire${NBSP}?`,
        answer: `Le devis signé ne remplace pas la facture${NBSP}: à la fin des travaux, vous facturez, avec un numéro de votre suite de factures, en tenant compte de la somme déjà versée. Le modèle de facture, dans les modèles gratuits, reprend les mêmes lignes. Cette facture entre dans la réforme de la facture électronique${NBSP}: le test «${NBSP}Facture électronique${NBSP}: suis-je concerné, et quand${NBSP}?${NBSP}» vous donne votre date.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand les devis se recopient à la main dans les factures, que les relances se notent sur un carnet et que vous ne savez plus lesquels attendent une réponse, un outil qui enchaîne devis, acompte et facture vous rend des heures. Décrivez-moi votre activité${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: `Facture électronique${NBSP}: suis-je concerné, et quand${NBSP}?`,
  },
}
