import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  BUILDING_WORKS_QUOTE_SOURCE,
  CONSTRUCTION_COMPANY_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  CONSTRUCTION_COMPANY_PAGE_PROJECT_SLUG,
  CONSTRUCTION_COMPANY_PAGE_RELATED_ARTICLE_SLUGS,
  CONSTRUCTION_COMPANY_PAGE_SCREENSHOT_URL,
  CONSTRUCTION_COMPANY_PAGE_UPDATED_AT,
  E_INVOICING_CALENDAR_SOURCE,
  SITE_WASTE_ON_QUOTES_SOURCE,
} from '~/core/constants/tools/constructionCompanySoftware/pageShared'
import {
  DECENNIAL_INSURANCE_SOURCE,
  REDUCED_VAT_WORKS_SOURCE,
} from '~/core/constants/tools/plumbingHeatingSoftware/pageShared'
import {
  RETENTION_MONEY_SOURCE,
  WORKS_ACCEPTANCE_REPORT_TEMPLATE_PDF_PATH,
  WORKS_ACCEPTANCE_REPORT_TEMPLATE_ROUTE_NAME,
  WORKS_ACCEPTANCE_REPORT_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/worksAcceptanceReport/pageShared'
import { NBSP } from '~/core/constants/typography'

export const CONSTRUCTION_COMPANY_PAGE_CONTENT_FR: DibodevSoftwareToolPageContent = {
  meta: {
    title: `Logiciel bâtiment${NBSP}: devis, factures, chantiers, prix 2026`,
    description: `Tolteck, Obat, Batappli, Batigest, Mediabat${NBSP}: prix 2026 des logiciels du bâtiment pour maçons et entreprises de rénovation, test gratuit en 6 questions.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Logiciel de gestion pour entreprises du bâtiment (maçonnerie, rénovation, second œuvre)',
  },
  breadcrumbLabel: 'Logiciel bâtiment',
  shareImage: {
    titleLines: ['Quel logiciel pour votre', `entreprise du bâtiment${NBSP}?`],
    highlight: 'entreprise du bâtiment',
    subtitle: 'Six questions, les prix 2026 des logiciels du bâtiment et un modèle de PV de réception gratuit',
    badge: 'Test gratuit, en 2 minutes',
    icon: 'hammer',
    alt: `Quel logiciel pour votre entreprise du bâtiment${NBSP}? Test gratuit en 6 questions, prix 2026 des logiciels de devis, de factures et de suivi de chantier, et modèle de PV de réception, sur dibodev.fr`,
  },
  hero: {
    titleBefore: 'Quel logiciel pour votre ',
    titleHighlight: 'entreprise du bâtiment',
    titleAfter: `${NBSP}?`,
    description:
      'Six questions sur votre équipe, vos chantiers et ce qui vous prend du temps. Maçonnerie, rénovation ou second œuvre, le test vous dit quel type de logiciel choisir pour vos devis, vos achats, vos situations de travaux, le suivi de vos chantiers et vos factures, et combien prévoir.',
    reassurances: ['2 minutes', 'Sans inscription ni e-mail', 'Résultat immédiat'],
    authorIntro: 'Test conçu par',
    authorBio:
      'développeur d’applications métier près de Rennes. Chez Kodeva, j’ai créé de zéro un logiciel de suivi des heures par chantier, toujours utilisé par des PME.',
    updatedAt: CONSTRUCTION_COMPANY_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'logiciels',
    eyebrow: 'Prix publics 2026',
    title: 'Comparatif des logiciels du bâtiment et de leurs prix',
    intro: `Les tarifs affichés par les éditeurs sur leur propre site. Tous font les devis et les factures. Ce qui change d’une offre à l’autre${NBSP}: le suivi de chantier, les achats, le planning, les heures des équipes et le nombre d’utilisateurs compris dans le prix.`,
    productColumnLabel: 'Logiciel',
    coverageColumnLabel: 'Ce qu’il gère',
    priceColumnLabel: 'Prix public',
    products: [
      {
        name: 'Tolteck',
        coverage: `Devis et factures, bibliothèque d’ouvrages, acomptes, avancements et retenues de garantie, marges, lien avec les fournisseurs de matériaux, facture électronique (réception et émission)${NBSP}; utilisateurs et appareils illimités, fonctionne sans réseau${NBSP}; ni planning ni suivi de chantier annoncés`,
        price: `25${NBSP}€ HT par mois`,
        priceCondition: `19${NBSP}€ HT par mois payé à l’année (228${NBSP}€ par an), une seule offre, un mois d’essai gratuit`,
      },
      {
        name: 'Costructor',
        coverage: `Devis et factures illimités et facture électronique dès l’offre gratuite${NBSP}; bibliothèque d’ouvrages et acomptes (Pro)${NBSP}; situations détaillées, retenues de garantie, achats, bons de commande, stock, planning et suivi de chantier (Business+)${NBSP}; feuilles d’heures et pointage (Premium)`,
        price: `Gratuit à 60${NBSP}€ HT par mois`,
        priceCondition: `Starter gratuit, Pro 15${NBSP}€, Business+ 30${NBSP}€ (2 salariés inclus), Premium 60${NBSP}€ (salariés illimités)${NBSP}; 12,50, 25 et 50${NBSP}€ HT par mois payé à l’année${NBSP}; accès utilisateur en plus 10${NBSP}€ HT par mois${NBSP}; sans engagement`,
      },
      {
        name: 'Batappli',
        coverage: `Devis assistés par IA (8 ou 16 par mois), acomptes, situations, import des tarifs fournisseurs, suivi de la rentabilité (Devis)${NBSP}; stock, commandes et factures fournisseurs, suivi de chantier, contrats d’entretien et paiement en ligne (Artisan)`,
        price: `39 ou 79${NBSP}€ HT par mois`,
        priceCondition: `Devis ou Artisan, pour 1 utilisateur${NBSP}; 19${NBSP}€ par mois par utilisateur en plus${NBSP}; 9${NBSP}€ par mois par lot Batichiffrage en plus${NBSP}; 10 jours d’essai`,
      },
      {
        name: 'Mediabat',
        coverage: `Devis, factures, acomptes, situations, métrés, autoliquidation, retenues de garantie, primes CEE, import des catalogues fournisseurs${NBSP}; suivi de chantier (avancement, heures des équipes, planning, DGD, rentabilité), factures fournisseurs, application mobile`,
        price: `37 à 67${NBSP}€ par mois`,
        priceCondition: `HT ou TTC non précisé${NBSP}; avec engagement (durée non précisée)${NBSP}: PRO 37${NBSP}€, VIP 67${NBSP}€ avec accompagnement${NBSP}; sans engagement${NBSP}: PRO 47${NBSP}€ (4 mois minimum)${NBSP}; utilisateur en plus 15${NBSP}€ par mois${NBSP}; 15 jours d’essai`,
      },
      {
        name: 'Obat',
        coverage: `Devis et factures illimités, 30${NBSP}000 ouvrages avec prix et temps de pose, acomptes, situations, retenues de garantie, comptes prorata, PV de réception, déboursé sec et marge, facture électronique (via Iopole)${NBSP}; achats, bons de commande, planning, temps passés et rentabilité par chantier en offre Croissance`,
        price: `49 à 129${NBSP}€ HT par mois`,
        priceCondition: `Pro, Croissance ou Booster pour une entreprise assujettie à la TVA, 39 à 109${NBSP}€ HT par mois payé à l’année${NBSP}; 32 à 95${NBSP}€ HT par mois en micro-entreprise non assujettie (25 à 85${NBSP}€ à l’année)${NBSP}; licence utilisateur en plus 20${NBSP}€ HT par mois${NBSP}; sans engagement au mois`,
      },
      {
        name: 'Sage Batigest Connect',
        coverage: `Études de prix, bibliothèques d’ouvrages, décomptes définitifs avec avenants, acomptes et avoirs${NBSP}; suivi de chantier simplifié (Standard) ou avancé (Premium), écarts entre prévu, réalisé et facturé${NBSP}; tarifs de plus de 700 fabricants avec le module Sage e-tarif${NBSP}; sous Windows`,
        price: `36,08 à 122,25${NBSP}€ HT par mois`,
        priceCondition: `Prix «${NBSP}à partir de${NBSP}»${NBSP}: Essentials (1 utilisateur), Standard 55,33${NBSP}€ (jusqu’à 10), Premium (jusqu’à 50)${NBSP}; démonstration sur demande`,
      },
      {
        name: 'hemea Club Pro',
        coverage: `Devis, factures, base de prix, signature électronique et tableau de pilotage (Essentiel)${NBSP}; suivi de chantier, bons de sous-traitance, conformité MaPrimeRénov’ et CEE (Pro)${NBSP}; planning d’équipe et bons de commande annoncés «${NBSP}à venir${NBSP}»`,
        price: `59 à 199${NBSP}€ HT par mois`,
        priceCondition: `Essentiel 59${NBSP}€, Pro 99${NBSP}€, Expert 199${NBSP}€${NBSP}; 649, 990 ou 1${NBSP}990${NBSP}€ HT payé à l’année${NBSP}; réservé aux entreprises de moins de 1${NBSP}M€ de chiffre d’affaires${NBSP}; centrale d’achat en option, 990${NBSP}€ HT par an et par corps de métier`,
      },
      {
        name: 'EBP Bâtiment ELITE',
        coverage:
          'Devis, commandes et factures par tranches de travaux, situations, suivi de chantier (prévu, réalisé, écart), planning, saisie des temps, commandes fournisseurs, stock, sous-traitants, bibliothèques Batiprix et BatiChiffrage, Factur-X et Chorus Pro',
        price: 'Sur devis',
        priceCondition: 'Tarif non publié sur la page de l’éditeur',
      },
    ],
    calloutEmphasizedIntro: `Avant de signer${NBSP}:`,
    calloutText:
      'faites passer un vrai chantier au logiciel. Le devis d’une salle de bains ou d’une extension avec vos ouvrages, la mention de TVA du client et la gestion des déchets, les commandes aux fournisseurs, les heures de l’équipe, deux situations de travaux avec la retenue de garantie, le PV de réception, et à la fin la marge du chantier, sans rien ressaisir.',
    calloutFootnote: 'Tarifs relevés le 6 décembre 2026 sur les pages tarifs des éditeurs. Liste non exhaustive.',
  },
  rules: {
    anchorId: 'reglementation',
    eyebrow: 'Le point en 2026',
    title: `Devis, décennale, déchets, TVA, retenue de garantie${NBSP}: ce que votre logiciel de bâtiment doit suivre en 2026`,
    intro: `Devis détaillé, attestation décennale, déchets du chantier, TVA réduite, retenue de garantie, facture électronique${NBSP}: dans le bâtiment, les règles passent par vos devis, vos situations de travaux et vos factures. Un bon logiciel les remplit pour vous.`,
    facts: [
      {
        contextLabel: 'Avant les travaux',
        title: 'Un devis détaillé, obligatoire dans le bâtiment',
        text: `Les travaux et les dépannages du bâtiment font partie des activités où le devis est obligatoire. Il indique au moins sa date, le nom et l’adresse de l’entreprise, le nom du client, la date de début et la durée des travaux, le décompte détaillé de chaque prestation en quantité et en prix unitaire, la main-d’œuvre, les frais de déplacement et la somme à payer HT et TTC.`,
        sourceName: BUILDING_WORKS_QUOTE_SOURCE.name,
        sourceUrl: BUILDING_WORKS_QUOTE_SOURCE.url,
      },
      {
        contextLabel: 'Avec chaque devis et facture',
        title: 'L’attestation d’assurance décennale',
        text: `Constructeur professionnel, vous souscrivez une assurance de responsabilité civile décennale, et son attestation est jointe à vos devis et à vos factures. Le défaut d’assurance est puni de 6 mois d’emprisonnement et de 75${NBSP}000${NBSP}€ d’amende, ou de l’une de ces deux peines. Les sous-traitants n’y sont pas soumis.`,
        sourceName: DECENNIAL_INSURANCE_SOURCE.name,
        sourceUrl: DECENNIAL_INSURANCE_SOURCE.url,
      },
      {
        contextLabel: 'Depuis le 1er juillet 2021',
        title: 'Les déchets du chantier, chiffrés sur le devis',
        text: `Les devis de construction, de rénovation et de démolition de bâtiments indiquent une estimation de la quantité de déchets, le tri prévu sur le chantier, les points de collecte (raison sociale, adresse, type d’installation) et une estimation du coût de leur enlèvement. Le bordereau de dépôt, signé avec le point de collecte, se conserve.`,
        sourceName: SITE_WASTE_ON_QUOTES_SOURCE.name,
        sourceUrl: SITE_WASTE_ON_QUOTES_SOURCE.url,
      },
      {
        contextLabel: `TVA à 10${NBSP}% ou 5,5${NBSP}%`,
        title: 'La certification du client sur le devis ou la facture',
        text: `Dans un logement achevé depuis plus de 2 ans, les travaux d’amélioration, de transformation, d’aménagement et d’entretien sont à 10${NBSP}%, ceux de rénovation énergétique à 5,5${NBSP}%, le reste à 20${NBSP}%. Le client certifie sur le devis ou la facture que les conditions du taux réduit sont remplies.`,
        sourceName: REDUCED_VAT_WORKS_SOURCE.name,
        sourceUrl: REDUCED_VAT_WORKS_SOURCE.url,
      },
      {
        contextLabel: 'Loi du 16 juillet 1971',
        title: `Retenue de garantie${NBSP}: 5${NBSP}% au plus, libérée au bout d’un an`,
        text: `Sur un marché de travaux privé, le client peut retenir jusqu’à 5${NBSP}% de chaque acompte. La somme est consignée, ou remplacée par une caution, et elle vous revient un an après la réception, avec ou sans réserves, sauf opposition motivée par lettre recommandée. La règle vaut aussi en sous-traitance.`,
        sourceName: RETENTION_MONEY_SOURCE.name,
        sourceUrl: RETENTION_MONEY_SOURCE.url,
      },
      {
        contextLabel: '1er septembre 2027',
        title: 'La facture électronique',
        text: `Toutes les entreprises doivent pouvoir recevoir des factures électroniques depuis le 1er septembre 2026${NBSP}; les PME et les micro-entreprises devront les émettre à partir du 1er septembre 2027.`,
        sourceName: E_INVOICING_CALENDAR_SOURCE.name,
        sourceUrl: E_INVOICING_CALENDAR_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: `Ce que l’outil sur mesure ne remplace pas${NBSP}:`,
    calloutText:
      'votre logiciel comptable, ni les bibliothèques de prix des éditeurs (Batiprix, BatiChiffrage), ni les catalogues de vos négoces. Les factures partent vers votre comptabilité (export ou Factur-X), et l’outil importe les tarifs de vos fournisseurs.',
  },
  freeTemplate: {
    anchorId: 'modele',
    eyebrow: 'Modèle gratuit',
    title: 'Un PV de réception et un PV de levée des réserves prêts à remplir',
    description: `Le procès-verbal de réception se signe en fin de chantier, avec ou sans réserves, et fait partir les garanties${NBSP}; le procès-verbal de levée constate ensuite que chaque réserve a été reprise. Le PDF s’imprime${NBSP}; l’Excel suit la levée de chaque réserve et calcule la fin des garanties et la date de libération de la retenue de garantie.`,
    items: [
      `PV de réception${NBSP}: parties, chantier et marché, décision du client en 3 cases, 10 lignes de réserves avec photo et délai de reprise, retenue de garantie, assurance décennale, signatures`,
      `PV de levée des réserves${NBSP}: une ligne par réserve, travaux réalisés, date de levée, accord du client, désordres signalés pendant l’année de parfait achèvement`,
      `Calendrier des garanties (Excel)${NBSP}: fin du parfait achèvement (1 an), du bon fonctionnement (2 ans) et de la décennale (10 ans), libération de la retenue un an après la réception`,
    ],
    downloads: [
      {
        label: 'Télécharger le modèle PDF',
        href: WORKS_ACCEPTANCE_REPORT_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: WORKS_ACCEPTANCE_REPORT_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, dates calculées',
      },
    ],
    footnote:
      'Modèle libre d’utilisation, à adapter à votre chantier. Il ne remplace pas l’avis d’un juriste ni celui de votre assureur.',
    pageLinkLabel: 'Voir la page du modèle',
    pageLinkRouteName: WORKS_ACCEPTANCE_REPORT_TEMPLATE_ROUTE_NAME,
  },
  comparison: {
    eyebrow: 'Les trois options',
    title: `Logiciel du marché, complément ou sur mesure${NBSP}?`,
    intro: `Chacune a sa place. Le test vous oriente${NBSP}; ce tableau montre ce que vous gagnez et ce que vous acceptez avec chacune.`,
    criterionLabel: 'Critère',
    columns: ['Logiciel du marché', 'Logiciel du marché + complément', 'Outil sur mesure'],
    rows: [
      {
        label: 'Prix',
        cells: [
          {
            state: 'yes',
            text: `Gratuit à 199${NBSP}€ HT par mois selon l’éditeur et l’offre${NBSP}; 10 à 20${NBSP}€ par mois par utilisateur en plus chez quatre éditeurs`,
          },
          { state: 'partial', text: `Votre abonnement, plus 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois` },
          {
            state: 'partial',
            text: `5${NBSP}000 à 25${NBSP}000${NBSP}€ une seule fois, plus 100 à 300${NBSP}€ par mois de maintenance`,
          },
        ],
      },
      {
        label: 'Devis, situations de travaux, factures',
        cells: [
          { state: 'yes', text: 'Inclus dans les logiciels du bâtiment' },
          { state: 'yes', text: 'Restent dans votre logiciel actuel' },
          { state: 'yes', text: 'Conçus autour de vos ouvrages, de vos lots et de vos marchés' },
        ],
      },
      {
        label: `Du devis à la marge${NBSP}: achats, heures et sous-traitance par chantier`,
        cells: [
          { state: 'partial', text: 'Dans les offres supérieures chez la plupart des éditeurs' },
          { state: 'yes', text: 'Le complément ajoute le suivi qui manque à votre logiciel' },
          { state: 'yes', text: 'Un seul outil, du devis à la marge de chaque chantier' },
        ],
      },
      {
        label: `Vos règles${NBSP}: ouvrages maison, déboursés, situations, retenues de garantie`,
        cells: [
          { state: 'partial', text: 'Dans la limite des réglages prévus par l’éditeur' },
          { state: 'yes', text: 'Sur les points ajoutés par le complément' },
          { state: 'yes', text: 'Conçu autour de votre organisation' },
        ],
      },
      {
        label: 'Mise en route',
        cells: [
          { state: 'yes', text: 'Quelques jours' },
          { state: 'partial', text: '2 à 6 semaines' },
          { state: 'partial', text: '5 à 20 semaines, par étapes' },
        ],
      },
      {
        label: 'Vos données',
        cells: [
          { state: 'partial', text: 'Chez l’éditeur, export selon le logiciel' },
          { state: 'partial', text: 'Réparties entre les deux outils' },
          { state: 'yes', text: 'À vous, code compris' },
        ],
      },
    ],
    rowsShownOnSmallScreens: CONSTRUCTION_COMPANY_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: CONSTRUCTION_COMPANY_PAGE_PROJECT_SLUG,
    screenshotUrl: CONSTRUCTION_COMPANY_PAGE_SCREENSHOT_URL,
    showBrowserFrame: true,
    eyebrow: 'Déjà réalisé',
    title: 'Un logiciel de suivi des heures par chantier, déjà en production',
    description: `Gest-Time est le logiciel de temps de travail que j’ai créé de zéro chez Kodeva, où j’étais en alternance. Les équipes saisissent leurs heures par projet ou par chantier sur tablette, et les responsables les valident chaque semaine. Ce n’est pas un logiciel de bâtiment. Mais le prix de revient d’un chantier tient en deux moitiés${NBSP}: les achats, qui se lisent sur les factures des fournisseurs, et les heures, qu’il faut compter. Gest-Time fait déjà la seconde.`,
    highlights: [
      'Heures saisies par chantier, pensées pour la tablette',
      'Validation chaque semaine, alertes sur les heures manquantes',
      'Reporting par projet et exports Excel et PDF',
    ],
    linkLabel: 'Voir le projet Gest-Time',
    imageAlt: `Rapport Gest-Time${NBSP}: heures, absences et trajets par salarié et par semaine, avec export Excel`,
    browserBarCaption: 'Gest-Time · rapport des heures par salarié',
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Logiciel de bâtiment${NBSP}: vos questions`,
    questions: [
      {
        question: `Combien coûte un logiciel de bâtiment${NBSP}?`,
        answer: `De 0 à 199${NBSP}€ HT par mois selon l’éditeur et l’offre. Costructor a une offre Starter gratuite, puis 15, 30 ou 60${NBSP}€ HT par mois. Tolteck coûte 25${NBSP}€ HT par mois (19${NBSP}€ à l’année), Batappli 39 ou 79${NBSP}€ HT, Obat 49 à 129${NBSP}€ HT (39 à 109${NBSP}€ à l’année), Sage Batigest Connect 36,08 à 122,25${NBSP}€ HT, hemea Club Pro 59 à 199${NBSP}€ HT. Mediabat affiche 37 à 67${NBSP}€ par mois, sans préciser HT ou TTC, et Extrabat facture par utilisateur${NBSP}: 49, 69 ou 99${NBSP}€ HT par mois. EBP Bâtiment ELITE est sur devis (tarifs relevés le 6 décembre 2026). Un complément sur mesure coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois, un outil complet de 5${NBSP}000 à 25${NBSP}000${NBSP}€, puis 100 à 300${NBSP}€ par mois de maintenance.`,
      },
      {
        question: `Quel logiciel de devis pour un maçon ou une entreprise de rénovation${NBSP}?`,
        answer: `Regardez d’abord d’où viennent vos prix. Obat annonce 30${NBSP}000 ouvrages avec leurs prix et leurs temps de pose, Tolteck une bibliothèque d’ouvrages intégrée, et Batappli inclut un lot Batichiffrage au choix (9${NBSP}€ par mois par lot en plus). La bibliothèque Batichiffrage est une option chez Mediabat, Batiprix une extension payante chez hemea (incluse en offre Expert), et EBP Bâtiment ELITE propose les deux. Si vous achetez surtout chez des fabricants, Sage Batigest Connect annonce les tarifs de plus de 700 fabricants avec son module e-tarif. Vérifiez ensuite que vos propres prix et vos temps de pose s’enregistrent dans la bibliothèque${NBSP}: c’est ce qui rend un devis juste.`,
      },
      {
        question: `Existe-t-il un logiciel de bâtiment gratuit${NBSP}?`,
        answer: `Parmi les logiciels de ce comparatif, un seul${NBSP}: l’offre Starter de Costructor est gratuite, avec les devis et les factures illimités et la facture électronique. La bibliothèque d’ouvrages demande l’offre Pro (15${NBSP}€ HT par mois), les situations détaillées et le suivi de chantier l’offre Business+ (30${NBSP}€ HT). D’autres éditeurs s’essaient sans payer${NBSP}: un mois chez Tolteck, 15 jours chez Mediabat, 10 jours chez Batappli. Pour démarrer, le modèle gratuit de cette page (PV de réception et PV de levée des réserves, en PDF et en Excel) dépanne une petite entreprise.`,
      },
      {
        question: `Quel logiciel gère les situations de travaux et la retenue de garantie${NBSP}?`,
        answer: `Obat annonce les situations, les situations détaillées, les retenues de garantie et les comptes prorata dans toutes ses offres. Tolteck annonce les avancements et les retenues de garantie, Mediabat les situations, les retenues de garantie et le décompte général définitif (DGD), Batappli les situations dès l’offre Devis. Chez Costructor, les situations détaillées et le suivi des retenues de garantie demandent l’offre Business+. Sage Batigest Connect annonce des décomptes définitifs avec gestion des avenants. La règle à suivre${NBSP}: la retenue ne dépasse pas 5${NBSP}% de chaque acompte et revient à l’entreprise un an après la réception, sauf opposition motivée (loi du 16 juillet 1971).`,
      },
      {
        question: `Quel logiciel pour le suivi de chantier et les heures des équipes${NBSP}?`,
        answer: `Le suivi de chantier est rarement dans la première offre. Chez Obat, le planning, les temps passés et la rentabilité par chantier arrivent avec l’offre Croissance (79${NBSP}€ HT par mois, 69${NBSP}€ à l’année). Chez Costructor, le planning et le suivi de chantier demandent l’offre Business+, les feuilles d’heures et le pointage l’offre Premium. Chez Batappli, le suivi de chantier est dans l’offre Artisan, chez hemea dans l’offre Pro, chez Sage Batigest Connect à partir de l’offre Standard. Mediabat annonce l’avancement, les heures des équipes et le planning dans sa version complète. Tolteck n’annonce ni planning ni suivi de chantier.`,
      },
      {
        question: `Quelles mentions obligatoires sur un devis de travaux${NBSP}?`,
        answer: `Au minimum${NBSP}: la date du devis, le nom et l’adresse de l’entreprise, le nom du client, la date de début et la durée des travaux, le décompte détaillé de chaque prestation et produit en quantité et en prix unitaire, le prix de la main-d’œuvre et les frais de déplacement s’il y en a, et la somme à payer HT et TTC (economie.gouv.fr). S’y ajoutent, dans le bâtiment, l’attestation d’assurance décennale jointe au devis, la mention du client pour une TVA à 10${NBSP}% ou 5,5${NBSP}%, et la gestion des déchets du chantier${NBSP}: quantité estimée, tri, points de collecte et coût. L’oubli des déchets sur le devis est passible d’une amende de 3${NBSP}000${NBSP}€ au plus pour une personne physique et de 15${NBSP}000${NBSP}€ pour une société (article L541-21-2-3 du code de l’environnement).`,
      },
      {
        question: `Quelle TVA appliquer sur des travaux de rénovation${NBSP}?`,
        answer: `Dans un logement achevé depuis plus de 2 ans${NBSP}: 10${NBSP}% pour les travaux d’amélioration, de transformation, d’aménagement et d’entretien, 5,5${NBSP}% pour les travaux de rénovation énergétique, et 20${NBSP}% pour le reste (Entreprendre.Service-Public.fr, page vérifiée le 21 février 2026). Le client certifie sur le devis ou la facture que les conditions du taux réduit sont remplies${NBSP}; le BOFiP publie des modèles de cette mention (BOI-LETTRE-000280). Votre logiciel doit donc gérer une TVA par ligne et faire figurer la mention sur le devis.`,
      },
      {
        question: `En sous-traitance, qui facture la TVA${NBSP}?`,
        answer: `Pour des travaux de construction de bâtiment réalisés en sous-traitance, le sous-traitant ne facture pas la TVA à l’entreprise qui lui confie les travaux${NBSP}: sa facture est hors taxe et porte la mention «${NBSP}autoliquidation${NBSP}». C’est l’entreprise principale qui déclare et reverse la TVA (Entreprendre.Service-Public.fr, page vérifiée le 23 septembre 2026). Mediabat cite l’autoliquidation parmi ses fonctions${NBSP}; pour les autres logiciels, posez la question avant de signer.`,
      },
      {
        question: `Quelles garanties après la réception des travaux${NBSP}?`,
        answer: `Trois garanties partent de la réception${NBSP}: la garantie de parfait achèvement (1 an, pour les réserves du procès-verbal et les désordres apparus dans l’année), la garantie de bon fonctionnement (2 ans, pour les équipements dissociables) et la garantie décennale (10 ans, pour ce qui compromet la solidité de l’ouvrage ou le rend impropre à son usage). Le procès-verbal de réception, daté et signé, fixe ce point de départ${NBSP}: c’est le modèle gratuit de cette page, avec les réserves et leur levée (Service-Public.fr, page vérifiée le 25 septembre 2026).`,
      },
      {
        question: `Mon logiciel de bâtiment est-il prêt pour la facture électronique${NBSP}?`,
        answer: `Toutes les entreprises doivent pouvoir recevoir des factures électroniques depuis le 1er septembre 2026, et les PME et micro-entreprises devront en émettre à partir du 1er septembre 2027. Tolteck annonce la réception et l’émission, Obat la facturation électronique via Iopole, Costructor la facture électronique dès son offre gratuite, EBP Bâtiment ELITE le format Factur-X et Chorus Pro. Sage écrit que Batigest Connect «${NBSP}intègrera${NBSP}» les fonctions conformes à la réforme. La page tarifs de Mediabat n’en parle pas${NBSP}: posez la question à l’éditeur.`,
      },
      {
        question: `Peut-on reprendre les données de mon logiciel actuel${NBSP}?`,
        answer: `Si votre logiciel exporte vos clients, vos chantiers, vos ouvrages et vos devis en Excel ou en CSV, je les reprends dans le nouvel outil${NBSP}; c’est prévu dans le devis. Vérifiez cette possibilité d’export avant de signer avec un éditeur.`,
      },
    ],
  },
  relatedArticles: {
    title: 'À lire aussi',
    slugs: CONSTRUCTION_COMPANY_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: `Un doute sur le bon outil pour votre entreprise${NBSP}?`,
    description: `Décrivez-moi vos chantiers, votre équipe et vos outils actuels en quelques lignes. Je vous réponds sous 24${NBSP}h, et si un logiciel du marché vous suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
  },
}
