import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  BUSINESS_TRAVEL_TIME_SOURCE,
  LONG_DISTANCE_TRAVEL_SOURCE,
  MISSION_ACCIDENT_SOURCE,
  MISSION_ORDER_TEMPLATE_DOCX_PATH,
  MISSION_ORDER_TEMPLATE_PDF_PATH,
  MISSION_ORDER_TEMPLATE_UPDATED_AT,
  MISSION_ORDER_TEMPLATE_XLSX_PATH,
  POSTED_EMPLOYEE_SOURCE,
  SYNTEC_MISSION_ORDER_SOURCE,
  TEMPORARY_ASSIGNMENT_SOURCE,
} from '~/core/constants/freeTemplates/missionOrder/pageShared'
import { NBSP } from '~/core/constants/typography'

export const MISSION_ORDER_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Ordre de mission${NBSP}: modèle vierge gratuit Word, PDF, Excel`,
    description: `Ordre de mission vierge et exemple rempli, gratuits en Word, PDF et Excel${NBSP}: déplacement professionnel, ordre permanent, frais et avance. Sans inscription.`,
    inLanguage: 'fr-FR',
    schemaAbout:
      'Modèle d’ordre de mission pour le déplacement professionnel d’un salarié, avec un ordre permanent et un état de fin de mission',
  },
  breadcrumbLabel: 'Ordre de mission',
  shareImage: {
    titleLines: ['Ordre de mission', 'modèle gratuit à remplir'],
    highlight: 'Ordre de mission',
    subtitle:
      'Ordre de mission, ordre permanent et état de fin de mission en Word, PDF et Excel, avec un registre qui calcule les écarts',
    badge: 'Gratuit, sans inscription',
    icon: 'fileText',
    alt: `Modèle d’ordre de mission gratuit${NBSP}: ordre ponctuel, ordre permanent et état de fin de mission en Word, PDF et Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Ordre de mission',
    titleAfter: `${NBSP}: modèle gratuit PDF, Word et Excel (+ ordre permanent et état de fin de mission)`,
    reassurances: [
      'Ordre ponctuel + ordre permanent',
      'Registre avec écarts de coût calculés',
      'Sans inscription ni e-mail',
    ],
    aboutTitle: 'À propos du modèle',
    description: `Un ordre de mission dit, avant le départ, qui part, où, quand, pour quoi faire, avec quel transport et qui paie quoi. Ce modèle est écrit pour l’employeur d’une petite entreprise privée qui envoie un salarié chez un client, sur un chantier, à un salon ou en formation, pas pour un agent de la fonction publique. La page 1 est l’ordre ponctuel, la page 2 l’ordre permanent et l’état de fin de mission à rendre au retour${NBSP}; l’Excel ajoute le registre des ordres et un récapitulatif par salarié.`,
    authorIntro: 'Modèle préparé par',
    authorBio:
      'développeur d’applications métier près de Rennes. Avant de dessiner les cases, j’ai lu sur Légifrance et le Code du travail numérique ce que disent le temps de déplacement, l’accident pendant une mission, le grand déplacement et la convention Syntec, et sur Service-Public ce qui change hors de France.',
    updatedAt: MISSION_ORDER_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les artisans, les entreprises de services, les bureaux d’études et les PME dont les salariés partent chez un client, sur un chantier, à un salon ou en formation. Trois fichiers, aucun formulaire à remplir${NBSP}: le Word se modifie librement, le PDF s’imprime vierge, l’Excel calcule la durée, le total prévu et l’écart entre coût prévu et coût réel.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: MISSION_ORDER_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: MISSION_ORDER_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, écarts calculés',
      },
      {
        label: 'Télécharger la version Word',
        href: MISSION_ORDER_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, modifiable',
      },
    ],
    footnote: `Modèle libre d’utilisation, à adapter à votre entreprise et à votre convention collective. Ce n’est pas un conseil juridique${NBSP}: pour un cas particulier, demandez à un juriste.`,
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title:
      'Un ordre de mission, un ordre permanent, un état de fin de mission et, dans l’Excel, le registre des ordres',
    intro: `Le PDF et le Word tiennent sur deux pages A4${NBSP}: l’ordre ponctuel au recto, l’ordre permanent, l’état de fin de mission et un mémo des règles au verso. L’Excel reprend l’ordre avec un exemple rempli, puis ajoute deux feuilles que le papier ne sait pas faire${NBSP}: le registre de tous les ordres, avec l’écart entre coût prévu et coût réel, et un récapitulatif par salarié.`,
    documents: [
      {
        title: 'Ordre de mission',
        format: `Page 1 du PDF et du Word, feuille «${NBSP}Ordre de mission${NBSP}» de l’Excel`,
        items: [
          'Numéro de l’ordre, date, imputation (service, chantier, client), entreprise et SIRET, nom et fonction de qui ordonne la mission',
          `Le salarié${NBSP}: nom, fonction, service, lieu de travail habituel et commune de résidence, d’où se mesure la distance`,
          `La mission${NBSP}: objet, client ou site, contact sur place, adresse, collègues du déplacement, numéro où joindre le salarié, et des cases pour l’étranger (pays, document A1, passeport ou visa)`,
          `Dates et heures prévues du départ, du début et de la fin de la mission sur place et du retour, depuis l’entreprise ou le domicile${NBSP}; durée en jours et en nuits`,
          `Distance et temps en transports en commun, avec une case «${NBSP}pas de retour possible le soir${NBSP}»${NBSP}; dans l’Excel, une ligne dit si le grand déplacement est présumé`,
          'Transport en sept cases, du train au véhicule personnel, immatriculation et puissance fiscale, attestation d’assurance vue, nuits, hôtel et repas',
          'Frais pris en charge poste par poste, au réel ou au forfait, montant prévu et total, avance versée, carte de paiement remise, puis les deux signatures',
        ],
      },
      {
        title: 'Ordre permanent et état de fin de mission',
        format: 'Page 2 du PDF et du Word',
        items: [
          `Ordre permanent${NBSP}: période de validité, zone couverte (départements, France entière, pays), déplacements couverts, transports autorisés, avance permanente`,
          `Les déplacements qui demandent quand même l’accord du responsable${NBSP}: nuit sur place, étranger, au-delà d’un nombre de jours que vous fixez`,
          `État de fin de mission${NBSP}: départ et retour réels, ce qui a été fait, suites à donner, accident éventuel et à qui il a été signalé`,
          'Frais engagés, prévu, réel et écart, avec un renvoi à la note de frais pour le détail ligne par ligne',
          `Un mémo de ce que l’ordre aide à prouver${NBSP}: accident pendant la mission, temps de déplacement, grand déplacement, affectation temporaire, mission en Europe`,
        ],
      },
      {
        title: 'Registre des ordres et récapitulatif par salarié',
        format: `Feuilles «${NBSP}Registre des ordres${NBSP}» et «${NBSP}Récap par salarié${NBSP}» de l’Excel, sans équivalent dans le PDF`,
        items: [
          `50 lignes d’ordres${NBSP}: numéro, date, salarié, destination, objet, dates de début et de fin, transport, coût prévu, coût réel, avance versée, état de fin rendu ou non`,
          'Jours de mission, écart en euros et en pourcentage calculés, en rouge pour un dépassement, en vert pour une économie',
          `Une colonne de suivi qui se remplit seule${NBSP}: à venir, en cours, état de fin à rendre, coût réel à saisir, clôturé, ou numéro en double`,
          'En tête du registre, le nombre d’ordres, de missions en cours et à venir, d’états de fin attendus, et l’écart total',
          `Récapitulatif de l’année choisie en case jaune${NBSP}: ordres, jours, coût prévu et réel, écart et avances par salarié, avec un contrôle des noms oubliés`,
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Remplir un ordre de mission en quatre étapes',
    intro: `Le PDF se remplit à la main, le Word et l’Excel à l’écran. Remplissez l’ordre avant le départ, avec le salarié qui part${NBSP}: il connaît souvent mieux que vous les horaires de train et le temps de route.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Dire qui part, où et pour quoi faire',
        description: `Donnez un numéro à l’ordre et notez à quoi l’imputer${NBSP}: un client, un chantier, un service. Puis le salarié, sa fonction, sa commune de résidence, et l’objet de la mission en une phrase concrète. Ajoutez l’adresse exacte et le contact sur place${NBSP}: c’est ce que le salarié cherchera en arrivant.`,
      },
      {
        label: 'Étape 2',
        title: 'Fixer les dates, les heures et le transport',
        description: `Notez le départ, le début et la fin de la mission sur place et le retour, avec l’heure et le lieu de chacun. Le temps de trajet qui dépasse le trajet habituel donne droit à une contrepartie${NBSP}: les heures écrites ici en sont la base. Cochez le transport et, pour un véhicule personnel, demandez l’attestation d’assurance.`,
      },
      {
        label: 'Étape 3',
        title: 'Prévoir l’hébergement, les repas et l’avance',
        description: `Dites qui réserve l’hôtel, comment les repas sont pris en charge et quels postes l’entreprise paie, au réel sur justificatifs ou au forfait. Les limites des forfaits changent${NBSP}: lisez celles en vigueur sur le site de l’Urssaf avant de choisir. Si vous versez une avance, notez son montant et sa date.`,
      },
      {
        label: 'Étape 4',
        title: 'Signer avant le départ, faire le point au retour',
        description: `L’employeur et le salarié signent l’ordre avant le départ, l’entreprise en garde une copie. Au retour, le salarié remplit l’état de fin de mission et la note de frais avec ses justificatifs${NBSP}; dans l’Excel, vous reportez le coût réel dans le registre et l’écart se calcule.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que la règle impose',
    title: 'Ce que le droit dit d’un ordre de mission et d’un déplacement',
    intro: `Dans une entreprise privée, l’ordre de mission n’est pas un formulaire officiel. Six règles l’entourent pourtant, du départ au retour${NBSP}; elles résument les textes lus le jour de la mise à jour et ne remplacent ni votre convention collective ni l’avis d’un juriste.`,
    facts: [
      {
        contextLabel: 'Convention Syntec, art. 11.1',
        title: 'Imposé par certaines conventions, pas par le Code du travail',
        text: `Je n’ai trouvé aucun article du Code du travail qui impose un ordre de mission dans une entreprise privée. Certaines conventions collectives le font. Celle des bureaux d’études techniques, dite Syntec, demande à l’employeur d’informer le salarié, avant le départ, des conditions de sa mission en établissant un ordre de mission. Elle admet un ordre permanent quand le contrat amène le salarié à se rendre sur plusieurs sites dans la même journée. Lisez la vôtre.`,
        sourceName: SYNTEC_MISSION_ORDER_SOURCE.name,
        sourceUrl: SYNTEC_MISSION_ORDER_SOURCE.url,
      },
      {
        contextLabel: 'Cour de cassation, 3 février 2010',
        title: 'Une affectation temporaire, à trois conditions',
        text: `Affecter occasionnellement un salarié hors du secteur où il travaille d’habitude, ou au-delà de sa clause de mobilité, peut ne pas modifier son contrat, mais à trois conditions${NBSP}: l’affectation sert l’intérêt de l’entreprise, elle est justifiée par des circonstances exceptionnelles, et le salarié est informé à l’avance, dans un délai raisonnable, de son caractère temporaire et de sa durée prévisible. Un ordre daté, remis avant le départ avec ses dates de début et de fin, garde la trace de cette information.`,
        sourceName: TEMPORARY_ASSIGNMENT_SOURCE.name,
        sourceUrl: TEMPORARY_ASSIGNMENT_SOURCE.url,
      },
      {
        contextLabel: 'Code du travail, L3121-4',
        title: 'Le temps de trajet en plus se compense',
        text: `Le temps de déplacement pour se rendre sur le lieu d’exécution du contrat n’est pas du temps de travail effectif. Quand il dépasse le temps normal de trajet entre le domicile et le lieu habituel de travail, il donne droit à une contrepartie, en repos ou en argent, et la part qui tombe pendant l’horaire de travail ne fait perdre aucun salaire. Un accord collectif fixe cette contrepartie${NBSP}; à défaut, l’employeur la fixe après consultation du comité social et économique (articles L3121-7 et L3121-8).`,
        sourceName: BUSINESS_TRAVEL_TIME_SOURCE.name,
        sourceUrl: BUSINESS_TRAVEL_TIME_SOURCE.url,
      },
      {
        contextLabel: 'Cour de cassation, 12 octobre 2017',
        title: 'Protégé pendant toute la mission, vie courante comprise',
        text: `Service-Public le rappelle${NBSP}: un accident survenu pendant une mission professionnelle, même hors de l’entreprise, peut être reconnu comme accident du travail. La Cour de cassation précise que le salarié en mission est protégé pendant tout le temps de la mission, pendant un acte professionnel comme pendant un acte de la vie courante, sauf si l’employeur ou la caisse prouve qu’il l’avait interrompue pour un motif personnel. Dans l’affaire jugée, un salarié en mission à l’étranger s’était blessé en dansant dans une discothèque à 3${NBSP}heures du matin${NBSP}: l’employeur n’a pas prouvé de motif personnel.`,
        sourceName: MISSION_ACCIDENT_SOURCE.name,
        sourceUrl: MISSION_ACCIDENT_SOURCE.url,
      },
      {
        contextLabel: 'Arrêté du 4 septembre 2025, art. 5',
        title: `Grand déplacement${NBSP}: 50${NBSP}km et 1${NBSP}h${NBSP}30`,
        text: `Pour les cotisations sociales, le salarié en mission est en grand déplacement quand il ne peut pas regagner chaque jour sa résidence habituelle. C’est présumé quand le lieu de mission est à 50${NBSP}km au moins de sa résidence et que les transports en commun ne permettent pas de faire le trajet en moins de 1${NBSP}h${NBSP}30, trajet aller ou retour${NBSP}; à défaut, des circonstances de fait peuvent le montrer. Au-delà de trois mois sur un même lieu, la part déductible des indemnités baisse${NBSP}: 85${NBSP}% jusqu’au 24e${NBSP}mois, 70${NBSP}% jusqu’au 60e, plus rien ensuite. Les montants changent${NBSP}: lisez ceux en vigueur sur le site de l’Urssaf.`,
        sourceName: LONG_DISTANCE_TRAVEL_SOURCE.name,
        sourceUrl: LONG_DISTANCE_TRAVEL_SOURCE.url,
      },
      {
        contextLabel: 'Union européenne, EEE, Suisse',
        title: 'Une mission en Europe passe par le document A1',
        text: `Un salarié envoyé travailler temporairement dans un autre pays de l’Union européenne, de l’Espace économique européen ou en Suisse reste affilié à la sécurité sociale française. L’employeur demande un certificat de détachement depuis son compte en ligne sur le site de l’Urssaf, ou à la MSA au régime agricole, puis remet au salarié le document A1. Selon Service-Public, ce détachement ne dépasse pas 24${NBSP}mois en principe. La page ne fixe aucun délai${NBSP}: le plus sûr est de faire la demande dès que la mission est décidée.`,
        sourceName: POSTED_EMPLOYEE_SOURCE.name,
        sourceUrl: POSTED_EMPLOYEE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Ordre de mission${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle d’ordre de mission est-il vraiment gratuit${NBSP}?`,
        answer: `Oui. Le Word, le PDF et l’Excel se téléchargent sans inscription ni adresse e-mail, et vous pouvez les modifier, les imprimer et les réutiliser autant que vous voulez. Seule contrepartie${NBSP}: une ligne «${NBSP}modèle proposé par Dibodev${NBSP}» en pied de page, que vous pouvez retirer.`,
      },
      {
        question: `L’ordre de mission est-il obligatoire${NBSP}?`,
        answer: `Je n’ai trouvé aucun article du Code du travail qui l’impose à une entreprise privée. Votre convention collective peut le demander${NBSP}: celle des bureaux d’études techniques, dite Syntec, exige un ordre de mission avant le départ. Ce modèle est fait pour le salarié d’une entreprise privée, pas pour un agent de la fonction publique. Même sans obligation, l’ordre écrit est la preuve la plus simple des dates, des horaires et de ce que l’entreprise prend en charge.`,
      },
      {
        question: `Que doit contenir un ordre de mission${NBSP}?`,
        answer: `Je n’ai trouvé aucun texte général qui en fixe le contenu. En pratique${NBSP}: qui ordonne la mission et à qui, son objet, le lieu, les dates et heures de départ et de retour, le transport, l’hébergement, les repas, les frais pris en charge et leur mode de remboursement, l’avance éventuelle, puis les deux signatures. Si votre convention collective en parle, ajoutez ce qu’elle demande.`,
      },
      {
        question: `Avez-vous un exemple d’ordre de mission rempli${NBSP}?`,
        answer: `Oui, dans l’Excel${NBSP}: la première feuille est remplie pour un technicien qui part trois jours installer une machine chez un client, en train, avec deux nuits d’hôtel et une avance sur frais. La feuille calcule la durée, les nuits, le total prévu et le reste à rembourser, et dit si le grand déplacement est présumé. Le registre contient trois ordres d’exemple. Remplacez-les par les vôtres.`,
      },
      {
        question: `Comment fonctionne la version Excel${NBSP}?`,
        answer: `Trois feuilles. «${NBSP}Ordre de mission${NBSP}»${NBSP}: vous remplissez les cases blanches, des listes proposent les choix, et la durée, le total prévu et le reste après l’avance se calculent. «${NBSP}Registre des ordres${NBSP}»${NBSP}: une ligne par ordre, l’écart entre coût prévu et coût réel et le suivi se calculent d’après la date du jour. «${NBSP}Récap par salarié${NBSP}»${NBSP}: vous écrivez l’année et les noms, le reste se remplit. Pour un deuxième ordre, dupliquez la première feuille.`,
      },
      {
        question: `Qu’est-ce qu’un ordre de mission permanent${NBSP}?`,
        answer: `Un seul ordre qui couvre les déplacements répétés d’un salarié pendant une période, dans une zone et pour des motifs donnés, au lieu d’un ordre par déplacement. La convention Syntec le prévoit quand le contrat amène le salarié sur plusieurs sites dans la même journée. Le modèle le place en page 2${NBSP}: période de validité, zone, motifs, transports autorisés, avance permanente, et les cas qui demandent quand même l’accord du responsable.`,
      },
      {
        question: `Ordre de mission, état de fin de mission, note de frais${NBSP}: quelle différence${NBSP}?`,
        answer: `L’ordre de mission se signe avant le départ${NBSP}: il dit ce qui est prévu et ce que l’entreprise prend en charge. L’état de fin de mission se remplit au retour${NBSP}: horaires réels, travail fait, suites à donner, frais engagés comparés au prévu. La note de frais détaille ensuite chaque dépense avec son justificatif, déduit l’avance et sert au remboursement. Les trois se rangent ensemble, sous le numéro de l’ordre.`,
      },
      {
        question: `Le temps de trajet d’une mission est-il payé${NBSP}?`,
        answer: `Ce n’est pas du temps de travail effectif, mais la part qui dépasse le temps normal de trajet entre le domicile et le lieu habituel de travail donne droit à une contrepartie, en repos ou en argent (article L3121-4 du Code du travail), et la part qui tombe pendant l’horaire de travail ne fait perdre aucun salaire. La contrepartie se fixe par accord collectif ou, à défaut, par l’employeur après consultation du CSE. Notez les heures réelles dans l’état de fin de mission.`,
      },
      {
        question: `Et quand les déplacements se multiplient${NBSP}?`,
        answer: `Pour quelques missions par mois, l’Excel suffit${NBSP}: un ordre par déplacement, une ligne au registre. Quand vos techniciens partent chaque jour chez des clients différents, avec des tournées, des bons d’intervention à faire signer et des factures à suivre, les ordres papier ne suivent plus. Le test «${NBSP}Quel logiciel de gestion d’interventions${NBSP}?${NBSP}» de la page outil vous dit lequel choisir.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand les ordres partent par e-mail, que les billets, les hôtels et les avances vivent dans trois fichiers différents et que les notes de frais arrivent un mois après le retour, un outil qui relie l’ordre, les réservations, l’état de fin de mission et le remboursement vous évite de tout recouper à la main. Décrivez-moi vos déplacements${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: 'Comparer les logiciels de gestion d’interventions',
  },
}
