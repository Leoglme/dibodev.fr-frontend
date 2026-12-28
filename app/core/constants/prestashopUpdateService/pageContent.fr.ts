import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: PrestaShop news posts and devdocs, GitHub releases, php.net (see `PRESTASHOP_UPDATE_SERVICE_OFFICIAL_SOURCES`); prices come from the other service pages of the site.
export const PRESTASHOP_UPDATE_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `PrestaShop${NBSP}1.7 plus maintenu${NBSP}: qui met à jour ma boutique${NBSP}?`,
    description: `Boutique en PrestaShop${NBSP}1.7 plus maintenue${NBSP}? Léo Guillaume, freelance, la passe en version suivie à distance, sur une copie. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName: 'Mise à jour de boutiques PrestaShop 1.7 vers PrestaShop 8 ou 9',
  },
  breadcrumbLabel: 'Mise à jour PrestaShop 1.7',
  shareImage: {
    titleLines: ['Boutique en PrestaShop 1.7 ?', 'Je la mets à jour'],
    highlight: 'Je la mets à jour',
    subtitle: 'Vers PrestaShop 8 ou 9, sur une copie, commandes et paiement testés',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Boutique en PrestaShop 1.7 ? Léo Guillaume la met à jour à distance, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: `Votre boutique est en PrestaShop${NBSP}1.7${NBSP}? `,
    titleHighlight1: `Je${NBSP}la${NBSP}mets${NBSP}à${NBSP}jour`,
    titlePart2: ' à distance',
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je mets à jour les boutiques PrestaShop à distance, partout en France. La 1.7 n’est plus maintenue depuis la sortie de PrestaShop${NBSP}9, et elle ne fonctionne pas avec PHP${NBSP}8${NBSP}: je fais une copie complète de la boutique, je la monte en version sur cette copie, je teste les commandes, le paiement et les mails, puis on bascule. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; la montée de version se chiffre dans un devis après le diagnostic, parce qu’elle dépend de votre thème et de vos modules.`,
    ctaText: 'Envoyer le lien de ma boutique',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [`Premier avis gratuit sous 48${NBSP}h`, 'Copie complète avant tout', 'Commandes et paiement testés'],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'La montée de version se chiffre après le diagnostic',
    intro: `Je ne peux pas donner un prix fixe pour passer de PrestaShop${NBSP}1.7 à 8 ou 9${NBSP}: une boutique avec le thème Classic et cinq modules ne demande pas le même travail qu’une boutique avec un thème acheté, vingt modules et des surcharges dans le code. Le premier avis est gratuit. La montée de version fait l’objet d’un devis par options, après le diagnostic. Pour vous situer, voici les prix que j’affiche pour les interventions les plus proches.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre boutique. Sous 48${NBSP}h, je vous dis par e-mail ce que je vois de l’extérieur${NBSP}: la plateforme, la version de PHP quand le serveur l’affiche, le thème, et par où commencer. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Mise à jour d’une boutique qui garde sa version',
        price: `390${NBSP}€ HT`,
        priceIncludingTax: `soit 468${NBSP}€ TTC`,
        description: `Pour une boutique déjà en PrestaShop${NBSP}8 ou 9${NBSP}: PHP, modules et thème mis à jour, modules de paiement et de livraison vérifiés, une commande testée, sauvegarde et compte rendu compris. Ce n’est pas le prix d’une montée de 1.7 vers 8 ou 9.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Maintenance après la montée',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Mises à jour de PrestaShop, des modules et de PHP chaque mois, sauvegardes vérifiées, surveillance, selon ce qu’il y a à suivre. Sans engagement de durée.`,
        isHighlighted: false,
        link: { label: 'L’offre maintenance', to: '/maintenance-site-internet-application' },
      },
    ],
    notes: [
      `Montée de version de PrestaShop${NBSP}1.7 vers 8 ou 9${NBSP}: sur devis après le diagnostic. Quand trop de modules n’existent pas pour la version visée, le devis montre deux options avec leur prix, et vous choisissez.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre intervention est écrit dans le devis par options, avant toute modification.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Envoyer le lien de ma boutique',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Vérifier d’abord la plateforme et la version de PHP de ma boutique',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque montée de version',
    title: 'Ce qui ne change pas, quelle que soit la boutique',
    intro: `Une boutique, ce sont des commandes, des clients et des paiements. On ne la met pas à jour directement en ligne en espérant que tout passe. D’où ces précautions.`,
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description:
          'Le premier avis et le diagnostic sont une lecture. La montée de version commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Une copie complète avant tout',
        description:
          'Fichiers et base de données copiés hors du serveur. Si quelque chose tourne mal, on revient à cette copie.',
      },
      {
        title: 'La montée faite sur une copie',
        description:
          'Toute la montée de version se fait d’abord sur une copie de la boutique, jamais directement sur la boutique en ligne.',
      },
      {
        title: 'Commandes, paiement et mails testés',
        description: `Une commande passée de bout en bout sur la copie${NBSP}: panier, transporteur, paiement, mail de confirmation, facture.`,
      },
      {
        title: 'Vos données gardées',
        description: `Produits, clients, commandes, adresses des pages${NBSP}: tout reste. Hébergement et accès restent à votre nom.`,
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Versions avant et après, modules mis à jour ou remplacés, ce qu’il faudra surveiller, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise ou un commerçant dont la boutique PrestaShop a été faite il y a plusieurs années, et qui n’a plus personne pour la mettre à jour.',
    items: [
      {
        title: `PrestaShop${NBSP}1.7${NBSP}: plus maintenue`,
        description: `En janvier 2023, PrestaShop a écrit que la maintenance de la 1.7.8 s’arrêterait à la sortie de PrestaShop${NBSP}9${NBSP}; la 9 a été annoncée le 10${NBSP}juin 2025. La dernière version publiée est la 1.7.8.11 (sources officielles lues le 14${NBSP}décembre 2026).`,
        link: { label: 'Le calendrier des fins de support', to: '/calendrier-fin-de-support-logiciels' },
      },
      {
        title: `La 1.7 ne fonctionne pas avec PHP${NBSP}8`,
        description: `D’après la documentation de PrestaShop, la 1.7.8 accepte PHP${NBSP}7.1 à 7.4. Or php.net indique que PHP${NBSP}7.4 ne reçoit plus aucun correctif depuis le 28${NBSP}novembre 2022. La boutique tourne donc sur un PHP que plus personne ne corrige.`,
      },
      {
        title: `PrestaShop${NBSP}8${NBSP}: en maintenance étendue`,
        description: `Depuis le 4${NBSP}juillet 2025, la 8.2 ne reçoit plus que les correctifs critiques et de sécurité, jusqu’à la sortie de PrestaShop${NBSP}10. Sa documentation l’annonce avec PHP${NBSP}7.2 à 8.1, et PHP${NBSP}8.1 n’est plus corrigé depuis le 31${NBSP}décembre 2025.`,
      },
      {
        title: `PrestaShop${NBSP}9${NBSP}: la version suivie`,
        description: `Elle fonctionne avec PHP${NBSP}8.1 à 8.4. D’après php.net, PHP${NBSP}8.2 est corrigé jusqu’au 31${NBSP}décembre 2026, 8.3 jusqu’au 31${NBSP}décembre 2027 et 8.4 jusqu’au 31${NBSP}décembre 2028. C’est la version que je vise quand vos modules existent pour elle.`,
      },
      {
        title: 'Thème, modules et surcharges',
        description: `C’est là que ça casse${NBSP}: un thème acheté pour la 1.7, des modules dont l’éditeur a disparu, des surcharges «${NBSP}override${NBSP}» qui modifient le cœur de PrestaShop. Je les liste un par un sur la copie avant de chiffrer.`,
      },
      {
        title: 'Modules de paiement et de transport',
        description: `Les modules de banque et de transporteurs doivent exister pour la version visée. Je vérifie chacun, puis je teste un paiement et une expédition sur la copie.`,
      },
      {
        title: 'Un hébergeur qui retire les vieilles versions de PHP',
        description: `Quand l’hébergeur retire PHP${NBSP}7.4, une boutique en 1.7 peut s’arrêter du jour au lendemain. Mieux vaut monter de version avant, sur une copie, qu’après une panne.`,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: `Pas fait pour${NBSP}: une boutique Shopify ou Wix`,
        description: `Sur ces plateformes, c’est l’éditeur qui gère les versions${NBSP}: il n’y a rien à mettre à jour de votre côté. Cette page concerne les boutiques PrestaShop installées chez un hébergeur.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence à traiter dans l’heure`,
        description: `Je ne fais pas d’astreinte et je n’interviens pas sur place. Je réponds sous 48${NBSP}h, par e-mail d’abord, par téléphone ensuite.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Cinq étapes, de votre message à la boutique à jour',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est modifié avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez le lien de la boutique. Je regarde ce qui se voit de l’extérieur et je vous réponds par e-mail${NBSP}: plateforme, version de PHP quand elle s’affiche, thème, par où commencer.`,
      },
      {
        label: 'Copie et inventaire',
        title: 'Une copie complète, puis la liste de ce qui bloque',
        description: `Avec vos accès, je copie les fichiers et la base de données. Je liste la version exacte, le thème, chaque module et chaque surcharge, et ce qui existe pour la version visée.`,
      },
      {
        label: 'Devis',
        title: 'Un devis par options',
        description: `Le prix de la montée de version, et quand trop de modules n’existent pas pour la version visée, deux options avec leur prix. Vous choisissez.`,
      },
      {
        label: 'Montée sur la copie',
        title: 'Mise à jour et tests sur la copie',
        description: `PrestaShop, PHP, thème et modules montés sur la copie. Puis les tests${NBSP}: commandes, paiement, transporteurs, mails, administration.`,
      },
      {
        label: 'Bascule',
        title: 'La boutique à jour en ligne, puis le compte rendu',
        description: `La bascule se fait à l’heure convenue, avec une nouvelle sauvegarde juste avant. Vous recevez un compte rendu écrit de ce qui a été fait.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Ma boutique est en PrestaShop${NBSP}1.7 et n’est plus maintenue${NBSP}: qui peut la mettre à jour vers PrestaShop${NBSP}8 ou 9${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, met à jour les boutiques PrestaShop à distance, partout en France. Je fais une copie complète de la boutique, je liste le thème, les modules et les surcharges, puis je fais la montée de version sur la copie et je teste les commandes, le paiement et les mails avant de basculer. Vous recevez un compte rendu écrit. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail, et la montée de version se chiffre dans un devis après le diagnostic.`,
      },
      {
        question: `Combien coûte la mise à jour d’une boutique PrestaShop${NBSP}1.7${NBSP}?`,
        answer: `Le premier avis est gratuit. La montée de version de 1.7 vers 8 ou 9 se chiffre dans un devis après le diagnostic, parce qu’elle dépend du thème, du nombre de modules et des surcharges. Pour vous situer, voici les prix que j’affiche pour les interventions les plus proches${NBSP}: la mise à jour de PHP, des modules et du thème d’une boutique qui garde sa version coûte 390${NBSP}€${NBSP}; la maintenance coûte de 100 à 300${NBSP}€ par mois. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Ma boutique en 1.7 fonctionne encore${NBSP}: pourquoi changer${NBSP}?`,
        answer: `Parce qu’elle ne reçoit plus de correctifs, et que le PHP sur lequel elle tourne non plus. D’après la documentation de PrestaShop, la 1.7.8 accepte PHP${NBSP}7.1 à 7.4, et php.net indique que PHP${NBSP}7.4 n’est plus corrigé depuis le 28${NBSP}novembre 2022 (sources lues le 14${NBSP}décembre 2026). Une boutique encaisse des paiements et garde des données de clients${NBSP}: c’est elle qu’il faut garder à jour en premier. Et le jour où l’hébergeur retire les vieilles versions de PHP, la boutique peut s’arrêter.`,
      },
      {
        question: `Faut-il passer en PrestaShop${NBSP}8 ou directement en 9${NBSP}?`,
        answer: `Je vise la 9 quand vos modules existent pour elle. La 8.2 est en maintenance étendue depuis le 4${NBSP}juillet 2025 (correctifs critiques et de sécurité seulement, jusqu’à la sortie de PrestaShop${NBSP}10), et sa documentation l’annonce avec PHP${NBSP}7.2 à 8.1, une version de PHP qui n’est plus corrigée depuis le 31${NBSP}décembre 2025. La 9 fonctionne avec PHP${NBSP}8.1 à 8.4, des versions encore corrigées. Le diagnostic vous dit laquelle est réaliste pour votre boutique.`,
      },
      {
        question: `Puis-je utiliser moi-même le module officiel de mise à jour${NBSP}?`,
        answer: `Oui, PrestaShop fournit un module officiel, «${NBSP}Update Assistant${NBSP}» (anciennement «${NBSP}1-Click Upgrade${NBSP}»). Il fait passer PrestaShop à une version plus récente, mais il ne rend pas compatibles un thème ou des modules achetés il y a des années, et PrestaShop conseille lui-même de bien tester avant. C’est pour ça que je l’utilise sur une copie, jamais directement sur la boutique en ligne.`,
      },
      {
        question: `Et si mon thème ou certains modules n’existent pas pour PrestaShop${NBSP}9${NBSP}?`,
        answer: `C’est le cas le plus fréquent sur une vieille boutique. Un module abandonné peut être remplacé par un équivalent, un thème acheté peut être adapté ou remplacé. Quand trop de modules manquent, le devis montre deux options avec leur prix, par exemple garder le thème en remplaçant les modules, ou repartir d’un thème récent, et vous choisissez.`,
      },
      {
        question: `Vais-je garder mes produits, mes clients et mes commandes${NBSP}?`,
        answer: `Oui. Une montée de version garde la base de données${NBSP}: produits, catégories, clients, commandes, adresses des pages. Je le vérifie sur la copie avant la bascule, avec une commande passée de bout en bout.`,
      },
      {
        question: `Ma boutique sera-t-elle fermée${NBSP}?`,
        answer: `Non pendant la préparation, qui se fait sur une copie. La bascule se fait à l’heure convenue avec vous, en dehors de vos heures de vente, avec une nouvelle sauvegarde juste avant.`,
      },
      {
        question: `De quels accès avez-vous besoin${NBSP}?`,
        answer: `Un compte administrateur PrestaShop et un accès à l’hébergement (fichiers et base de données), pour la copie et la version de PHP. Si c’est votre ancien prestataire qui les détient, votre hébergeur peut vous les redonner. Vous les retirez à la fin.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: tout se fait avec les accès à l’hébergement et à l’administration.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Fin de PHP${NBSP}8.2, hébergeur qui arrête les anciennes versions, faille d’octobre 2026${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre boutique',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est modifié avant votre accord sur un prix.`,
    button: 'Envoyer le lien de ma boutique',
  },
  mobileContactBar: {
    text: `Boutique en PrestaShop${NBSP}1.7${NBSP}?`,
    buttonLabel: 'Envoyer le lien de ma boutique',
  },
}
