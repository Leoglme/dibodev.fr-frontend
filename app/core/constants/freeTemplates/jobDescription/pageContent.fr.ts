import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  CANDIDATE_INFORMATION_SOURCE,
  EMPLOYEE_WRITTEN_INFORMATION_SOURCE,
  EMPLOYMENT_CONTRACT_CHANGE_SOURCE,
  JOB_ADAPTATION_SOURCE,
  JOB_DESCRIPTION_TEMPLATE_DOCX_PATH,
  JOB_DESCRIPTION_TEMPLATE_PDF_PATH,
  JOB_DESCRIPTION_TEMPLATE_UPDATED_AT,
  JOB_DESCRIPTION_TEMPLATE_XLSX_PATH,
  JOB_OFFER_CONTENT_SOURCE,
  WORKPLACE_DISCRIMINATION_SOURCE,
} from '~/core/constants/freeTemplates/jobDescription/pageShared'
import { NBSP } from '~/core/constants/typography'

export const JOB_DESCRIPTION_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Fiche de poste${NBSP}: modèle et exemple gratuits Word, Excel, PDF`,
    description: `Fiche de poste vierge et profil de poste, gratuits en Word, PDF et Excel${NBSP}: mission, activités, compétences, exemple rempli. Sans inscription.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Modèle de fiche de poste et de profil de poste à remplir, avec une grille de compétences',
  },
  breadcrumbLabel: 'Fiche de poste',
  shareImage: {
    titleLines: ['Fiche de poste', 'modèle gratuit à remplir'],
    highlight: 'Fiche de poste',
    subtitle: 'Fiche de poste et profil de poste en Word, PDF et Excel, avec une grille de compétences qui calcule',
    badge: 'Gratuit, sans inscription',
    icon: 'clipboard',
    alt: `Modèle de fiche de poste gratuit${NBSP}: fiche de poste et profil de poste en Word, PDF et Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Fiche de poste',
    titleAfter: `${NBSP}: modèle gratuit Word, PDF et Excel (+ profil de poste et exemple rempli)`,
    reassurances: ['Fiche de poste + profil de poste', 'Grille de compétences calculée', 'Sans inscription ni e-mail'],
    aboutTitle: 'À propos du modèle',
    description: `Une fiche de poste dit, sur une page, ce que fait la personne qui tient un poste${NBSP}: sa mission, ses activités, ce qu’elle décide seule, avec quels moyens et sous la responsabilité de qui. Ce modèle est écrit pour le patron d’une petite entreprise qui embauche, ou qui veut mettre au clair qui fait quoi, pas pour un service des ressources humaines. La page 1 décrit le poste, la page 2 le profil qu’il demande${NBSP}; l’Excel ajoute une grille de compétences et la liste de tous vos postes.`,
    authorIntro: 'Modèle préparé par',
    authorBio:
      'développeur d’applications métier près de Rennes. Avant de dessiner les cases, j’ai lu sur Légifrance, Service-Public et le Code du travail numérique ce que le droit du travail dit du poste, du contrat et de ce qu’on n’a pas le droit d’exiger d’un candidat.',
    updatedAt: JOB_DESCRIPTION_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les artisans, les commerçants, les entreprises de services et les associations qui recrutent, intègrent un nouveau ou réorganisent une équipe. Trois fichiers, aucun formulaire à remplir${NBSP}: le Word se modifie librement, le PDF s’imprime vierge, l’Excel contrôle les parts du temps et calcule les écarts de compétences.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: JOB_DESCRIPTION_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: JOB_DESCRIPTION_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, écarts calculés',
      },
      {
        label: 'Télécharger la version Word',
        href: JOB_DESCRIPTION_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, modifiable',
      },
    ],
    footnote: `Modèle libre d’utilisation, à adapter à votre entreprise et à votre convention collective. Ce n’est pas un conseil juridique${NBSP}: pour un cas particulier, demandez à un juriste.`,
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Une fiche de poste, un profil de poste et, dans l’Excel, une grille de compétences',
    intro: `Le PDF et le Word tiennent sur deux pages A4${NBSP}: le poste au recto, le profil et les signatures au verso. L’Excel reprend la fiche avec un exemple rempli, puis ajoute deux feuilles que le papier ne sait pas faire${NBSP}: une grille de compétences qui calcule les écarts et la liste des postes de l’entreprise.`,
    documents: [
      {
        title: 'Fiche de poste',
        format: `Page 1 du PDF et du Word, feuille «${NBSP}Fiche de poste${NBSP}» de l’Excel`,
        items: [
          'Intitulé du poste au féminin et au masculin, service ou équipe, lieu de travail, classification de la convention collective, numéro et version de la fiche',
          `Rattachement${NBSP}: la fonction du responsable, les personnes encadrées, qui remplace en cas d’absence`,
          'Mission principale en deux ou trois phrases, la raison d’être du poste',
          `8 lignes d’activités (10 dans l’Excel), chacune avec sa fréquence et sa part du temps${NBSP}; l’Excel additionne les parts et dit ce qui manque ou dépasse pour arriver à 100${NBSP}%`,
          `Responsabilités et autonomie${NBSP}: ce que la personne décide seule, ce qu’elle fait valider, ce dont elle répond (matériel, véhicule, clés, caisse)`,
          'Moyens mis à disposition et équipements de protection, horaires habituels avec sept cases (décalés, week-end, nuit, astreinte, déplacements…), relations dans l’entreprise et à l’extérieur',
        ],
      },
      {
        title: 'Profil du poste',
        format: 'Page 2 du PDF et du Word',
        items: [
          `10 lignes de compétences en trois groupes, savoirs, savoir-faire et savoir-être, avec un niveau attendu de 1 à 4 et une case «${NBSP}indispensable${NBSP}» ou «${NBSP}souhaitable${NBSP}»`,
          'Formation et expérience utiles, permis et habilitations que le poste exige, ce qui s’apprendra sur place et avec qui',
          'Conditions particulières en neuf cases (port de charges, travail en hauteur, travail isolé, produits chimiques, conduite…) et consignes de sécurité à connaître',
          `Deux encadrés${NBSP}: ce qui ne s’écrit pas dans un profil, et ce que la fiche change ou non au contrat de travail`,
          'Tableau des mises à jour (version, date, ce qui a changé), signature de l’employeur et de la personne qui tient le poste, qui en prend connaissance',
        ],
      },
      {
        title: 'Grille de compétences et liste des postes',
        format: `Feuilles «${NBSP}Grille de compétences${NBSP}» et «${NBSP}Liste des postes${NBSP}» de l’Excel, sans équivalent dans le PDF`,
        items: [
          `20 lignes de compétences${NBSP}: type, indispensable ou non, niveau attendu pour le poste, niveau constaté chez la personne, écart calculé`,
          `Une colonne «${NBSP}À faire${NBSP}» qui se remplit seule${NBSP}: au niveau, à accompagner, ou à former en priorité quand la compétence est indispensable`,
          'En tête de grille, le nombre de compétences au niveau, en dessous, et la part du poste déjà tenue',
          `Liste des postes${NBSP}: une ligne par poste avec ses titulaires, son état (pourvu, à pourvoir) et la date de dernière mise à jour de la fiche`,
          'Date de relecture calculée d’après le rythme que vous choisissez en case jaune, et un suivi qui signale les fiches à relire, sans date ou en double',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Rédiger une fiche de poste en quatre étapes',
    intro: `Le PDF se remplit à la main, le Word et l’Excel à l’écran. Le plus simple est de remplir la fiche avec la personne qui tient le poste, ou qui le tenait${NBSP}: elle sait ce qui prend vraiment du temps.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Partir du travail réel, pas du titre',
        description: `Notez d’abord la mission en deux phrases${NBSP}: à quoi sert ce poste, que se passerait-il s’il était vide un mois. Puis l’intitulé, écrit au féminin et au masculin, le responsable direct et le lieu de travail. Reprenez la classification de votre convention collective telle qu’elle figure sur le contrat.`,
      },
      {
        label: 'Étape 2',
        title: 'Lister les activités, avec leur part du temps',
        description: `Une ligne par activité, qui commence par un verbe${NBSP}: préparer, livrer, contrôler, facturer. Cinq à huit lignes suffisent. Donnez à chacune une fréquence et une part du temps${NBSP}; dans l’Excel, le total doit faire 100${NBSP}%, et c’est souvent là qu’on découvre une tâche oubliée.`,
      },
      {
        label: 'Étape 3',
        title: 'Dire ce que la personne décide seule',
        description: `C’est la partie qui évite le plus de malentendus${NBSP}: ce qui se fait sans demander, ce qui se valide avant, ce dont la personne répond. Ajoutez les moyens fournis, les horaires habituels et les interlocuteurs. Pour les horaires de chaque semaine, la fiche ne suffit pas${NBSP}: c’est le rôle d’un planning.`,
      },
      {
        label: 'Étape 4',
        title: 'En tirer le profil, puis faire relire et signer',
        description: `Pour chaque activité, demandez-vous ce qu’il faut savoir ou savoir faire, à quel niveau, et si c’est indispensable dès l’arrivée. N’écrivez que ce que le travail exige. Faites relire la fiche par la personne concernée, datez, signez, et notez la version${NBSP}: vous la reprendrez au prochain changement.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que la règle impose',
    title: 'Ce que le droit du travail dit d’une fiche de poste',
    intro: `La fiche de poste est un outil d’organisation, pas un formulaire officiel. Six règles l’entourent pourtant, de l’embauche à la formation${NBSP}; elles résument les textes lus le jour de la mise à jour et ne remplacent ni votre convention collective ni l’avis d’un juriste.`,
    facts: [
      {
        contextLabel: 'Code du travail, R1221-34 et R1221-35',
        title: 'Pas de fiche imposée, mais le poste écrit dans les sept jours',
        text: `Je n’ai trouvé aucun article du Code du travail qui impose une fiche de poste. L’employeur doit en revanche remettre au salarié, par écrit, plusieurs informations sur la relation de travail. L’intitulé du poste, les fonctions, la catégorie socioprofessionnelle ou la catégorie d’emploi et le lieu de travail en font partie, au plus tard le septième jour calendaire à compter de l’embauche. Une fiche de poste remise le premier jour, avec le contrat, répond à cette partie-là.`,
        sourceName: EMPLOYEE_WRITTEN_INFORMATION_SOURCE.name,
        sourceUrl: EMPLOYEE_WRITTEN_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'Fiche de poste et contrat',
        title: 'Les tâches peuvent évoluer, pas la qualification',
        text: `La rémunération, la qualification professionnelle et la durée du travail sont des éléments essentiels du contrat${NBSP}: l’employeur les propose, le salarié doit donner son accord. Confier de nouvelles tâches qui correspondent à la qualification du salarié est un simple changement des conditions de travail. Retirer ses responsabilités à un salarié qui encadre, en revanche, modifie le contrat. Une fiche de poste mise à jour ne suffit donc jamais à changer la qualification.`,
        sourceName: EMPLOYMENT_CONTRACT_CHANGE_SOURCE.name,
        sourceUrl: EMPLOYMENT_CONTRACT_CHANGE_SOURCE.url,
      },
      {
        contextLabel: 'Code du travail, L1132-1',
        title: 'Aucun critère étranger au travail',
        text: `Origine, sexe, âge, situation de famille, grossesse, apparence physique, nom, lieu de résidence, état de santé, handicap, opinions politiques, activités syndicales, religion${NBSP}: Service-Public compte 25 critères sur lesquels aucune décision ne peut se fonder. Les décisions reposent sur des critères professionnels. Soumettre une offre d’emploi à l’un de ces critères est puni jusqu’à trois ans d’emprisonnement et 45${NBSP}000${NBSP}€ d’amende. Le profil du modèle ne décrit que des compétences.`,
        sourceName: WORKPLACE_DISCRIMINATION_SOURCE.name,
        sourceUrl: WORKPLACE_DISCRIMINATION_SOURCE.url,
      },
      {
        contextLabel: 'Offre d’emploi',
        title: 'Ni sexe ni âge dans l’annonce tirée de la fiche',
        text: `L’offre d’emploi est rédigée en français, datée, sans allégation fausse ou trompeuse sur le poste. Elle ne mentionne ni le sexe, sauf pour un rôle d’artiste, un mannequin ou un modèle, ni un âge ou une tranche d’âge, sauf condition d’âge imposée par la loi. Des mentions mensongères sont punies jusqu’à un an d’emprisonnement et 37${NBSP}500${NBSP}€ d’amende. D’où l’intitulé au féminin et au masculin dès la fiche.`,
        sourceName: JOB_OFFER_CONTENT_SOURCE.name,
        sourceUrl: JOB_OFFER_CONTENT_SOURCE.url,
      },
      {
        contextLabel: 'Code du travail, L1221-6',
        title: 'Un lien direct et nécessaire avec l’emploi',
        text: `Les informations demandées à un candidat ne peuvent servir qu’à apprécier sa capacité à occuper l’emploi proposé ou ses aptitudes professionnelles, et doivent avoir un lien direct et nécessaire avec cet emploi. Un profil écrit avant le recrutement sert de garde-fou${NBSP}: ce qui n’y figure pas n’a pas à être demandé en entretien. «${NBSP}Permis B, tournées en véhicule${NBSP}» a ce lien${NBSP}; «${NBSP}jeune et dynamique${NBSP}» ne l’a pas.`,
        sourceName: CANDIDATE_INFORMATION_SOURCE.name,
        sourceUrl: CANDIDATE_INFORMATION_SOURCE.url,
      },
      {
        contextLabel: 'Code du travail, L6321-1',
        title: 'Adapter le salarié à son poste',
        text: `L’employeur assure l’adaptation des salariés à leur poste de travail et veille au maintien de leur capacité à occuper un emploi, au regard notamment de l’évolution des emplois, des technologies et des organisations. La grille de compétences de l’Excel sert à cela${NBSP}: elle compare le niveau attendu au niveau constaté, et un écart négatif devient une formation ou un accompagnement à prévoir.`,
        sourceName: JOB_ADAPTATION_SOURCE.name,
        sourceUrl: JOB_ADAPTATION_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Fiche de poste${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle de fiche de poste est-il vraiment gratuit${NBSP}?`,
        answer: `Oui. Le Word, le PDF et l’Excel se téléchargent sans inscription ni adresse e-mail, et vous pouvez les modifier, les imprimer et les réutiliser autant que vous voulez. Seule contrepartie${NBSP}: une ligne «${NBSP}modèle proposé par Dibodev${NBSP}» en pied de page, que vous pouvez retirer.`,
      },
      {
        question: `La fiche de poste est-elle obligatoire${NBSP}?`,
        answer: `Je n’ai trouvé aucun article du Code du travail qui l’impose à une entreprise privée${NBSP}; votre convention collective peut en parler, lisez-la. Ce qui est obligatoire, c’est d’écrire au salarié, dans les sept jours calendaires qui suivent l’embauche, l’intitulé de son poste, ses fonctions, sa catégorie d’emploi et son lieu de travail (articles R1221-34 et R1221-35). La fiche de poste est la façon la plus claire de le faire.`,
      },
      {
        question: `Que doit contenir une fiche de poste${NBSP}?`,
        answer: `Aucun texte n’en fixe le contenu. En pratique${NBSP}: l’intitulé, le service et le responsable direct, la mission en deux ou trois phrases, les activités, les responsabilités et la marge de décision, les moyens, les horaires habituels et le lieu, les interlocuteurs. Puis le profil${NBSP}: compétences, formation, expérience, conditions particulières. Le modèle suit cet ordre, une rubrique par titre.`,
      },
      {
        question: `Avez-vous un exemple de fiche de poste remplie${NBSP}?`,
        answer: `Oui, dans l’Excel${NBSP}: la première feuille est remplie pour un poste d’agent ou d’agente d’entretien. La mission tient en une phrase, puis quatre activités avec leur part du temps${NBSP}: nettoyer les sols, les sanitaires et les surfaces (70${NBSP}%), vider les corbeilles et trier les déchets (15${NBSP}%), remettre en état à la demande (10${NBSP}%), signaler ce qui manque ou ce qui est cassé (5${NBSP}%). La grille de compétences donne cinq lignes d’exemple. Remplacez-les par les vôtres.`,
      },
      {
        question: `Fiche de poste, profil de poste, offre d’emploi${NBSP}: quelle différence${NBSP}?`,
        answer: `La fiche de poste décrit le travail${NBSP}: ce qu’on fait, avec qui, avec quoi. Le profil de poste décrit ce qu’il faut savoir pour le faire. L’offre d’emploi est l’annonce que vous en tirez pour recruter, avec le type de contrat et la façon de candidater. Une fois la personne embauchée, elle est inscrite au registre unique du personnel, qui est un autre document, obligatoire celui-là.`,
      },
      {
        question: `La fiche de poste a-t-elle la valeur du contrat de travail${NBSP}?`,
        answer: `Non, elle le complète. Le contrat fixe la qualification, la rémunération et la durée du travail, que l’employeur ne peut pas changer sans l’accord du salarié. La fiche décrit l’organisation${NBSP}: les tâches peuvent évoluer tant qu’elles correspondent à la qualification. C’est pourquoi le modèle fait signer la personne pour dire qu’elle en a «${NBSP}pris connaissance${NBSP}», et non pour accepter un nouveau contrat.`,
      },
      {
        question: `Que ne faut-il pas écrire dans une fiche de poste${NBSP}?`,
        answer: `Rien qui touche à la personne plutôt qu’au travail${NBSP}: ni sexe, ni âge, ni situation de famille, ni origine, ni état de santé. Écrivez l’exigence réelle à la place${NBSP}: «${NBSP}port de charges lourdes${NBSP}» décrit le poste, «${NBSP}homme robuste${NBSP}» écarte des candidats pour un motif interdit. Si un diplôme ou un permis est demandé, vérifiez que le poste l’exige vraiment.`,
      },
      {
        question: `Comment fonctionne la version Excel${NBSP}?`,
        answer: `Trois feuilles. «${NBSP}Fiche de poste${NBSP}»${NBSP}: vous remplissez les cases blanches, et le total des parts du temps se contrôle seul. «${NBSP}Grille de compétences${NBSP}»${NBSP}: vous notez de 1 à 4 le niveau attendu et le niveau constaté, l’écart et la colonne «${NBSP}À faire${NBSP}» se calculent. «${NBSP}Liste des postes${NBSP}»${NBSP}: une ligne par poste, avec la date de relecture de chaque fiche. Pour un deuxième poste, dupliquez la première feuille.`,
      },
      {
        question: `Et quand les postes se multiplient${NBSP}?`,
        answer: `Pour cinq ou dix postes, un dossier de fiches Word et la liste de l’Excel suffisent. Quand les mêmes personnes tournent sur plusieurs sites, avec des consignes différentes à chaque adresse, la fiche de poste ne dit plus tout${NBSP}: il faut aussi le planning et la consigne du jour. Si vous dirigez une entreprise de nettoyage, le test de la page outil vous dit quel logiciel choisir.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand les fiches de poste, les plannings et les consignes de chaque site vivent dans des fichiers séparés, et qu’un remplaçant découvre le poste le matin même, un outil qui garde au même endroit qui fait quoi, où et avec quelles consignes vous évite de tout réexpliquer. Décrivez-moi votre organisation${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: 'Comparer les logiciels pour entreprises de nettoyage',
  },
}
