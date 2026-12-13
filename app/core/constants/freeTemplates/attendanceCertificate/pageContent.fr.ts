import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  ATTENDANCE_CERTIFICATE_TEMPLATE_DOCX_PATH,
  ATTENDANCE_CERTIFICATE_TEMPLATE_PDF_PATH,
  ATTENDANCE_CERTIFICATE_TEMPLATE_UPDATED_AT,
  ATTENDANCE_CERTIFICATE_TEMPLATE_XLSX_PATH,
  FALSE_CERTIFICATE_PENALTY_SOURCE,
  FUNDED_TRAINING_EVIDENCE_SOURCE,
  INTERNSHIP_CERTIFICATE_MODEL_SOURCE,
  INTERNSHIP_HOST_DUTIES_SOURCE,
  MANDATORY_TRAINING_WORKING_TIME_SOURCE,
} from '~/core/constants/freeTemplates/attendanceCertificate/pageShared'
import { NBSP } from '~/core/constants/typography'

export const ATTENDANCE_CERTIFICATE_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Attestation de présence${NBSP}: modèle gratuit Word, PDF, Excel`,
    description: `Attestation de présence gratuite pour une formation, une réunion, un événement ou un stage, en Word, PDF et Excel, avec les heures calculées.`,
    inLanguage: 'fr-FR',
    schemaAbout:
      'Modèle d’attestation de présence à une formation, une réunion ou un événement, avec une attestation de fin de stage et un registre des attestations',
  },
  breadcrumbLabel: 'Attestation de présence',
  shareImage: {
    titleLines: ['Attestation de présence', 'modèle gratuit à remplir'],
    highlight: 'Attestation de présence',
    subtitle: 'Attestation de présence et attestation de stage en Word, PDF et Excel, avec les heures calculées',
    badge: 'Gratuit, sans inscription',
    icon: 'clipboard',
    alt: `Modèle d’attestation de présence gratuit${NBSP}: attestation de formation, de réunion ou de stage en Word, PDF et Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Attestation de présence',
    titleAfter: `${NBSP}: modèle gratuit Word, PDF et Excel (+${NBSP}attestation de stage)`,
    reassurances: ['Présence + fin de stage', 'Heures et durée calculées', 'Sans inscription ni e-mail'],
    aboutTitle: 'À propos du modèle',
    description: `Un participant vous demande une preuve qu’il a suivi votre formation, votre réunion ou votre journée${NBSP}: pour son employeur, son dossier ou ses heures. Ce modèle est écrit pour l’organisateur qui doit la signer, et qui veut n’attester que ce qu’il peut prouver${NBSP}: des dates, des heures, une présence entière ou partielle. La page${NBSP}1 est l’attestation de présence, la page${NBSP}2 l’attestation de fin de stage, que l’organisme d’accueil doit remettre${NBSP}; l’Excel calcule les heures et tient le registre des attestations remises.`,
    authorIntro: 'Modèle préparé par',
    authorBio:
      'développeur d’applications métier près de Rennes. Avant d’écrire ce modèle, j’ai lu ce que Service-Public dit de l’attestation de stage et de la durée d’un stage, et ce que le Code du travail dit des formations financées et des formations obligatoires.',
    updatedAt: ATTENDANCE_CERTIFICATE_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les formateurs, les organismes de formation, les entreprises qui organisent une réunion, une journée ou un séminaire, et celles qui accueillent un stagiaire. Trois fichiers, aucun formulaire à remplir${NBSP}: le Word se modifie librement, le PDF s’imprime, l’Excel compte les heures.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: ATTENDANCE_CERTIFICATE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: ATTENDANCE_CERTIFICATE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 2 feuilles, heures calculées',
      },
      {
        label: 'Télécharger la version Word',
        href: ATTENDANCE_CERTIFICATE_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, modifiable',
      },
    ],
    footnote: `Modèle libre d’utilisation, à adapter à votre activité. Si un financeur prend en charge votre formation, il peut demander un document à lui${NBSP}: vérifiez-le avant. Ce n’est pas un conseil juridique${NBSP}: pour un cas particulier, demandez à un juriste.`,
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Une attestation de présence, une attestation de stage et, dans l’Excel, le calcul des heures',
    intro: `Le PDF et le Word tiennent sur deux pages A4${NBSP}: l’attestation de présence au recto, l’attestation de stage et un mémo au verso. L’Excel fait les comptes que le papier ne fait pas${NBSP}: la durée de chaque journée, le total, le taux de présence et le registre de toutes les attestations remises.`,
    documents: [
      {
        title: 'Attestation de présence',
        format: `Page 1 du PDF et du Word, feuille «${NBSP}Attestation${NBSP}» de l’Excel`,
        items: [
          `En-tête${NBSP}: organisateur, numéro et date de l’attestation, référence de la convention, du devis ou du dossier`,
          `L’action${NBSP}: formation, réunion, événement, atelier ou autre, son intitulé, qui l’anime, sur place ou à distance, le lieu et un cadre pour le programme`,
          'Le participant, sa fonction, son entreprise et son statut',
          `Un tableau de dix journées${NBSP}: matin et après-midi, de quelle heure à quelle heure, durée, et une colonne pour les retards, départs anticipés et absences`,
          'Le total des heures face aux heures prévues, puis le texte d’attestation avec deux cases, présence entière ou partielle, et la pièce que l’organisateur garde',
          'La signature et le cachet, et le rappel de ce que risque une attestation inexacte',
        ],
      },
      {
        title: 'Attestation de stage et mémo',
        format: 'Page 2 du PDF et du Word',
        items: [
          `Les rubriques du modèle de Service-Public${NBSP}: organisme d’accueil, stagiaire, formation suivie et établissement, dates de début et de fin`,
          `La durée effective totale, avec la conversion${NBSP}: heures de présence, jours (7${NBSP}heures = 1${NBSP}jour), mois (22${NBSP}jours = 1${NBSP}mois)`,
          `Le montant total de la gratification versée, ou «${NBSP}sans objet${NBSP}»`,
          'Un cadre facultatif pour les missions confiées au stagiaire',
          `Un mémo en quatre points${NBSP}: ce qu’une attestation prouve, les formations financées, les formations obligatoires et le stage`,
        ],
      },
      {
        title: 'Heures calculées et registre des attestations',
        format: `Feuilles «${NBSP}Attestation${NBSP}» et «${NBSP}Registre des attestations${NBSP}» de l’Excel`,
        items: [
          'Vous tapez les heures de début et de fin, la durée de chaque journée et le total se calculent, avec le taux de présence et une alerte en cas de présence partielle',
          'En bas, les heures de présence d’un stagiaire se convertissent en jours et en mois',
          'Le registre garde une ligne par attestation remise (participant, action, dates, heures prévues et présentes, date de remise, pièce conservée)',
          'En tête du registre, le nombre d’attestations, le total des heures, les présences partielles et les attestations sans pièce conservée',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Établir une attestation de présence en quatre étapes',
    intro: `Le PDF se remplit à la main, le Word et l’Excel à l’écran. Une règle simple guide tout le reste${NBSP}: n’attestez que ce qu’une trace tenue pendant l’action peut prouver.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Faire signer une feuille pendant l’action',
        description: `L’attestation se fonde sur une trace tenue sur le moment${NBSP}: une feuille d’émargement signée par les participants à chaque séance, ou le relevé de connexion d’une session à distance. Sans elle, vous attestez de mémoire. La feuille de présence et la feuille d’émargement sont deux autres modèles gratuits du site.`,
      },
      {
        label: 'Étape 2',
        title: 'Reporter les heures réelles',
        description: `Notez, jour par jour, l’heure d’arrivée et de départ réelles, pas celles du programme. Dans l’Excel, le total se calcule et se compare aux heures prévues${NBSP}; un retard ou un départ anticipé se note dans la colonne «${NBSP}Observation${NBSP}».`,
      },
      {
        label: 'Étape 3',
        title: 'Cocher entière ou partielle, puis signer',
        description: `Cochez «${NBSP}sur toute la durée prévue${NBSP}» seulement si le total le dit. Indiquez la pièce que vous gardez, signez avec votre nom et votre fonction, et apposez le cachet. Une attestation par participant.`,
      },
      {
        label: 'Étape 4',
        title: 'Remettre et garder la trace',
        description: `Remettez l’attestation au participant et notez-la au registre de l’Excel, avec la date de remise et la pièce conservée. Pour un stagiaire, remplissez la page${NBSP}2 à la fin du stage${NBSP}: l’organisme d’accueil doit la lui remettre.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que la règle impose',
    title: 'Ce que la loi dit d’une attestation de présence et de stage',
    intro: `Signer une attestation engage celui qui la signe, et le stage a ses propres règles. Six points comptent${NBSP}; ils résument les pages officielles lues le jour de la mise à jour et ne remplacent pas l’avis d’un juriste.`,
    facts: [
      {
        contextLabel: 'Code pénal, 441-7',
        title: 'Une attestation inexacte est un délit',
        text: `Le Code pénal punit d’un an d’emprisonnement et de 15${NBSP}000${NBSP}€ d’amende le fait d’établir une attestation ou un certificat faisant état de faits matériellement inexacts. Service-Public le rappelle sur son formulaire d’attestation de témoin. Pour une attestation de présence, cela veut dire${NBSP}: pas d’heures que personne n’a suivies, pas de journée entière pour une demi-journée.`,
        sourceName: FALSE_CERTIFICATE_PENALTY_SOURCE.name,
        sourceUrl: FALSE_CERTIFICATE_PENALTY_SOURCE.url,
      },
      {
        contextLabel: 'Fin de stage',
        title: 'L’attestation de stage est obligatoire',
        text: `À la fin du stage, l’organisme d’accueil remet au stagiaire une attestation de stage. Elle mentionne la durée totale du stage et, si nécessaire, le montant total de la gratification versée. L’employeur tient aussi à jour la liste des conventions de stage et inscrit les stagiaires dans une partie à part du registre unique du personnel.`,
        sourceName: INTERNSHIP_HOST_DUTIES_SOURCE.name,
        sourceUrl: INTERNSHIP_HOST_DUTIES_SOURCE.url,
      },
      {
        contextLabel: 'Durée d’un stage',
        title: `7 heures font un jour, 22${NBSP}jours font un mois`,
        text: `La durée d’un stage se compte en présence effective du stagiaire dans l’organisme d’accueil${NBSP}: 7${NBSP}heures de présence, consécutives ou non, représentent une journée, et 22${NBSP}jours de présence représentent un mois. La durée maximale de 6${NBSP}mois est atteinte dès 924${NBSP}heures de présence effective dans l’année d’enseignement. L’Excel fait cette conversion.`,
        sourceName: INTERNSHIP_HOST_DUTIES_SOURCE.name,
        sourceUrl: INTERNSHIP_HOST_DUTIES_SOURCE.url,
      },
      {
        contextLabel: 'Modèle de Service-Public',
        title: 'Ce que l’attestation de stage contient',
        text: `Le modèle d’attestation de stage de Service-Public demande l’organisme d’accueil et son signataire, le stagiaire, la formation suivie et l’organisme de formation, puis les dates de début et de fin du stage, sa durée totale en mois ou en semaines et le montant total de la gratification. La page${NBSP}2 du modèle reprend ces rubriques et ajoute le détail du calcul.`,
        sourceName: INTERNSHIP_CERTIFICATE_MODEL_SOURCE.name,
        sourceUrl: INTERNSHIP_CERTIFICATE_MODEL_SOURCE.url,
      },
      {
        contextLabel: 'Code du travail, R6332-26',
        title: 'Une formation financée a ses propres justificatifs',
        text: `Un opérateur de compétences vérifie qu’une action qu’il finance a bien été réalisée à partir de pièces justificatives fixées par arrêté, et peut en demander d’autres. Si elles manquent, il ne prend pas en charge la dépense. Une attestation de présence faite à votre façon ne remplace donc pas le document que votre financeur demande${NBSP}: demandez-lui lequel avant la formation.`,
        sourceName: FUNDED_TRAINING_EVIDENCE_SOURCE.name,
        sourceUrl: FUNDED_TRAINING_EVIDENCE_SOURCE.url,
      },
      {
        contextLabel: 'Code du travail, L6321-2',
        title: 'Une formation obligatoire est du temps de travail',
        text: `Une formation qui conditionne l’exercice d’une activité ou d’une fonction, en application d’une convention internationale ou d’une loi ou d’un règlement, est du temps de travail effectif, et l’entreprise maintient la rémunération pendant qu’elle a lieu. L’attestation de présence garde alors la trace des heures suivies par le salarié.`,
        sourceName: MANDATORY_TRAINING_WORKING_TIME_SOURCE.name,
        sourceUrl: MANDATORY_TRAINING_WORKING_TIME_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Attestation de présence${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle d’attestation de présence est-il vraiment gratuit${NBSP}?`,
        answer: `Oui. Le Word, le PDF et l’Excel se téléchargent sans inscription ni adresse e-mail, et vous pouvez les modifier, les imprimer et les réutiliser autant que vous voulez. Seule contrepartie${NBSP}: une ligne «${NBSP}modèle proposé par Dibodev${NBSP}» en pied de page, que vous pouvez retirer.`,
      },
      {
        question: `Que doit contenir une attestation de présence${NBSP}?`,
        answer: `Qui atteste (l’organisateur, son signataire et sa fonction), qui était présent, à quelle action, à quelles dates et pour combien d’heures, si la présence a été entière ou partielle, puis la date, la signature et le cachet. Ajoutez une référence (convention, devis, dossier) pour que le document se rattache à l’action. La page${NBSP}1 du modèle suit cet ordre.`,
      },
      {
        question: `Qui signe l’attestation de présence${NBSP}?`,
        answer: `L’organisateur de l’action, ou la personne qui le représente${NBSP}: le responsable de l’organisme de formation, le formateur, le président de la réunion. Le signataire atteste un fait qu’il peut prouver${NBSP}: le Code pénal punit l’attestation qui fait état de faits matériellement inexacts. Le participant, lui, signe la feuille d’émargement pendant l’action, pas l’attestation.`,
      },
      {
        question: `Attestation de présence et feuille d’émargement${NBSP}: quelle différence${NBSP}?`,
        answer: `La feuille d’émargement est signée par les participants pendant l’action${NBSP}: c’est la trace. L’attestation est rédigée ensuite par l’organisateur, pour une personne, à partir de cette trace${NBSP}: c’est la preuve qu’on remet. Gardez les deux ensemble. La feuille d’émargement est un autre modèle gratuit du site.`,
      },
      {
        question: `L’attestation de présence suffit-elle pour une formation financée par l’OPCO ou le CPF${NBSP}?`,
        answer: `Pas forcément. Le Code du travail prévoit que l’opérateur de compétences contrôle les actions qu’il finance à partir de pièces justificatives fixées par arrêté, et qu’il peut en demander d’autres. Chaque financeur dit lesquelles il attend${NBSP}: demandez-lui la liste et son modèle éventuel avant l’action, puis utilisez cette attestation en plus, pour le participant.`,
      },
      {
        question: `Faut-il remettre une attestation à la fin d’un stage${NBSP}?`,
        answer: `Oui, l’organisme d’accueil la remet au stagiaire à la fin du stage. Elle mentionne la durée totale du stage et, si nécessaire, le montant total de la gratification versée. La page${NBSP}2 du modèle reprend les rubriques du modèle de Service-Public et ajoute la conversion des heures de présence en jours et en mois.`,
      },
      {
        question: `Comment calculer la durée d’un stage en jours et en mois${NBSP}?`,
        answer: `On part des heures de présence effective. 7${NBSP}heures de présence, consécutives ou non, font une journée, et 22${NBSP}jours de présence font un mois${NBSP}: 308${NBSP}heures, par exemple, font 44${NBSP}jours, soit 2${NBSP}mois. La limite de 6${NBSP}mois est atteinte à 924${NBSP}heures dans l’année d’enseignement. L’Excel fait le calcul en bas de la première feuille.`,
      },
      {
        question: `Comment fonctionne la version Excel${NBSP}?`,
        answer: `Deux feuilles. «${NBSP}Attestation${NBSP}»${NBSP}: vous tapez les heures du matin et de l’après-midi de chaque journée, et la durée, le total et le taux de présence se calculent, avec la conversion en jours et en mois pour un stage. «${NBSP}Registre des attestations${NBSP}»${NBSP}: une ligne par attestation remise, et le haut de la feuille compte les attestations, les heures, les présences partielles et celles sans pièce conservée.`,
      },
      {
        question: `Et quand les attestations se comptent par dizaines${NBSP}?`,
        answer: `Pour une formation de temps en temps, le registre suffit. Quand vous en organisez chaque semaine, que les émargements se recopient à la main et que chaque financeur veut ses pièces, un logiciel qui fait signer en ligne et produit les attestations vous fait gagner du temps. Le test «${NBSP}Quel logiciel pour mon organisme de formation${NBSP}?${NBSP}» vous dit en six questions lequel choisir.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand chaque session se fait émarger sur papier, que les heures se recopient dans l’Excel puis dans chaque attestation, et qu’un financeur demande ses propres pièces, un outil qui fait signer en ligne et sort les attestations d’un clic vous évite la ressaisie. Décrivez-moi votre activité${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: 'Comparer les logiciels pour organisme de formation',
  },
}
