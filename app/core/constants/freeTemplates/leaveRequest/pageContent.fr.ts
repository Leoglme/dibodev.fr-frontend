import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  DEPARTURE_ORDER_SOURCE,
  FAMILY_EVENT_LEAVE_SOURCE,
  LEAVE_PERIOD_SOURCE,
  LEAVE_REFUSAL_SOURCE,
  LEAVE_REQUEST_TEMPLATE_DOCX_PATH,
  LEAVE_REQUEST_TEMPLATE_PDF_PATH,
  LEAVE_REQUEST_TEMPLATE_UPDATED_AT,
  LEAVE_REQUEST_TEMPLATE_XLSX_PATH,
  PUBLIC_HOLIDAY_DURING_LEAVE_SOURCE,
  UNPAID_LEAVE_SOURCE,
} from '~/core/constants/freeTemplates/leaveRequest/pageShared'
import { NBSP } from '~/core/constants/typography'

export const LEAVE_REQUEST_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Demande de congé${NBSP}: modèle gratuit Word, PDF et Excel`,
    description: `Demande de congé ou d’absence gratuite en Word et PDF, lettre de congé sans solde et réponse, planning des congés Excel avec les soldes calculés.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Modèle de demande de congé ou d’absence, de lettre de congé sans solde et de planning des congés',
  },
  breadcrumbLabel: 'Demande de congé',
  shareImage: {
    titleLines: ['Demande de congé', 'modèle gratuit à imprimer'],
    highlight: 'Demande de congé',
    subtitle:
      'Formulaire de demande et lettres de congé sans solde en Word et PDF, planning et compteur des congés en Excel',
    badge: 'Gratuit, sans inscription',
    icon: 'fileText',
    alt: `Modèle de demande de congé gratuit${NBSP}: formulaire de demande et lettres de congé sans solde en Word et PDF, planning des congés en Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Demande de congé',
    titleAfter: `${NBSP}: modèle gratuit Word, PDF et Excel (+ lettre de congé sans solde et planning des congés)`,
    reassurances: [
      'Congés payés, RTT, sans solde, événement familial',
      'Planning des congés de l’équipe dans l’Excel',
      'Sans inscription ni e-mail',
    ],
    aboutTitle: 'À propos du modèle',
    description: `Un formulaire d’une page pour toute absence prévue${NBSP}: congés payés, RTT, congé sans solde, événement familial ou autre. Le salarié remplit le haut et signe, l’employeur répond dans le cadre du bas, et chacun garde un exemplaire. En page${NBSP}2, la lettre de demande de congé sans solde et la réponse de l’employeur. L’Excel tient le planning des congés de l’équipe, le compteur de chaque salarié et le journal des demandes${NBSP}: les jours et les soldes se calculent seuls.`,
    authorIntro: 'Modèle préparé par',
    authorBio:
      'développeur d’applications métier près de Rennes. J’ai lu le Code du travail sur les congés payés et les congés pour événements familiaux, puis les fiches Service-Public et du Code du travail numérique sur le refus, le congé sans solde et les jours fériés, pour que le formulaire suive ces règles.',
    updatedAt: LEAVE_REQUEST_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les salariés qui demandent un congé, et pour les dirigeants, les responsables et les services RH qui y répondent. Trois fichiers, sans inscription${NBSP}: le PDF s’imprime, le Word prend votre en-tête, l’Excel compte les jours, les soldes et les absences de l’équipe.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: LEAVE_REQUEST_TEMPLATE_PDF_PATH,
        format: `PDF, 2${NBSP}pages, à imprimer`,
      },
      {
        label: 'Télécharger la version Excel',
        href: LEAVE_REQUEST_TEMPLATE_XLSX_PATH,
        format: `Excel, 3${NBSP}feuilles, jours et soldes calculés`,
      },
      {
        label: 'Télécharger la version Word',
        href: LEAVE_REQUEST_TEMPLATE_DOCX_PATH,
        format: `Word, 2${NBSP}pages, modifiable`,
      },
    ],
    footnote: `Modèle libre d’utilisation, à adapter à votre convention collective et à vos accords d’entreprise. Ce n’est pas un conseil juridique${NBSP}: en cas de doute ou de litige, demandez l’avis d’un juriste.`,
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Un formulaire de demande, deux lettres de congé sans solde et un planning des congés',
    intro: `Le PDF et le Word tiennent sur deux pages A4${NBSP}: la demande de congé ou d’absence avec la décision de l’employeur, puis les deux lettres du congé sans solde et un mémo des règles. L’Excel en fait un outil d’équipe${NBSP}: planning des congés, compteur par salarié et journal des demandes.`,
    documents: [
      {
        title: 'Demande de congé ou d’absence',
        format: `Page${NBSP}1 du PDF et du Word`,
        items: [
          `Entreprise, numéro de la demande, date de réception${NBSP}; salarié, poste ou service, personne à qui la demande est adressée, remplaçant pendant l’absence`,
          `Nature en une case${NBSP}: congés payés, RTT, congé sans solde, événement familial (mariage ou PACS, naissance ou adoption, décès, autre) ou autre absence, avec le rappel des durées minimales de l’article L3142-4`,
          `Dates${NBSP}: premier et dernier jour d’absence, dès le matin ou à partir de midi, toute la journée ou jusqu’à midi, reprise du travail, nombre de jours en jours ouvrables ou en jours ouvrés`,
          'Solde avant la demande, jours demandés et solde après, pour les congés payés, les RTT ou un autre compteur',
          `Observations (dossiers à transmettre), case «${NBSP}justificatif joint${NBSP}», signature du salarié et visa de réception`,
          `Décision de l’employeur${NBSP}: accordé, refusé ou reporté à d’autres dates, motif, date et mode de la réponse, signature`,
        ],
      },
      {
        title: 'Lettres de congé sans solde et mémo des règles',
        format: `Page${NBSP}2 du PDF et du Word`,
        items: [
          `Lettre de demande de congé sans solde, du salarié à l’employeur${NBSP}: dates, reprise, prolongation possible en option, passation des dossiers, sans motif à donner`,
          `Réponse de l’employeur à cocher${NBSP}: acceptation (contrat suspendu sans être rompu, retour sur le même emploi ou un emploi similaire), refus ou autre période proposée`,
          `Cadre de suivi${NBSP}: demande remise le, réponse donnée le, reprise prévue le`,
          `Mémo des règles lues le 6${NBSP}décembre 2026${NBSP}: période de prise des congés, ordre des départs, modification des dates déjà fixées, ce que décide la convention collective`,
        ],
      },
      {
        title: 'Planning des congés, compteur et journal des demandes',
        format: `Excel, 3${NBSP}feuilles, sans équivalent dans le PDF`,
        items: [
          `«${NBSP}Planning des congés${NBSP}»${NBSP}: 20${NBSP}salariés en lignes, 12${NBSP}mois en colonnes à partir du mois choisi en case jaune, les jours accordés et les jours en attente de chacun, le total du mois et le nombre de salariés absents`,
          `Jours fériés des deux années de la période calculés seuls, Pâques, Ascension et Pentecôte comprises, avec «${NBSP}Oui${NBSP}» ou «${NBSP}Non${NBSP}» selon qu’ils sont chômés chez vous, et les deux jours propres à l’Alsace-Moselle`,
          `«${NBSP}Compteur${NBSP}»${NBSP}: mois de travail effectif, congés payés acquis (2,5${NBSP}jours ouvrables par mois, 30 au plus, réglables), report, jours en plus, jours accordés, solde, solde si tout ce qui attend est accordé, et RTT`,
          `«${NBSP}Journal des demandes${NBSP}»${NBSP}: 100${NBSP}demandes avec date, salarié, nature, du, au, demi-journée, jours calculés, décision, date de réponse, et un contrôle qui signale un chevauchement, plus de 24${NBSP}jours ouvrables d’affilée, un solde insuffisant ou des dates hors des 12${NBSP}mois du planning`,
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Une demande de congé en quatre étapes',
    intro: `Le formulaire passe du salarié à son responsable et à la personne qui tient le compteur, puis revient signé. Dans l’Excel, vous ne tapez que dans les cases blanches et jaunes${NBSP}: les jours, les soldes et le planning suivent.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Le salarié remplit le haut et signe',
        description: `Nom, poste, la personne à qui la demande est adressée et celle qui vous remplace${NBSP}; une seule case de nature par demande, puis le premier et le dernier jour d’absence, la demi-journée s’il y a lieu et la date de reprise. Comptez les jours en jours ouvrables ou en jours ouvrés, comme votre entreprise. Datez et signez.`,
      },
      {
        label: 'Étape 2',
        title: 'Le responsable accuse réception et vérifie le solde',
        description: `Celui qui reçoit la demande la date et la vise${NBSP}: c’est un accusé de réception, pas encore la réponse. Avec la personne qui tient le compteur, il remplit le solde avant et après la demande, pour les congés payés, les RTT ou un autre compteur. La feuille «${NBSP}Compteur${NBSP}» de l’Excel donne ces chiffres pour chaque salarié.`,
      },
      {
        label: 'Étape 3',
        title: 'L’employeur répond par écrit, avant le départ',
        description: `Cochez accordé, refusé ou reporté, avec les nouvelles dates proposées et le motif d’un refus ou d’un report, puis la date et le mode de la réponse (en main propre, e-mail, courrier). Signez, rendez un exemplaire au salarié et gardez l’autre. Pour un congé sans solde, prenez plutôt les deux lettres de la page${NBSP}2.`,
      },
      {
        label: 'Étape 4',
        title: 'Le journal et le planning de l’équipe suivent',
        description: `Notez chaque demande sur une ligne du journal de l’Excel${NBSP}: salarié, nature, dates, demi-journée, décision. Les jours se comptent sans les dimanches ou les week-ends, ni les jours fériés chômés${NBSP}; une demande «${NBSP}Accordé${NBSP}» remplit le planning mois par mois et le compteur du salarié, et une colonne signale un chevauchement ou un solde insuffisant.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que la règle impose',
    title: `Période, ordre des départs, refus${NBSP}: les règles d’une demande de congé`,
    intro: `Six règles qui pèsent sur une demande de congé${NBSP}: quand la poser, qui fixe l’ordre des départs, quand l’employeur peut refuser, comment compter les jours. Je les ai lues le 6${NBSP}décembre 2026 sur des sources officielles. Votre convention collective ou un accord d’entreprise peut fixer d’autres règles ou prévoir mieux, et ce modèle n’est pas un conseil juridique.`,
    facts: [
      {
        contextLabel: 'Code du travail, L3141-13 et D3141-5',
        title: 'Une période de prise annoncée deux mois à l’avance',
        text: `Les congés payés se prennent dans une période qui comprend toujours celle du 1er${NBSP}mai au 31${NBSP}octobre. Un accord d’entreprise ou, à défaut, de branche la fixe${NBSP}; sans accord, c’est l’employeur, après avis du comité social et économique s’il en existe un. Les salariés la connaissent au moins deux mois avant son ouverture${NBSP}: c’est dans cette période que se placent les dates d’une demande de congés payés.`,
        sourceName: LEAVE_PERIOD_SOURCE.name,
        sourceUrl: LEAVE_PERIOD_SOURCE.url,
      },
      {
        contextLabel: 'Code du travail, L3141-16 et D3141-6',
        title: 'L’ordre des départs, connu un mois avant',
        text: `Sans accord collectif qui en décide, l’employeur fixe l’ordre des départs en tenant compte de la situation de famille, de l’ancienneté chez lui et d’une activité chez un ou plusieurs autres employeurs. Chaque salarié le reçoit, par tout moyen, un mois avant son départ. Ensuite, sauf circonstances exceptionnelles, l’employeur ne peut plus modifier l’ordre et les dates de départ moins d’un mois avant la date prévue${NBSP}; un accord collectif peut fixer d’autres délais.`,
        sourceName: DEPARTURE_ORDER_SOURCE.name,
        sourceUrl: DEPARTURE_ORDER_SOURCE.url,
      },
      {
        contextLabel: 'Refus de l’employeur',
        title: 'Un refus possible, s’il n’est pas abusif',
        text: `L’employeur peut refuser les dates demandées, mais son refus ne doit pas être abusif${NBSP}: la continuité du service, une forte activité dans l’entreprise ou des circonstances exceptionnelles peuvent le justifier, dans le respect de la convention collective. Le congé se prend alors à une autre date. Un congé pour un événement familial, comme un mariage, une naissance ou un décès, ne peut pas être refusé. D’où les cases «${NBSP}refusé${NBSP}» et «${NBSP}reporté${NBSP}», avec un motif et d’autres dates.`,
        sourceName: LEAVE_REFUSAL_SOURCE.name,
        sourceUrl: LEAVE_REFUSAL_SOURCE.url,
      },
      {
        contextLabel: 'Congé sans solde',
        title: `Pas prévu par la loi${NBSP}: l’accord de l’employeur décide`,
        text: `Le congé sans solde n’est pas prévu par la loi. Si votre convention collective l’organise, l’employeur suit ses règles${NBSP}; sinon, il faut son accord, et il peut refuser sans avoir à se justifier. Pendant le congé, le contrat de travail est suspendu sans être rompu, le salaire n’est pas versé et le salarié ne peut pas exercer d’activité qui concurrence celle de son employeur. À la fin, il retrouve son emploi ou un emploi similaire, avec une rémunération au moins équivalente.`,
        sourceName: UNPAID_LEAVE_SOURCE.name,
        sourceUrl: UNPAID_LEAVE_SOURCE.url,
      },
      {
        contextLabel: 'Jours ouvrables ou jours ouvrés',
        title: 'Un jour férié chômé ne se décompte pas des congés',
        text: `Une semaine compte 6${NBSP}jours ouvrables, en général du lundi au samedi, ou 5${NBSP}jours ouvrés, en général du lundi au vendredi. Les congés peuvent se compter en jours ouvrés si les droits restent au moins égaux à ceux calculés en jours ouvrables. Un jour férié habituellement chômé dans l’entreprise qui tombe pendant les congés payés ne se décompte pas${NBSP}; s’il est habituellement travaillé, il se décompte. Dans l’Excel, la colonne «${NBSP}Chômé chez vous${NBSP}?${NBSP}» règle chaque jour férié.`,
        sourceName: PUBLIC_HOLIDAY_DURING_LEAVE_SOURCE.name,
        sourceUrl: PUBLIC_HOLIDAY_DURING_LEAVE_SOURCE.url,
      },
      {
        contextLabel: 'Code du travail, L3142-4',
        title: `Événements familiaux${NBSP}: des minimums en jours ouvrables`,
        text: `Un accord collectif fixe la durée de ces congés, sans descendre sous les minimums du Code${NBSP}: 4${NBSP}jours pour son mariage ou un PACS, 1${NBSP}jour pour le mariage d’un enfant, 3${NBSP}jours pour une naissance ou l’arrivée d’un enfant placé en vue de son adoption, 3${NBSP}jours pour le décès du conjoint, du partenaire de PACS, du concubin, d’un parent, d’un beau-parent, d’un frère ou d’une sœur. Pour le décès d’un enfant, 12${NBSP}jours, ou 14 s’il avait moins de 25${NBSP}ans ou s’il était lui-même parent${NBSP}; pour l’annonce d’un handicap, d’une pathologie chronique nécessitant un apprentissage thérapeutique ou d’un cancer chez un enfant, 10${NBSP}jours. Ce sont des jours ouvrables.`,
        sourceName: FAMILY_EVENT_LEAVE_SOURCE.name,
        sourceUrl: FAMILY_EVENT_LEAVE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Demande de congé${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle de demande de congé est-il vraiment gratuit${NBSP}?`,
        answer: `Oui. Le Word, le PDF et l’Excel se téléchargent sans inscription ni adresse e-mail, et vous pouvez les modifier, les imprimer et les réutiliser autant que vous voulez. Seule contrepartie${NBSP}: une ligne «${NBSP}modèle proposé par Dibodev${NBSP}» en pied de page, que vous pouvez retirer.`,
      },
      {
        question: `Demande de congé ou demande d’absence${NBSP}: quel formulaire${NBSP}?`,
        answer: `Le même. La page${NBSP}1 couvre toute absence prévue${NBSP}: congés payés, c’est-à-dire le congé annuel, RTT, congé sans solde, événement familial ou autre absence, comme une récupération. Pour des congés payés, je n’ai trouvé aucun texte qui impose une forme${NBSP}: Service-Public dit seulement que le salarié informe l’employeur des dates qu’il souhaite prendre. Le formulaire signé des deux côtés garde la trace des dates demandées et de la réponse. Faites une demande par période d’absence, avec une seule nature cochée.`,
      },
      {
        question: `Comment rédiger une lettre de demande de congé sans solde${NBSP}?`,
        answer: `Donnez les dates de début et de fin, la date de reprise et, si vous le souhaitez, la possibilité de prolonger${NBSP}: ce sont les points que Service-Public conseille d’écrire, avec les conditions du retour. Vous n’avez pas à donner de motif, et il n’existe pas de délai de prévenance, sauf si votre convention collective organise ce congé. Remettez la lettre en main propre contre signature ou envoyez-la par courrier, et gardez-en une copie${NBSP}: l’écrit servira de preuve. La page${NBSP}2 du modèle contient cette lettre et la réponse de l’employeur, à cocher${NBSP}: acceptation, refus ou autre période.`,
      },
      {
        question: `Combien de temps à l’avance demander ses congés${NBSP}?`,
        answer: `Je n’ai trouvé aucun délai légal pour la demande elle-même, ni pour la réponse de l’employeur${NBSP}: regardez votre convention collective, vos accords d’entreprise ou la note de service qui ouvre la période. Deux repères existent${NBSP}: la période de prise est connue au moins deux mois avant son ouverture, et l’ordre des départs est communiqué à chacun un mois avant son départ. Demander tôt laisse à l’employeur le temps de répondre avant ces échéances.`,
      },
      {
        question: `Que faire si l’employeur ne répond pas${NBSP}?`,
        answer: `Selon le Code du travail numérique, si l’employeur connaissait les dates demandées et n’a formulé aucun refus, le salarié qui part en congé ne commet pas de faute, et son absence n’est pas un abandon de poste. Mieux vaut pourtant une réponse écrite${NBSP}: le cadre «${NBSP}Décision de l’employeur${NBSP}» et le visa de réception de la page${NBSP}1 servent à cela. Gardez un exemplaire daté de votre demande.`,
      },
      {
        question: `Combien de jours de congés payés par an${NBSP}?`,
        answer: `Chaque mois de travail effectif donne 2,5${NBSP}jours ouvrables, soit 30${NBSP}jours ouvrables, 5${NBSP}semaines, pour une année complète, et un résultat à virgule s’arrondit à l’entier supérieur. La période de référence va du 1er${NBSP}juin au 31${NBSP}mai, sauf autres dates fixées par accord, et les congés se prennent dès l’embauche, dans le respect de la période de prise et de l’ordre des départs. Pendant un arrêt pour maladie non professionnelle, le salarié acquiert aussi des congés, dans la limite de 2${NBSP}jours ouvrables par mois, 24 par an. La feuille «${NBSP}Compteur${NBSP}» de l’Excel fait ce calcul, avec les réglages en case jaune.`,
      },
      {
        question: `Peut-on poser ses congés en plusieurs fois${NBSP}?`,
        answer: `Oui, dans certaines limites. On ne pose pas plus de 24${NBSP}jours ouvrables d’affilée, sauf dérogation individuelle prévue par le Code du travail (article L3141-17), et un congé d’au moins 12${NBSP}jours ouvrables se prend en continu entre le 1er${NBSP}mai et le 31${NBSP}octobre. Au-delà de 12${NBSP}jours, le congé principal peut se fractionner avec l’accord du salarié, qui n’est pas nécessaire pendant la fermeture de l’établissement. Selon Service-Public, les jours du congé principal pris en dehors de cette période donnent 1${NBSP}jour de plus pour 3 à 5${NBSP}jours, et 2 pour 6${NBSP}jours ou plus. Le journal de l’Excel signale une demande de plus de 24${NBSP}jours ouvrables.`,
      },
      {
        question: `Comment fonctionne la version Excel${NBSP}?`,
        answer: `Trois feuilles reliées. Dans «${NBSP}Planning des congés${NBSP}», vous choisissez le premier mois en case jaune, le décompte en jours ouvrables ou ouvrés et les jours fériés chômés chez vous, puis vous écrivez les noms${NBSP}: ils passent dans le compteur et dans la liste du journal. Dans «${NBSP}Journal des demandes${NBSP}», une ligne par demande${NBSP}: les jours se calculent, et une demande «${NBSP}Accordé${NBSP}» remplit le planning et le compteur. «${NBSP}Compteur${NBSP}» donne les droits, les jours accordés et le solde de chacun, avec une alerte si le solde devient négatif. Les lignes «${NBSP}Exemple${NBSP}» montrent le calcul${NBSP}: effacez-les.`,
      },
      {
        question: `Et pour toute une équipe${NBSP}?`,
        answer: `Pour quelques salariés, le formulaire et l’Excel suffisent. Au-delà, ressaisir chaque demande, vérifier les chevauchements et tenir les soldes à jour prend du temps, surtout quand les congés doivent aussi apparaître dans le planning de la semaine et dans les fiches de pointage. Le test «${NBSP}Quel logiciel de planning et de pointage${NBSP}?${NBSP}» part de votre équipe et de vos horaires pour vous dire quel type de logiciel choisir, congés compris, et combien prévoir.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand les demandes arrivent par e-mail, par SMS et sur papier, que chaque accord se recopie dans le planning puis dans le compteur, et que personne ne sait plus quel solde est le bon, un outil où le salarié demande, le responsable valide et le planning se met à jour vous évite de tout ressaisir. Décrivez-moi votre organisation${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: 'Comparer les logiciels de planning et de pointage',
  },
}
