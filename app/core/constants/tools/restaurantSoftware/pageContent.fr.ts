import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  ALLERGEN_INFORMATION_SOURCE,
  CASH_REGISTER_SOFTWARE_SOURCE,
  FOOD_HYGIENE_TRAINING_SOURCE,
  RESTAURANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  RESTAURANT_PAGE_PROJECT_SLUG,
  RESTAURANT_PAGE_RELATED_ARTICLE_SLUGS,
  RESTAURANT_PAGE_SCREENSHOT_URL,
  RESTAURANT_PAGE_UPDATED_AT,
  RESTAURANT_TEMPLATE_PDF_PATH,
  RESTAURANT_TEMPLATE_XLSX_PATH,
} from '~/core/constants/tools/restaurantSoftware/pageShared'
import { RESTAURANT_PRICE_DISPLAY_SOURCE } from '~/core/constants/tradeWebsites/restaurant/pageShared'
import { WORKING_TIME_DAILY_RECORD_SOURCE } from '~/core/constants/freeTemplates/timeClockSheet/pageShared'
import { E_INVOICING_SOURCE } from '~/core/constants/tools/officialSources'
import { NBSP } from '~/core/constants/typography'

export const RESTAURANT_PAGE_CONTENT_FR: DibodevSoftwareToolPageContent = {
  meta: {
    title: `Logiciel restaurant${NBSP}: caisse, planning, stocks, prix 2026`,
    description: `Lightspeed, SumUp, Combo, Koust, Zenchef${NBSP}: prix 2026 des logiciels de restaurant, test gratuit en 6 questions et relevé de températures gratuit.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Logiciel de gestion pour restaurant (caisse, planning du personnel, achats et stocks, réservations)',
  },
  breadcrumbLabel: 'Logiciel restaurant',
  shareImage: {
    titleLines: ['Quel logiciel pour', `votre restaurant${NBSP}?`],
    highlight: 'restaurant',
    subtitle: 'Six questions, les prix 2026 des logiciels de restaurant et un relevé de températures gratuit',
    badge: 'Test gratuit, en 2 minutes',
    icon: 'receipt',
    alt: `Quel logiciel pour votre restaurant${NBSP}? Test gratuit en 6 questions, prix 2026 des logiciels de caisse, de planning, de stocks et de réservation, et modèle de relevé de températures, sur dibodev.fr`,
  },
  hero: {
    titleBefore: 'Quel logiciel pour votre ',
    titleHighlight: 'restaurant',
    titleAfter: `${NBSP}?`,
    description:
      'Six questions sur votre équipe, vos établissements et ce qui vous prend du temps. Service à table, vente à emporter ou cuisine centrale, le test vous dit quels logiciels choisir pour la caisse, le planning de l’équipe, les achats et les stocks, les réservations et les chiffres du matin, et combien prévoir.',
    reassurances: ['2 minutes', 'Sans inscription ni e-mail', 'Résultat immédiat'],
    authorIntro: 'Test conçu par',
    authorBio:
      'développeur d’applications métier près de Rennes. Chez Kodeva, j’ai créé de zéro un logiciel de suivi des heures, toujours utilisé par des PME.',
    updatedAt: RESTAURANT_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'logiciels',
    eyebrow: 'Prix publics 2026',
    title: 'Comparatif des logiciels de restaurant et de leurs prix',
    intro: `Les tarifs affichés par les éditeurs sur leur propre site, pour les quatre logiciels qu’un restaurant réunit le plus souvent${NBSP}: la caisse, le planning de l’équipe, les achats et les stocks, la réservation. Chacun fait bien sa part${NBSP}; à vous de vérifier qu’ils se parlent.`,
    productColumnLabel: 'Logiciel',
    coverageColumnLabel: 'Ce qu’il gère',
    priceColumnLabel: 'Prix public',
    products: [
      {
        name: 'Lightspeed Restaurant (caisse)',
        coverage: `Caisse, application de suivi des ventes, statistiques et assistant IA (Basic)${NBSP}; commande par QR code et gestion des stocks, des commandes et des recettes coûtées (Core)${NBSP}; vente à emporter, livraison, fidélité et cartes-cadeaux (Pro)${NBSP}; caisse mobile, écran cuisine et réservations en supplément`,
        price: `89 à 249${NBSP}€ par mois`,
        priceCondition: `Basic 89${NBSP}€ (1 caisse), Core 159${NBSP}€ (2 caisses), Pro 249${NBSP}€ (3 caisses)${NBSP}; caisse en plus 49${NBSP}€${NBSP}; HT ou TTC non précisé${NBSP}; ni engagement ni essai affichés`,
      },
      {
        name: 'SumUp (caisse)',
        coverage: `Logiciel de caisse gratuit${NBSP}: catalogue, commandes, paiement fractionné, stock en temps réel, écran cuisine branchable${NBSP}; Caisse Plus${NBSP}: plan de salle et tables, envoi direct en cuisine, commande par QR code, livre de caisse, coûts et marges, liens avec la comptabilité`,
        price: `Gratuit ou 49${NBSP}€ HT par mois`,
        priceCondition: `Caisse Plus 49${NBSP}€ HT par mois ou 588${NBSP}€ par an${NBSP}; frais de paiement à part (1,75${NBSP}% sans abonnement de paiement)${NBSP}; engagement de Caisse Plus non précisé`,
      },
      {
        name: 'Combo (planning)',
        coverage: `Planning collaboratif, suivi des heures, ratios de productivité, export de paie et lien avec la caisse (Time)${NBSP}; feuilles de présence signées en ligne, congés, modulation, export comptable (People)${NBSP}; pointeuse en option`,
        price: `Dès 68${NBSP}€ par mois par établissement`,
        priceCondition: `Time dès 68${NBSP}€, People dès 89${NBSP}€ par établissement et par mois${NBSP}; pointeuse 2${NBSP}€ par employé et par mois${NBSP}; HT ou TTC non précisé${NBSP}; essai gratuit (durée non affichée)`,
      },
      {
        name: 'Skello (planning)',
        coverage: `Planning conforme, temps et absences, variables de paie et appli salariés (Planning)${NBSP}; pointage sur tablette, téléphone ou ordinateur (Badgeuse)${NBSP}; les deux (Duo)${NBSP}; prévisions et planning automatique en Max`,
        price: `59 à 129${NBSP}€ par mois`,
        priceCondition: `Prix «${NBSP}dès${NBSP}»${NBSP}: Badgeuse 59 ou 89${NBSP}€, Planning 79 ou 109${NBSP}€, Duo 99 ou 129${NBSP}€${NBSP}; HT ou TTC non précisé, unité non précisée${NBSP}; 10${NBSP}% de moins avec un engagement annuel${NBSP}; 14 jours d’essai`,
      },
      {
        name: 'Koust (achats et stocks)',
        coverage: `Fiches techniques, inventaires, écart entre stock théorique et stock réel, lien avec la caisse, scans de factures (Essentiel)${NBSP}; rentabilité, menu engineering, planning de production (Professionnel)${NBSP}; reporting multi-sites, transferts, prévisions de ventes (Entreprise)`,
        price: `80 à 210${NBSP}€ par mois par site`,
        priceCondition: `80, 130 ou 180${NBSP}€ par mois et par site avec engagement annuel, 90, 150 ou 210${NBSP}€ au mois${NBSP}; option Hygiène et traçabilité 38${NBSP}€ par mois${NBSP}; HT ou TTC non précisé${NBSP}; 14 jours d’essai, sans frais de mise en place`,
      },
      {
        name: 'Yokitup (achats et stocks)',
        coverage: `Inventaires, fiches techniques, allergènes et coûts de revient (Lite)${NBSP}; commandes aux fournisseurs, prévisions, pertes, laboratoires et analyses (Offre complète)`,
        price: `Gratuit ou 159${NBSP}€ par mois par site`,
        priceCondition: `Lite gratuite pour les indépendants, Offre complète 159${NBSP}€ par mois et par site${NBSP}; sans engagement${NBSP}; HT ou TTC non précisé`,
      },
      {
        name: 'Zenchef (réservation)',
        coverage: `Réservations depuis votre site et Google, sans commission par couvert, assistance téléphonique, avis (Reserve)${NBSP}; plan de table et liste d’attente (Manage)${NBSP}; campagnes e-mail, fichier client avancé, plusieurs restaurants (Grow)`,
        price: `129 à 249${NBSP}€ par mois`,
        priceCondition: `Reserve 129${NBSP}€, Manage 169${NBSP}€, Grow 249${NBSP}€ par mois (1${NBSP}548 à 2${NBSP}988${NBSP}€ par an)${NBSP}; engagement d’un an minimum${NBSP}; options de 19 à 99${NBSP}€ par mois${NBSP}; HT ou TTC non précisé`,
      },
      {
        name: 'Zelty, L’Addition, Popina, Inpulse, TheFork Manager',
        coverage: `Caisse pour restaurant (Zelty, L’Addition, Popina)${NBSP}; achats, stocks et prévisions (Inpulse)${NBSP}; réservation (TheFork Manager, avec une commission sur le ticket moyen de chaque client apporté et 400${NBSP}€ de frais de mise en service affichés)`,
        price: 'Sur devis',
        priceCondition: 'Tarif d’abonnement non publié sur la page de l’éditeur',
      },
    ],
    calloutEmphasizedIntro: `Avant de signer${NBSP}:`,
    calloutText:
      'faites passer une vraie semaine au logiciel. Un service du soir encaissé avec ses notes partagées et ses commandes en livraison, la clôture de caisse exportée vers votre comptabilité, le planning de la semaine avec les heures réellement faites, une commande fournisseur contrôlée à la livraison, un inventaire, et à la fin le coût matière et la masse salariale de la semaine, sans rien recopier.',
    calloutFootnote: 'Tarifs relevés le 13 décembre 2026 sur les pages tarifs des éditeurs. Liste non exhaustive.',
  },
  rules: {
    anchorId: 'reglementation',
    eyebrow: 'Le point en 2026',
    title: `Caisse, hygiène, allergènes, affichage, heures${NBSP}: ce que vos logiciels de restaurant doivent suivre en 2026`,
    intro: `Caisse sécurisée, formation à l’hygiène, allergènes, affichage des prix, heures de l’équipe, facture électronique${NBSP}: dans un restaurant, les règles passent par la caisse, la carte, le planning et vos factures. Un bon logiciel les tient pour vous.`,
    facts: [
      {
        contextLabel: 'Article 286 du CGI',
        title: 'Une caisse sécurisée, certifiée ou attestée par l’éditeur',
        text: `Assujetti à la TVA, si vous enregistrez les paiements de vos clients dans un logiciel ou un système de caisse, il respecte quatre conditions${NBSP}: inaltérabilité, sécurisation, conservation et archivage des données. Vous le prouvez par le certificat d’un organisme accrédité ou par l’attestation individuelle de l’éditeur${NBSP}: la loi de finances pour 2026 a rétabli cette attestation, dont la fin était prévue au 31 août 2026. La franchise en base de TVA n’est pas concernée.`,
        sourceName: CASH_REGISTER_SOFTWARE_SOURCE.name,
        sourceUrl: CASH_REGISTER_SOFTWARE_SOURCE.url,
      },
      {
        contextLabel: 'Code rural, article L233-4',
        title: 'Une personne formée à l’hygiène dans chaque restaurant',
        text: `Toute personne qui manipule les denrées est formée aux bonnes pratiques d’hygiène. En restauration commerciale, au moins une personne de l’établissement a suivi en plus une formation spécifique de 14${NBSP}heures, auprès d’un organisme autorisé par le préfet de région, sauf 3 ans d’expérience comme gestionnaire ou exploitant, ou un diplôme de la liste officielle. Une personne de l’entreprise formée à la méthode HACCP tient les procédures internes ou applique le guide de bonnes pratiques du secteur.`,
        sourceName: FOOD_HYGIENE_TRAINING_SOURCE.name,
        sourceUrl: FOOD_HYGIENE_TRAINING_SOURCE.url,
      },
      {
        contextLabel: 'Code de la consommation, R412-12 à R412-16',
        title: 'Les 14 allergènes, par écrit',
        text: `Pour chaque plat servi, le client peut lire, directement et librement, les allergènes qu’il contient parmi les 14 de la liste${NBSP}: gluten, crustacés, œufs, poissons, arachides, soja, lait, fruits à coque, céleri, moutarde, sésame, sulfites, lupin et mollusques. Ardoise, cahier des allergènes ou mention sur la carte${NBSP}: le support est libre, l’information écrite est obligatoire.`,
        sourceName: ALLERGEN_INFORMATION_SOURCE.name,
        sourceUrl: ALLERGEN_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'Arrêté du 27 mars 1987',
        title: 'Les prix dehors et dedans, l’origine des viandes précisée',
        text: `Dehors, pendant tout le service et au moins dès 11${NBSP}h${NBSP}30 et 18${NBSP}h, les menus ou la carte du jour et le prix de cinq vins (ou de cinq boissons). Dedans, les mêmes cartes, la mention «${NBSP}Prix service compris${NBSP}» et la boisson comprise ou non${NBSP}; jamais un QR code seul. L’origine des viandes bovines, porcines, ovines et de volaille est précisée, et une note est remise en fin de repas.`,
        sourceName: RESTAURANT_PRICE_DISPLAY_SOURCE.name,
        sourceUrl: RESTAURANT_PRICE_DISPLAY_SOURCE.url,
      },
      {
        contextLabel: 'Code du travail, article D3171-8',
        title: 'Les heures de chaque salarié, comptées chaque jour',
        text: `Quand vos salariés ne travaillent pas tous selon le même horaire collectif affiché, vous enregistrez chaque jour, par tout moyen, leurs heures de début et de fin (ou le nombre d’heures faites), et vous en faites le total chaque semaine. Ces documents restent un an à la disposition de l’inspection du travail (article D3171-16).`,
        sourceName: WORKING_TIME_DAILY_RECORD_SOURCE.name,
        sourceUrl: WORKING_TIME_DAILY_RECORD_SOURCE.url,
      },
      {
        contextLabel: '1er septembre 2027',
        title: 'La facture électronique',
        text: `Toutes les entreprises doivent pouvoir recevoir des factures électroniques depuis le 1er septembre 2026${NBSP}; les PME et les micro-entreprises devront les émettre à partir du 1er septembre 2027.`,
        sourceName: E_INVOICING_SOURCE.name,
        sourceUrl: E_INVOICING_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: `Ce que l’outil sur mesure ne remplace pas${NBSP}:`,
    calloutText: `votre caisse sécurisée, ni votre logiciel de paie, ni votre comptabilité. L’outil lit leurs chiffres (par export ou par l’API, quand l’éditeur le permet) et les réunit${NBSP}; il n’encaisse rien et ne fait pas les bulletins de paie.`,
  },
  freeTemplate: {
    anchorId: 'modele',
    eyebrow: 'Modèle gratuit',
    title: 'Un relevé de températures et un plan de nettoyage prêts à remplir',
    description: `Le relevé des enceintes froides, matin et soir, sur un mois, avec la conduite à tenir en cas d’écart${NBSP}; le plan de nettoyage et de désinfection, zone par zone, avec la fréquence, le produit et le visa. En PDF à imprimer, ou en Excel, où chaque relevé trop chaud est signalé tout seul, avec une feuille de contrôle à réception des marchandises.`,
    items: [
      `Relevé de températures${NBSP}: 4 enceintes, matin et soir, 31 jours, température cible de chaque enceinte, action corrective et devenir des denrées`,
      `Plan de nettoyage et de désinfection${NBSP}: zone ou matériel, fréquence, produit et dosage, méthode, responsable, visa de la semaine`,
      `Repères officiels${NBSP}: + 3${NBSP}°C pour les préparations faites à l’avance, + 4${NBSP}°C pour les denrées très périssables, − 18${NBSP}°C pour les surgelés, 63${NBSP}°C au moins en liaison chaude`,
    ],
    downloads: [
      {
        label: 'Télécharger le modèle PDF',
        href: RESTAURANT_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: RESTAURANT_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, écarts signalés',
      },
    ],
    footnote:
      'Modèle libre d’utilisation, à adapter à votre restaurant. Il ne remplace pas votre plan de maîtrise sanitaire ni le guide de bonnes pratiques de votre secteur.',
  },
  comparison: {
    eyebrow: 'Les trois options',
    title: `Logiciels du marché, complément ou sur mesure${NBSP}?`,
    intro: `Chacune a sa place. Le test vous oriente${NBSP}; ce tableau montre ce que vous gagnez et ce que vous acceptez avec chacune.`,
    criterionLabel: 'Critère',
    columns: ['Logiciels du marché', 'Logiciels du marché + complément', 'Outil sur mesure'],
    rows: [
      {
        label: 'Prix',
        cells: [
          {
            state: 'yes',
            text: `Gratuit à 249${NBSP}€ par mois pour chaque logiciel (caisse, planning, stocks, réservation), selon l’éditeur et l’offre`,
          },
          { state: 'partial', text: `Vos abonnements, plus 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois` },
          {
            state: 'partial',
            text: `5${NBSP}000 à 15${NBSP}000${NBSP}€ une seule fois, plus 100 à 300${NBSP}€ par mois de maintenance`,
          },
        ],
      },
      {
        label: 'Encaissement, planning, réservations',
        cells: [
          { state: 'yes', text: 'Chacun dans son logiciel' },
          { state: 'yes', text: 'Restent dans vos logiciels actuels' },
          { state: 'partial', text: 'La caisse sécurisée reste celle d’un éditeur, l’outil s’y relie' },
        ],
      },
      {
        label: `Une vue d’ensemble${NBSP}: chiffre d’affaires, couverts, masse salariale, coût matière`,
        cells: [
          { state: 'partial', text: 'Dans chaque logiciel séparément, à recopier dans un tableur' },
          { state: 'yes', text: 'Le complément réunit chaque matin les chiffres de vos logiciels' },
          { state: 'yes', text: 'Un seul outil, établissement par établissement' },
        ],
      },
      {
        label: `Vos règles${NBSP}: fiches techniques maison, plusieurs établissements, cuisine centrale`,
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
          { state: 'partial', text: 'Chez chaque éditeur, export selon le logiciel' },
          { state: 'partial', text: 'Réparties entre vos logiciels et le complément' },
          { state: 'yes', text: 'À vous, code compris' },
        ],
      },
    ],
    rowsShownOnSmallScreens: RESTAURANT_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: RESTAURANT_PAGE_PROJECT_SLUG,
    screenshotUrl: RESTAURANT_PAGE_SCREENSHOT_URL,
    showBrowserFrame: true,
    eyebrow: 'Déjà réalisé',
    title: 'Un logiciel de suivi des heures, déjà en production',
    description: `Gest-Time est le logiciel de temps de travail que j’ai créé de zéro chez Kodeva, où j’étais en alternance. Les équipes saisissent leurs heures par projet sur tablette, et les responsables les valident chaque semaine. Ce n’est pas un logiciel de restaurant. Mais avec les achats, l’autre grande ligne de coût d’un restaurant, c’est la masse salariale${NBSP}: elle se lit dans les heures de chaque établissement, semaine après semaine. Compter ces heures, les valider et en sortir des rapports, Gest-Time le fait déjà.`,
    highlights: [
      'Heures saisies par projet, pensées pour la tablette',
      'Validation chaque semaine, alertes sur les heures manquantes',
      'Reporting par projet et exports Excel et PDF',
    ],
    linkLabel: 'Voir le projet Gest-Time',
    imageAlt: `Rapport Gest-Time${NBSP}: heures, absences et trajets par salarié et par semaine, avec export Excel`,
    browserBarCaption: 'Gest-Time · rapport des heures par salarié',
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Logiciel de restaurant${NBSP}: vos questions`,
    questions: [
      {
        question: `Combien coûte un logiciel pour restaurant${NBSP}?`,
        answer: `De 0 à 249${NBSP}€ par mois pour chaque logiciel, selon l’éditeur et l’offre. Pour la caisse, SumUp a un logiciel gratuit et une offre Caisse Plus à 49${NBSP}€ HT par mois, Lightspeed Restaurant coûte 89 à 249${NBSP}€ par mois. Pour le planning, Combo démarre à 68${NBSP}€ par mois et par établissement, Skello à 59${NBSP}€ par mois. Pour les stocks, Koust coûte 80 à 210${NBSP}€ par mois et par site, Yokitup est gratuit ou à 159${NBSP}€. Pour la réservation, Zenchef coûte 129 à 249${NBSP}€ par mois (tarifs relevés le 13 décembre 2026, HT ou TTC souvent non précisé). Un complément sur mesure coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois, un outil complet de 5${NBSP}000 à 15${NBSP}000${NBSP}€, puis 100 à 300${NBSP}€ par mois de maintenance.`,
      },
      {
        question: `Quel logiciel de caisse pour un restaurant${NBSP}?`,
        answer: `Regardez d’abord le service. Pour un service à table, il faut le plan de salle, les notes partagées et l’envoi en cuisine${NBSP}: chez SumUp, ils sont dans Caisse Plus (49${NBSP}€ HT par mois)${NBSP}; chez Lightspeed Restaurant, la caisse mobile et l’écran cuisine sont en supplément dès l’offre Basic (89${NBSP}€ par mois). Pour la vente à emporter, Innovorder affiche une offre Starter à partir de 79${NBSP}€ par mois (1 point de vente, hors matériel), et la borne et la commande en ligne dans l’offre Growth, à partir de 299${NBSP}€. Zelty, L’Addition et Popina ne publient pas leurs prix. Demandez dans tous les cas le certificat ou l’attestation de l’éditeur.`,
      },
      {
        question: `Existe-t-il un logiciel de restaurant gratuit${NBSP}?`,
        answer: `Oui, pour une partie du travail. SumUp propose un logiciel de caisse gratuit (les frais de paiement restent dus), et Yokitup Lite est gratuit pour les indépendants${NBSP}: inventaires, fiches techniques, allergènes et coûts de revient. D’autres s’essaient sans payer${NBSP}: 14 jours chez Skello et chez Koust. Pour l’hygiène, le modèle gratuit de cette page (relevé de températures et plan de nettoyage, en PDF et en Excel) suffit pour démarrer.`,
      },
      {
        question: `Mon logiciel de caisse doit-il être certifié${NBSP}?`,
        answer: `Si vous êtes assujetti à la TVA et que vous encaissez des particuliers avec un logiciel ou un système de caisse, oui${NBSP}: il doit garantir l’inaltérabilité, la sécurisation, la conservation et l’archivage des données (article 286 du CGI). Vous le prouvez par un certificat d’organisme accrédité ou par l’attestation individuelle de l’éditeur, que la loi de finances pour 2026 a rétablie (impots.gouv.fr, page modifiée le 14 octobre 2026). Le ministère de l’Économie cite une amende de 7${NBSP}500${NBSP}€ par unité concernée (article 1770 duodecies du CGI). Un logiciel développé en interne est concerné lui aussi.`,
      },
      {
        question: `Quel logiciel pour le planning et les heures du personnel${NBSP}?`,
        answer: `Combo (dès 68${NBSP}€ par mois et par établissement) et Skello (dès 59${NBSP}€ par mois) sont faits pour la restauration${NBSP}: planning, heures réellement faites, variables de paie, pointeuse en option chez Combo et dans les offres Badgeuse et Duo chez Skello. Vérifiez que le logiciel garde, jour par jour, les heures de début et de fin de chacun et le total de la semaine${NBSP}: c’est ce que demande le code du travail quand l’équipe ne suit pas un horaire collectif affiché (article D3171-8), avec un an de conservation (article D3171-16).`,
      },
      {
        question: `Quel logiciel pour les stocks, les fiches techniques et le coût matière${NBSP}?`,
        answer: `Koust (80 à 210${NBSP}€ par mois et par site) relie les fiches techniques, les inventaires et la caisse pour montrer l’écart entre stock théorique et stock réel. Yokitup a une offre Lite gratuite et une offre complète à 159${NBSP}€ par mois et par site, avec les commandes et les prévisions. Melba vend des modules à 49 ou 99${NBSP}€ HT par mois (recettes et ventes, stocks et commandes, traçabilité). Lightspeed inclut la gestion des stocks dans son offre Core (159${NBSP}€ par mois), et Inpulse est sur devis. Le point clé${NBSP}: les ventes de la caisse doivent arriver toutes seules dans le logiciel de stocks.`,
      },
      {
        question: `Quel logiciel de réservation, avec ou sans commission${NBSP}?`,
        answer: `Zenchef affiche «${NBSP}0${NBSP}€ de commission par couvert${NBSP}» et un abonnement de 129 à 249${NBSP}€ par mois, avec un engagement d’un an minimum. TheFork Manager ne publie pas d’abonnement${NBSP}: sa page parle d’une commission calculée sur le ticket moyen de chaque client apporté et de 400${NBSP}€ de frais de mise en service. Chez Lightspeed Restaurant, la réservation est une option en supplément. Comptez ce que vous coûtent vos couverts du mois avec chaque formule avant de choisir.`,
      },
      {
        question: `Quels relevés d’hygiène faut-il tenir dans un restaurant${NBSP}?`,
        answer: `Le ministère de l’Agriculture attend au moins un thermomètre sonde, une surveillance des températures des enceintes au minimum chaque jour (ou une alarme), un enregistrement continu pour les congélateurs de surgelés, un plan de nettoyage et de désinfection, et l’enregistrement de chaque écart avec l’action menée et le devenir des denrées (restauration commerciale, version de décembre 2022). Repères de température${NBSP}: + 3${NBSP}°C pour les préparations élaborées à l’avance, + 4${NBSP}°C pour les denrées très périssables, + 2${NBSP}°C pour les viandes hachées, − 18${NBSP}°C pour les surgelés. Le modèle gratuit de cette page suit ces points.`,
      },
      {
        question: `Comment afficher l’origine des viandes au restaurant${NBSP}?`,
        answer: `Le décret du 13 février 2025 a étendu aux viandes porcines, ovines et de volaille l’obligation qui valait déjà pour la viande bovine. Si l’animal est né, a été élevé et abattu dans le même pays, vous indiquez ce pays${NBSP}; sinon, «${NBSP}né${NBSP}: …, élevé${NBSP}: …, abattu${NBSP}: …${NBSP}» avec chaque pays (economie.gouv.fr, 18 février 2025). Une fiche technique bien tenue garde l’origine de chaque viande achetée, ce qui évite de la chercher au moment d’écrire la carte.`,
      },
      {
        question: `Comment réunir chaque matin les chiffres de la caisse, du planning et des achats${NBSP}?`,
        answer: `Avec un tableau de bord qui lit vos logiciels et range tout par établissement${NBSP}: chiffre d’affaires, couverts, ticket moyen, masse salariale et coût matière, comparés à la semaine précédente. Il se branche sur les logiciels que vous avez déjà, par export ou par leur API quand l’éditeur le permet, et ne change rien à la caisse. Un tableau de bord qui lit un ou deux logiciels coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois${NBSP}; tout est expliqué sur ma page «${NBSP}Tableau de bord sur mesure${NBSP}».`,
      },
      {
        question: `Peut-on reprendre les données de mon logiciel actuel${NBSP}?`,
        answer: `Si vos logiciels exportent vos ventes, vos articles, vos fiches techniques et vos fournisseurs en Excel ou en CSV, je les reprends dans le nouvel outil${NBSP}; c’est prévu dans le devis. Vérifiez cette possibilité d’export avant de signer avec un éditeur.`,
      },
    ],
  },
  relatedArticles: {
    title: 'À lire aussi',
    slugs: RESTAURANT_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: `Un doute sur les bons outils pour votre restaurant${NBSP}?`,
    description: `Décrivez-moi votre restaurant, votre équipe et vos logiciels actuels en quelques lignes. Je vous réponds sous 24${NBSP}h, et si les logiciels du marché vous suffisent, je vous le dis.`,
    button: 'Discuter de mon projet',
  },
}
