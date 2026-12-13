import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  FOREIGN_GUEST_POLICE_FORM_SOURCE,
  FURNISHED_TOURIST_RENTAL_DECLARATION_SOURCE,
  GUEST_ROOMS_RULES_SOURCE,
  HOTEL_PRICE_DISPLAY_SOURCE,
  LODGING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  LODGING_PAGE_PROJECT_SLUG,
  LODGING_PAGE_RELATED_ARTICLE_SLUGS,
  LODGING_PAGE_SCREENSHOT_URL,
  LODGING_PAGE_UPDATED_AT,
  TOURIST_TAX_SOURCE,
} from '~/core/constants/tools/lodgingSoftware/pageShared'
import { E_INVOICING_SOURCE } from '~/core/constants/tools/officialSources'
import { NBSP } from '~/core/constants/typography'

/** French content of the holiday rental, guest room and small hotel software page. */
export const LODGING_PAGE_CONTENT_FR: DibodevSoftwareToolPageContent = {
  meta: {
    title: `Logiciel gîte, chambres d’hôtes, petit hôtel${NBSP}: prix 2026`,
    description: `Smoobu, Elloha, Lodgify, Beds24${NBSP}: prix 2026 des logiciels pour gîtes, chambres d’hôtes et petits hôtels, et test gratuit en 6 questions.`,
    inLanguage: 'fr-FR',
    schemaAbout:
      'Logiciel de gestion pour gîtes, chambres d’hôtes et petits hôtels (channel manager, réservation en direct, ménage, taxe de séjour, factures)',
  },
  breadcrumbLabel: 'Logiciel gîte et hôtel',
  shareImage: {
    titleLines: ['Quel logiciel pour', `vos gîtes ou votre hôtel${NBSP}?`],
    highlight: 'gîtes',
    subtitle: 'Six questions et les prix 2026 des logiciels pour gîtes, chambres d’hôtes et petits hôtels',
    badge: 'Test gratuit, en 2 minutes',
    icon: 'tent',
    alt: `Quel logiciel pour vos gîtes, vos chambres d’hôtes ou votre petit hôtel${NBSP}? Test gratuit en 6 questions et prix 2026 des channel managers et des logiciels hôteliers, sur dibodev.fr`,
  },
  hero: {
    titleBefore: 'Quel logiciel pour vos ',
    titleHighlight: 'gîtes, vos chambres d’hôtes ou votre petit hôtel',
    titleAfter: `${NBSP}?`,
    description:
      'Six questions sur vos logements, vos plateformes et ce qui vous prend du temps. Airbnb, Booking.com, Gîtes de France ou réservation en direct, le test vous dit quels logiciels choisir pour les calendriers, le ménage et les arrivées, la taxe de séjour et les factures, et combien prévoir.',
    reassurances: ['2 minutes', 'Sans inscription ni e-mail', 'Résultat immédiat'],
    authorIntro: 'Test conçu par',
    authorBio: `développeur d’applications métier près de Rennes. En alternance chez Izidoor de 2023 à 2025, j’ai développé la plateforme de réservation d’une trentaine de structures de sport et de loisirs${NBSP}; je suis aujourd’hui actionnaire d’Izidoor.`,
    updatedAt: LODGING_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'logiciels',
    eyebrow: 'Prix publics 2026',
    title: 'Comparatif des logiciels pour gîtes et hôtels, et leurs prix',
    intro: `Les tarifs affichés par les éditeurs sur leur propre site, pour les logiciels qu’un gîte, une maison d’hôtes ou un petit hôtel utilise le plus souvent${NBSP}: un channel manager, qui tient le même calendrier sur toutes les plateformes, avec un moteur de réservation en direct, ou un logiciel hôtelier complet. La plupart comptent par logement ou par chambre${NBSP}: faites le calcul avec votre nombre.`,
    productColumnLabel: 'Logiciel',
    coverageColumnLabel: 'Ce qu’il gère',
    priceColumnLabel: 'Prix public',
    products: [
      {
        name: 'Elloha',
        coverage: `Planning unique, moteur de réservation directe, plus de 60 plateformes d’hébergement, Google sans commission, exports et iCal, application mobile (Connect)${NBSP}; en plus un site internet, plusieurs utilisateurs, paiements et garanties, fichier client, e-mails avant et après le séjour (Magic)`,
        price: `49 ou 59${NBSP}€ par mois`,
        priceCondition: `Connect 49${NBSP}€, Magic 59${NBSP}€${NBSP}; 12${NBSP}% de moins à l’année${NBSP}; HT ou TTC et nombre de logements couverts non précisés${NBSP}; sans engagement${NBSP}; 21 jours d’essai sans carte bancaire`,
      },
      {
        name: 'Smoobu',
        coverage: `Channel manager, synchronisation des prix, moteur et site de réservation, messages aux voyageurs, enregistrement en ligne, guide du voyageur, statistiques, applications mobiles${NBSP}; facturation en ligne et deux comptes dans Teams Pro+`,
        price: `29 à 55${NBSP}€ par mois`,
        priceCondition: `Pour un logement${NBSP}: Flex 29${NBSP}€ plus 0,9${NBSP}% de commission, Prépayé 35${NBSP}€ (31,50${NBSP}€ avec la remise affichée), Teams Pro+ 55${NBSP}€ (49,50${NBSP}€)${NBSP}; 9,60${NBSP}€ par mois par logement en plus${NBSP}; TVA ajoutée au paiement${NBSP}; préavis de 30 jours${NBSP}; 14 jours d’essai`,
      },
      {
        name: 'Lodgify',
        coverage: `Calendrier unifié avec Airbnb, Abritel et Booking.com, boîte de réception commune${NBSP}; site et widget de réservation, paiements sécurisés, messages automatiques, tarification dynamique selon la formule${NBSP}; gestion des tâches, enregistrement des invités et factures clients en Ultimate`,
        price: `Dès 12${NBSP}€ par mois`,
        priceCondition: `Quatre formules, prix selon le nombre de logements et les fonctions${NBSP}; aucune commission sur les réservations, 1${NBSP}% de frais sur les paiements en ligne${NBSP}; HT ou TTC non précisé${NBSP}; 7 jours d’essai sans carte bancaire`,
      },
      {
        name: 'Beds24',
        coverage: `Logiciel de gestion, moteur et site de réservation, messages automatiques, boîte de réception commune pour Airbnb et Booking.com, paiements, plusieurs établissements, application mobile${NBSP}; channel manager compté par plateforme reliée`,
        price: `14,90${NBSP}€ par mois + 3${NBSP}€ par chambre`,
        priceCondition: `Lien vers chaque plateforme 0,65${NBSP}€ par mois, utilisateur en plus 2,30${NBSP}€ par mois${NBSP}; sans contrat, sans durée minimum, sans frais de mise en place ni commission${NBSP}; TVA non précisée sur les prix${NBSP}; essai gratuit (durée non affichée)`,
      },
      {
        name: 'Eviivo',
        coverage: `Calendrier des réservations et logiciel de gestion, moteur de réservation ou site web, channel manager, application mobile${NBSP}; en option${NBSP}: paiements, messages aux clients, promotions et tarification dynamique, rapports, tableau de bord du ménage, livret d’accueil en ligne`,
        price: `Dès 40${NBSP}€ HT par mois`,
        priceCondition: `Une propriété dès 40${NBSP}€ HT, plusieurs propriétés dès 110${NBSP}€ HT${NBSP}; options de 1 ou 2${NBSP}€ par chambre${NBSP}; 0,50${NBSP}€ par réservation confirmée avec les options de messages ou de paiement${NBSP}; aucune durée minimum affichée`,
      },
      {
        name: 'Thaïs PMS (hôtel)',
        coverage: `Planning des chambres et réservations, facturation et caisse certifiée NF525, ménage, relation client, statistiques, données hébergées en France${NBSP}; moteur de réservation, channel manager, restaurant et espace client en modules`,
        price: `65${NBSP}€ HT par mois pour 10 chambres`,
        priceCondition: `Exemple de l’éditeur pour un 2 étoiles, 200${NBSP}€ HT pour 30 chambres${NBSP}; moteur de réservation 35${NBSP}€, channel manager 30 à 90${NBSP}€ par mois${NBSP}; mise en place 200 à 1${NBSP}000${NBSP}€ une fois${NBSP}; sans engagement ni commission`,
      },
      {
        name: 'Amenitiz, Mews, Misterbooking',
        coverage: `Logiciel hôtelier avec moteur de réservation et channel manager${NBSP}; chez Amenitiz, taxe de séjour de la commune appliquée aux réservations et caisse certifiée NF525${NBSP}; chez Misterbooking, export comptable et pré-enregistrement en ligne`,
        price: 'Sur devis',
        priceCondition: 'Tarif d’abonnement non publié sur la page de l’éditeur (prix selon le nombre de chambres)',
      },
    ],
    calloutEmphasizedIntro: `Avant de signer${NBSP}:`,
    calloutText:
      'faites passer une vraie semaine au logiciel. Une réservation Airbnb et une réservation Booking.com qui bloquent aussitôt les mêmes dates partout, une réservation en direct avec son acompte, le planning du ménage entre deux séjours, la taxe de séjour comptée pour chaque séjour, et la facture envoyée au client, sans rien recopier.',
    calloutFootnote: 'Tarifs relevés le 13 décembre 2026 sur les pages tarifs des éditeurs. Liste non exhaustive.',
  },
  rules: {
    anchorId: 'reglementation',
    eyebrow: 'Le point en 2026',
    title: `Déclaration, taxe de séjour, fiche de police${NBSP}: les règles de 2026`,
    intro: `Déclaration en mairie, numéro d’enregistrement, taxe de séjour, fiche de police, affichage des prix, facture électronique${NBSP}: pour un gîte, des chambres d’hôtes ou un hôtel, les règles passent par vos annonces, vos réservations et vos factures. Un bon logiciel les tient pour vous.`,
    facts: [
      {
        contextLabel: 'Meublé de tourisme',
        title: 'Un meublé déclaré en mairie, son numéro dans chaque annonce',
        text: `Pour une résidence secondaire louée en meublé de tourisme, comme un gîte, vous faites une déclaration en mairie${NBSP}: déclaration simple (cerfa n°14004) ou déclaration avec enregistrement, selon la commune. Avec l’enregistrement, vous recevez un numéro de 13 caractères, à écrire dans chaque annonce, plateformes comprises. Sans déclaration, l’amende peut aller jusqu’à 450${NBSP}€ (déclaration simple) ou 5${NBSP}000${NBSP}€ (enregistrement). Un même client ne peut pas louer plus de 90 jours consécutifs par année civile.`,
        sourceName: FURNISHED_TOURIST_RENTAL_DECLARATION_SOURCE.name,
        sourceUrl: FURNISHED_TOURIST_RENTAL_DECLARATION_SOURCE.url,
      },
      {
        contextLabel: 'Chambres d’hôtes',
        title: '5 chambres et 15 clients au plus',
        text: `Une chambre d’hôtes est limitée à 5 chambres et 15 clients en même temps${NBSP}; au-delà, vous ne pouvez plus utiliser ce nom. Avant de commencer, vous la déclarez en mairie (cerfa n°13566), sous peine d’une contravention de 450${NBSP}€. Le prix de chaque prestation est affiché à l’extérieur près de l’entrée, au lieu d’accueil et dans chaque chambre, avec le tarif de la taxe de séjour au lieu d’accueil.`,
        sourceName: GUEST_ROOMS_RULES_SOURCE.name,
        sourceUrl: GUEST_ROOMS_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Taxe de séjour',
        title: 'Un tarif par personne et par nuit, fixé par la commune',
        text: `La commune ou l’intercommunalité décide d’appliquer la taxe de séjour, au réel ou au forfait. Au réel, vous multipliez le tarif de votre catégorie par le nombre de nuits et de personnes assujetties. Barème 2026${NBSP}: de 0,20 à 0,80${NBSP}€ pour une chambre d’hôtes ou un hôtel 1 étoile, de 0,50 à 1,70${NBSP}€ pour un 3 étoiles${NBSP}; pour un hébergement non classé, 1 à 5${NBSP}% du coût de la nuitée par personne. En Île-de-France, une taxe additionnelle de 200${NBSP}% s’ajoute.`,
        sourceName: TOURIST_TAX_SOURCE.name,
        sourceUrl: TOURIST_TAX_SOURCE.url,
      },
      {
        contextLabel: 'Clients étrangers',
        title: 'Une fiche de police pour chaque client étranger',
        text: `Toute personne qui loue un hébergement touristique, à titre professionnel ou non, fait remplir et signer à l’arrivée une fiche individuelle de police par chaque client de nationalité étrangère, ressortissants de l’Union européenne compris. Un enfant de moins de 15 ans peut figurer sur la fiche d’un adulte qui l’accompagne. Vous gardez les fiches 6 mois, et ne les remettez qu’à la police ou à la gendarmerie, si elles les demandent.`,
        sourceName: FOREIGN_GUEST_POLICE_FORM_SOURCE.name,
        sourceUrl: FOREIGN_GUEST_POLICE_FORM_SOURCE.url,
      },
      {
        contextLabel: 'Hôtels',
        title: 'Les prix affichés et une note remise au paiement',
        text: `À la réception et à l’extérieur de l’hôtel, vous affichez le prix de la nuitée en chambre double, le petit-déjeuner servi ou non, la connexion internet accessible ou non depuis la chambre, et s’ils sont compris dans le prix. Au moment de payer, vous remettez au client une note (arrêté du 8 juin 1967). Aucun pourcentage légal ne fixe le montant des arrhes.`,
        sourceName: HOTEL_PRICE_DISPLAY_SOURCE.name,
        sourceUrl: HOTEL_PRICE_DISPLAY_SOURCE.url,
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
    calloutText: `les plateformes, ni votre channel manager, ni votre comptabilité. L’outil lit vos réservations (par iCal, par export ou par l’API, quand l’éditeur le permet) et les réunit${NBSP}; il ne déclare rien à votre place et ne reverse pas la taxe de séjour.`,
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
            text: `Dès 12${NBSP}€ par mois, puis selon le nombre de logements ou de chambres et l’offre`,
          },
          { state: 'partial', text: `Votre abonnement, plus 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois` },
          {
            state: 'partial',
            text: `5${NBSP}000 à 15${NBSP}000${NBSP}€ une seule fois, plus 100 à 300${NBSP}€ par mois de maintenance`,
          },
        ],
      },
      {
        label: 'Calendriers Airbnb, Booking.com et réservation en direct',
        cells: [
          { state: 'yes', text: 'Le channel manager les tient à jour' },
          { state: 'yes', text: 'Restent dans votre channel manager' },
          { state: 'partial', text: 'Le channel manager reste celui d’un éditeur, l’outil s’y relie' },
        ],
      },
      {
        label: `Une vue d’ensemble${NBSP}: remplissage, ménage, taxe de séjour, chiffre de chaque logement`,
        cells: [
          { state: 'partial', text: 'Selon l’offre, souvent à recopier dans un tableur' },
          { state: 'yes', text: 'Le complément réunit ce qui manque à votre logiciel' },
          { state: 'yes', text: 'Un seul outil, logement par logement' },
        ],
      },
      {
        label: `Vos règles${NBSP}: plusieurs sites, prestataire de ménage, propriétaires à qui rendre des comptes`,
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
          { state: 'partial', text: 'Réparties entre votre logiciel et le complément' },
          { state: 'yes', text: 'À vous, code compris' },
        ],
      },
    ],
    rowsShownOnSmallScreens: LODGING_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: LODGING_PAGE_PROJECT_SLUG,
    screenshotUrl: LODGING_PAGE_SCREENSHOT_URL,
    showBrowserFrame: false,
    eyebrow: 'Déjà réalisé',
    title: 'Une plateforme de réservation, déjà en production',
    description: `En alternance chez Izidoor, de janvier 2023 à juillet 2025, j’ai développé comme ingénieur full-stack la plateforme de réservation d’une trentaine de structures de sport et de loisirs. Leurs clients réservent et paient dans un module intégré au site de chaque structure${NBSP}; l’équipe gère réservations, plannings, paiements et caisse dans le back-office. Ce n’est pas un logiciel de gîte. Mais des disponibilités calculées sans double réservation, des acomptes et un planning partagé par l’équipe, c’est le cœur d’un hébergement, et Izidoor le fait déjà, pour plusieurs milliers de réservations chaque saison.`,
    highlights: [
      'Disponibilités calculées par un moteur multicritère',
      'Planning partagé et tarification dynamique',
      'Acomptes et remboursements par Stripe, caisse dans le back-office',
    ],
    linkLabel: 'Voir le projet Izidoor',
    imageAlt: `Planning Izidoor sur ordinateur et sur téléphone${NBSP}: réservations par jour`,
    browserBarCaption: 'Izidoor · planning des réservations',
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Logiciel de gîte ou d’hôtel${NBSP}: vos questions`,
    questions: [
      {
        question: `Combien coûte un logiciel pour gîte ou chambres d’hôtes${NBSP}?`,
        answer: `De 12 à quelques dizaines d’euros par mois pour un logement, puis selon le nombre de logements ou de chambres. Lodgify démarre à 12${NBSP}€ par mois, Beds24 à 14,90${NBSP}€ par mois plus 3${NBSP}€ par chambre, Smoobu à 29${NBSP}€ par mois pour un logement (9,60${NBSP}€ par logement en plus), Eviivo à 40${NBSP}€ HT par mois et Elloha à 49 ou 59${NBSP}€ par mois (tarifs relevés le 13 décembre 2026, HT ou TTC souvent non précisé). Un complément sur mesure coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois, un outil complet de 5${NBSP}000 à 15${NBSP}000${NBSP}€, puis 100 à 300${NBSP}€ par mois de maintenance.`,
      },
      {
        question: `Qu’est-ce qu’un channel manager${NBSP}?`,
        answer: `C’est le logiciel qui tient le même calendrier et les mêmes prix sur toutes les plateformes où vous louez${NBSP}: une réservation prise sur Booking.com ferme aussitôt les dates sur Airbnb et sur votre site. Elloha annonce plus de 60 plateformes d’hébergement reliées, Beds24 compte 0,65${NBSP}€ par mois pour chaque plateforme reliée, Smoobu, Lodgify et Eviivo l’incluent dans leurs offres. La plupart y ajoutent un moteur de réservation pour louer en direct, sans commission de plateforme.`,
      },
      {
        question: `Comment synchroniser les calendriers Airbnb et Booking.com${NBSP}?`,
        answer: `Deux façons. Un lien iCal recopie les dates bloquées d’un calendrier à l’autre. Un channel manager se relie aux plateformes et tient à jour les disponibilités, et chez Smoobu les prix aussi${NBSP}: Lodgify inclut le calendrier unifié avec Airbnb, Abritel et Booking.com dès sa formule Basic, Elloha propose les deux, plateformes reliées et iCal. Dès que vous louez sur deux plateformes, c’est ce qui évite la double réservation.`,
      },
      {
        question: `Existe-t-il un logiciel gratuit pour gîte${NBSP}?`,
        answer: `Parmi les éditeurs relevés sur cette page, aucun n’est gratuit, mais tous s’essaient sans payer${NBSP}: 21 jours chez Elloha, 14 jours chez Smoobu, 7 jours chez Lodgify, et un essai gratuit chez Beds24, sans carte bancaire. Pour un seul logement loué sur une seule plateforme, le calendrier de la plateforme et un tableur suffisent pour démarrer. Le plus petit budget relevé est celui de Beds24${NBSP}: 14,90${NBSP}€ par mois plus 3${NBSP}€ par chambre.`,
      },
      {
        question: `Quel logiciel pour un petit hôtel${NBSP}?`,
        answer: `Il faut un logiciel hôtelier (PMS), avec le planning des chambres, la facturation et la caisse. Thaïs PMS affiche 65${NBSP}€ HT par mois pour un hôtel 2 étoiles de 10 chambres, avec une caisse certifiée NF525, et des modules pour le moteur de réservation (35${NBSP}€ par mois) et le channel manager (30 à 90${NBSP}€ par mois). Eviivo démarre à 40${NBSP}€ HT par mois, Beds24 compte 3${NBSP}€ par chambre. Amenitiz, Mews et Misterbooking sont sur devis.`,
      },
      {
        question: `Comment calculer la taxe de séjour${NBSP}?`,
        answer: `Au réel, vous multipliez le tarif voté par la commune pour votre catégorie par le nombre de nuits et de personnes assujetties. En 2026, le tarif va de 0,20 à 0,80${NBSP}€ pour une chambre d’hôtes, et de 1 à 5${NBSP}% du coût de la nuitée par personne pour un hébergement non classé. Quand une plateforme encaisse le loyer, c’est elle qui collecte et reverse la taxe de séjour au réel${NBSP}; sinon, vous la collectez et la reversez à la commune (service-public.gouv.fr). Amenitiz annonce appliquer tout seul le tarif de votre commune à chaque réservation.`,
      },
      {
        question: `Faut-il déclarer son gîte ou ses chambres d’hôtes en mairie${NBSP}?`,
        answer: `Oui. Pour une résidence secondaire louée en meublé de tourisme, c’est une déclaration simple (cerfa n°14004) ou une déclaration avec enregistrement, selon la commune, et le numéro d’enregistrement doit figurer dans chaque annonce. Pour des chambres d’hôtes, c’est le cerfa n°13566, avant de commencer. L’amende va jusqu’à 450${NBSP}€, ou 5${NBSP}000${NBSP}€ sans déclaration avec enregistrement.`,
      },
      {
        question: `Faut-il une fiche de police pour les clients étrangers${NBSP}?`,
        answer: `Oui, pour tout hébergement touristique, gîte et chambre d’hôtes compris, et pour chaque client de nationalité étrangère, Européens compris. Le client la remplit et la signe à son arrivée, vous la gardez 6 mois, et vous ne la remettez qu’à la police ou à la gendarmerie, sur leur demande. Un logiciel avec enregistrement en ligne, comme Smoobu ou Lodgify Ultimate, peut recueillir ces informations avant l’arrivée${NBSP}: vérifiez qu’il produit bien la fiche.`,
      },
      {
        question: `Mon logiciel peut-il se relier à Gîtes de France${NBSP}?`,
        answer: `Aucune des pages tarifs relevées ne le dit. Si une partie de vos réservations passe par Gîtes de France, demandez à l’éditeur, avant de signer, si ces réservations arrivent dans son calendrier ou s’il faut les reporter à la main, et posez la même question à votre relais départemental.`,
      },
      {
        question: `Puis-je garder mon logiciel et ajouter ce qui lui manque${NBSP}?`,
        answer: `Oui, c’est souvent le meilleur choix. Votre channel manager garde les calendriers et les réservations, et un petit outil branché dessus (par son API, quand l’éditeur l’ouvre, ou par ses exports) règle le reste${NBSP}: planning du ménage envoyé à votre prestataire, taxe de séjour prête à déclarer, relevés pour les propriétaires. Comptez de 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois.`,
      },
      {
        question: `Peut-on reprendre les données de mon logiciel actuel${NBSP}?`,
        answer: `Si votre logiciel exporte vos réservations, vos clients et vos tarifs en Excel ou en CSV, je les reprends dans le nouvel outil${NBSP}; c’est prévu dans le devis. Vérifiez cette possibilité d’export avant de signer avec un éditeur.`,
      },
    ],
  },
  relatedArticles: {
    title: 'À lire aussi',
    slugs: LODGING_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: `Un doute sur le bon logiciel pour vos hébergements${NBSP}?`,
    description: `Décrivez-moi vos logements, vos plateformes et votre logiciel actuel en quelques lignes. Je vous réponds sous 24${NBSP}h, et si un logiciel du marché vous suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
  },
}
