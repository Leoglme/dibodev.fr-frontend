import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  APPLICANT_INFORMATION_SOURCE,
  IMAGE_RIGHTS_SOURCE,
  INFORMATION_FORM_TEMPLATE_DOCX_PATH,
  INFORMATION_FORM_TEMPLATE_PDF_PATH,
  INFORMATION_FORM_TEMPLATE_UPDATED_AT,
  INFORMATION_FORM_TEMPLATE_XLSX_PATH,
  PEOPLE_INFORMATION_SOURCE,
  PRE_HIRING_DECLARATION_SOURCE,
  RECRUITMENT_DATA_SOURCE,
  STAFF_MANAGEMENT_DATA_SOURCE,
} from '~/core/constants/freeTemplates/informationForm/pageShared'
import { NBSP } from '~/core/constants/typography'

export const INFORMATION_FORM_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Fiche de renseignements à remplir${NBSP}: Word, PDF, Excel gratuit`,
    description: `Fiche de renseignements gratuite en PDF, Word et Excel${NBSP}: salarié à l’embauche, client, adhérent ou élève. Pièces à fournir, autorisations, mention RGPD.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Modèle de fiche de renseignements pour un nouveau salarié et pour un client, un adhérent ou un élève',
  },
  breadcrumbLabel: 'Fiche de renseignements',
  shareImage: {
    titleLines: ['Fiche de renseignements', 'gratuite à remplir'],
    highlight: 'Fiche de renseignements',
    subtitle: 'Salarié à l’embauche, client, adhérent ou élève, en PDF, Word et Excel, avec le suivi des pièces',
    badge: 'Gratuit, sans inscription',
    icon: 'fileText',
    alt: `Modèle de fiche de renseignements gratuit${NBSP}: fiche du salarié à l’embauche et fiche d’un client, d’un adhérent ou d’un élève en PDF, Word et Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Fiche de renseignements',
    titleAfter: `${NBSP}: modèle gratuit PDF, Word et Excel (salarié, client, adhérent, élève)`,
    reassurances: [
      'Salarié à l’embauche, client, adhérent ou élève',
      'Rien que la CNIL juge excessif',
      'Sans inscription ni e-mail',
    ],
    aboutTitle: 'À propos du modèle',
    description: `Une fiche de renseignements (on écrit aussi «${NBSP}fiche de renseignement${NBSP}») tient sur une page ce qu’il faut savoir d’une personne pour travailler avec elle${NBSP}: qui elle est, comment la joindre, qui prévenir, ce qu’elle autorise. Le modèle en contient deux. La première se remet à un salarié une fois l’embauche décidée, et réunit ce que demandent la déclaration d’embauche et la paie. La seconde sert pour un client, un adhérent ou un élève, mineur ou non. Chacune a son encadré d’information sur les données, et aucune ne demande ce qui ne sert à rien.`,
    authorIntro: 'Modèle préparé par',
    authorBio:
      'développeur d’applications métier près de Rennes. J’ai lu l’article du Code du travail sur les questions posées à un candidat, la fiche Service-Public sur la déclaration préalable à l’embauche et les pages de la CNIL sur le recrutement et la gestion du personnel, pour que chaque rubrique ait une raison d’être là.',
    updatedAt: INFORMATION_FORM_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les artisans, les commerçants et les TPE qui embauchent, et pour les associations, les clubs, les écoles et les organismes de formation qui inscrivent du monde à chaque rentrée. Trois fichiers, aucun formulaire à remplir${NBSP}: le PDF s’imprime, le Word se modifie rubrique par rubrique, l’Excel suit les fiches reçues et les pièces qui manquent.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: INFORMATION_FORM_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: INFORMATION_FORM_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, pièces manquantes calculées',
      },
      {
        label: 'Télécharger la version Word',
        href: INFORMATION_FORM_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, modifiable',
      },
    ],
    footnote: `Modèle libre d’utilisation, fait à partir des textes et des pages officielles lus le jour de sa mise à jour. Ce n’est pas un conseil juridique${NBSP}: pour un cas particulier, demandez à un juriste ou à votre gestionnaire de paie.`,
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'La fiche du salarié, la fiche du client, de l’adhérent ou de l’élève, et le suivi des pièces',
    intro: `Le PDF et le Word tiennent sur deux pages A4${NBSP}: une fiche par page, à imprimer séparément selon le besoin. L’Excel ne refait pas le formulaire${NBSP}: il tient la liste des fiches reçues et dit, personne par personne, quelle pièce il reste à demander.`,
    documents: [
      {
        title: 'Fiche de renseignements du salarié',
        format: 'Page 1 du PDF et du Word',
        items: [
          'En-tête de l’entreprise, poste et date d’entrée',
          `Identité${NBSP}: nom de naissance et nom d’usage, prénoms, sexe, date et lieu de naissance, nationalité, numéro de sécurité sociale en 15 cases, avec une case «${NBSP}pas encore de numéro${NBSP}»`,
          'Pour un salarié étranger, le type, le numéro et la date de fin du titre qui l’autorise à travailler',
          'Adresse, téléphone, e-mail personnel, et une ou deux personnes à prévenir en cas d’urgence, rubrique marquée facultative',
          'Pour la paie et le poste, IBAN, BIC et titulaire du compte, permis de conduire et diplôme ou habilitation seulement si le poste les demande',
          `Pièces à remettre, avec une case «${NBSP}reçu${NBSP}» et une date${NBSP}: pièce d’identité ou titre de travail, attestation de droits ou carte Vitale, RIB, diplôme, permis`,
          `Encadré «${NBSP}Vos données${NBSP}» déjà rédigé (à quoi servent les renseignements, qui y a accès, combien de temps, à qui s’adresser), signature du salarié et accusé de réception de l’entreprise`,
        ],
      },
      {
        title: 'Fiche de renseignements d’un client, d’un adhérent ou d’un élève',
        format: 'Page 2 du PDF et du Word',
        items: [
          'Organisme, année ou saison, et quatre cases pour dire de qui il s’agit, client, adhérent, élève ou autre',
          'Nom, prénom, date de naissance si l’activité le demande, adresse, téléphone, e-mail, activité ou cours suivi, groupe ou horaire',
          `Si la personne est mineure, deux lignes pour ses responsables légaux${NBSP}: nom, qualité, téléphone, e-mail`,
          'Trois personnes à prévenir en cas d’urgence, avec pour un enfant la case qui dit si elles peuvent venir le chercher',
          `Cinq autorisations à cocher par oui ou par non${NBSP}: informations pratiques par e-mail ou SMS, lettre d’information, photo ou vidéo avec l’objectif, le support et la date de fin, sortie seul d’un mineur, et une ligne libre`,
          `Encadré «${NBSP}Vos données${NBSP}» à compléter (qui tient la fiche, pourquoi, qui la lit, jusqu’à quand), signature de la personne ou de son responsable légal`,
        ],
      },
      {
        title: 'Liste des personnes, fiche à imprimer et pièces manquantes',
        format: 'Les trois feuilles de l’Excel, sans équivalent dans le PDF',
        items: [
          `«${NBSP}Liste des personnes${NBSP}»${NBSP}: une ligne par fiche reçue (60 lignes), type de personne, coordonnées, personne à prévenir, date de la fiche, et pour chaque pièce Oui, Non ou Sans objet`,
          'Pour chaque ligne, le nombre de pièces à demander, lesquelles, et l’état du dossier, complet ou non',
          `Une date «${NBSP}à garder jusqu’au${NBSP}» par fiche${NBSP}: une fois passée, la ligne vous dit de détruire ou d’archiver`,
          `«${NBSP}Fiche à imprimer${NBSP}»${NBSP}: vous saisissez un numéro de la liste, la fiche reprend ce que vous avez déjà et affiche, pièce par pièce, «${NBSP}reçue${NBSP}» ou «${NBSP}à nous remettre${NBSP}»`,
          `«${NBSP}Pièces manquantes${NBSP}»${NBSP}: les dossiers complets et incomplets par type de personne, le compte par pièce, et la liste des personnes à relancer avec leur téléphone et ce qu’il leur manque`,
          'Aucune colonne pour le numéro de sécurité sociale, l’IBAN ou la santé, qui restent sur la fiche papier ou dans le logiciel de paie',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Utiliser la fiche de renseignements en quatre étapes',
    intro: `La fiche se remplit par la personne elle-même, à la main sur le PDF ou à l’écran dans le Word. Votre part du travail tient en quatre gestes, avant et après.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Avant de l’imprimer, enlevez ce qui ne vous sert pas',
        description: `Ouvrez le Word et supprimez les rubriques dont vous n’avez pas l’usage${NBSP}: le permis si personne ne conduit, la date de naissance si votre activité n’a pas de limite d’âge, les lignes des responsables légaux si vous ne recevez que des adultes. Une rubrique que vous ne lirez jamais est une donnée de trop.`,
      },
      {
        label: 'Étape 2',
        title: `Complétez l’encadré «${NBSP}Vos données${NBSP}» une fois pour toutes`,
        description: `Sur la fiche du salarié, notez le nom de votre cabinet de paie et la personne à qui s’adresser. Sur l’autre, écrivez qui tient la fiche, à quoi elle sert, qui la lit et jusqu’à quelle date vous la gardez, la fin de la saison ou de l’année scolaire par exemple. Cet encadré est ce que la personne lit avant de signer.`,
      },
      {
        label: 'Étape 3',
        title: 'Remettez la fiche au bon moment',
        description: `Au salarié, une fois l’embauche décidée et assez tôt pour faire la déclaration préalable avant son premier jour${NBSP}; jamais à un candidat. À un client, un adhérent ou un parent, le jour de l’inscription. Faites dater et signer, cochez les pièces reçues, et rendez une copie si on vous la demande.`,
      },
      {
        label: 'Étape 4',
        title: 'Reportez la fiche dans la liste, puis rangez-la',
        description: `Dans l’Excel, une ligne par fiche${NBSP}: nom, téléphone, personne à prévenir, et Oui, Non ou Sans objet pour chaque pièce. La feuille «${NBSP}Pièces manquantes${NBSP}» vous donne aussitôt la liste des personnes à relancer. La fiche papier va dans un classeur fermé à clé, ou dans un dossier que seules les personnes concernées ouvrent.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que la règle impose',
    title: 'Ce qu’on a le droit de demander, et à quel moment',
    intro: `Aucun texte n’impose une fiche de renseignements, mais plusieurs disent ce qu’on peut y mettre. Six règles, lues sur Légifrance, Service-Public et le site de la CNIL le jour de la mise à jour${NBSP}; elles ne remplacent pas l’avis d’un juriste.`,
    facts: [
      {
        contextLabel: 'Code du travail, L1221-6',
        title: 'À un candidat, seulement ce qui sert à juger s’il peut tenir le poste',
        text: `Les informations demandées à un candidat, sous quelque forme que ce soit, ne peuvent servir qu’à apprécier sa capacité à occuper l’emploi ou ses aptitudes professionnelles, et doivent avoir un lien direct et nécessaire avec l’emploi proposé. Une fiche de renseignements complète n’a donc pas sa place dans un dossier de candidature${NBSP}: elle se remet après, quand l’embauche est décidée.`,
        sourceName: APPLICANT_INFORMATION_SOURCE.name,
        sourceUrl: APPLICANT_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'CNIL, recrutement',
        title: 'Ce qui ne se demande pas pendant le recrutement',
        text: `La CNIL cite, parmi ce qui n’a pas à être demandé à un candidat sauf cas particulier${NBSP}: le numéro de sécurité sociale, l’adresse précédente, l’entourage familial, l’état de santé, les informations bancaires. Il est interdit de recueillir ce qui révèle l’origine, les opinions politiques ou religieuses, l’appartenance syndicale, la santé ou la vie sexuelle, et le candidat peut refuser de répondre.`,
        sourceName: RECRUITMENT_DATA_SOURCE.name,
        sourceUrl: RECRUITMENT_DATA_SOURCE.url,
      },
      {
        contextLabel: 'Déclaration préalable à l’embauche',
        title: 'Les mentions dont vous avez besoin avant le premier jour',
        text: `Avant toute embauche, quels que soient la nature et la durée du contrat, l’employeur transmet une déclaration à l’Urssaf, ou à la MSA pour un salarié agricole, au plus tôt dans les 8${NBSP}jours qui précèdent l’embauche. Elle donne le nom, les prénoms, le sexe, la date et le lieu de naissance du salarié, et son numéro de sécurité sociale s’il est déjà immatriculé. Ce sont les premières lignes de la fiche. Service-Public détaille les sanctions, que je ne recopie pas${NBSP}: leurs montants changent.`,
        sourceName: PRE_HIRING_DECLARATION_SOURCE.name,
        sourceUrl: PRE_HIRING_DECLARATION_SOURCE.url,
      },
      {
        contextLabel: 'CNIL, gestion du personnel',
        title: 'Après l’embauche, le nécessaire, pour peu de lecteurs',
        text: `Une fois le salarié embauché, l’employeur recueille ce qu’il faut pour ses obligations légales, comme les déclarations sociales, et pour la gestion administrative, par exemple le type de permis ou les personnes à prévenir en cas d’urgence. Seules les personnes chargées du personnel consultent ces informations. Elles se gardent le temps de la présence du salarié${NBSP}; certaines s’archivent ensuite, les bulletins de paie cinq ans après son départ.`,
        sourceName: STAFF_MANAGEMENT_DATA_SOURCE.name,
        sourceUrl: STAFF_MANAGEMENT_DATA_SOURCE.url,
      },
      {
        contextLabel: 'CNIL, information des personnes',
        title: 'Dire à quoi servent les données, au moment où on les demande',
        text: `Quand les données sont recueillies directement, par un formulaire par exemple, la personne est informée à ce moment-là${NBSP}: qui tient le fichier, à quoi il sert, si la réponse est obligatoire ou facultative, qui lira les données, combien de temps elles sont gardées, ses droits et la possibilité de saisir la CNIL. En mots simples, et pas en petites lignes illisibles sous le formulaire${NBSP}: c’est l’encadré «${NBSP}Vos données${NBSP}» des deux fiches.`,
        sourceName: PEOPLE_INFORMATION_SOURCE.name,
        sourceUrl: PEOPLE_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'Droit à l’image',
        title: `Photo ou vidéo${NBSP}: un accord écrit et précis`,
        text: `Diffuser l’image d’une personne reconnaissable demande son accord écrit, qui précise le support, l’objectif et la durée${NBSP}; accepter d’être photographié ne suffit pas. Pour un mineur, l’autorisation écrite des parents ou du responsable légal est obligatoire, y compris pour le journal d’une école. La ligne «${NBSP}photo ou vidéo${NBSP}» du modèle a ces trois blancs à remplir.`,
        sourceName: IMAGE_RIGHTS_SOURCE.name,
        sourceUrl: IMAGE_RIGHTS_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Fiche de renseignements${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle de fiche de renseignements est-il vraiment gratuit${NBSP}?`,
        answer: `Oui. Le PDF, le Word et l’Excel se téléchargent sans inscription ni adresse e-mail, et vous pouvez les modifier, les imprimer et les réutiliser autant que vous voulez. Seule contrepartie${NBSP}: une ligne «${NBSP}modèle proposé par Dibodev${NBSP}» en pied de page, que vous pouvez retirer.`,
      },
      {
        question: `À quoi sert une fiche de renseignements${NBSP}?`,
        answer: `À avoir au même endroit, écrit par la personne elle-même, ce dont vous avez besoin pour travailler avec elle${NBSP}: son identité, ses coordonnées, qui prévenir s’il lui arrive quelque chose, et ce qu’elle vous autorise à faire. Pour un salarié, elle évite de courir après le numéro de sécurité sociale la veille du premier jour. Pour une association ou une école, elle remplace le tas de papiers de la rentrée par une page signée.`,
      },
      {
        question: `Que peut demander un employeur à un nouveau salarié${NBSP}?`,
        answer: `Ce qui sert à une formalité ou à la gestion du personnel. La déclaration préalable à l’embauche demande le nom, les prénoms, le sexe, la date et le lieu de naissance et le numéro de sécurité sociale${NBSP}; la paie demande un compte bancaire${NBSP}; la CNIL cite aussi le type de permis et les personnes à prévenir en cas d’urgence. Le modèle s’arrête là, et marque comme facultatif ce qui l’est.`,
      },
      {
        question: `Peut-on demander le numéro de sécurité sociale${NBSP}?`,
        answer: `À un salarié, oui, une fois l’embauche décidée${NBSP}: la déclaration préalable à l’embauche le demande s’il est déjà immatriculé. À un candidat, non${NBSP}: la CNIL le range parmi les informations qui n’ont pas à être demandées pendant le recrutement. Elle recommande aussi d’en réserver l’accès, comme celui des coordonnées bancaires, aux seules personnes habilitées${NBSP}: c’est pourquoi l’Excel n’a pas de colonne pour lui. Sur la fiche d’un client, d’un adhérent ou d’un élève, il n’a rien à faire.`,
      },
      {
        question: `Peut-on demander la situation de famille ou des informations de santé${NBSP}?`,
        answer: `Le modèle ne demande ni l’une ni l’autre. Pour la CNIL, un employeur ne peut pas connaître les données de santé de ses salariés${NBSP}: le dossier médical est tenu par la médecine du travail. La situation de famille ne fait pas partie des mentions de la déclaration préalable à l’embauche${NBSP}; si un avantage dépend un jour des ayants droit, un cas que cite la CNIL, elle se demande à ce moment-là, pour cela seulement. Pour une activité avec des enfants, la fiche ne prévoit pas non plus de rubrique médicale.`,
      },
      {
        question: `Qui signe la fiche d’un mineur${NBSP}?`,
        answer: `Son responsable légal, qui écrit son nom et sa qualité au-dessus de la signature. Pour les photos et les vidéos, Service-Public rappelle que l’autorisation écrite des parents est obligatoire, que pour un groupe d’enfants les parents de chacun donnent la leur, et que l’avis de l’enfant se demande s’il est en âge de comprendre. La fiche a deux lignes pour les responsables légaux et une case par personne autorisée à venir chercher l’enfant.`,
      },
      {
        question: `Combien de temps garder une fiche de renseignements${NBSP}?`,
        answer: `Pas indéfiniment${NBSP}: la CNIL demande de fixer une durée selon le but du fichier. Pour un salarié, elle indique que les données se gardent le temps de sa présence, puis que certaines s’archivent, les bulletins de paie cinq ans après le départ. Pour un adhérent ou un élève, je n’ai pas trouvé de durée officielle unique${NBSP}: fixez-la vous-même, écrivez-la dans l’encadré de la fiche, et reportez-la dans l’Excel, qui vous signale les fiches dont la date est passée.`,
      },
      {
        question: `Fiche de renseignements et registre unique du personnel${NBSP}: quelle différence${NBSP}?`,
        answer: `La fiche est un document de collecte, remplie par le salarié, que rien n’impose. Le registre unique du personnel est une obligation du Code du travail, tenu par l’employeur, avec des mentions fixées par décret. La fiche sert justement à remplir le registre sans erreur, puisqu’elle donne la nationalité, la date de naissance et le titre de travail. Pour le registre lui-même, prenez notre modèle de registre unique du personnel.`,
      },
      {
        question: `Comment fonctionne la version Excel${NBSP}?`,
        answer: `Trois feuilles. «${NBSP}Liste des personnes${NBSP}»${NBSP}: une ligne par fiche, et pour chaque pièce Oui, Non ou Sans objet${NBSP}; le nombre de pièces à demander et l’état du dossier se calculent. «${NBSP}Fiche à imprimer${NBSP}»${NBSP}: vous saisissez un numéro en case jaune, et la fiche montre ce qui est reçu et ce qui manque, à relire avec la personne. «${NBSP}Pièces manquantes${NBSP}» compte les dossiers incomplets et liste qui relancer. Les lignes «${NBSP}exemple${NBSP}» montrent le calcul${NBSP}: effacez-les, et protégez le fichier par un mot de passe.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand les fiches reviennent à moitié remplies, que les mêmes coordonnées se recopient dans trois fichiers et que la relance des pièces manquantes vous prend une soirée à chaque rentrée, un formulaire en ligne qui range tout seul les réponses vous rend ce temps. Décrivez-moi votre organisation${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: 'Comparer les logiciels pour organismes de formation',
  },
}
