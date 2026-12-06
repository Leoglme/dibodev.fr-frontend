import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  ANNUAL_CLOSURE_SOURCE,
  INTERNAL_MEMO_TEMPLATE_DOCX_PATH,
  INTERNAL_MEMO_TEMPLATE_PDF_PATH,
  INTERNAL_MEMO_TEMPLATE_UPDATED_AT,
  INTERNAL_MEMO_TEMPLATE_XLSX_PATH,
  SAFETY_INSTRUCTIONS_SOURCE,
  WORK_RULES_FILING_REMOVED_SOURCE,
  WORK_RULES_MEMO_SOURCE,
  WORK_RULES_PROCEDURE_SOURCE,
} from '~/core/constants/freeTemplates/internalMemo/pageShared'
import { EMPLOYMENT_CONTRACT_CHANGE_SOURCE } from '~/core/constants/freeTemplates/jobDescription/pageShared'
import { NBSP } from '~/core/constants/typography'

export const INTERNAL_MEMO_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Note de service${NBSP}: modèle gratuit Word, Excel, PDF + exemples`,
    description: `Note de service et note d’information gratuites en Word, PDF et Excel${NBSP}: 3 exemples rédigés (congés, horaires, sécurité) et registre des notes.`,
    inLanguage: 'fr-FR',
    schemaAbout:
      'Modèle de note de service et de note d’information à remplir, avec trois exemples rédigés et un registre des notes',
  },
  breadcrumbLabel: 'Note de service',
  shareImage: {
    titleLines: ['Note de service', 'modèle gratuit à remplir'],
    highlight: 'Note de service',
    subtitle: 'Note de service en Word, PDF et Excel, avec trois exemples rédigés et le registre des notes',
    badge: 'Gratuit, sans inscription',
    icon: 'fileText',
    alt: `Modèle de note de service gratuit${NBSP}: note à remplir et trois exemples en Word, PDF et Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Note de service',
    titleAfter: `${NBSP}: modèle gratuit Word, PDF et Excel (+ 3 exemples rédigés)`,
    reassurances: ['Note à remplir + 3 exemples', 'Registre et signatures calculés', 'Sans inscription ni e-mail'],
    aboutTitle: 'À propos du modèle',
    description: `Une note de service annonce au personnel ce qui change ou ce qui s’applique${NBSP}: une fermeture, de nouveaux horaires, une consigne de sécurité. Ce modèle est écrit pour le dirigeant d’une petite entreprise qui veut une note claire, datée et diffusée, et savoir à quel moment elle devient une règle, avec des formalités à suivre. La page 1 est la note à remplir, la page 2 donne trois exemples rédigés et le mémo de ces formalités${NBSP}; l’Excel ajoute le registre des notes et une feuille de prise de connaissance.`,
    authorIntro: 'Modèle préparé par',
    authorBio:
      'développeur d’applications métier près de Rennes. Avant d’écrire les exemples, j’ai lu sur le Code du travail numérique et Service-Public ce que le droit du travail dit des notes de service, du règlement intérieur et de son dépôt au greffe, supprimé en mai 2026.',
    updatedAt: INTERNAL_MEMO_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les artisans, les commerçants, les entreprises de services et les associations qui emploient du personnel. Trois fichiers, aucun formulaire à remplir${NBSP}: le Word se modifie librement, le PDF s’imprime, l’Excel tient le registre des notes et compte les signatures.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: INTERNAL_MEMO_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: INTERNAL_MEMO_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, suivi calculé',
      },
      {
        label: 'Télécharger la version Word',
        href: INTERNAL_MEMO_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, modifiable',
      },
    ],
    footnote: `Modèle libre d’utilisation, à adapter à votre entreprise et à votre convention collective. Les exemples sont écrits pour une entreprise fictive et ne fixent aucune règle. Ce n’est pas un conseil juridique${NBSP}: pour un cas particulier, demandez à un juriste.`,
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Une note à remplir, trois exemples rédigés et, dans l’Excel, le registre des notes',
    intro: `Le PDF et le Word tiennent sur deux pages A4${NBSP}: la note vierge au recto, les exemples et le mémo au verso. L’Excel reprend la note à l’écran et ajoute deux feuilles que le papier ne sait pas faire${NBSP}: le registre de toutes vos notes avec leur état, et une feuille de prise de connaissance qui compte les signatures.`,
    documents: [
      {
        title: 'Note de service à remplir',
        format: `Page 1 du PDF et du Word, feuille «${NBSP}Note de service${NBSP}» de l’Excel`,
        items: [
          `En-tête${NBSP}: entreprise, établissement ou service, numéro et date de la note, et deux cases, «${NBSP}note de service${NBSP}» ou «${NBSP}note d’information${NBSP}»`,
          'Émetteur et fonction, destinataires (tout le personnel, un service, un site ou des personnes nommées), copie, intérimaires et intervenants extérieurs concernés ou non',
          `Objet en une ligne, puis trois cases pour la nature de la note${NBSP}: elle informe, elle donne une consigne ponctuelle ou d’organisation, ou elle fixe une règle générale et permanente`,
          'Le texte, les documents joints et la personne à qui poser ses questions',
          `Application (à partir de quand, jusqu’à quand, quelle note elle remplace) et diffusion${NBSP}: affichage, remise en main propre contre signature, courriel, intranet ou lecture en réunion, avec la date`,
          `Un cadre pour les formalités d’une règle générale et permanente, avec la case «${NBSP}urgence${NBSP}»${NBSP}; dans l’Excel, la date d’entrée en vigueur possible se calcule et un message dit ce qui manque`,
        ],
      },
      {
        title: 'Trois exemples rédigés et le mémo des formalités',
        format: 'Page 2 du PDF et du Word',
        items: [
          `Fermeture annuelle et dates de congés${NBSP}: trois semaines en août, la reprise, le cas des congés acquis qui ne suffisent pas, la date limite des autres souhaits et la permanence`,
          `Changement d’horaires${NBSP}: un décalage d’une demi-heure à durée du travail égale, l’horaire collectif rectifié et affiché, le cas du temps partiel`,
          `Rappel des consignes de sécurité${NBSP}: cinq consignes déjà en vigueur, remises contre signature et lues en réunion, intérimaires compris`,
          `Sous chaque exemple, une ligne «${NBSP}Ce que dit la règle${NBSP}» avec sa source${NBSP}; les exemples sont écrits pour une entreprise fictive, «${NBSP}Entreprise Exemple${NBSP}»`,
          `Le mémo${NBSP}: quand une note vaut règlement intérieur, les formalités dans l’ordre, le cas d’urgence et ce qu’une note ne peut pas imposer`,
        ],
      },
      {
        title: 'Registre des notes et prise de connaissance',
        format: `Feuilles «${NBSP}Registre des notes${NBSP}» et «${NBSP}Prise de connaissance${NBSP}» de l’Excel, sans équivalent dans le PDF`,
        items: [
          `Registre${NBSP}: une ligne par note avec son numéro, sa date, son objet, ses destinataires, sa nature, le moyen et la date de diffusion, sa date d’entrée en vigueur et la note qu’elle remplace`,
          `Un suivi calculé${NBSP}: à venir, en vigueur, terminée, remplacée dès qu’une note plus récente la cite, ou ce qui manque (numéro en double, envoi à l’inspection du travail, mois d’attente non respecté)`,
          'En tête du registre, le nombre de notes en vigueur, à venir, remplacées ou terminées, et à compléter',
          `Prise de connaissance${NBSP}: vous tapez le numéro d’une note, son objet et sa date se reprennent du registre${NBSP}; 40 lignes pour le nom, le service, la date de remise, la date de signature et la signature`,
          'Le nombre de personnes listées, de signatures recueillies et de signatures qui manquent se calcule, avec la part déjà signée',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Rédiger une note de service en quatre étapes',
    intro: `Le PDF se remplit à la main, le Word et l’Excel à l’écran. Avant d’écrire, posez-vous une seule question${NBSP}: cette note informe-t-elle, ou impose-t-elle une règle durable${NBSP}? La réponse décide des formalités.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Une note, un sujet, un objet clair',
        description: `Numérotez la note (2027-03${NBSP}: l’année, puis l’ordre), datez-la et écrivez l’objet comme un titre${NBSP}: «${NBSP}Fermeture de l’entreprise du 2 au 20${NBSP}août${NBSP}». Cochez «${NBSP}note d’information${NBSP}» quand elle ne demande rien, «${NBSP}note de service${NBSP}» quand elle donne une consigne. Deux sujets font deux notes.`,
      },
      {
        label: 'Étape 2',
        title: 'Dire ce qui change, pour qui, à partir de quand',
        description: `Le texte répond à quatre questions${NBSP}: ce qui change ou ce qui s’applique, qui est concerné (intérimaires et intervenants extérieurs compris ou non), à partir de quand, et ce que chacun doit faire. Phrases courtes, une idée par paragraphe, en français${NBSP}: un document qui comporte des obligations pour le salarié se rédige en français, des traductions peuvent l’accompagner.`,
      },
      {
        label: 'Étape 3',
        title: 'Vérifier si la note fixe une règle durable',
        description: `Une consigne ponctuelle (fermeture, horaires, procédure) se diffuse et s’applique. Une obligation générale et permanente de santé, de sécurité ou de discipline suit les formalités du règlement intérieur${NBSP}: avis du CSE s’il en existe un, diffusion, envoi à l’inspection du travail, entrée en vigueur au moins un mois après. Le cadre du bas de la page 1 sert à noter ces dates.`,
      },
      {
        label: 'Étape 4',
        title: 'Diffuser, faire signer, garder la trace',
        description: `Affichez la note là où le personnel la voit, envoyez-la par courriel ou remettez-la contre signature, et notez la date. Inscrivez-la au registre de l’Excel${NBSP}: il dit quelles notes sont en vigueur et lesquelles ont été remplacées. Pour une consigne de sécurité, la feuille de prise de connaissance garde la trace de la remise.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que la règle impose',
    title: 'Ce que le droit du travail dit d’une note de service',
    intro: `Une note de service est d’abord un outil de communication${NBSP}; elle devient une règle quand elle impose une obligation durable. Six règles l’encadrent${NBSP}; elles résument les textes lus le jour de la mise à jour et ne remplacent ni votre convention collective ni l’avis d’un juriste.`,
    facts: [
      {
        contextLabel: 'Code du travail, L1321-5',
        title: 'Une règle durable vaut règlement intérieur',
        text: `Une note de service qui comporte des obligations générales et permanentes en matière de santé et sécurité ou de discipline n’est pas une simple information${NBSP}: s’il existe un règlement intérieur, elle en devient une adjonction, et dans tous les cas elle suit les mêmes règles que lui. Seule exception, l’urgence${NBSP}: une obligation de santé ou de sécurité peut alors s’appliquer tout de suite, si elle est communiquée immédiatement et en même temps au secrétaire du CSE et à l’inspection du travail.`,
        sourceName: WORK_RULES_MEMO_SOURCE.name,
        sourceUrl: WORK_RULES_MEMO_SOURCE.url,
      },
      {
        contextLabel: 'Formalités du règlement intérieur',
        title: 'Avis du CSE, diffusion, inspection, puis un mois',
        text: `Ces formalités valent dans toutes les entreprises, quel que soit leur effectif. La note est soumise à l’avis du CSE s’il en existe un, portée à la connaissance du personnel par tout moyen (affichage, intranet) et transmise en 2${NBSP}exemplaires à l’inspection du travail. Elle entre en vigueur au moins un mois après la diffusion. Sans ces formalités, elle peut ne pas être opposable aux salariés, et en cas de litige c’est à l’employeur de prouver qu’il les a faites.`,
        sourceName: WORK_RULES_PROCEDURE_SOURCE.name,
        sourceUrl: WORK_RULES_PROCEDURE_SOURCE.url,
      },
      {
        contextLabel: 'Loi du 26 mai 2026',
        title: 'Plus de dépôt au conseil de prud’hommes',
        text: `Le règlement intérieur, et donc ses adjonctions, devait aussi être déposé au greffe du conseil de prud’hommes. La loi n°${NBSP}2026-403 du 26${NBSP}mai 2026 de simplification de la vie économique (article${NBSP}5) a supprimé cette étape. Restent l’avis du CSE, la diffusion au personnel et la transmission à l’inspection du travail${NBSP}: un modèle qui parle encore de greffe date d’avant.`,
        sourceName: WORK_RULES_FILING_REMOVED_SOURCE.name,
        sourceUrl: WORK_RULES_FILING_REMOVED_SOURCE.url,
      },
      {
        contextLabel: 'Code du travail, L4122-1',
        title: 'Les consignes de sécurité viennent de l’employeur',
        text: `Chaque salarié prend soin de sa santé et de sa sécurité, et de celles des personnes concernées par ses actes, selon sa formation et en suivant les instructions de l’employeur. Ces instructions précisent, quand la nature des risques le justifie, comment utiliser les équipements de travail, les moyens de protection et les produits dangereux, et sont adaptées aux tâches. Une note de rappel les rend visibles${NBSP}; une consigne nouvelle, générale et permanente passe par les formalités du règlement intérieur.`,
        sourceName: SAFETY_INSTRUCTIONS_SOURCE.name,
        sourceUrl: SAFETY_INSTRUCTIONS_SOURCE.url,
      },
      {
        contextLabel: 'Fermeture pour congés',
        title: 'Prévenir au moins un mois avant la fermeture',
        text: `L’employeur peut fermer l’entreprise pendant les congés sans l’accord des salariés, après avis du CSE s’il en existe un. Il les prévient au moins un mois avant, par tout moyen${NBSP}; sans ce délai, la fermeture ne compte pas comme des congés payés et les salaires perdus sont à indemniser. La fermeture annuelle ne dépasse pas 24${NBSP}jours ouvrables. L’exemple de la page 2 l’annonce cinq mois avant.`,
        sourceName: ANNUAL_CLOSURE_SOURCE.name,
        sourceUrl: ANNUAL_CLOSURE_SOURCE.url,
      },
      {
        contextLabel: 'Changement d’horaires',
        title: `Réaménager les horaires, oui${NBSP}; changer leur nature, non`,
        text: `Réaménager les horaires de travail est un simple changement des conditions de travail${NBSP}: le salarié ne peut pas s’y opposer. Passer d’un horaire fixe à un horaire variable, d’un horaire continu à un horaire discontinu, ou du jour à la nuit, touche en revanche un élément essentiel du contrat et demande son accord, comme toute modification de la durée du travail fixée au contrat. L’exemple de la page 2 décale donc l’atelier d’une demi-heure, à durée égale.`,
        sourceName: EMPLOYMENT_CONTRACT_CHANGE_SOURCE.name,
        sourceUrl: EMPLOYMENT_CONTRACT_CHANGE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Note de service${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle de note de service est-il vraiment gratuit${NBSP}?`,
        answer: `Oui. Le Word, le PDF et l’Excel se téléchargent sans inscription ni adresse e-mail, et vous pouvez les modifier, les imprimer et les réutiliser autant que vous voulez. Seule contrepartie${NBSP}: une ligne «${NBSP}modèle proposé par Dibodev${NBSP}» en pied de page, que vous pouvez retirer.`,
      },
      {
        question: `Note de service, note d’information, note interne${NBSP}: quelle différence${NBSP}?`,
        answer: `L’usage les distingue${NBSP}: la note de service donne une consigne ou une organisation à appliquer, la note d’information porte une nouvelle sans rien demander, et «${NBSP}note interne${NBSP}» désigne l’une ou l’autre. Le Code du travail, lui, ne s’arrête pas au titre${NBSP}: son article L1321-5 vise «${NBSP}les notes de service ou tout autre document${NBSP}» qui comportent des obligations générales et permanentes. Une note d’information qui impose une règle durable de sécurité suit donc les mêmes formalités qu’une note de service.`,
      },
      {
        question: `Avez-vous un exemple de note de service${NBSP}?`,
        answer: `Trois, en page 2 du PDF et du Word, écrits pour une entreprise fictive${NBSP}: la fermeture annuelle de l’entreprise en août, un changement d’horaires d’atelier et un rappel des consignes de sécurité. Chacun montre l’en-tête, l’objet, le texte, la date d’application et la signature, et une ligne dit ce que la règle demande pour ce sujet. Remplacez les dates, les horaires et les lieux par les vôtres.`,
      },
      {
        question: `Une note de service a-t-elle la valeur du règlement intérieur${NBSP}?`,
        answer: `Oui, quand elle comporte des obligations générales et permanentes en matière de santé et sécurité ou de discipline${NBSP}: s’il existe un règlement intérieur, elle en devient une adjonction. Elle suit alors ses formalités dans toutes les entreprises, quel que soit leur effectif${NBSP}: avis du CSE s’il en existe un, diffusion, envoi en 2${NBSP}exemplaires à l’inspection du travail, entrée en vigueur au moins un mois après. Le règlement intérieur lui-même n’est obligatoire qu’à partir de 50${NBSP}salariés, un effectif atteint pendant 12${NBSP}mois consécutifs.`,
      },
      {
        question: `Faut-il faire signer une note de service${NBSP}?`,
        answer: `La signature des salariés ne fait pas partie des formalités du règlement intérieur, qui demandent l’avis du CSE, la diffusion et l’envoi à l’inspection du travail. En cas de litige, l’employeur doit pourtant prouver qu’il a accompli ces formalités, dont la diffusion${NBSP}: une remise contre signature en garde la trace. La feuille «${NBSP}Prise de connaissance${NBSP}» de l’Excel compte les signatures${NBSP}; signer y veut dire «${NBSP}j’ai reçu cette note et je l’ai lue${NBSP}», pas «${NBSP}je suis d’accord${NBSP}».`,
      },
      {
        question: `Comment rédiger une note de service sur les congés${NBSP}?`,
        answer: `Donnez les dates exactes de fermeture et de reprise, dites sur quels congés ces jours sont pris et ce qui se passe pour ceux qui n’en ont pas assez, puis la date limite des autres demandes. Une fermeture pour congés s’annonce au moins un mois avant, par tout moyen, après avis du CSE s’il en existe un. La période de prise des congés est portée à la connaissance des salariés au moins deux mois avant son ouverture, et l’ordre des départs est communiqué à chacun un mois avant son départ. Pour les demandes de chacun, servez-vous de la demande de congé, un autre modèle gratuit du site.`,
      },
      {
        question: `Comment annoncer un changement d’horaires par note de service${NBSP}?`,
        answer: `Dites ce qui change, à partir de quand et pour qui, et si la durée du travail reste la même. Un réaménagement des horaires est un changement des conditions de travail que le salarié ne peut pas refuser${NBSP}; passer d’un horaire fixe à variable, continu à discontinu ou de jour à nuit demande en revanche l’accord de chaque salarié concerné. Quand l’équipe suit un horaire collectif, l’horaire rectifié est affiché avant de s’appliquer et son double envoyé à l’inspection du travail${NBSP}: le planning hebdomadaire, un autre modèle gratuit du site, a un cadre pour cela.`,
      },
      {
        question: `Comment fonctionne la version Excel${NBSP}?`,
        answer: `Trois feuilles. «${NBSP}Note de service${NBSP}»${NBSP}: vous remplissez la note, et pour une règle générale et permanente la date d’entrée en vigueur possible se calcule, avec un message qui dit ce qui manque. «${NBSP}Registre des notes${NBSP}»${NBSP}: une ligne par note, et le suivi dit si elle est à venir, en vigueur, terminée ou remplacée. «${NBSP}Prise de connaissance${NBSP}»${NBSP}: vous tapez le numéro d’une note, vous listez les personnes, et le nombre de signatures se compte seul.`,
      },
      {
        question: `Et quand les notes se multiplient${NBSP}?`,
        answer: `Quelques notes par an tiennent dans le registre. Quand elles servent surtout à annoncer des horaires, des fermetures et des congés, et que chaque changement se recopie dans le planning puis dans les fiches de pointage, le papier ne suit plus. Le test «${NBSP}Quel logiciel de planning et de pointage${NBSP}?${NBSP}» vous dit en six questions lequel choisir, avec les prix des logiciels du marché.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand chaque changement d’horaires ou de congés part en note, puis se recopie à la main dans le planning et dans les fiches de pointage, et que personne ne sait plus quelle version est la bonne, un outil qui publie l’horaire, le fait signer et le relie au pointage vous évite de tout ressaisir. Décrivez-moi votre organisation${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: 'Comparer les logiciels de planning et de pointage',
  },
}
