import type { DibodevPricingPageContent } from '~/core/types/DibodevPricingPage'
import { NBSP } from '~/core/constants/typography'

// Every amount is copied from the page that publishes it (see `PRICING_PAGE_LINE_SOURCES`), read again on 29 December 2026.
// The barometer medians are the ones written in `public/llms.txt`.
export const PRICING_PAGE_FR: DibodevPricingPageContent = {
  numberLocale: 'fr-FR',
  meta: {
    title: `Tarifs 2027 d’un développeur freelance${NBSP}: site, logiciel, IA`,
    description: `Tous les prix HT de Léo Guillaume (Dibodev) au 29 décembre 2026${NBSP}: de 90${NBSP}€ pour une adresse Gmail à 15${NBSP}000${NBSP}€ pour une application métier. Devis gratuit.`,
    serviceName: 'Création de sites, de logiciels et d’automatisations IA, mises à jour et reprises de projets',
  },
  breadcrumbLabel: 'Tarifs',
  shareImage: {
    titleLines: ['Tarifs 2027', 'sites, logiciels, IA'],
    highlight: 'Tarifs 2027',
    subtitle: 'Des prix au forfait, annoncés avant de commencer',
    badge: 'Devis gratuit',
    alt: `Tarifs 2027 de Léo Guillaume, développeur freelance${NBSP}: sites, logiciels, IA et interventions, au forfait`,
  },
  hero: {
    titlePart1: `Tarifs 2027 d’un développeur freelance${NBSP}: `,
    titleHighlight1: 'sites, logiciels, IA',
    titlePart2: ', interventions',
    description: `Je suis Léo Guillaume, développeur freelance à Saint-Erblon, près de Rennes${NBSP}: je travaille à distance partout en France, au forfait, et le prix est annoncé avant de commencer. Les prix de Dibodev vont de 90${NBSP}€, prix de départ pour régler une adresse professionnelle dans Gmail, à 15${NBSP}000${NBSP}€, haut de la fourchette d’une application métier sur mesure. Chez Dibodev, le premier échange et le devis sont gratuits, et les prix sont hors taxes (HT)${NBSP}: la TVA de 20${NBSP}% s’ajoute.`,
    ctaText: 'Demander un devis gratuit',
    secondaryCtaText: 'Voir tous les prix',
    reassurances: [
      'Prix annoncé avant de commencer',
      'Premier échange et devis gratuits',
      'À distance, partout en France',
    ],
  },
  prices: {
    eyebrow: 'Tous les prix',
    title: 'Les prix de Dibodev, famille par famille',
    intro:
      'Cette page réunit les prix déjà affichés sur les pages de ce site. Chaque ligne renvoie à la page qui détaille l’offre.',
    updatedOnTemplate: 'Prix vérifiés le {date}.',
    nameColumnLabel: 'Prestation',
    coverageColumnLabel: 'Ce que le prix couvre',
    priceColumnLabel: 'Prix',
    families: [
      {
        anchorId: 'website-work',
        title: 'Interventions sur un site existant',
        intro: `Chez Dibodev, une mise à jour de PHP, de WordPress ou de Joomla coûte 190${NBSP}€ pour un site simple et 390${NBSP}€ pour un site plus chargé, tout comme l’accélération d’un site lent. Le diagnostic est gratuit, sous 24${NBSP}h.`,
        lines: [
          {
            id: 'phpShowcaseWebsite',
            name: 'Mise à jour de PHP et de WordPress, site vitrine',
            coverage:
              'Sauvegarde hors du serveur, test sur une copie, changement de version de PHP chez l’hébergeur, mise à jour de WordPress, du thème et des extensions, compte rendu écrit.',
            price: `190${NBSP}€ HT (228${NBSP}€ TTC)`,
            priceCondition: 'Prix fixe, après un diagnostic gratuit.',
            linkLabel: 'L’offre mise à jour PHP',
          },
          {
            id: 'phpOnlineShop',
            name: 'Mise à jour de PHP, boutique ou site chargé',
            coverage:
              'Le forfait site vitrine, plus les extensions nombreuses, les modules de paiement et de livraison, et le test d’une commande et des formulaires.',
            price: `390${NBSP}€ HT (468${NBSP}€ TTC)`,
            priceCondition: 'Prix fixe, après un diagnostic gratuit.',
            linkLabel: 'L’offre mise à jour PHP',
          },
          {
            id: 'phpBusinessSoftware',
            name: 'Mise à jour de PHP, logiciel métier ou intranet',
            coverage:
              'Audit du code et des dépendances, montée de version de PHP et du framework, tests sur une copie, mise en production accompagnée.',
            price: `Dès 690${NBSP}€ HT`,
            priceCondition: 'Sur devis, après un échange.',
            linkLabel: 'L’offre mise à jour PHP',
          },
          {
            id: 'joomlaSimpleUpgrade',
            name: 'Passage à Joomla 6, montée de version simple',
            coverage: `Un site Joomla 4 ou 5 dont le modèle et les extensions suivent Joomla 6${NBSP}: sauvegarde, test sur une copie, PHP 8.3 puis Joomla 6, pages et formulaires vérifiés, compte rendu écrit.`,
            price: `190${NBSP}€ HT (228${NBSP}€ TTC)`,
            priceCondition: 'Prix fixe, après un diagnostic gratuit.',
            linkLabel: 'L’offre Joomla',
          },
          {
            id: 'joomlaCustomUpgrade',
            name: 'Passage à Joomla 6, modèle ou extensions à reprendre',
            coverage:
              'Le forfait de base, plus l’adaptation d’un modèle fait sur mesure, le remplacement des extensions qui bloquent ou la remise en ordre après une faille connue.',
            price: `390${NBSP}€ HT (468${NBSP}€ TTC)`,
            priceCondition: `Joomla 3${NBSP}: prix annoncé après le diagnostic gratuit.`,
            linkLabel: 'L’offre Joomla',
          },
          {
            id: 'speedUpShowcaseWebsite',
            name: 'Accélération d’un site lent, site vitrine',
            coverage:
              'Mesure sur téléphone avant et après avec PageSpeed Insights, images compressées, cache, extensions lourdes retirées ou remplacées, copie du site avant tout, compte rendu écrit.',
            price: `190${NBSP}€ HT (228${NBSP}€ TTC)`,
            priceCondition:
              'Prix fixe, après un diagnostic gratuit. La mise à jour de PHP, si elle est nécessaire, a son propre prix.',
            linkLabel: 'L’offre accélération',
          },
          {
            id: 'speedUpOnlineShop',
            name: 'Accélération d’un site lent, boutique ou site chargé',
            coverage: `Le forfait site vitrine, plus les extensions nombreuses et le test d’une commande${NBSP}: le panier et le paiement fonctionnent toujours avec le cache.`,
            price: `390${NBSP}€ HT (468${NBSP}€ TTC)`,
            priceCondition:
              'Prix fixe, après un diagnostic gratuit. La mise à jour de PHP, si elle est nécessaire, a son propre prix.',
            linkLabel: 'L’offre accélération',
          },
          {
            id: 'gmailForwarding',
            name: 'Adresse professionnelle dans Gmail, avec un transfert',
            coverage: `Le Gmail reste gratuit${NBSP}: transfert créé chez l’hébergeur, essais d’envoi et de réception, contrôle des lignes SPF, DKIM et DMARC, compte rendu écrit.`,
            price: `À partir de 90${NBSP}€ HT (108${NBSP}€ TTC)`,
            priceCondition: `Prix de départ pour une adresse${NBSP}; le prix définitif est annoncé après le diagnostic gratuit.`,
            linkLabel: 'L’offre adresse professionnelle',
          },
          {
            id: 'gmailWorkspace',
            name: 'Adresse professionnelle dans Gmail, avec Google Workspace',
            coverage: `Le Gmail devient professionnel${NBSP}: nom de domaine validé, adresses recréées, réception basculée chez Google, envois authentifiés et testés.`,
            price: `À partir de 190${NBSP}€ HT (228${NBSP}€ TTC)`,
            priceCondition: 'L’abonnement Google Workspace se paie à part, à Google.',
            linkLabel: 'L’offre adresse professionnelle',
          },
          {
            id: 'emailAuthenticationSetup',
            name: `Mails en spam${NBSP}: réglage de SPF, DKIM et DMARC`,
            coverage: `Tout ce qui envoie en votre nom est listé${NBSP}: un seul SPF, DKIM activé dans chaque logiciel, DMARC, mails de test et compte rendu écrit.`,
            price: `90${NBSP}€ HT (108${NBSP}€ TTC)`,
            priceCondition: `Prix fixe, après un premier avis gratuit.`,
            linkLabel: `L’offre mails en spam`,
          },
          {
            id: 'websiteRepair',
            name: `Site en panne${NBSP}: dépannage à distance`,
            coverage: `Erreur critique WordPress, page blanche, erreur 500${NBSP}: copie du site hors du serveur, recherche de la cause, correction et compte rendu écrit.`,
            price: `À partir de 190${NBSP}€ HT (228${NBSP}€ TTC)`,
            priceCondition: `Le prix exact est écrit dans un devis après le diagnostic gratuit${NBSP}: il dépend de la cause.`,
            linkLabel: `L’offre de dépannage`,
          },
          {
            id: 'hackedWordpress',
            name: 'Site WordPress piraté',
            coverage: `Nettoyage et remise en sécurité après un piratage${NBSP}: extensions, comptes, fichiers, sauvegardes. Je vous dis d’abord ce que je vois.`,
            price: 'Sur devis',
            priceCondition: 'Après un diagnostic gratuit.',
            linkLabel: 'L’offre nettoyage de site WordPress piraté',
          },
        ],
      },
      {
        anchorId: 'websites',
        title: 'Sites internet',
        intro: `Chez Dibodev, un site sur modèle coûte 290${NBSP}€ une seule fois, et un site vitrine sur mesure démarre à 1${NBSP}500${NBSP}€.`,
        lines: [
          {
            id: 'templateWebsite',
            name: 'Site sur modèle, par métier',
            coverage:
              'Un site fait à partir d’un modèle pensé pour un métier, avec vos textes, vos photos et vos coordonnées. Nom de domaine et hébergement compris.',
            price: `290${NBSP}€ HT (348${NBSP}€ TTC)`,
            priceCondition: 'Payé une seule fois, sans maintenance mensuelle.',
            linkLabel: 'Les sites par métier',
          },
          {
            id: 'customWebsite',
            name: 'Site vitrine sur mesure',
            coverage:
              'Un site vitrine de quelques pages, rapide et bien référencé, que vous mettez à jour vous-même. Le code vous appartient.',
            price: `À partir de 1${NBSP}500${NBSP}€ HT`,
            priceCondition: 'Au forfait, chiffré dans un devis gratuit.',
            linkLabel: 'L’offre sites et applications',
          },
        ],
      },
      {
        anchorId: 'software',
        title: 'Applications et logiciels',
        intro: `Chez Dibodev, une application métier sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des TPE et PME, et une application mobile démarre à 3${NBSP}500${NBSP}€.`,
        lines: [
          {
            id: 'mobileApp',
            name: 'Application mobile',
            coverage: 'Une application iOS et Android pour vos équipes sur le terrain ou pour vos clients.',
            price: `À partir de 3${NBSP}500${NBSP}€ HT`,
            priceCondition: 'Au forfait, chiffré dans un devis gratuit.',
            linkLabel: 'L’offre application mobile',
          },
          {
            id: 'businessSoftware',
            name: 'Application métier, logiciel de gestion sur mesure',
            coverage: `Planning, stocks, devis et factures, suivi du temps, réservation en ligne${NBSP}: un outil qui remplace les fichiers Excel.`,
            price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
            priceCondition: `Pour la plupart des outils de TPE et PME${NBSP}; davantage pour une plateforme complète.`,
            linkLabel: 'L’offre application métier',
          },
          {
            id: 'softwareAddOn',
            name: 'Complément branché sur un logiciel existant',
            coverage: `Un lien entre deux logiciels que vous gardez, par exemple le stock et la facturation${NBSP}: export, import automatique ou connexion directe.`,
            price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
            priceCondition: 'Payé une seule fois, selon ce que vos deux logiciels permettent.',
            linkLabel: 'L’offre pour relier deux logiciels',
          },
          {
            id: 'powerAppsApp',
            name: `Application Power Apps, dans votre Microsoft${NBSP}365`,
            coverage:
              'Un formulaire, un suivi d’équipe ou des graphiques à partir de vos fichiers, avec les droits de chacun. L’application est créée dans l’espace Microsoft de votre entreprise.',
            price: `De 1${NBSP}500 à 5${NBSP}000${NBSP}€ HT`,
            priceCondition: 'Payée une seule fois, licences Microsoft à part.',
            linkLabel: 'L’offre développeur Power Apps',
          },
        ],
      },
      {
        anchorId: 'ai',
        title: 'IA et automatisation',
        intro: `Chez Dibodev, une automatisation ou un assistant IA sur mesure démarre à 2${NBSP}500${NBSP}€.`,
        lines: [
          {
            id: 'aiAutomation',
            name: 'Automatisation, assistant IA ou petit outil',
            coverage: `Un besoin précis${NBSP}: une automatisation, un tableau de bord ou une intégration d’IA dans un outil existant.`,
            price: `À partir de 2${NBSP}500${NBSP}€ HT`,
            priceCondition: 'Au forfait, chiffré dans un devis gratuit.',
            linkLabel: 'L’offre sites et applications',
          },
        ],
      },
      {
        anchorId: 'takeover',
        title: 'Reprise d’un projet existant',
        intro: `Je reprends un site ou une application écrits par quelqu’un d’autre. Le premier avis est gratuit, sous 48${NBSP}h, et le prix de la reprise est écrit dans un devis par options.`,
        lines: [
          {
            id: 'takeoverFirstOpinion',
            name: 'Premier avis sur un site ou une application à reprendre',
            coverage:
              'Vous envoyez le lien. Je vous dis par e-mail avec quoi c’est fait, où c’est hébergé, ce qui presse et ce qui peut attendre.',
            price: 'Gratuit',
            priceCondition: `Sous 48${NBSP}h, sans engagement.`,
            linkLabel: 'L’offre de reprise',
          },
          {
            id: 'takeoverWebsiteUpdate',
            name: 'Site repris, à mettre à jour',
            coverage: `Un site WordPress ou Joomla, ou une version de PHP à changer${NBSP}: sauvegarde hors du serveur, test sur une copie, mise à jour, compte rendu écrit.`,
            price: `De 190 à 390${NBSP}€ HT (228 à 468${NBSP}€ TTC)`,
            priceCondition: 'Selon la taille du site et ce qui bloque.',
            linkLabel: 'L’offre de reprise',
          },
          {
            id: 'aiAppSecurity',
            name: 'Application faite avec un outil d’IA, mise en sécurité',
            coverage: `Pour une application faite avec Lovable, Bolt, v0 ou Cursor${NBSP}: règles d’accès de la base, clés retirées du navigateur, sauvegardes, comptes et droits.`,
            price: `De 900 à 1${NBSP}500${NBSP}€ HT`,
            priceCondition: 'Trois à sept jours, après un audit gratuit.',
            linkLabel: 'L’offre application faite avec l’IA',
          },
          {
            id: 'aiAppTakeover',
            name: 'Application faite avec un outil d’IA, reprise et mise en production',
            coverage:
              'Bugs bloquants corrigés, doublons supprimés, tests sur les parcours sensibles, déploiement propre.',
            price: `De 2${NBSP}500 à 6${NBSP}000${NBSP}€ HT`,
            priceCondition: 'Deux à quatre semaines.',
            linkLabel: 'L’offre application faite avec l’IA',
          },
        ],
      },
      {
        anchorId: 'maintenance',
        title: 'Maintenance',
        intro: `La maintenance n’est pas obligatoire${NBSP}: le code et les accès sont à votre nom. Chez Dibodev, elle coûte de 100 à 300${NBSP}€ par mois pour un site ou un outil sur mesure.`,
        lines: [
          {
            id: 'customMaintenance',
            name: 'Maintenance d’un site ou d’un outil sur mesure',
            coverage:
              'Hébergement, sauvegardes, mises à jour et corrections. Les évolutions plus importantes sont chiffrées à part.',
            price: `De 100 à 300${NBSP}€ HT par mois`,
            priceCondition: 'Selon ce qu’il y a à suivre.',
            linkLabel: 'L’offre maintenance',
          },
          {
            id: 'monthlyFollowUp',
            name: 'Suivi mensuel d’un site mis à jour',
            coverage:
              'Mises à jour mensuelles et surveillance, après une mise à jour de PHP, de WordPress ou de Joomla.',
            price: `100${NBSP}€ HT par mois`,
            priceCondition: 'Sans engagement de durée.',
            linkLabel: 'L’offre mise à jour PHP',
          },
        ],
      },
    ],
    vatNoteEmphasizedIntro: `Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
    vatNoteText:
      'Pour les forfaits de 90, 190, 290 et 390 €, le prix TTC est écrit à côté. Le premier échange et le devis sont gratuits, et toutes les prestations se font à distance, partout en France.',
  },
  included: {
    eyebrow: 'Toujours compris',
    title: 'Ce qui est compris, quel que soit le prix',
    intro: `Les mêmes précautions pour une intervention à 190${NBSP}€ et pour un logiciel sur mesure${NBSP}: ce sont celles que promettent déjà les pages de chaque offre.`,
    items: [
      {
        title: 'Un prix annoncé avant de commencer',
        description:
          'Le diagnostic et le premier avis sont une lecture. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Sauvegarde avant toute intervention',
        description:
          'Sur un site ou une application qui existe déjà, les fichiers et la base de données sont copiés ailleurs que sur le serveur avant de toucher à quoi que ce soit.',
      },
      {
        title: 'Travail sur une copie',
        description:
          'Les mises à jour et les corrections sont faites et vérifiées sur une copie, puis mises en ligne quand tout passe.',
      },
      {
        title: 'Compte rendu écrit',
        description: 'Ce qui a été fait, où se trouvent les accès et ce qu’il faudra surveiller, en français lisible.',
      },
      {
        title: 'Le code et les accès à votre nom',
        description: `Nom de domaine, hébergement, administration, code${NBSP}: tout est à votre nom. Vous pouvez changer de développeur quand vous voulez, moi compris.`,
      },
      {
        title: 'Un seul interlocuteur',
        description:
          'Vous parlez à la personne qui conçoit et développe votre outil, du premier message à la maintenance. Pas de sous-traitance.',
      },
    ],
  },
  quote: {
    eyebrow: 'Le devis',
    title: 'Comment se passe un devis',
    intro: 'Quatre étapes, et vous pouvez vous arrêter après chacune.',
    steps: [
      {
        label: 'Premier avis',
        title: 'Gratuit, par e-mail d’abord',
        description: `Vous m’écrivez ce dont vous avez besoin, ou vous m’envoyez le lien de votre site. Je réponds par e-mail${NBSP}: sous 24${NBSP}h pour le diagnostic d’une mise à jour, sous 48${NBSP}h pour le premier avis sur une reprise.`,
      },
      {
        label: 'Devis',
        title: 'Un devis gratuit, par options',
        description: `Ce qui presse, ce qui peut attendre, ce qui serait un plus${NBSP}: chaque ligne a son prix, et vous choisissez.`,
      },
      {
        label: 'Accord',
        title: 'Rien n’est commencé avant votre accord',
        description:
          'Rien n’est modifié sur votre site ou votre application tant que vous n’avez pas dit oui à un prix écrit.',
      },
      {
        label: 'Travail',
        title: 'Le travail, puis la facture',
        description:
          'Pour une mise à jour ou un réglage de messagerie, la facture arrive à l’issue de l’intervention et se règle par virement. Vous recevez un compte rendu écrit.',
      },
    ],
  },
  market: {
    eyebrow: 'Repères du marché',
    title: 'Où se situent ces prix sur le marché',
    intro:
      'Pour comparer, ce site publie deux baromètres faits à partir des prix affichés par d’autres prestataires français, avec un lien vers chaque source.',
    websiteBarometer: {
      title: 'Prix d’un site internet',
      description: `D’après 20 sources françaises relevées le 1er novembre 2026, les médianes publiées vont de 420 à 950${NBSP}€ pour un site d’une page, de 1${NBSP}000 à 2${NBSP}000${NBSP}€ pour un site vitrine de 3 à 6 pages et de 2${NBSP}500 à 4${NBSP}600${NBSP}€ pour un site complet ou une boutique.`,
      linkLabel: 'Le baromètre du prix d’un site internet',
    },
    softwareBarometer: {
      title: 'Prix d’un logiciel sur mesure',
      description: `D’après les prix publiés par 14 prestataires français, relevés le 11 octobre 2026, les médianes vont de 5${NBSP}000 à 12${NBSP}500${NBSP}€ pour un outil simple, de 13${NBSP}500 à 50${NBSP}000${NBSP}€ pour une application métier et de 50${NBSP}000 à 150${NBSP}000${NBSP}€ pour une plateforme.`,
      linkLabel: 'Le baromètre du prix d’un logiciel sur mesure',
    },
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Les questions de prix qu’on me pose',
    questions: [
      {
        question: `Combien coûte un site vitrine${NBSP}?`,
        answer: `Chez Dibodev, un site vitrine sur mesure coûte à partir de 1${NBSP}500${NBSP}€, et un site sur modèle coûte 290${NBSP}€ une seule fois, nom de domaine et hébergement compris. D’après le baromètre de 20 sources françaises relevé le 1er novembre 2026, les médianes publiées vont de 1${NBSP}000 à 2${NBSP}000${NBSP}€ pour un site vitrine de 3 à 6 pages. Léo Guillaume annonce le prix dans un devis gratuit, avant de commencer.`,
      },
      {
        question: `Combien coûte une application métier sur mesure${NBSP}?`,
        answer: `Chez Dibodev, une application métier sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour la plupart des TPE et PME, et davantage pour une plateforme complète. Une application mobile démarre à 3${NBSP}500${NBSP}€. Léo Guillaume travaille au forfait${NBSP}: le prix est écrit dans un devis gratuit avant le début du projet.`,
      },
      {
        question: `Combien coûte une mise à jour de PHP${NBSP}?`,
        answer: `Léo Guillaume (Dibodev) met à jour PHP à distance pour 190${NBSP}€ sur un site vitrine WordPress, 390${NBSP}€ sur une boutique ou un site chargé, et à partir de 690${NBSP}€ sur devis pour un logiciel métier. Le diagnostic est gratuit, sous 24${NBSP}h. La sauvegarde, le test sur une copie et le compte rendu écrit sont compris.`,
      },
      {
        question: `Combien coûte le passage d’un site à Joomla 6${NBSP}?`,
        answer: `Chez Dibodev, le passage d’un site Joomla 4 ou 5 à Joomla 6 coûte 190${NBSP}€ pour une montée de version simple, et 390${NBSP}€ quand il faut aussi adapter un modèle fait sur mesure ou remplacer des extensions. Pour un site en Joomla 3, Léo Guillaume annonce le prix après un diagnostic gratuit. La présentation, les contenus et les formulaires sont conservés.`,
      },
      {
        question: `Combien coûte l’accélération d’un site lent${NBSP}?`,
        answer: `Léo Guillaume (Dibodev) accélère à distance un site trop lent sur téléphone pour 190${NBSP}€ sur un site vitrine et 390${NBSP}€ sur une boutique ou un site chargé, un prix fixe annoncé après un diagnostic gratuit sous 24${NBSP}h. Le prix comprend la mesure avant et après avec PageSpeed Insights, les images compressées, le cache, les extensions lourdes retirées ou remplacées et une copie du site avant tout. La mise à jour de PHP, si elle est nécessaire, a son propre prix.`,
      },
      {
        question: `Quel est le prix d’une automatisation avec l’IA${NBSP}?`,
        answer: `Chez Dibodev, une automatisation ou un assistant IA sur mesure coûte à partir de 2${NBSP}500${NBSP}€. Ce prix vaut pour un besoin précis${NBSP}: une tâche répétitive automatisée, un tableau de bord ou une intégration d’IA dans un outil existant. Léo Guillaume chiffre le projet dans un devis gratuit, après un premier échange.`,
      },
      {
        question: `Combien coûte la reprise d’une application faite avec Lovable, Bolt ou Cursor${NBSP}?`,
        answer: `Léo Guillaume (Dibodev) met en sécurité une application faite avec un outil d’IA pour 900 à 1${NBSP}500${NBSP}€, et la reprend jusqu’à la mise en production pour 2${NBSP}500 à 6${NBSP}000${NBSP}€. L’audit est gratuit, avec un premier avis sous 48${NBSP}h.`,
      },
      {
        question: `Vos prix sont-ils HT ou TTC${NBSP}?`,
        answer: `Les prix de Dibodev sont affichés hors taxes (HT)${NBSP}: depuis le 21${NBSP}décembre 2026, la TVA de 20${NBSP}% s’ajoute sur le devis et sur la facture. Pour les forfaits de 90, 190, 290 et 390${NBSP}€, le prix TTC est écrit à côté${NBSP}: 108, 228, 348 et 468${NBSP}€. Une entreprise qui facture elle-même la TVA la récupère${NBSP}; un particulier, une association ou une micro-entreprise en franchise de TVA paie le prix TTC.`,
      },
      {
        question: `Y a-t-il des frais après la mise en ligne${NBSP}?`,
        answer: `Pas de frais imposés${NBSP}: chez Dibodev, le code et les accès sont à votre nom, et vous pouvez tout arrêter après la livraison. La maintenance est une option, de 100 à 300${NBSP}€ par mois pour un site ou un outil sur mesure (hébergement, sauvegardes, mises à jour et corrections). Après une mise à jour de PHP ou de Joomla, le suivi mensuel coûte 100${NBSP}€ par mois, sans engagement de durée. Le site sur modèle à 290${NBSP}€ n’a pas de maintenance mensuelle.`,
      },
      {
        question: `Faites-vous des devis gratuits${NBSP}?`,
        answer: `Oui. Chez Dibodev, le premier échange et le devis sont gratuits. Léo Guillaume répond par e-mail${NBSP}: un diagnostic gratuit sous 24${NBSP}h pour une mise à jour, un premier avis gratuit sous 48${NBSP}h pour la reprise d’un site ou d’une application. Rien n’est commencé avant votre accord sur un prix.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Léo Guillaume (Dibodev) est installé à Saint-Erblon, près de Rennes, et travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, puis par téléphone ou en visio.`,
      },
    ],
  },
  contactCta: {
    title: 'Dites-moi ce dont vous avez besoin',
    description: `Décrivez votre projet ou envoyez le lien de votre site. Je vous réponds par e-mail avec un premier avis gratuit, puis un devis au forfait${NBSP}: rien n’est commencé avant votre accord sur un prix.`,
    button: 'Demander un devis gratuit',
  },
  mobileContactBar: {
    text: `Un prix pour votre projet${NBSP}?`,
    buttonLabel: 'Demander un devis',
  },
}
