import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: the Apple Wallet and Google Wallet documentation, the Stripe France pricing page and the CNIL (see `DIGITAL_PASS_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const DIGITAL_PASS_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut créer un pass numérique avec QR code, à quel prix${NBSP}?`,
    description: `Pass touristique ou de commerçants avec QR code${NBSP}: Léo Guillaume (Dibodev) le crée sur mesure, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT. Premier avis gratuit.`,
    serviceName:
      'Création d’un pass numérique sur mesure avec QR code (pass touristique, de réduction, de fidélité ou d’adhérent), vendu en ligne et validé par les partenaires',
  },
  breadcrumbLabel: 'Pass numérique avec QR code',
  shareImage: {
    titleLines: ['Votre pass numérique', 'vendu en ligne, validé sur place'],
    highlight: 'vendu en ligne, validé sur place',
    subtitle: 'QR code personnel, accès partenaires, ventes et validations',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut créer un pass numérique avec QR code pour des commerçants ou un office de tourisme ? Léo Guillaume le crée sur mesure, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Créer ',
    titleHighlight1: 'votre pass numérique',
    titlePart2: ' avec QR code',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Je développe votre pass numérique sur mesure, que vous soyez un office de tourisme, une association de commerçants ou un porteur de projet${NBSP}: achat en ligne, QR code reçu par e-mail, validation par vos partenaires avec leur téléphone.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail, même si une solution du marché vous suffit. Un pass sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options.`,
    ctaText: 'Décrire notre pass',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Pas de commission Dibodev sur vos ventes',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Un pass complet, ou une pièce ajoutée à votre site',
    intro: `Tout dépend de ce qui existe déjà. Si vous partez de zéro, il faut la vente, le pass, l’accès des partenaires et l’administration. Si votre site vend déjà, il manque peut-être seulement le QR code et sa validation. Le premier avis est gratuit, puis vous recevez un devis par options. Voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites qui achète le pass, ce qu’il ouvre et combien de partenaires participent. Sous 48${NBSP}h, je vous dis par e-mail si une solution du marché suffit, ce qu’il faudrait construire sinon, et un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Pass numérique sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `La page de vente, le paiement, le QR code envoyé par e-mail, la validation par les partenaires et l’administration. Le prix dépend des règles du pass, des langues et des liens avec d’autres logiciels. Il est fixé dans le devis avant de commencer.`,
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Complément relié à votre site',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Votre site ou votre billetterie vend déjà. J’y ajoute ce qui manque${NBSP}: le QR code personnel, l’écran de validation des partenaires ou les statistiques, si l’outil en place permet de s’y relier. Payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Un partenaire ou une offre s’ajoute sans moi${NBSP}; une évolution plus importante est chiffrée à part. Le pass reste à vous, avec ou sans maintenance.`,
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Les frais de paiement ne sont pas compris${NBSP}: ils sont à votre charge, sur un compte à votre nom. Stripe affiche 1,5${NBSP}% + 0,25${NBSP}€ par paiement pour une carte standard de l’Espace économique européen, et davantage pour une carte premium, britannique ou internationale (page lue le 28${NBSP}décembre 2026).`,
      `Ce qui fait monter le prix${NBSP}: plusieurs sortes de pass, des règles différentes selon le partenaire, la validation sans réseau, l’ajout au portefeuille du téléphone, plusieurs langues, une billetterie à relier.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre pass est écrit dans le devis par options. Intervention à distance, partout en France.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
    ],
    ctaLabel: 'Décrire notre pass',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord notre cahier des charges',
  },
  included: {
    anchorId: 'fonctionnement',
    eyebrow: 'Ce que fait le pass',
    title: 'De l’achat en ligne au passage chez le partenaire',
    intro:
      'Le visiteur n’a pas d’application à installer, et le commerçant n’a pas de matériel à acheter. Tout s’ouvre dans le navigateur du téléphone.',
    items: [
      {
        title: 'L’achat en ligne',
        description: `Le client choisit son pass et paie par carte sur la page du prestataire de paiement. L’argent arrive sur votre compte, et le pass est créé dès que le paiement est reçu.`,
        link: { label: 'L’offre paiement en ligne', to: '/paiement-en-ligne-site-application' },
      },
      {
        title: 'Un QR code personnel, reçu par e-mail',
        description:
          'Chaque pass a son propre code. Le client l’ouvre depuis l’e-mail, le garde sur son téléphone et le retrouve s’il le perd. La liste des offres et des adresses est sur la même page.',
      },
      {
        title: 'La validation avec un simple téléphone',
        description: `Le partenaire ouvre sa page, vise le QR code avec l’appareil photo et voit la réponse${NBSP}: valable, déjà utilisé ou expiré. Si l’appareil photo ne marche pas, il saisit le numéro du pass.`,
      },
      {
        title: 'Vos partenaires et leurs offres',
        description:
          'Depuis l’administration, vous ajoutez un commerçant, sa réduction, ses horaires et ses conditions, puis vous lui donnez son accès. Il voit ses propres validations, pas celles des autres.',
      },
      {
        title: 'Les ventes, et ce qui revient à chacun',
        description: `Pass vendus, pass utilisés, validations par partenaire et par jour, montant dû à chacun selon vos règles. Le tout s’exporte pour votre comptabilité. Les virements aux partenaires, c’est vous qui les faites.`,
      },
      {
        title: 'Le code, les données et l’hébergement à votre nom',
        description:
          'Le code est rangé dans un dépôt à votre nom, l’hébergement est à votre nom, et la liste des clients et des validations s’exporte quand vous voulez. Vous pouvez changer de développeur, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Quand le sur-mesure se justifie, et quand il ne sert à rien',
    intro:
      'Un pass relie un vendeur, des clients et des partenaires. Plus vos règles sont particulières, plus un outil fait pour vous a du sens.',
    items: [
      {
        title: 'Un office de tourisme, une commune ou une station',
        description: `Un pass de un, deux ou sept jours, avec des visites comprises et des réductions chez les commerçants. Les visiteurs l’achètent avant de partir ou sur place, dans leur langue.`,
      },
      {
        title: 'Une association de commerçants',
        description:
          'Une carte de réduction ou de fidélité commune à toutes les boutiques, gratuite ou payante. Chaque commerçant valide avec son téléphone, et l’association voit ce qui marche.',
      },
      {
        title: 'Un club, un réseau ou une association',
        description:
          'Une carte d’adhérent qui prouve que la cotisation est à jour et ouvre des avantages chez vos partenaires. Elle s’arrête toute seule à la date de fin. Pour un usage quotidien, avec des notifications, une application mobile peut se discuter.',
        link: { label: 'L’offre application mobile', to: '/application-mobile-entreprise' },
      },
      {
        title: 'Un porteur de projet qui veut vendre un pass',
        description:
          'Commencez par une première version courte, avec une seule sorte de pass et quelques partenaires déjà d’accord. Les ventes diront quoi ajouter. C’est une prestation payée sur devis, jamais contre des parts, un pourcentage des ventes ou un paiement au résultat.',
        link: { label: 'L’offre création de SaaS et première version', to: '/creation-saas-mvp-developpeur-freelance' },
      },
      {
        title: 'Vous avez déjà un site ou une billetterie',
        description: `Le pass peut se vendre sur votre site, à vos couleurs, et reprendre les ventes de votre billetterie quand elle permet à un autre logiciel de lire ses ventes. Je le vérifie avant le devis.`,
      },
      {
        title: 'Le pass ouvre aussi des créneaux à réserver',
        description:
          'Une visite guidée ou une activité a un nombre de places limité. Il faut alors un calendrier en plus de la validation, et cela se prévoit dès le départ.',
        link: { label: 'Un exemple d’outil de réservation', to: '/outil-reservation-privatisation-salles' },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description: `Ces outils ne sont pas des pass, mais ils reposent sur les mêmes briques. Izidoor, une plateforme de réservation pour le sport et les loisirs sur laquelle j’ai travaillé, avec paiement en ligne et administration. Et Stockpme, un logiciel de gestion de stock avec des étiquettes QR.`,
        link: { label: 'Voir les projets réalisés', to: '/projets' },
      },
      {
        title: `Pas besoin de moi${NBSP}: une solution du marché fait l’affaire`,
        description: `Un seul type de pass, des règles simples, peu de partenaires, ou une saison pour tester l’idée${NBSP}: une solution toute faite suffit, et je vous le dis au premier avis. Avant de signer, demandez son prix par pass vendu, à qui appartiennent les données et comment les exporter.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence et l’intervention sur place`,
        description: `Je travaille uniquement à distance, sans astreinte. Je réponds sous 48${NBSP}h, par e-mail d’abord, par téléphone ensuite.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Six étapes, de votre idée au premier pass vendu',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me dites ce que le pass ouvre, à quel prix vous pensez le vendre et combien de partenaires sont partants. Je vous réponds par e-mail${NBSP}: solution du marché, complément ou pass sur mesure, avec un ordre de prix.`,
      },
      {
        label: 'Vos règles',
        title: 'Écrites noir sur blanc',
        description: `Durée du pass, point de départ (achat ou première visite), une ou plusieurs utilisations par partenaire, remboursement, part de chacun${NBSP}: vous validez la liste avant la première ligne de code.`,
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `La vente, le QR code et la validation d’abord. Les langues, le portefeuille du téléphone ou le lien avec la billetterie ensuite${NBSP}: vous choisissez, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'Une partie après l’autre',
        description:
          'Je vous montre chaque partie dès qu’elle marche. Les paiements sont essayés en mode test, sans argent réel, et on rejoue ensemble un pass expiré, déjà utilisé ou remboursé.',
      },
      {
        label: 'Essai avec quelques partenaires',
        title: 'En vrai, derrière le comptoir',
        description:
          'Deux ou trois commerçants valident de vrais pass pendant leur service. C’est là qu’on voit si le réseau passe et si l’écran se lit en plein soleil. Ce qui gêne est corrigé avant l’ouverture.',
      },
      {
        label: 'Ouverture',
        title: 'La vente démarre, avec un compte rendu',
        description: `Tous les partenaires reçoivent leur accès et une page d’explication. Vous recevez un compte rendu écrit${NBSP}: comment ajouter un partenaire, rembourser un pass, exporter les données, et où sont les sauvegardes.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut créer un pass numérique avec QR code pour des commerçants ou un office de tourisme, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, crée des pass numériques sur mesure, à distance, partout en France${NBSP}: vente en ligne, QR code personnel envoyé par e-mail, validation par les partenaires avec leur téléphone, administration et statistiques. Un pass sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des projets, un complément relié à un site ou à une billetterie qui existe déjà de 2${NBSP}500 à 7${NBSP}000${NBSP}€, et la maintenance de 100 à 300${NBSP}€ par mois si vous la voulez. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Solution du marché ou pass sur mesure${NBSP}: comment choisir${NBSP}?`,
        answer: `Une solution toute faite s’ouvre plus vite et coûte moins au départ. Elle suffit si vos règles entrent dans ses cases. Le sur-mesure se justifie quand vos règles sont particulières, quand le pass doit porter votre marque et vivre sur votre site, quand il faut le relier à une billetterie, ou quand les commissions pèsent. Faites le calcul${NBSP}: multipliez ce que la solution prend par pass par le nombre de pass attendus sur trois ans, ajoutez son abonnement, et comparez avec le devis et la maintenance. Si la solution du marché gagne, je vous le dis au premier avis.`,
      },
      {
        question: `Comment éviter qu’un même QR code serve à plusieurs amis${NBSP}?`,
        answer: `Une capture d’écran se partage en deux secondes, donc le code seul ne suffit pas. Le contrôle se fait au moment de la validation${NBSP}: le pass est marqué comme utilisé chez ce partenaire, et une deuxième présentation s’affiche en rouge, avec l’heure de la première. Pour qu’une capture ne serve pas chez un autre partenaire, on ajoute le prénom du titulaire à l’écran, ou un code qui change toutes les 30 à 60 secondes, ce que Google Wallet sait aussi faire (documentation lue le 28${NBSP}décembre 2026). Chaque validation est gardée dans un journal${NBSP}: date, heure, partenaire. Aucun système n’empêche toute fraude, mais celle-ci se voit.`,
      },
      {
        question: `Et si le réseau passe mal chez un partenaire${NBSP}?`,
        answer: `Il faut le prévoir dès le devis. La page du partenaire peut rester utilisable sans connexion${NBSP}: elle vérifie que le code est authentique et encore dans ses dates, note la validation, puis l’envoie quand le réseau revient. Il y a une limite${NBSP}: sans réseau, le téléphone ne sait pas si le pass vient d’être utilisé ailleurs. Pour une réduction de quelques euros, c’est acceptable. Pour une entrée chère, mieux vaut exiger une connexion. Vous choisissez partenaire par partenaire.`,
      },
      {
        question: `Peut-on ajouter le pass à Cartes d’Apple et à Google Wallet${NBSP}?`,
        answer: `Oui, en option${NBSP}: le pass reçu par e-mail fonctionne déjà sans cela. Chez Apple, il faut un compte développeur à votre nom${NBSP}: 99 dollars américains par an, avec une exemption à demander, sous conditions, pour les organismes à but non lucratif et les entités publiques. Chez Google, il faut un compte à votre nom, puis l’accord de Google avant la mise en ligne, sans délai annoncé${NBSP}; les pages que j’ai lues n’indiquent pas de tarif. Les deux proposent des cartes de fidélité, des billets et des offres (pages lues le 28${NBSP}décembre 2026).`,
      },
      {
        question: `Combien reste-t-il sur un pass vendu 30${NBSP}€${NBSP}?`,
        answer: `Avec Stripe, et les tarifs lus le 28${NBSP}décembre 2026, les frais sont de 0,70${NBSP}€ pour une carte standard de l’Espace économique européen, d’environ 1,09${NBSP}€ pour une carte premium, de 1${NBSP}€ pour une carte britannique et d’environ 1,20${NBSP}€ pour une carte internationale, hors conversion de devise. Je ne prends rien sur vos ventes. Il reste à déduire la part de vos partenaires, que l’administration calcule selon vos règles. Faites valider par votre comptable la façon d’encaisser pour eux, de leur reverser leur part et de compter la TVA${NBSP}: cela dépend de votre structure et de vos contrats.`,
      },
      {
        question: `Quelles données personnelles faut-il demander${NBSP}?`,
        answer: `Le moins possible. Le RGPD demande de se limiter aux données nécessaires, c’est le principe de minimisation rappelé par la CNIL (page lue le 28${NBSP}décembre 2026). Pour un pass, une adresse e-mail et un prénom suffisent souvent, et la carte bancaire reste chez le prestataire de paiement. Le partenaire voit si le pass est valable, pas les coordonnées du client. On fixe ensemble une durée de conservation, et les statistiques peuvent être gardées sans les noms. La lettre d’information a sa propre case, jamais cochée d’avance.`,
      },
      {
        question: `Le pass peut-il exister en plusieurs langues, et faut-il une application mobile${NBSP}?`,
        answer: `Les langues, oui${NBSP}: la page de vente, l’e-mail et le pass s’affichent dans la langue du visiteur, et l’écran du partenaire reste dans sa langue. Comptez les traductions dans votre budget de temps, car chaque offre de partenaire est à traduire aussi. Une application mobile n’est pas nécessaire pour démarrer${NBSP}: un visiteur de passage installe rarement une application pour deux jours. Elle devient utile pour un public d’habitués, avec des notifications ou un usage quotidien.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Réservation en ligne, logiciel du marché ou sur mesure, site d’un commerce, application mobile${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre pass',
    description: `Ce qu’il ouvre, qui l’achète, et combien de partenaires participent. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire notre pass',
  },
  mobileContactBar: {
    text: `Un pass avec QR code à créer${NBSP}?`,
    buttonLabel: 'Décrire notre pass',
  },
}
