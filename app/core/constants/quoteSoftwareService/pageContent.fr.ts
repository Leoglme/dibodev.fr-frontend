import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: Service-Public F31144 and F37371 on quotes, the impots.gouv.fr FAQ on electronic invoicing (see `QUOTE_SOFTWARE_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance offers of the site.
export const QUOTE_SOFTWARE_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut développer un logiciel de devis avec nos règles${NBSP}?`,
    description: `Un logiciel de devis qui applique vos tarifs, options et remises${NBSP}: Léo Guillaume (Dibodev) le développe dès 2${NBSP}500${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Développement d’un logiciel de devis sur mesure qui applique les règles de prix de l’entreprise, relié à son logiciel de facturation',
  },
  breadcrumbLabel: 'Logiciel de devis sur mesure',
  shareImage: {
    titleLines: ['Vos devis calculés', 'avec vos propres règles'],
    highlight: 'avec vos propres règles',
    subtitle: 'Tarifs, options, remises et marges, au format de votre entreprise',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut développer un logiciel de devis avec nos propres règles de calcul des prix ? Léo Guillaume le développe, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut développer un logiciel de devis ',
    titleHighlight1: 'avec nos propres règles de calcul des prix',
    titlePart2: `, et combien ça coûte${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je développe des logiciels de devis sur mesure, à distance, partout en France. On écrit d’abord ensemble vos règles de prix (tarifs, quantités, options, remises, marges)${NBSP}; le logiciel les applique ensuite à chaque devis, présenté à votre format, et transmet le devis accepté à votre logiciel de facturation quand celui-ci le permet. L’IA peut préparer un brouillon à partir de la demande d’un client, mais une personne valide toujours le devis avant l’envoi. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; un complément relié au logiciel que vous utilisez déjà coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, un logiciel de devis sur mesure de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options, et rien n’est développé avant votre accord sur un prix.`,
    ctaText: 'Décrire mes devis',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Vos règles de prix, écrites avec vous',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de la façon dont vous calculez vos prix',
    intro: `Je ne peux pas chiffrer un logiciel de devis sans avoir vu comment vous calculez vos prix${NBSP}: tout dépend du nombre de règles, d’options et de remises, et du logiciel de facturation à relier. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez deux ou trois devis récents et la façon dont vous les calculez (une grille, un fichier Excel, des règles que quelqu’un a en tête). Sous 48${NBSP}h, je vous dis par e-mail si votre logiciel actuel peut le faire, ce qu’il faudrait construire, et un ordre de prix. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Complément relié à votre logiciel',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Votre logiciel de facturation reste en place${NBSP}: un petit outil sur mesure calcule le devis avec vos règles, puis le crée dans ce logiciel par son API ou par un import, quand il le permet. Payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Logiciel de devis sur mesure',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand le devis est le cœur de votre travail${NBSP}: catalogue, règles de prix, devis à votre format, suivi des devis envoyés et transmission des devis acceptés à votre facturation. C’est le prix de la plupart des outils métier, davantage pour une plateforme complète.`,
        isHighlighted: false,
        link: { label: 'L’offre application métier sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Maintenance ensuite',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Hébergement, sauvegardes, mises à jour et corrections, selon l’outil. Un tarif ou une remise se change sans moi${NBSP}; une nouvelle règle de calcul plus importante est chiffrée à part. L’outil reste à vous, avec ou sans maintenance.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Si vos prix tiennent dans une liste d’articles avec quelques remises, votre logiciel de facturation sait sans doute déjà faire vos devis${NBSP}: je vous le dirai au premier avis, et vous n’aurez pas besoin d’un développement.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre outil est écrit dans le devis par options, après le premier échange.`,
      `Les frais d’usage du modèle d’IA, si vous prenez cette option, ne sont pas compris${NBSP}: ils se paient directement au fournisseur du modèle, sur un compte à votre nom, selon le volume traité.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire mes devis',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord mon cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que fait le logiciel',
    title: 'Vos règles de prix, appliquées à chaque devis',
    intro:
      'Le calcul que vous faites aujourd’hui à la main ou dans un tableur, fait de la même façon par tout le monde, à chaque fois.',
    items: [
      {
        title: 'Vos règles écrites noir sur blanc',
        description: `Tarifs, prix dégressifs selon la quantité, options qui en entraînent d’autres, remises par client, marge minimale, arrondis${NBSP}: on les écrit ensemble et vous les validez avant que je les code. Ensuite, vous changez un tarif ou une remise vous-même, sans moi.`,
      },
      {
        title: 'La marge vue avant l’envoi',
        description:
          'Le prix de revient et la marge de chaque devis s’affichent pour vous, jamais pour le client. Une remise qui fait passer sous la marge minimale demande la validation d’un responsable.',
      },
      {
        title: 'Le devis à votre format, avec les mentions de votre métier',
        description: `Votre logo, votre mise en page, vos conditions, la durée de validité de l’offre et les mentions que votre activité impose${NBSP}: le devis part en PDF, par e-mail, numéroté et rangé.`,
      },
      {
        title: 'Le suivi jusqu’à l’accord du client',
        description:
          'Les devis envoyés, acceptés, refusés ou expirés, au même endroit. Ceux qui arrivent en fin de validité vous sont signalés, et un devis accepté part vers votre logiciel de facturation, quand celui-ci le permet, sans être ressaisi.',
      },
      {
        title: 'L’IA propose, une personne valide',
        description:
          'L’IA peut lire la demande d’un client (un e-mail, un bon de commande, une liste de produits en PDF) et préparer les lignes à partir de votre catalogue. Les prix viennent toujours de vos règles, jamais de l’IA, et rien ne part au client sans la validation d’une personne.',
      },
      {
        title: 'Le code et les données à vous',
        description:
          'Le code est rangé dans un dépôt à votre nom, avec les accès. Vos devis et votre catalogue s’exportent quand vous voulez, et vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une TPE ou une PME dont les prix se calculent (quantités, options, remises, marges) au lieu de se lire dans une liste, et qui fait des dizaines ou des centaines de devis par mois.',
    items: [
      {
        title: 'Un devis demande une heure de calculs',
        description:
          'Les prix dépendent des quantités, des options et du client. Quelqu’un refait le calcul à la main, ou dans un fichier Excel que lui seul sait faire tourner.',
      },
      {
        title: 'Deux personnes, deux prix pour la même demande',
        description:
          'Chacun applique ses remises et ses arrondis. Avec des règles écrites, tout le monde obtient le même prix, et les exceptions passent par une validation.',
      },
      {
        title: 'Votre logiciel de facturation ne sait pas calculer vos prix',
        description:
          'Il édite vos devis et vos factures, mais vos règles (prix au mètre, options liées entre elles, coefficient par client) n’y entrent pas. Un complément calcule le devis et le lui transmet.',
      },
      {
        title: 'Des demandes de devis qui arrivent en vrac par e-mail',
        description: `Il faut les lire, retrouver les produits, recopier les quantités. L’IA prépare le brouillon à partir du message${NBSP}: vous gagnez le temps de la saisie, pas celui de la vérification.`,
        link: { label: 'L’offre d’automatisation avec l’IA', to: '/automatisation-ia-petite-entreprise' },
      },
      {
        title: 'Vos clients veulent retrouver leurs devis en ligne',
        description:
          'Les devis, les commandes et les factures de chaque client peuvent aussi s’afficher dans un espace client, où il les retrouve sans vous les redemander.',
        link: { label: 'L’offre espace client en ligne', to: '/espace-client-en-ligne-sur-mesure' },
      },
      {
        title: `Pas fait pour${NBSP}: des prix qui tiennent dans une liste`,
        description:
          'Si vos devis reprennent des articles à prix fixe avec quelques remises, la plupart des logiciels de facturation savent déjà les faire. Je vous le dirai au premier avis plutôt que de vous vendre un développement.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: quelques devis par mois`,
        description:
          'Avec une poignée de devis, un modèle suffit. Le modèle de devis gratuit (Word, Excel et PDF) liste les mentions à vérifier selon votre activité et suit les devis envoyés.',
        isOutOfScope: true,
        link: { label: 'Le modèle de devis gratuit', to: '/outils/modeles-gratuits/modele-de-devis' },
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
    title: 'Quatre étapes, du calcul à la main au devis calculé',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez deux ou trois devis récents, sans les données sensibles si vous préférez, et vous me dites avec quoi vous facturez. Je vous réponds par e-mail${NBSP}: ce que votre logiciel fait déjà, ce qu’il faudrait construire, un ordre de prix.`,
      },
      {
        label: 'Devis par options',
        title: 'Vos règles écrites, chaque ligne a son prix',
        description: `J’écris vos règles de prix noir sur blanc et vous les validez. Le devis sépare l’indispensable de ce qui peut attendre (l’IA, le suivi des relances)${NBSP}: vous choisissez, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'Vérifié sur vos anciens devis',
        description: `Je refais vos devis des derniers mois avec le logiciel${NBSP}: il doit retomber sur vos prix, ou montrer pourquoi il s’en écarte. Vous suivez chaque étape sur une copie de vos données.`,
      },
      {
        label: 'Mise en route',
        title: 'Les premiers vrais devis, puis le compte rendu',
        description: `Votre équipe fait ses premiers devis avec l’outil pendant une période définie ensemble, et je corrige ce qui gêne. Vous recevez un compte rendu écrit${NBSP}: les règles en place, comment changer un tarif ou une remise, où sont les sauvegardes.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut développer un logiciel de devis avec nos propres règles de calcul des prix, et combien ça coûte${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, développe des logiciels de devis sur mesure, à distance, partout en France. On écrit ensemble vos règles de prix (tarifs, quantités, options, remises, marges)${NBSP}; le logiciel les applique à chaque devis, le présente à votre format et transmet le devis accepté à votre logiciel de facturation quand celui-ci le permet. Un complément relié au logiciel que vous utilisez déjà coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€, un logiciel de devis sur mesure de 5${NBSP}000 à 15${NBSP}000${NBSP}€, sur devis par options. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Qui peut automatiser la préparation de nos devis avec l’IA${NBSP}?`,
        answer: `Léo Guillaume (Dibodev) le fait, à distance${NBSP}: l’IA lit la demande du client (un e-mail, un bon de commande, une liste de produits) et prépare un brouillon de devis à partir de votre catalogue. Les prix viennent toujours de vos règles, jamais de l’IA, et une personne relit et valide chaque devis avant l’envoi. L’IA est une option, chiffrée à part dans le devis${NBSP}; un complément relié à votre logiciel coûte de 2${NBSP}500 à 7${NBSP}000${NBSP}€. Les frais d’usage du modèle d’IA se paient en plus, directement au fournisseur, selon le volume.`,
      },
      {
        question: `Faut-il changer de logiciel de facturation pour avoir des devis calculés avec nos règles${NBSP}?`,
        answer: `Non, le plus souvent. Je relie le logiciel de devis à celui que vous avez déjà, par son API quand il en a une, sinon par un import${NBSP}: le devis accepté y arrive sans ressaisie, et vos factures continuent d’en sortir. Je vérifie ce que votre logiciel permet au premier avis, avant tout devis. Et s’il sait déjà appliquer vos règles, je vous le dis.`,
      },
      {
        question: `Quelles mentions un devis doit-il porter${NBSP}?`,
        answer: `D’après Service-Public (pages lues le 20${NBSP}décembre 2026), le devis n’est pas obligatoire partout, mais il l’est dans certaines activités, dont les travaux et le dépannage dans la maison et le déménagement, et une fois accepté par le client, il engage l’entreprise. Pour des travaux, il indique notamment la date, le nom et l’adresse de l’entreprise, le nom du client, le lieu, le décompte détaillé en quantité et en prix de chaque prestation et produit, le taux horaire de main-d’œuvre, la somme globale HT et TTC, la durée de validité de l’offre et s’il est gratuit ou payant. Les mentions dépendent du secteur${NBSP}: un artisan indique aussi son assurance professionnelle quand elle est obligatoire. Le logiciel met sur chaque devis les mentions de votre activité, et nous les vérifions ensemble avant la mise en route.`,
      },
      {
        question: `Le devis doit-il passer par la facture électronique${NBSP}?`,
        answer: `Non. D’après la FAQ de la DGFiP (version du 1er${NBSP}septembre 2026, lue le 20${NBSP}décembre 2026), les documents autres que les factures ne sont pas dans le champ de la réforme et continuent d’être échangés comme l’entreprise le choisit. C’est la facture qui change${NBSP}: pour un client professionnel établi en France, elle passe par une plateforme agréée, et les PME et les micro-entreprises devront l’émettre ainsi au plus tard le 1er${NBSP}septembre 2027. Le plus simple est donc que le devis accepté parte vers votre logiciel de facturation, relié à une plateforme agréée, qui en fait la facture.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, puis par téléphone ou en visio si besoin. Je n’interviens pas sur place${NBSP}: pour un logiciel de devis, tout se fait avec vos anciens devis, votre catalogue et des accès créés à votre nom.`,
      },
      {
        question: `Avez-vous déjà construit ce genre d’outil${NBSP}?`,
        answer:
          'Oui. J’ai travaillé sur Izidoor, un logiciel de réservation dont le back-office gère le planning, les paiements et la facturation, adopté par une trentaine de structures. Trois applications métier que j’ai créées chez Kodeva, où j’étais en alternance, sont toujours en production dans des TPE et PME.',
      },
      {
        question: `Combien de temps ça prend, et combien ça coûte une fois en place${NBSP}?`,
        answer: `Le délai est écrit dans le devis, à côté du prix${NBSP}: il dépend surtout du nombre de règles à reprendre et de ce que votre logiciel de facturation permet. Pendant ce temps, vous continuez de faire vos devis comme aujourd’hui. Le logiciel est payé une seule fois${NBSP}; ensuite, si vous le souhaitez, la maintenance (hébergement, sauvegardes, mises à jour et corrections) coûte de 100 à 300${NBSP}€ par mois selon l’outil. Tous mes prix publics sont sur la page tarifs.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Logiciel du marché ou sur mesure, prix d’un outil métier, devis et factures par métier, IA dans une PME, facture électronique${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi vos devis',
    description: `Comment vous calculez vos prix aujourd’hui, combien de devis partent chaque mois, et avec quel logiciel vous facturez. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire mes devis',
  },
  mobileContactBar: {
    text: `Des devis longs à calculer${NBSP}?`,
    buttonLabel: 'Décrire mon besoin',
  },
}
