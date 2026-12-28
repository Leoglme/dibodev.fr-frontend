import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

/** French content. Facts read on 28 December 2026: the pricing, help and licence pages of n8n, Make and Zapier, and the GDPR text on cnil.fr (see `WORKFLOW_AUTOMATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance pages of the site. */
export const WORKFLOW_AUTOMATION_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut automatiser ma PME avec n8n ou Make, à quel prix${NBSP}?`,
    description: `Léo Guillaume (Dibodev) installe n8n et reprend vos scénarios n8n, Make ou Zapier en panne, de 2${NBSP}500 à 7${NBSP}000${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Mise en place, reprise et surveillance d’automatisations n8n, Make ou Zapier pour les TPE et PME, ou réécriture en code',
  },
  breadcrumbLabel: 'Automatisation n8n et Make',
  shareImage: {
    titleLines: ['Automatiser avec n8n ou Make ?', 'Je construis pour que ça dure'],
    highlight: 'Je construis pour que ça dure',
    subtitle: 'Mise en place, reprise, alertes : les comptes et les scénarios à votre nom',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut mettre en place des automatisations avec n8n ou Make pour ma PME ? Léo Guillaume les met en place, les reprend et les surveille, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Automatisations n8n et Make ',
    titleHighlight1: 'pour votre PME',
    titlePart2: '',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Je mets en place des automatisations n8n pour les petites entreprises, et je reprends les scénarios n8n, Make ou Zapier qui tombent en panne ou coûtent trop cher.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail. Une automatisation branchée sur vos logiciels coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, sur devis par options, avec le délai écrit à côté du prix.`,
    ctaText: 'Décrire notre automatisation',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Les comptes et les scénarios à votre nom',
      'Une alerte quand quelque chose échoue',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Un scénario n8n, ou du code quand il le faut',
    intro: `Le prix dépend du nombre de logiciels à relier, des règles et de ce qui se passe quand une étape échoue. Le premier avis est gratuit et vous dit quel chemin je choisirais. Ensuite, vous recevez un devis par options. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites ce qui se fait à la main, avec quels logiciels, et combien de fois par mois. Si un scénario existe déjà, quelques captures d’écran suffisent. Sous 48${NBSP}h, je vous dis par e-mail s’il faut le garder, le réparer ou l’écrire autrement. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Automatisation branchée sur vos logiciels',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Une chaîne n8n installée sur votre serveur, ou un petit programme en Python quand le sujet est sensible. Elle est essayée sur des données de test, elle prévient en cas d’échec, et elle est payée une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Outil sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand l’automatisation a besoin d’écrans, d’un historique et de droits par personne, ce n’est plus un scénario, c’est une application. C’est le prix de la plupart des outils de TPE et PME.`,
        isHighlighted: false,
        link: {
          label: 'Remplacer un outil sans code par une application',
          to: '/remplacer-airtable-bubble-application-sur-mesure',
        },
      },
      {
        title: 'Maintenance et surveillance',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Je reçois les alertes, je corrige ce qui casse, je fais les mises à jour et les sauvegardes. Ce n’est pas obligatoire${NBSP}: sans moi, les alertes arrivent chez vous et le compte rendu dit quoi faire.`,
        isHighlighted: false,
        link: { label: 'L’offre de maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `L’abonnement à n8n, Make ou Zapier, ou la location de votre serveur, se paie en plus, directement au fournisseur, sur un compte à votre nom.`,
      `Ce qui fait monter le prix${NBSP}: plusieurs logiciels à relier, des cas particuliers nombreux, un logiciel mal documenté, des données d’argent ou de clients à contrôler.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre automatisation est écrit dans le devis par options. Intervention à distance, partout en France.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
    ],
    ctaLabel: 'Décrire notre automatisation',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord notre cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que vous avez à la fin',
    title: 'Une automatisation qui tient, et qui prévient quand elle échoue',
    intro:
      'Monter un scénario qui marche le premier jour est assez rapide. Le vrai travail, c’est qu’il marche encore dans un an.',
    items: [
      {
        title: 'Une alerte à chaque échec',
        description: `Chez n8n, l’alerte se règle scénario par scénario${NBSP}: si personne ne l’a branchée, personne n’est prévenu. Je la branche partout, vers une adresse que quelqu’un lit vraiment.`,
      },
      {
        title: 'Un contrôle de ce qui n’est pas passé',
        description: `Le pire cas est le scénario qui ne tourne plus du tout, sans erreur. Pour les chaînes importantes, un contrôle régulier compare les deux côtés${NBSP}: autant de commandes reçues que de factures créées.`,
      },
      {
        title: 'Les comptes à votre nom',
        description:
          'L’abonnement, le serveur et les clés d’accès à vos logiciels sont créés à votre nom. Vous êtes propriétaire de l’espace, et je n’y suis qu’invité. Vous pouvez me retirer l’accès quand vous voulez.',
      },
      {
        title: 'Vos scénarios sauvegardés hors de l’outil',
        description:
          'Une copie des scénarios est rangée dans un dépôt à votre nom, avec la date de chaque changement. Si une modification casse quelque chose, on revient à la version d’avant.',
      },
      {
        title: 'Du code quand le sujet est sensible',
        description: `Ce qui touche aux paiements ou devient vital pour l’entreprise, je l’écris en Python${NBSP}: testé, surveillé, avec l’historique de chaque changement. Je préfère un outil qui dure à une automatisation qui tombe au bout de quelques mois.`,
      },
      {
        title: 'Un compte rendu en français',
        description:
          'Ce que fait chaque chaîne, quand elle se lance, quels logiciels elle touche, quoi faire quand une alerte arrive. Un autre développeur peut reprendre la suite.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Outil ou code',
    title: 'Ce que n8n et Make font bien, et ce qui casse',
    intro:
      'Une petite entreprise où quelqu’un recopie les mêmes informations tous les jours, ou qui a déjà des scénarios auxquels plus personne n’ose toucher.',
    items: [
      {
        title: 'Une chaîne simple entre deux ou trois logiciels',
        description: `Un formulaire qui remplit un tableur et envoie un e-mail, un nouveau contact ajouté à votre lettre d’information, un export tous les soirs. C’est là que ces outils sont bons. J’installe alors n8n sur votre serveur${NBSP}: je l’ai déjà fait plusieurs fois, dans plusieurs entreprises.`,
      },
      {
        title: 'Un scénario fait par quelqu’un qui est parti',
        description: `Un stagiaire, un ancien salarié ou un prestataire l’a monté, et il tombe en panne. Je reprends les scénarios n8n, Make ou Zapier${NBSP}: inventaire, comptes remis à votre nom, réparation, alertes. On ne refait que ce qui le mérite.`,
      },
      {
        title: 'Un logiciel relié a changé',
        description: `Un éditeur modifie sa connexion (son API), une autorisation expire, une colonne du tableur est renommée, et la chaîne s’arrête. Make désactive un scénario après plusieurs erreurs de suite, et dès la première quand il se lance en temps réel (page lue le 28${NBSP}décembre 2026).`,
      },
      {
        title: 'La facture monte avec le volume',
        description: `Zapier compte une tâche par action réussie, Make un crédit par action de module, n8n une exécution pour toute la chaîne (pages lues le 28${NBSP}décembre 2026). Plus la chaîne a d’étapes, plus l’écart se creuse. Parfois, retirer des étapes inutiles suffit.`,
      },
      {
        title: 'Le scénario est devenu vital',
        description:
          'Si vos factures, vos paiements ou vos commandes s’arrêtent avec lui, il lui faut des tests, un historique des versions et une surveillance. C’est le moment de l’écrire en code, une chaîne à la fois, en commençant par la plus risquée.',
      },
      {
        title: 'Il faut lire un e-mail ou un document',
        description:
          'Une règle fixe ne comprend pas un texte libre. Quand il faut lire, trier ou rédiger, c’est un travail pour l’IA, écrit en code, avec une personne qui valide.',
        link: { label: 'L’offre d’automatisation avec l’IA', to: '/automatisation-ia-petite-entreprise' },
      },
      {
        title: 'Vous voulez un agent IA ou un chatbot',
        description:
          'C’est un autre projet. Mes agents IA sont écrits en Python, avec leurs propres règles et leurs propres limites.',
        link: { label: 'L’offre agent IA et chatbot', to: '/agent-ia-chatbot-entreprise' },
      },
      {
        title: `Pas besoin de moi${NBSP}: vous pouvez le faire vous-même`,
        description: `Deux logiciels connus, une seule action, rien de grave si elle échoue. L’offre gratuite de Make donne 1${NBSP}000 crédits par mois et deux scénarios actifs, celle de Zapier 100 tâches par mois (pages lues le 28${NBSP}décembre 2026). Commencez par là.`,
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
    title: 'Cinq étapes, de la tâche à la main à la chaîne surveillée',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me décrivez la tâche ou vous me montrez le scénario. Je vous réponds par e-mail${NBSP}: le faire vous-même, passer par n8n ou l’écrire en code, avec un ordre de prix.`,
      },
      {
        label: 'Inventaire',
        title: 'Ce qui tourne, et à quel nom',
        description:
          'Les logiciels, les comptes, les clés d’accès, les scénarios existants, et les données personnelles qui y passent. On décide ce qui reste, ce qui s’arrête et ce qui est à refaire.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque chaîne a son prix',
        description: `Celle qui vous fait perdre le plus de temps, celles qui peuvent attendre${NBSP}: vous choisissez. Le prix et le délai sont écrits avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'Essai sur des données de test',
        description:
          'La chaîne tourne d’abord sur des exemples, y compris les cas qui doivent échouer. Elle passe sur vos vraies données quand les résultats sont justes et que les alertes arrivent bien.',
      },
      {
        label: 'Mise en route',
        title: 'Surveillance et compte rendu',
        description:
          'On compare les premiers jours avec ce que vous faisiez à la main. Puis vous recevez le compte rendu écrit, et vous décidez si vous voulez la maintenance.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut mettre en place des automatisations avec n8n ou Make pour ma PME, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, le fait à distance, partout en France. Il installe n8n sur votre serveur quand la chaîne est simple, il reprend les scénarios n8n, Make ou Zapier qui tombent en panne ou coûtent trop cher, et il écrit en code (Python) ce qui devient vital ou touche aux paiements. Une automatisation branchée sur vos logiciels coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, un outil sur mesure avec ses écrans de 5${NBSP}000 à 15${NBSP}000${NBSP}€, et la maintenance de 100 à 300${NBSP}€ par mois si vous la voulez. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Combien coûtent les abonnements n8n, Make et Zapier${NBSP}?`,
        answer: `D’après leurs pages de prix, lues le 28${NBSP}décembre 2026. n8n hébergé par l’éditeur${NBSP}: 20${NBSP}€ par mois pour 2${NBSP}500 exécutions, 50${NBSP}€ pour 10${NBSP}000, payés à l’année. Make${NBSP}: gratuit jusqu’à 1${NBSP}000 crédits par mois, puis l’offre Core, affichée à 11 dollars par mois pour 10${NBSP}000 crédits. Zapier${NBSP}: gratuit jusqu’à 100 tâches par mois, puis l’offre Professional à partir de 19,99 dollars par mois pour 750 tâches, payés à l’année. Ces nombres ne se comparent pas directement, car chacun compte à sa façon.`,
      },
      {
        question: `Pourquoi la même automatisation ne coûte-t-elle pas pareil d’un outil à l’autre${NBSP}?`,
        answer: `Parce qu’ils ne comptent pas la même chose. Prenez une chaîne avec un déclencheur (ce qui la lance) et quatre actions, lancée 1${NBSP}000 fois par mois. Pour n8n, cela fait 1${NBSP}000 exécutions. Pour Zapier, 4${NBSP}000 tâches, car le déclencheur n’est pas compté${NBSP}: il faut alors le palier de 5${NBSP}000 tâches, à 89 dollars par mois payés à l’année. Pour Make, environ 5${NBSP}000 crédits si chaque étape en consomme un. C’est mon calcul, d’après les règles lues le 28${NBSP}décembre 2026. Avant de changer d’outil, comptez vos étapes.`,
      },
      {
        question: `n8n est-il vraiment gratuit si on l’installe sur son serveur${NBSP}?`,
        answer: `L’édition Community, oui. Sa documentation la présente comme gratuite, avec presque toutes les fonctions${NBSP}; il manque notamment le partage des scénarios entre collègues et le suivi des versions. Sa licence permet de l’utiliser pour les besoins internes de votre entreprise, mais pas de la fournir à d’autres contre de l’argent (pages lues le 28${NBSP}décembre 2026). C’est pour cela que je l’installe chez vous, à votre nom. Il reste à payer le serveur, et quelqu’un doit faire les mises à jour et les sauvegardes.`,
      },
      {
        question: `Vaut-il mieux héberger n8n soi-même ou prendre la version en ligne${NBSP}?`,
        answer: `Sur votre serveur, vous choisissez où sont les données et le nombre d’exécutions n’est pas facturé, mais il faut entretenir la machine. En ligne, l’éditeur s’occupe de tout, et vous payez selon le volume. Je préfère votre serveur quand des données de clients passent dans la chaîne ou quand elle tourne souvent. Si personne ne veut s’occuper d’un serveur, ni vous ni une maintenance, la version en ligne est le choix raisonnable.`,
      },
      {
        question: `Que se passe-t-il quand un scénario tombe en panne${NBSP}?`,
        answer: `Tout dépend de ce qui a été prévu. n8n peut envoyer un e-mail ou un message à chaque échec, à condition de l’avoir réglé pour chaque scénario. Make désactive un scénario après un certain nombre d’erreurs de suite, et l’arrête aussi quand les crédits sont épuisés, si l’on n’en rachète pas (pages lues le 28${NBSP}décembre 2026). J’ajoute donc une alerte lue par une vraie personne, un contrôle des chaînes importantes, et une façon de rejouer ce qui n’est pas passé sans créer de doublon.`,
      },
      {
        question: `Où passent les données de nos clients, et est-ce compatible avec le RGPD${NBSP}?`,
        answer: `Elles passent par l’outil, puis par chaque logiciel relié. n8n en ligne les garde à Francfort, en Allemagne. Make propose un centre de données dans l’Union européenne ou aux États-Unis${NBSP}: le choix se fait à la création de l’espace et ne se change plus ensuite. Zapier les héberge aux États-Unis, sans option limitée à l’Europe, et se dit certifié par l’accord entre l’Union européenne et les États-Unis (pages lues le 28${NBSP}décembre 2026). Le RGPD demande un contrat avec chaque prestataire qui traite des données pour vous (article${NBSP}28). De mon côté, je fais passer le moins de données possible et j’écris leur trajet dans le compte rendu.`,
      },
      {
        question: `Quand faut-il écrire l’automatisation en code au lieu d’utiliser n8n ou Make${NBSP}?`,
        answer: `Quand elle devient critique pour l’entreprise, quand elle touche aux paiements, ou quand l’outil atteint ses limites${NBSP}: trop d’étapes, trop de cas particuliers, un scénario que plus personne ne comprend. Je l’écris alors en Python, avec des tests, un historique des versions et une surveillance. Pour une chaîne courte et sans enjeu, n8n suffit, et je vous le dis.`,
      },
      {
        question: `À qui appartiennent les comptes et les scénarios${NBSP}?`,
        answer: `À vous. Les comptes sont ouverts à votre nom et avec votre adresse e-mail, je travaille en invité, et les scénarios sont copiés dans un dépôt à votre nom. Vérifiez ce point avec tout prestataire${NBSP}: chez Make, par exemple, un espace n’a qu’un seul propriétaire, et lui seul peut transmettre ce rôle (page lue le 28${NBSP}décembre 2026). Si votre ancien prestataire est resté propriétaire, demandez-lui le transfert avant la fin du contrat.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Limites du sans code, IA dans une PME, logiciel du marché ou sur mesure${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi la tâche ou le scénario',
    description: `Ce qui se fait à la main, les logiciels concernés, et ce qui tombe en panne s’il y a déjà un scénario. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire notre automatisation',
  },
  mobileContactBar: {
    text: `Une automatisation à créer ou à réparer${NBSP}?`,
    buttonLabel: 'Décrire notre besoin',
  },
}
