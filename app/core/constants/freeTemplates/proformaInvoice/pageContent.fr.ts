import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import { INVOICING_OBLIGATION_SOURCE } from '~/core/constants/freeTemplates/paymentReceipt/pageShared'
import {
  CALL_OFF_STOCK_PROFORMA_SOURCE,
  CUSTOMS_COMMERCIAL_INVOICE_SOURCE,
  INCOTERMS_SOURCE,
  PROFORMA_INVOICE_DEFINITION_SOURCE,
  PROFORMA_INVOICE_TEMPLATE_DOCX_PATH,
  PROFORMA_INVOICE_TEMPLATE_PDF_PATH,
  PROFORMA_INVOICE_TEMPLATE_UPDATED_AT,
  PROFORMA_INVOICE_TEMPLATE_XLSX_PATH,
  QUOTE_OFFER_SOURCE,
} from '~/core/constants/freeTemplates/proformaInvoice/pageShared'
import { NBSP } from '~/core/constants/typography'

export const PROFORMA_INVOICE_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Facture pro forma${NBSP}: modèle gratuit Word, Excel et PDF`,
    description: `Facture proforma gratuite en Word, Excel et PDF${NBSP}: modèle à remplir, variante export (Incoterm, origine, poids) et différence avec le devis et la facture.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Modèle de facture pro forma, de pro forma pour l’export et de registre des pro forma envoyées',
  },
  breadcrumbLabel: 'Facture pro forma',
  shareImage: {
    titleLines: ['Facture pro forma', 'modèle gratuit'],
    highlight: 'Facture pro forma',
    subtitle: 'Pro forma et variante export en PDF, Word et Excel, TVA par taux et acompte calculés',
    badge: 'Gratuit, sans inscription',
    icon: 'fileText',
    alt: `Facture pro forma gratuite${NBSP}: modèle et variante pour l’export en PDF, Word et Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Facture pro forma',
    titleAfter: `${NBSP}: modèle gratuit Word, Excel et PDF (+ variante export)`,
    reassurances: ['Pro forma + variante export', 'Excel avec TVA et acompte calculés', 'Sans inscription ni e-mail'],
    aboutTitle: 'À propos du modèle',
    description: `Une facture pro forma en français, prête à remplir, pour annoncer une vente avant qu’elle ait lieu${NBSP}: demander un acompte, appuyer un dossier de financement, préparer les formalités d’import d’un client, ou lui donner un document avant qu’il commande. La première page reprend les lignes de la future facture, la TVA par taux, l’acompte demandé et la durée de validité, sous la mention «${NBSP}document sans valeur comptable${NBSP}». La seconde est la version pour l’export (Incoterm, numéro tarifaire, origine, poids, colis), suivie d’un tableau qui compare le devis, la pro forma et la facture. Ce n’est pas le modèle de facture${NBSP}: la pro forma n’entre pas en comptabilité et, dans la pratique, garde sa propre série de numéros. L’Excel la calcule et suit chaque envoi jusqu’à la facture.`,
    authorIntro: 'Modèle préparé par',
    authorBio: `développeur d’applications métier près de Rennes. Je n’ai trouvé aucune fiche Service-Public consacrée à la pro forma${NBSP}: j’ai donc lu ce qu’en disent la douane et le Bulletin officiel des finances publiques, les fiches Service-Public sur le devis et la facture, et j’écris «${NBSP}dans la pratique${NBSP}» quand aucun texte ne tranche.`,
    updatedAt: PROFORMA_INVOICE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les artisans, les indépendants, les commerçants et les petites sociétés qui envoient une pro forma avant une vente, en France ou à l’étranger. Trois fichiers, aucun formulaire à remplir${NBSP}: le PDF s’imprime, l’Excel calcule la TVA et l’acompte, le Word se modifie librement pour y mettre votre logo.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: PROFORMA_INVOICE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: PROFORMA_INVOICE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, totaux calculés',
      },
      {
        label: 'Télécharger la version Word',
        href: PROFORMA_INVOICE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, modifiable',
      },
    ],
    footnote:
      'Modèle libre d’utilisation, à adapter à votre activité. Une pro forma ne remplace pas la facture, et ce modèle ne remplace pas l’avis de votre comptable.',
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Une pro forma, sa version export et un registre qui suit chaque envoi',
    intro: `Le PDF et le Word tiennent sur deux pages A4${NBSP}: la pro forma, puis la version pour l’export avec le tableau devis, pro forma, facture. L’Excel reprend la pro forma avec ses calculs, et ajoute un registre des pro forma envoyées et une feuille de paramètres.`,
    documents: [
      {
        title: 'Facture pro forma',
        format: `Page 1 du PDF et du Word, feuille «${NBSP}Pro forma${NBSP}» de l’Excel`,
        items: [
          `En tête${NBSP}: la mention «${NBSP}Facture pro forma, document sans valeur comptable${NBSP}», le n° PF, la date d’émission, la date de fin de validité et votre référence`,
          `Vous${NBSP}: nom et prénom suivis de «${NBSP}EI${NBSP}», ou dénomination, forme et capital, adresse, SIREN, n° de TVA${NBSP}; le client, son contact et son adresse de livraison`,
          `La raison de l’envoi en cinq cases${NBSP}: acompte, dossier de financement, formalités d’import, accord avant la commande, autre`,
          `10 lignes (12 dans l’Excel)${NBSP}: désignation, quantité, unité, prix unitaire HT, remise, taux de TVA, total HT, plus une ligne pour les frais de transport ou d’emballage`,
          'TVA par taux, total HT, TVA, total TTC, acompte demandé en pourcentage et en montant, reste à payer à la facture, et une case pour la franchise en base',
          `Conditions${NBSP}: date limite de l’acompte, mode de règlement, IBAN, livraison prévue, solde, puis un encadré «${NBSP}Ce que cette pro forma n’est pas${NBSP}» et l’accord du client, facultatif`,
        ],
      },
      {
        title: 'Pro forma pour l’export, et devis, pro forma, facture côte à côte',
        format: `Page 2 du PDF et du Word${NBSP}; dans l’Excel, un bloc «${NBSP}Pour l’export${NBSP}» sur la feuille «${NBSP}Pro forma${NBSP}»`,
        items: [
          'Exportateur avec son n° EORI, acheteur avec son pays et son identifiant fiscal, destinataire s’il est différent',
          'Les 11 Incoterms® 2020 en cases à cocher, le lieu convenu, le mode de transport, les pays de départ et de destination, la date d’expédition',
          `7 lignes de marchandises${NBSP}: désignation précise, numéro tarifaire, pays d’origine, quantité, poids net, valeur unitaire et valeur totale`,
          'Colis (nombre, nature, poids brut et net, dimensions, marques), transport, assurance, total, acompte, motif de l’envoi et certification signée',
          `Un tableau en cinq lignes${NBSP}: qui émet le devis, la pro forma et la facture, quand, ce que chacun engage, son numéro et son statut`,
        ],
      },
      {
        title: 'Registre des pro forma et paramètres',
        format: `Feuilles «${NBSP}Registre des pro forma${NBSP}» et «${NBSP}Paramètres${NBSP}» de l’Excel, sans équivalent dans le PDF`,
        items: [
          `60 pro forma${NBSP}: numéro, date, client, objet, montant TTC, validité, statut (envoyée, acceptée, refusée, facturée), numéro et date de la facture qui a suivi`,
          `Un état par ligne${NBSP}: en attente avec les jours qui restent, expirée, acceptée à facturer, facturée ou refusée`,
          `Une alerte${NBSP}: numéro en double, pro forma facturée sans numéro de facture, facture qui a pris un numéro de pro forma, facture datée avant la pro forma`,
          'En haut, les pro forma en attente et leur montant, celles à facturer, celles expirées et la part facturée',
          `Paramètres${NBSP}: vos coordonnées, le préfixe des numéros, la validité et l’acompte par défaut, la franchise, les quatre taux de TVA et les listes (Incoterms, devises, modes de règlement)`,
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Remplir une facture pro forma en quatre étapes',
    intro: `Le PDF se remplit à la main, le Word au clavier. Dans l’Excel, seules les cases jaunes se saisissent${NBSP}: les totaux, la TVA par taux, la date de fin de validité, l’acompte et le reste à payer se calculent. Les lignes «${NBSP}exemple${NBSP}» sont à effacer.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Le numéro, le client et la raison de l’envoi',
        description: `Donnez à la pro forma un numéro de sa propre série, comme PF-2026-001${NBSP}: dans la pratique, elle ne prend pas de numéro dans la suite de vos factures. Notez la date d’émission, le client et son contact, puis cochez la raison de l’envoi${NBSP}: acompte, financement, import ou accord avant la commande.`,
      },
      {
        label: 'Étape 2',
        title: 'Les lignes, comme sur la future facture',
        description: `Une ligne par produit ou par prestation, avec une désignation précise, la quantité, le prix unitaire HT et le taux de TVA. Dans l’Excel, le taux se choisit dans une liste et la TVA se range par taux. En franchise en base, cochez la case (dans l’Excel, «${NBSP}Oui${NBSP}» dans les paramètres)${NBSP}: aucune TVA ne se calcule.`,
      },
      {
        label: 'Étape 3',
        title: 'La validité, l’acompte et, pour l’étranger, la page 2',
        description: `Fixez la date jusqu’à laquelle vos prix tiennent, le pourcentage d’acompte et la date limite pour le verser. Pour une marchandise qui quitte la France, remplissez la page 2${NBSP}: l’Incoterm suivi d’un lieu, le numéro tarifaire, le pays d’origine, le poids et les colis.`,
      },
      {
        label: 'Étape 4',
        title: 'Suivre la réponse, puis facturer à part',
        description: `Notez chaque envoi dans le registre de l’Excel${NBSP}: il compte les jours de validité qui restent. L’acompte reçu passe sur une facture, qui peut porter la date du versement${NBSP}; à la livraison vient la facture définitive, avec un numéro de la suite des factures. Reportez ce numéro dans le registre.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que disent les textes',
    title: 'Ce qu’est une pro forma, et ce qu’elle n’est pas',
    intro: `Je n’ai trouvé aucune fiche officielle qui décrive la pro forma de bout en bout${NBSP}: voici ce qu’en disent la douane, le Bulletin officiel des finances publiques et Service-Public, lus le 6 décembre 2026. Quand aucun texte ne tranche, la page le dit${NBSP}: c’est un usage. Ce n’est pas un conseil juridique.`,
    facts: [
      {
        contextLabel: 'Lexique de la douane',
        title: `Une facture «${NBSP}pour la forme${NBSP}», hors comptabilité`,
        text: `La douane définit la facture pro forma comme une facture «${NBSP}pour la forme${NBSP}», ou un devis, qui présente tous les éléments d’une facture ordinaire, mais qui n’est pas prise en compte dans la comptabilité des entreprises et ne correspond à aucun paiement. D’où la mention «${NBSP}document sans valeur comptable${NBSP}» en haut du modèle${NBSP}: la facture viendra ensuite.`,
        sourceName: PROFORMA_INVOICE_DEFINITION_SOURCE.name,
        sourceUrl: PROFORMA_INVOICE_DEFINITION_SOURCE.url,
      },
      {
        contextLabel: 'Numérotation des factures',
        title: 'La suite des factures ne saute aucun numéro',
        text: `Chaque facture porte un numéro unique, fondé sur une séquence chronologique continue, sans rupture, et se garde 10${NBSP}ans. Une pro forma qui prendrait un numéro de cette suite le bloquerait pour une vente qui n’aura peut-être jamais lieu. Aucun texte lu ne fixe sa numérotation${NBSP}: dans la pratique, elle a sa propre série, comme PF-2026-001.`,
        sourceName: INVOICING_OBLIGATION_SOURCE.name,
        sourceUrl: INVOICING_OBLIGATION_SOURCE.url,
      },
      {
        contextLabel: 'Devis',
        title: 'Le devis est une offre de contrat',
        text: `Pour des travaux chez un particulier, Service-Public le dit nettement${NBSP}: le devis est une offre de contrat, qui lie le client et l’entreprise dès que le client le signe en écrivant «${NBSP}bon pour travaux${NBSP}» ou «${NBSP}bon pour accord${NBSP}». Il indique sa durée de validité et s’il est gratuit ou payant. Je n’ai lu aucun texte qui donne cette force à une pro forma${NBSP}: là où un devis est exigé, il passe d’abord.`,
        sourceName: QUOTE_OFFER_SOURCE.name,
        sourceUrl: QUOTE_OFFER_SOURCE.url,
      },
      {
        contextLabel: 'Dédouanement',
        title: 'En douane, la pro forma attend la facture définitive',
        text: `Au dédouanement d’une marchandise importée dans l’Union européenne, une copie de la facture commerciale accompagne la déclaration. Quand elle manque encore, la douane précise que les factures pro forma ne peuvent pas être considérées comme des factures commerciales${NBSP}: la facture définitive doit les remplacer ensuite. Hors de l’Union, chaque pays a ses règles${NBSP}; dans la pratique, votre client ou son transitaire vous dit quoi fournir.`,
        sourceName: CUSTOMS_COMMERCIAL_INVOICE_SOURCE.name,
        sourceUrl: CUSTOMS_COMMERCIAL_INVOICE_SOURCE.url,
      },
      {
        contextLabel: 'Incoterms® 2020',
        title: 'L’Incoterm dit qui paie le transport, et où passe le risque',
        text: `Publiés par la Chambre de commerce internationale et révisés environ tous les dix ans, les Incoterms® 2020 comptent 11 règles${NBSP}: 7 pour tous les modes de transport, 4 pour le maritime. Le sigle se suit d’un lieu${NBSP}: pour EXW et les règles en F, l’endroit où le vendeur livre et où le risque passe à l’acheteur${NBSP}; pour les règles en C et en D, souvent la destination jusqu’où le vendeur organise le transport.`,
        sourceName: INCOTERMS_SOURCE.name,
        sourceUrl: INCOTERMS_SOURCE.url,
      },
      {
        contextLabel: 'TVA, stock dans un autre pays de l’Union',
        title: 'Un cas où la pro forma est exigée',
        text: `Le Bulletin officiel des finances publiques demande une facture pro forma quand un fournisseur envoie des biens dans un autre État de l’Union sous le régime des stocks sous contrat de dépôt, ou à un intermédiaire qui les vendra pour lui${NBSP}: elle s’établit au départ des biens. Son exemple${NBSP}: une expédition du 2 janvier, vendue le 15 septembre, donne une pro forma le 2 janvier, puis une facture définitive le 15 septembre.`,
        sourceName: CALL_OFF_STOCK_PROFORMA_SOURCE.name,
        sourceUrl: CALL_OFF_STOCK_PROFORMA_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Facture pro forma${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle de facture pro forma est-il gratuit, et existe-t-il en Word${NBSP}?`,
        answer: `Oui, les trois fichiers sont gratuits et se téléchargent sans inscription ni adresse e-mail. Le Word reprend les deux pages du PDF${NBSP}: tapez directement sur les lignes, ajoutez votre logo, enregistrez-le comme votre modèle. Le pied de page «${NBSP}modèle proposé par Dibodev${NBSP}» se retire si vous le souhaitez.`,
      },
      {
        question: `Qu’est-ce qu’une facture pro forma${NBSP}?`,
        answer: `Une facture «${NBSP}pour la forme${NBSP}», selon le sens de l’expression latine. La douane la définit comme une facture, ou un devis, qui présente tous les éléments d’une facture ordinaire, mais qui n’est pas prise en compte dans la comptabilité des entreprises et ne correspond à aucun paiement. On l’écrit aussi proforma ou pro-forma. Elle annonce une vente avant qu’elle ait lieu${NBSP}: pour un acompte, une banque, une douane, ou un client qui veut un document avant de commander.`,
      },
      {
        question: `Quelle différence entre un devis, une facture pro forma et une facture${NBSP}?`,
        answer: `Le devis fait partie des documents précontractuels, remis avant un éventuel achat${NBSP}; pour des travaux chez un particulier, il lie les deux parties une fois signé «${NBSP}bon pour accord${NBSP}». La facture est établie par le vendeur pour son client, en principe à la livraison${NBSP}: elle prend un numéro dans la suite des factures et se garde 10${NBSP}ans. La pro forma se place entre les deux${NBSP}: elle a l’allure d’une facture, sans entrer en comptabilité. Le tableau de la page 2 les compare ligne par ligne.`,
      },
      {
        question: `Une facture pro forma engage-t-elle le client ou le vendeur${NBSP}?`,
        answer: `Je n’ai trouvé aucun texte officiel qui lui donne la force d’un contrat${NBSP}; la douane précise seulement qu’elle ne correspond à aucun paiement. Dans la pratique, elle sert de proposition chiffrée${NBSP}: le vendeur y écrit ses prix et la date jusqu’à laquelle il les tient, et le client la signe parfois «${NBSP}bon pour accord${NBSP}» pour confirmer sa commande. Dans un secteur où le devis est obligatoire (bâtiment, services à la personne, déménagement…), faites d’abord le devis. En cas de désaccord, demandez l’avis d’un juriste.`,
      },
      {
        question: `Faut-il numéroter une pro forma, et la mettre en comptabilité${NBSP}?`,
        answer: `Elle n’entre pas en comptabilité${NBSP}: c’est la définition qu’en donne la douane. Pour la numérotation, aucun texte lu ne fixe de règle${NBSP}; dans la pratique, on lui donne sa propre série, comme PF-2026-001, pour la retrouver et la citer. Ne lui donnez pas un numéro de la suite des factures${NBSP}: cette suite doit rester continue, sans rupture, et une pro forma restée sans suite y laisserait un trou. Le registre de l’Excel signale une facture qui aurait pris un numéro de pro forma.`,
      },
      {
        question: `Peut-on demander un acompte avec une facture pro forma${NBSP}?`,
        answer: `Oui, c’est l’un de ses usages${NBSP}: elle montre au client le total et la part à verser avant la commande ou la livraison. Mais elle ne prouve aucun paiement. Une fois l’acompte reçu, il passe sur une facture, qui peut porter la date à laquelle il a été versé${NBSP}: la facture d’acompte du modèle de facture sert à cela. Pour un particulier, le reçu de paiement, dans les modèles gratuits, garde aussi la trace de la somme.`,
      },
      {
        question: `Que mettre sur une pro forma pour l’export ou la douane${NBSP}?`,
        answer: `L’Incoterm suivi d’un lieu, la devise, une désignation précise de chaque article, son numéro tarifaire, son pays d’origine, sa valeur et son poids, puis le nombre de colis. Le pays d’origine est celui où la marchandise a été entièrement obtenue, ou celui de sa dernière transformation substantielle. Votre numéro EORI est obligatoire avant toute opération douanière${NBSP}: FR suivi de votre SIRET ou de votre SIREN. Vers un pays de l’Union, il n’y a pas de formalités d’exportation${NBSP}; ailleurs, chaque pays a ses règles, que votre client ou votre transitaire connaît.`,
      },
      {
        question: `Comment fonctionne la version Excel, et y a-t-il un exemple rempli${NBSP}?`,
        answer: `Trois feuilles. «${NBSP}Pro forma${NBSP}»${NBSP}: un exemple de trois lignes, deux à 20${NBSP}% et une à 10${NBSP}%, avec un acompte de 30${NBSP}%${NBSP}; la TVA par taux, le TTC, l’acompte, le reste à payer et la date de fin de validité se calculent. «${NBSP}Registre des pro forma${NBSP}»${NBSP}: une ligne par envoi, son état (en attente, expirée, à facturer, facturée) et une alerte sur les numéros. «${NBSP}Paramètres${NBSP}»${NBSP}: vos coordonnées, vos taux et vos listes, que la pro forma reprend.`,
      },
      {
        question: `La facture pro forma est-elle concernée par la facture électronique${NBSP}?`,
        answer: `Les trois foires aux questions de l’administration fiscale sur la facture électronique, lues le 6 décembre 2026, ne parlent pas de la pro forma, et la douane la place hors comptabilité${NBSP}: dans la pratique, elle continue de s’envoyer en PDF. La facture qui la suit, elle, devra passer par une plateforme agréée si votre client est une entreprise établie en France et assujettie à la TVA, à partir du 1er septembre 2027 pour les PME et les micro-entreprises. Le test «${NBSP}Facture électronique${NBSP}: suis-je concerné, et quand${NBSP}?${NBSP}» vous donne votre date en cinq questions.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand les pro forma se recopient dans les factures, que les acomptes se rapprochent à la main et que les offres en attente se perdent dans les e-mails, un outil qui enchaîne devis, pro forma, acompte et facture vous rend des heures. Décrivez-moi votre activité${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: `Facture électronique${NBSP}: suis-je concerné, et quand${NBSP}?`,
  },
}
