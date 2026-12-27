import type { DibodevReliabilityPageContent } from '~/core/types/DibodevReliabilityPage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026 on the outside pages each proof links to (see `DIBODEV_RELIABILITY_PAGE_OFFICIAL_SOURCES`).
export const DIBODEV_RELIABILITY_PAGE_CONTENT_FR: DibodevReliabilityPageContent = {
  meta: {
    title: `Dibodev est-il fiable${NBSP}? Qui fait le travail, quoi vérifier`,
    description: `Dibodev est l’entreprise individuelle de Léo Guillaume, près de Rennes${NBSP}: il fait seul le travail, et le code est à vous. Premier avis gratuit, 400${NBSP}€ par jour.`,
    inLanguage: 'fr-FR',
  },
  breadcrumbLabel: `Dibodev est-il fiable${NBSP}?`,
  shareImage: {
    titleLines: ['Dibodev est-il fiable ?', 'Qui fait le travail'],
    highlight: 'fiable',
    subtitle: 'Ce que vous pouvez vérifier vous-même, avec les liens',
    badge: 'Un seul interlocuteur',
    alt: `Dibodev est-il fiable${NBSP}? Qui fait le travail, et ce que vous pouvez vérifier${NBSP}: la page de Léo Guillaume, développeur freelance près de Rennes`,
  },
  hero: {
    titlePart1: 'Dibodev est-il ',
    titleHighlight1: 'fiable',
    titlePart2: `${NBSP}? Qui fait le travail, et ce que vous pouvez vérifier`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et Dibodev est mon entreprise individuelle, créée le 20 juin 2025 et enregistrée sous le SIREN 988${NBSP}307${NBSP}906. C’est moi qui fais le travail, du premier échange à la maintenance, sans sous-traitance. Le code, les accès et les comptes sont à votre nom. Chaque point de cette page renvoie à une page que vous pouvez vérifier vous-même.`,
    ctaText: 'Discuter de mon projet',
    secondaryCtaText: 'Voir ce que vous pouvez vérifier',
    reassurances: [
      `Entreprise déclarée, SIREN 988${NBSP}307${NBSP}906`,
      'Un seul interlocuteur, sans sous-traitance',
      'Le code et les accès à votre nom',
    ],
  },
  proofs: {
    eyebrow: 'À vérifier vous-même',
    title: 'Ce que vous pouvez vérifier sans me croire sur parole',
    intro: 'Chaque ligne renvoie à la page où vous pouvez le lire. Liens vérifiés le 20 décembre 2026.',
    nameColumnLabel: 'Quoi',
    detailColumnLabel: 'Ce que vous y lisez',
    linkColumnLabel: 'Où le vérifier',
    items: {
      companyRegistration: {
        name: 'L’inscription de l’entreprise',
        detail: `Une entreprise individuelle au nom de Léo Guillaume, SIREN 988${NBSP}307${NBSP}906, créée le 20 juin 2025, en activité, à Saint-Erblon (35230). Le nom Dibodev n’y figure pas${NBSP}: l’entreprise est enregistrée à mon nom.`,
        linkLabel: 'Annuaire des Entreprises, site de l’État',
      },
      legalNotice: {
        name: 'Les mentions légales',
        detail: `L’éditeur du site, Léo Guillaume, entrepreneur individuel (micro-entreprise), son SIRET 988${NBSP}307${NBSP}906${NBSP}00020 et l’hébergeur, OVH.`,
        linkLabel: 'Mentions légales de dibodev.fr',
      },
      franceNumListing: {
        name: 'Activateur France Num',
        detail:
          'Dibodev est référencé dans l’annuaire des Activateurs France Num, l’initiative de l’État pour le numérique des TPE et PME, depuis octobre 2026.',
        linkLabel: 'Fiche sur francenum.gouv.fr',
      },
      joomlaDirectoryListing: {
        name: 'L’annuaire des prestataires Joomla',
        detail: 'Dibodev figure dans l’annuaire des prestataires du site officiel de Joomla.',
        linkLabel: 'Fiche sur community.joomla.org (en anglais)',
      },
      pressArticle: {
        name: 'Un article de presse',
        detail: 'Bretagne Économique, le média des CCI de Bretagne, m’a consacré un portrait le 5 novembre 2026.',
        linkLabel: 'Lire l’article',
      },
      storyblokCaseStudy: {
        name: 'Une étude de cas Storyblok',
        detail:
          'Storyblok, le CMS qui gère les articles et les projets de ce site, présente dibodev.fr parmi ses études de cas.',
        linkLabel: 'Lire l’étude de cas (en anglais)',
      },
      maltReview: {
        name: 'Un avis client',
        detail: 'Un avis 5 sur 5, laissé le 6 mai 2026 sur mon profil Malt par le CTO de PrePeers.',
        linkLabel: 'Voir l’avis sur Malt',
      },
      wikidataEntry: {
        name: 'La fiche Wikidata',
        detail: 'La fiche de Dibodev donne son SIREN, sa date de création, son site et son fondateur, Léo Guillaume.',
        linkLabel: 'Fiche Wikidata de Dibodev',
      },
      githubProfile: {
        name: 'Du code public',
        detail: 'Mon profil GitHub, ouvert en novembre 2020, et mes dépôts de code publics.',
        linkLabel: 'Profil GitHub',
      },
    },
  },
  ownership: {
    eyebrow: 'Le code, les accès, les comptes',
    title: 'Ce qui vous appartient',
    intro:
      'Ces engagements sont déjà écrits sur mes pages de service. Chaque carte renvoie à la page où vous pouvez les relire.',
    items: {
      codeAndAccess: {
        title: 'Le code et les accès à votre nom',
        description: `Nom de domaine, hébergement, administration, code${NBSP}: tout est à votre nom.`,
        linkLabel: 'Voir la page Tarifs',
      },
      sourceCodeAndData: {
        title: 'Un outil qui vous appartient',
        description: 'Le code source et vos données sont à votre nom, hébergés où vous le souhaitez.',
        linkLabel: 'Voir la page Application métier',
      },
      repositoryAndStoreAccounts: {
        title: 'Le dépôt et les comptes à votre nom',
        description:
          'Le code est rangé dans un dépôt à votre nom, avec les accès au serveur. Pour une application mobile, le compte développeur Apple et le compte Google Play sont créés au nom de votre entreprise.',
        linkLabel: 'Voir la page Application mobile',
      },
      optionalMaintenance: {
        title: 'La maintenance n’est pas obligatoire',
        description: 'Vous pouvez changer de développeur quand vous voulez, moi compris.',
        linkLabel: 'Voir la page Maintenance',
      },
    },
  },
  limits: {
    eyebrow: 'Les limites, dites franchement',
    title: 'Ce qu’il faut savoir avant de me confier un projet',
    intro: 'Travailler avec une entreprise d’une seule personne a des limites. Les voici, avec ce qui les compense.',
    items: {
      singlePerson: {
        title: 'Une seule personne, mais rien de bloqué chez moi',
        descriptionTemplate: `Je travaille seul${NBSP}: si je ne suis plus disponible, aucun collègue ne prend le relais. Mais le code, les accès et les comptes sont à votre nom, et le code est écrit avec des outils courants, comme Vue.js, Nuxt, TypeScript ou Node.js, qu’un autre développeur peut reprendre. Reprendre les projets laissés par d’autres, c’est d’ailleurs une partie de mon travail.`,
        linkLabel: 'Comment je reprends un projet',
      },
      youngCompany: {
        title: 'Une entreprise jeune, un métier qui ne l’est pas',
        descriptionTemplate: `Dibodev a été créée en juin 2025. D’abord cuisinier, je me suis reconverti dans le développement en 2017 et je développe depuis {years}${NBSP}ans. Depuis {professionalYears}${NBSP}ans, je conçois des logiciels de gestion et des plateformes, d’abord chez Kodeva puis chez Izidoor, aujourd’hui chez Dibodev.`,
        linkLabel: 'Lire mon parcours',
      },
      fewPublicReviews: {
        title: 'Peu d’avis publics, mais des projets à voir',
        descriptionTemplate:
          'Mon profil Malt n’affiche qu’un avis, 5 sur 5. Pour le reste, mes références sont les projets présentés sur ce site, avec ce qui a été fait pour chacun.',
        linkLabel: 'Voir les projets',
      },
    },
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Vos questions avant de me confier un projet',
    questions: [
      {
        question: `Dibodev est-il fiable${NBSP}?`,
        answer: `Vous pouvez le vérifier vous-même. Dibodev est l’entreprise individuelle de Léo Guillaume, c’est-à-dire la mienne${NBSP}: créée le 20 juin 2025 près de Rennes, enregistrée sous le SIREN 988${NBSP}307${NBSP}906 et en activité d’après l’Annuaire des Entreprises de l’État. Dibodev est référencé comme Activateur France Num depuis octobre 2026, Bretagne Économique, le média des CCI de Bretagne, m’a consacré un portrait le 5 novembre 2026, et un avis client 5 sur 5 est publié sur mon profil Malt. Je développe depuis 2017, et le code, les accès et les comptes de vos projets sont à votre nom.`,
      },
      {
        question: `Qui fait le travail${NBSP}?`,
        answer:
          'Moi, Léo Guillaume, et personne d’autre. Je lis votre message, je vous réponds, je conçois et je développe l’outil, puis je m’occupe de la maintenance si vous la voulez. Pas de commercial, pas de chef de projet intermédiaire, pas de sous-traitance.',
      },
      {
        question: `Le code m’appartient-il${NBSP}?`,
        answer: `Oui. Nom de domaine, hébergement, administration, code${NBSP}: tout est à votre nom. Le code est rangé dans un dépôt à votre nom, avec les accès au serveur, et pour une application mobile, le compte développeur Apple et le compte Google Play sont créés au nom de votre entreprise. Vous pouvez changer de développeur quand vous voulez, moi compris.`,
      },
      {
        question: `Que se passe-t-il si Léo n’est plus disponible${NBSP}?`,
        answer: `Rien ne reste bloqué chez moi${NBSP}: le code, les accès et les comptes sont à votre nom, et vous recevez le code source, les accès à l’hébergement et une documentation. Le code est écrit avec des outils courants, comme Vue.js, Nuxt, TypeScript ou Node.js, qu’un autre développeur peut reprendre${NBSP}: c’est un travail que je fais moi-même pour des projets laissés par d’autres. Et la maintenance n’est pas obligatoire.`,
      },
      {
        question: `Où est Dibodev et travaille-t-il à distance${NBSP}?`,
        answer: `Dibodev est basé à Saint-Erblon, près de Rennes, en Ille-et-Vilaine. Je travaille uniquement à distance, partout en France${NBSP}: les échanges se font par e-mail d’abord, par téléphone ensuite.`,
      },
      {
        question: `Comment vérifier l’entreprise${NBSP}?`,
        answer: `Cherchez le SIREN 988${NBSP}307${NBSP}906 dans l’Annuaire des Entreprises, le site de l’État (annuaire-entreprises.data.gouv.fr)${NBSP}: vous y trouvez une entreprise individuelle au nom de Léo Guillaume, en activité, créée le 20 juin 2025 à Saint-Erblon. Le nom Dibodev n’y apparaît pas, car l’entreprise est enregistrée à mon nom${NBSP}: le lien se fait par le SIREN, que donnent les mentions légales de dibodev.fr et la fiche Wikidata de Dibodev.`,
      },
      {
        question: `Dibodev a-t-il une assurance responsabilité civile professionnelle${NBSP}?`,
        answer:
          'Oui. Je suis assuré en responsabilité civile professionnelle (RC Pro), par un contrat souscrit chez Orus, et je vous envoie l’attestation d’assurance sur simple demande, avant de signer ou pour le référencement fournisseur de votre service achats.',
      },
      {
        question: `Comment le prix est-il fixé${NBSP}?`,
        answer: `Dans un devis, après un premier échange${NBSP}: rien n’est commencé avant votre accord. Le premier avis est gratuit, sous 48${NBSP}h. Pour vous situer, une application métier sur mesure coûte de 5${NBSP}000 à 15${NBSP}000${NBSP}€, une automatisation ou un agent IA à partir de 2${NBSP}500${NBSP}€, la maintenance de 100 à 300${NBSP}€ par mois, et en régie, mon tarif est de 400${NBSP}€ par jour. Prix nets, TVA non applicable (art. 293 B du CGI).`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour choisir un développeur',
    intro: 'Des guides pour comparer les options, prévoir le budget et savoir ce que vous devez recevoir.',
  },
  contactCta: {
    title: `Une question avant de vous décider${NBSP}?`,
    description: `Je vous donne un premier avis gratuit par e-mail, sous 48${NBSP}h, puis nous en parlons au téléphone si c’est utile. Posez-moi toutes les questions qui vous font hésiter.`,
    button: 'Demander un premier avis gratuit',
  },
  mobileContactBar: {
    text: `Une question avant de signer${NBSP}?`,
    buttonLabel: 'Poser ma question',
  },
}
