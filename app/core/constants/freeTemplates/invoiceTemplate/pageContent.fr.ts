import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  DEPOSIT_INVOICE_SOURCE,
  E_INVOICING_CALENDAR_SOURCE,
  INVOICE_NUMBERING_SOURCE,
  INVOICE_TEMPLATE_DOCX_PATH,
  INVOICE_TEMPLATE_PDF_PATH,
  INVOICE_TEMPLATE_UPDATED_AT,
  INVOICE_TEMPLATE_XLSX_PATH,
  LATE_PAYMENT_PENALTIES_SOURCE,
  MICRO_BUSINESS_INVOICE_SOURCE,
} from '~/core/constants/freeTemplates/invoiceTemplate/pageShared'
import { NBSP } from '~/core/constants/typography'
import { INVOICE_MENTIONS_SOURCE } from '~/core/constants/vatCalculator/pageShared'

export const INVOICE_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Modèle de facture gratuit${NBSP}: exemple Word, Excel et PDF`,
    description: `Modèle de facture gratuit en Word, Excel et PDF${NBSP}: mentions obligatoires, TVA par taux, franchise en base, facture d’acompte et registre numéroté.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Modèle de facture avec les mentions obligatoires, de facture d’acompte et de registre des factures',
  },
  breadcrumbLabel: 'Modèle de facture',
  shareImage: {
    titleLines: ['Modèle de facture', 'gratuit à remplir'],
    highlight: 'Modèle de facture',
    subtitle: 'Facture et facture d’acompte en PDF, Word et Excel, TVA par taux et net à payer calculés',
    badge: 'Gratuit, sans inscription',
    icon: 'fileText',
    alt: `Modèle de facture gratuit${NBSP}: facture avec les mentions obligatoires et facture d’acompte en PDF, Word et Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Modèle de facture',
    titleAfter: `${NBSP}: exemple gratuit en PDF, Word et Excel (+ facture d’acompte)`,
    reassurances: [
      'Toutes les mentions obligatoires',
      'Avec TVA ou en franchise en base',
      'Sans inscription ni e-mail',
    ],
    aboutTitle: 'À propos du modèle',
    description: `Une facture commerciale en français, prête à remplir, pour une vente ou pour une prestation. La première page porte chaque mention que la règle demande, des lignes à plusieurs taux de TVA, les totaux HT, TVA et TTC, les conditions de règlement, et une case à cocher si vous êtes en franchise en base, comme beaucoup d’auto-entrepreneurs. La seconde est une facture d’acompte, suivie d’une liste de contrôle de 18 points à passer avant chaque envoi. L’Excel calcule la facture et tient le registre des numéros, sans trou.`,
    authorIntro: 'Modèle préparé par',
    authorBio:
      'développeur d’applications métier près de Rennes. J’ai relu les fiches Service-Public sur les mentions d’une facture, les délais de paiement et la franchise en base, et le Code général des impôts sur la numérotation et les acomptes, pour que rien ne manque le jour d’un contrôle.',
    updatedAt: INVOICE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les artisans, les indépendants, les micro-entrepreneurs et les petites sociétés qui font leurs factures eux-mêmes. Trois fichiers, aucun formulaire à remplir${NBSP}: le PDF s’imprime, l’Excel calcule la TVA et numérote, le Word se modifie librement pour y mettre votre logo.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: INVOICE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: INVOICE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, totaux calculés',
      },
      {
        label: 'Télécharger la version Word',
        href: INVOICE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, modifiable',
      },
    ],
    footnote:
      'Modèle libre d’utilisation, à adapter à votre activité. Ce n’est pas une facture électronique, et il ne remplace pas l’avis de votre comptable.',
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Une facture, une facture d’acompte et un registre qui numérote',
    intro: `Le PDF et le Word tiennent sur deux pages A4${NBSP}: la facture, puis la facture d’acompte avec sa liste de contrôle. L’Excel reprend la facture avec ses calculs, et ajoute un registre des factures et une synthèse par mois.`,
    documents: [
      {
        title: 'Facture',
        format: `Page 1 du PDF et du Word, feuille «${NBSP}Facture${NBSP}» de l’Excel`,
        items: [
          `En tête${NBSP}: numéro, date d’émission, date de la vente ou de la prestation, numéro du bon de commande s’il existe`,
          `Vous${NBSP}: nom et prénom suivis de «${NBSP}EI${NBSP}», ou dénomination, forme et capital pour une société, adresse, SIREN, n° de TVA${NBSP}; le client${NBSP}: nom, adresse, SIREN, n° de TVA, adresse de livraison si elle diffère`,
          `Nature de l’opération en trois cases (biens, services, les deux) et case «${NBSP}option pour le paiement de la taxe d’après les débits${NBSP}»`,
          `11 lignes (15 dans l’Excel)${NBSP}: désignation, quantité, unité, prix unitaire HT, remise, taux de TVA, total HT, plus une ligne pour les frais de transport ou d’emballage`,
          `TVA ventilée par taux, total HT, total de la TVA, total TTC, acomptes déjà facturés et net à payer`,
          `Variante franchise en base${NBSP}: une case avec la mention «${NBSP}TVA non applicable, art. 293 B du CGI${NBSP}» et sa nouvelle rédaction`,
          `Règlement${NBSP}: date limite, mode, IBAN, escompte ou «${NBSP}néant${NBSP}», taux des pénalités de retard, indemnité de recouvrement, autres mentions (assurance de l’artisan, garantie légale)`,
        ],
      },
      {
        title: 'Facture d’acompte et liste de contrôle',
        format: `Page 2 du PDF et du Word${NBSP}; dans l’Excel, une ligne «${NBSP}Acompte${NBSP}» sur la feuille «${NBSP}Facture${NBSP}»`,
        items: [
          'Numéro, date d’émission et date de versement de l’acompte, vendeur et client en version courte',
          `Le devis ou la commande d’origine${NBSP}: numéro, date d’acceptation, total HT, TVA, total TTC, objet`,
          `L’acompte${NBSP}: pourcentage du devis, montant HT, taux et montant de TVA, TTC, et ce qu’il reste à facturer`,
          'Un encadré sur la facture finale, qui reprend tout le devis puis déduit chaque acompte avec son numéro',
          `Une liste de contrôle de 18 cases${NBSP}: toutes les mentions à vérifier avant d’envoyer une facture, dont celles qui arrivent avec la facture électronique`,
        ],
      },
      {
        title: 'Registre des factures et synthèse',
        format: `Feuilles «${NBSP}Registre des factures${NBSP}» et «${NBSP}Synthèse par mois${NBSP}» de l’Excel, sans équivalent dans le PDF`,
        items: [
          `60 factures${NBSP}: numéro, date, client, type (facture, facture d’acompte, avoir), objet, HT, TVA, TTC calculé, échéance, date de paiement`,
          `Un état par ligne${NBSP}: payée, à payer, ou en retard avec le nombre de jours`,
          `Une colonne d’alerte${NBSP}: numéro en double, trou dans la suite, date qui recule par rapport à la facture du dessus, date ou client manquant`,
          `Synthèse de l’année choisie en case jaune${NBSP}: pour chaque mois, le nombre de factures, le facturé HT, la TVA, le TTC, l’encaissé et ce qui n’est pas encore payé`,
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Remplir une facture en quatre étapes',
    intro: `Le PDF se remplit à la main, le Word au clavier. Dans l’Excel, seules les cases jaunes se saisissent${NBSP}: les totaux, la TVA par taux, l’échéance et le net à payer se calculent. Les lignes «${NBSP}exemple${NBSP}» sont à effacer.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Vos coordonnées, une fois pour toutes',
        description: `Écrivez votre nom suivi de «${NBSP}EI${NBSP}», ou la dénomination, la forme et le capital de votre société, puis l’adresse, le SIREN et le n° de TVA. En franchise en base, cochez la case de la mention (dans l’Excel, choisissez «${NBSP}Oui${NBSP}»)${NBSP}: plus aucune TVA ne se calcule. Enregistrez ce fichier comme votre modèle.`,
      },
      {
        label: 'Étape 2',
        title: 'Le numéro, les dates, le client',
        description: `Prenez le numéro qui suit celui de votre dernière facture, sans en sauter. Notez la date d’émission et la date de la vente ou de la prestation, puis le client${NBSP}: son nom ou sa dénomination, son adresse, et son SIREN s’il est professionnel.`,
      },
      {
        label: 'Étape 3',
        title: 'Une ligne par produit ou par prestation',
        description: `Sur chaque ligne, une désignation précise, la quantité, le prix unitaire HT et le taux de TVA. Dans l’Excel, le taux se choisit dans une liste et chaque total se calcule. À la main, additionnez les lignes par taux dans le petit tableau de TVA, puis faites le total HT, la TVA et le TTC.`,
      },
      {
        label: 'Étape 4',
        title: 'Le règlement, puis le registre',
        description: `Écrivez la date limite de paiement, l’escompte ou «${NBSP}néant${NBSP}» et le taux de vos pénalités de retard. Déduisez les acomptes déjà facturés, avec leurs numéros. Passez la liste de contrôle de la page 2, envoyez, puis ajoutez une ligne au registre${NBSP}: il vous dira quelles factures sont en retard.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que la règle impose',
    title: 'Les mentions obligatoires d’une facture, et ce qu’un modèle ne fait pas à votre place',
    intro: `Une facture est un document réglementé${NBSP}: chaque mention oubliée peut coûter une amende. Six règles expliquent les cases du modèle${NBSP}; il ne remplace pas l’avis de votre comptable.`,
    facts: [
      {
        contextLabel: 'Mentions obligatoires',
        title: `15${NBSP}€ d’amende par mention oubliée ou inexacte`,
        text: `Une facture porte sa date d’émission, un numéro unique, la date de la vente ou de la prestation, l’identité du vendeur et celle du client, le détail de chaque ligne (quantité, désignation, prix unitaire HT, taux de TVA), les totaux HT et TTC, la date de règlement, l’escompte et les pénalités de retard. Le n° de TVA n’est pas exigé jusqu’à 150${NBSP}€ HT. Chaque oubli ou inexactitude coûte 15${NBSP}€, dans la limite du quart du montant de la facture.`,
        sourceName: INVOICE_MENTIONS_SOURCE.name,
        sourceUrl: INVOICE_MENTIONS_SOURCE.url,
      },
      {
        contextLabel: 'CGI, annexe II, art. 242 nonies A',
        title: 'Un numéro unique, dans une suite chronologique et continue',
        text: `Chaque facture a un numéro unique, basé sur une séquence chronologique et continue${NBSP}: ni doublon, ni trou. Des séries distinctes restent permises quand la façon d’exercer l’activité le justifie. C’est pourquoi une facture envoyée ne se supprime pas${NBSP}: elle se corrige par une facture rectificative ou par un avoir, chacun avec son propre numéro.`,
        sourceName: INVOICE_NUMBERING_SOURCE.name,
        sourceUrl: INVOICE_NUMBERING_SOURCE.url,
      },
      {
        contextLabel: 'Retard de paiement',
        title: `Un taux de pénalités et 40${NBSP}€ de frais de recouvrement`,
        text: `La facture annonce le taux des pénalités de retard, dues dès le lendemain de la date de règlement, sans rappel. Ce taux ne peut pas descendre sous trois fois le taux d’intérêt légal, qui change chaque semestre${NBSP}: lisez-le sur la fiche avant de remplir la case. Un client professionnel en retard doit aussi une indemnité forfaitaire de 40${NBSP}€ par facture, due même après un paiement partiel, et qui ne porte pas de TVA.`,
        sourceName: LATE_PAYMENT_PENALTIES_SOURCE.name,
        sourceUrl: LATE_PAYMENT_PENALTIES_SOURCE.url,
      },
      {
        contextLabel: 'Franchise en base, micro-entrepreneur',
        title: 'Pas de TVA, mais une mention à écrire sur chaque facture',
        text: `En franchise en base, vous facturez hors taxes et la facture porte «${NBSP}TVA non applicable, art. 293 B du CGI${NBSP}». Service-Public annonce une nouvelle rédaction depuis le 1er septembre 2026, «${NBSP}TVA non applicable, art. L. 223 et s. du CIBS${NBSP}», l’ancienne restant tolérée jusqu’au 31 décembre 2027. L’entrepreneur individuel fait suivre son nom de «${NBSP}Entrepreneur individuel${NBSP}» ou «${NBSP}EI${NBSP}».`,
        sourceName: MICRO_BUSINESS_INVOICE_SOURCE.name,
        sourceUrl: MICRO_BUSINESS_INVOICE_SOURCE.url,
      },
      {
        contextLabel: 'CGI, art. 289',
        title: 'L’acompte d’un client professionnel a sa propre facture',
        text: `Entre entreprises soumises à la TVA, une facture est émise pour chaque acompte versé avant la livraison ou la prestation, et elle mentionne la date de ce versement. Elle prend un numéro dans la suite normale, et la facture finale déduit son montant. L’article 289 est abrogé au 1er janvier 2027 par une ordonnance du 17 décembre 2025${NBSP}: la référence de la règle changera à cette date.`,
        sourceName: DEPOSIT_INVOICE_SOURCE.name,
        sourceUrl: DEPOSIT_INVOICE_SOURCE.url,
      },
      {
        contextLabel: 'Facture électronique',
        title: 'Un PDF ou un Word ne sera bientôt plus une facture entre entreprises',
        text: `Depuis le 1er septembre 2026, toute entreprise doit pouvoir recevoir des factures électroniques, et les grandes entreprises comme celles de taille intermédiaire en émettent. Les PME et les micro-entreprises devront en émettre à partir du 1er septembre 2027, par une plateforme agréée, pour leurs ventes à d’autres entreprises établies en France et assujetties à la TVA. Les ventes aux particuliers et aux clients établis à l’étranger n’entrent pas dans cette obligation${NBSP}: le modèle y garde sa place.`,
        sourceName: E_INVOICING_CALENDAR_SOURCE.name,
        sourceUrl: E_INVOICING_CALENDAR_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Modèle de facture${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle de facture est-il gratuit, et existe-t-il en Word et en Excel${NBSP}?`,
        answer: `Oui. Le PDF, le Word et l’Excel se téléchargent sans inscription ni adresse e-mail, et vous pouvez les modifier, y mettre votre logo et les réutiliser autant que vous voulez. Seule contrepartie${NBSP}: une ligne «${NBSP}modèle proposé par Dibodev${NBSP}» en pied de page, que vous pouvez retirer.`,
      },
      {
        question: `Quelles sont les mentions obligatoires sur une facture${NBSP}?`,
        answer: `La date d’émission, un numéro unique, la date de la vente ou de la prestation, votre identité (nom ou dénomination, adresse, SIREN, forme et capital pour une société), celle du client, le n° de TVA au-dessus de 150${NBSP}€ HT, le détail des lignes avec leur taux de TVA, les totaux HT et TTC, la date de règlement, l’escompte, le taux des pénalités de retard et, pour un client professionnel, l’indemnité de 40${NBSP}€. La liste de contrôle de la page 2 les reprend une par une.`,
      },
      {
        question: `Comment faire une facture quand on est auto-entrepreneur${NBSP}?`,
        answer: `Avec le même modèle. Écrivez votre nom et votre prénom suivis de «${NBSP}EI${NBSP}», votre adresse et votre SIREN. Si vous êtes en franchise en base, cochez la case de la mention «${NBSP}TVA non applicable, art. 293 B du CGI${NBSP}»${NBSP}: aucun taux, aucune TVA, le total HT est ce que le client paie. Les seuils de chiffre d’affaires de la franchise changent${NBSP}: ils se lisent sur la fiche «${NBSP}Franchise en base de TVA${NBSP}» de Service-Public.`,
      },
      {
        question: `Comment numéroter ses factures${NBSP}?`,
        answer: `À la suite, sans trou ni doublon, dans l’ordre des dates. Beaucoup mettent l’année devant, comme F-2026-001. Les factures d’acompte prennent leur numéro dans la même suite. Le registre de l’Excel compare chaque numéro à celui de la ligne du dessus et signale un trou, un doublon ou une date qui recule.`,
      },
      {
        question: `Quand faut-il une facture d’acompte, et comment la faire${NBSP}?`,
        answer: `Quand un client professionnel vous verse une partie du prix avant la livraison ou la prestation. Prenez la page 2${NBSP}: le numéro du devis, le montant de l’acompte HT, la TVA et le TTC, et la date du versement. La facture finale reprend ensuite tout le devis et déduit l’acompte, en citant le numéro de sa facture. Pour l’avance d’un particulier, le reçu d’acompte, dans les modèles gratuits, garde la trace de la somme versée.`,
      },
      {
        question: `Quel taux de pénalités de retard écrire sur la facture${NBSP}?`,
        answer: `Celui de vos conditions de vente, s’il ne descend pas sous trois fois le taux d’intérêt légal. Le Code de commerce donne pour référence le taux de refinancement de la Banque centrale européenne majoré de 10 points. Ces deux taux bougent chaque semestre, je ne les écris donc pas ici${NBSP}: la fiche Service-Public sur les délais de paiement donne ceux du moment. Les pénalités courent sans que vous ayez à envoyer de rappel.`,
      },
      {
        question: `Peut-on corriger une facture déjà envoyée, et combien de temps la garder${NBSP}?`,
        answer: `On ne la supprime pas et on ne réutilise pas son numéro. Avant le paiement, on émet une facture rectificative qui porte «${NBSP}annule et remplace la facture n°…${NBSP}» et un nouveau numéro${NBSP}; après le paiement, un avoir. Une facture papier se fait en deux exemplaires, l’original pour le client. Service-Public donne 10${NBSP}ans de conservation pour les factures émises et reçues.`,
      },
      {
        question: `Comment fonctionne la version Excel${NBSP}?`,
        answer: `Trois feuilles. «${NBSP}Facture${NBSP}»${NBSP}: vous saisissez les lignes et choisissez un taux de TVA par ligne${NBSP}; la TVA par taux, le TTC, l’échéance et le net à payer se calculent, et un «${NBSP}Oui${NBSP}» dans la case franchise retire toute la TVA et affiche la mention. «${NBSP}Registre des factures${NBSP}»${NBSP}: une ligne par facture, avec son état et une alerte sur la numérotation. «${NBSP}Synthèse par mois${NBSP}»${NBSP}: le facturé et l’encaissé de l’année. Les quatre taux proposés se modifient dans leurs cases jaunes.`,
      },
      {
        question: `Ce modèle suffira-t-il avec la facture électronique${NBSP}?`,
        answer: `Pour vos clients particuliers et vos clients établis à l’étranger, oui. Pour vos clients professionnels en France, non${NBSP}: à partir du 1er septembre 2027 pour les PME et les micro-entreprises, même en franchise de TVA, la facture devra passer par une plateforme agréée, sous peine de 50${NBSP}€ d’amende par facture, plafonnés à 15${NBSP}000${NBSP}€ par an. Le test de la page outil vous dit, en cinq questions, ce qui vous concerne et à quelle date.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand les devis, les acomptes et les factures se recopient d’un fichier à l’autre, que les numéros se suivent à la main et que les retards se découvrent trop tard, un outil qui relie le devis, la facture et le paiement vous rend des heures. Décrivez-moi votre activité${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: `Faire le test${NBSP}: la facture électronique me concerne-t-elle${NBSP}?`,
  },
}
