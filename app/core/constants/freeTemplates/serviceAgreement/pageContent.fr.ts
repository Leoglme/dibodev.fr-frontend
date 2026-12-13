import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  B2B_PAYMENT_TERMS_RULE_SOURCE,
  OFF_PREMISES_WITHDRAWAL_SOURCE,
} from '~/core/constants/freeTemplates/quoteTemplate/pageShared'
import {
  CONTRACT_BINDING_FORCE_SOURCE,
  PENALTY_CLAUSE_SOURCE,
  SELF_EMPLOYED_PRESUMPTION_SOURCE,
  SERVICE_AGREEMENT_TEMPLATE_DOCX_PATH,
  SERVICE_AGREEMENT_TEMPLATE_PDF_PATH,
  SERVICE_AGREEMENT_TEMPLATE_UPDATED_AT,
  SERVICE_PRICE_SETTING_SOURCE,
} from '~/core/constants/freeTemplates/serviceAgreement/pageShared'
import { NBSP } from '~/core/constants/typography'

/** French content of the service agreement template page. */
export const SERVICE_AGREEMENT_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Contrat de prestation de services${NBSP}: modèle Word gratuit`,
    description: `Contrat de prestation de services gratuit en Word et PDF${NBSP}: 15 articles à compléter (prix, paiement, livrables, indépendance, rétractation, résiliation).`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Modèle de contrat de prestation de services entre un prestataire indépendant et son client',
  },
  breadcrumbLabel: 'Contrat de prestation de services',
  shareImage: {
    titleLines: ['Contrat de prestation', 'de services gratuit'],
    highlight: 'Contrat de prestation',
    subtitle: 'Modèle en Word et PDF, 15 articles à cocher et compléter, signatures des deux parties',
    badge: 'Gratuit, sans inscription',
    icon: 'clipboard',
    alt: `Contrat de prestation de services gratuit${NBSP}: modèle de 15 articles en Word et PDF, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Contrat de prestation de services',
    titleAfter: `${NBSP}: modèle gratuit Word et PDF`,
    reassurances: ['15 articles à cocher', 'Client professionnel ou particulier', 'Sans inscription ni e-mail'],
    aboutTitle: 'À propos du modèle',
    description: `Un contrat en français entre un prestataire indépendant (artisan, auto-entrepreneur, consultant, petite société) et son client, pour une mission qui dépasse ce que dit un devis. Il tient sur deux pages et quinze articles courts${NBSP}: l’objet, les livrables, la durée, le prix et le paiement, l’indépendance du prestataire, les obligations du client, la réception, la propriété des livrables, la confidentialité, la responsabilité, les retards, la résiliation, la rétractation et les litiges. Chaque choix se coche, chaque montant se complète${NBSP}: vous barrez ce qui ne vous concerne pas. C’est un modèle à adapter, pas un conseil juridique.`,
    authorIntro: 'Modèle préparé par',
    authorBio: `développeur d’applications métier près de Rennes, prestataire indépendant moi-même. J’ai relu sur Légifrance, le jour même, chaque article de loi cité sous le contrat${NBSP}; là où aucun texte ne fixe la règle, le modèle vous laisse le choix au lieu de l’inventer.`,
    updatedAt: SERVICE_AGREEMENT_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les indépendants, les artisans et les petites entreprises qui réalisent une mission pour un client, professionnel ou particulier. Deux fichiers, aucun formulaire à remplir${NBSP}: le PDF s’imprime et se remplit à la main, le Word se modifie article par article.`,
    files: [
      {
        label: 'Télécharger la version Word',
        href: SERVICE_AGREEMENT_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, modifiable',
      },
      {
        label: 'Télécharger le modèle PDF',
        href: SERVICE_AGREEMENT_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
    ],
    footnote:
      'Modèle libre d’utilisation, à adapter à votre mission. Il ne remplace pas l’avis d’un avocat ou d’un juriste, surtout pour un gros montant, une cession de droits ou une mission longue.',
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Quinze articles courts, à cocher et à compléter',
    intro: `Le PDF et le Word tiennent sur deux pages A4, avec une case de paraphe en bas de la première. Sous chaque page, un encadré dit d’où viennent les règles citées. Le devis et le cahier des charges se joignent en annexe.`,
    documents: [
      {
        title: 'Les parties, la mission et l’argent',
        format: 'Page 1 du PDF et du Word',
        items: [
          `En-tête${NBSP}: n° du contrat, n° du devis joint, date de signature`,
          `Le prestataire (nom suivi de «${NBSP}EI${NBSP}» ou dénomination, SIREN, adresse, représentant, assurance) et le client, avec une case professionnel ou particulier`,
          `Articles 1 à 3${NBSP}: l’objet, un tableau de six livrables avec leur format et leur date, la date de début, la fin et le lieu`,
          `Article 4${NBSP}: forfait ou prix à l’heure ou à la journée, TVA ou «${NBSP}TVA non applicable, art. 293 B du CGI${NBSP}», frais en plus ou non`,
          `Article 5${NBSP}: somme à la signature (acompte ou arrhes), échéancier, délai de paiement, et pour un client professionnel les pénalités et l’indemnité de 40${NBSP}€`,
          `Articles 6 à 8${NBSP}: indépendance du prestataire, obligations du client, réception des livrables avec un délai pour les réserves`,
        ],
      },
      {
        title: 'Ce qui se passe pendant et après la mission',
        format: 'Page 2 du PDF et du Word',
        items: [
          `Article 9${NBSP}: propriété des livrables, en trois choix (droits d’utilisation précisés, droits gardés par le prestataire, sans objet)`,
          `Articles 10 et 11${NBSP}: confidentialité avec sa durée, droit de citer le client en référence, responsabilité, assurance, obligation de moyens ou de résultat`,
          `Article 12${NBSP}: pénalité de retard facultative, par jour et plafonnée`,
          `Articles 13 et 14${NBSP}: résiliation après mise en demeure, préavis, et droit de rétractation de 14${NBSP}jours quand il s’applique`,
          `Article 15 et fin${NBSP}: règlement amiable, liste des annexes, lieu, date et signatures «${NBSP}lu et approuvé${NBSP}» des deux parties`,
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment le remplir',
    title: 'Remplir un contrat de prestation en quatre étapes',
    intro: `Le Word se remplit au clavier, le PDF à la main. Une case non cochée et un article barré ne s’appliquent pas${NBSP}: relisez le tout avec votre client avant de signer.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Partez du devis',
        description: `Le devis dit le prix et le détail${NBSP}; le contrat dit le reste. Notez son numéro en haut, joignez-le en annexe, et recopiez dans le tableau de l’article 2 les livrables que le client attend, avec une date pour chacun.`,
      },
      {
        label: 'Étape 2',
        title: 'Le prix et le paiement, noir sur blanc',
        description: `Choisissez forfait ou prix à l’heure, écrivez le taux de TVA ou la mention de franchise, puis ce qui se paie à la signature et quand se paie le reste. Pour un client professionnel, complétez le taux des pénalités de retard, qui ne peut être inférieur à trois fois le taux d’intérêt légal.`,
      },
      {
        label: 'Étape 3',
        title: 'Les articles à choix',
        description: `Cochez ce qui vaut pour votre mission${NBSP}: réception tacite ou écrite, propriété des livrables, obligation de moyens ou de résultat, pénalité de retard ou non, rétractation ou sans objet. Barrez un article qui ne vous concerne pas plutôt que de le laisser vide.`,
      },
      {
        label: 'Étape 4',
        title: 'Relire, parapher, signer',
        description: `Imprimez deux exemplaires, paraphez la page${NBSP}1, écrivez «${NBSP}lu et approuvé${NBSP}» et signez avec le client. Chacun garde le sien, avec les annexes. Si la mission change en cours de route, faites un devis complémentaire signé avant de réaliser le nouveau travail.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que disent les textes',
    title: 'Les articles de loi derrière les clauses du modèle',
    intro: `Six textes relus sur Légifrance le 13${NBSP}décembre 2026. Ils expliquent pourquoi le modèle vous fait écrire le prix, le délai de paiement ou la rétractation. Le reste du contrat relève de votre accord avec le client. Ce n’est pas un conseil juridique.`,
    facts: [
      {
        contextLabel: 'Code civil, art. 1103',
        title: 'Le contrat signé fait loi entre vous',
        text: `Les contrats légalement formés tiennent lieu de loi à ceux qui les ont faits. Une case cochée ou un délai écrit engage donc les deux parties autant qu’un texte. D’où la consigne du modèle${NBSP}: barrer ce qui ne s’applique pas, et ne rien signer avec un blanc qu’on n’a pas relu.`,
        sourceName: CONTRACT_BINDING_FORCE_SOURCE.name,
        sourceUrl: CONTRACT_BINDING_FORCE_SOURCE.url,
      },
      {
        contextLabel: 'Code civil, art. 1165',
        title: 'Sans prix convenu, le prestataire le fixe et le justifie',
        text: `Dans un contrat de prestation de service, si les parties ne se sont pas mises d’accord sur le prix avant l’exécution, le prestataire peut le fixer, à charge de le motiver en cas de contestation. En cas d’abus, le juge peut accorder des dommages et intérêts, voire résoudre le contrat. L’article 4 du modèle évite d’en arriver là.`,
        sourceName: SERVICE_PRICE_SETTING_SOURCE.name,
        sourceUrl: SERVICE_PRICE_SETTING_SOURCE.url,
      },
      {
        contextLabel: 'Code du travail, art. L8221-6',
        title: 'Indépendant, pas salarié déguisé',
        text: `Une personne immatriculée, comme un auto-entrepreneur ou un artisan, est présumée ne pas être liée à son donneur d’ordre par un contrat de travail. Mais un contrat de travail peut être reconnu si elle travaille dans un lien de subordination juridique permanente. L’article 6 du modèle écrit la liberté d’organisation du prestataire.`,
        sourceName: SELF_EMPLOYED_PRESUMPTION_SOURCE.name,
        sourceUrl: SELF_EMPLOYED_PRESUMPTION_SOURCE.url,
      },
      {
        contextLabel: 'Code de commerce, art. L441-10',
        title: `Entre professionnels, 60${NBSP}jours au plus`,
        text: `Sauf accord, le délai de paiement est de 30${NBSP}jours après l’exécution de la prestation, et le délai convenu ne peut dépasser 60${NBSP}jours après la date de la facture. Le taux des pénalités de retard ne peut être inférieur à trois fois le taux d’intérêt légal, et une indemnité forfaitaire de 40${NBSP}€ s’y ajoute (article D441-5).`,
        sourceName: B2B_PAYMENT_TERMS_RULE_SOURCE.name,
        sourceUrl: B2B_PAYMENT_TERMS_RULE_SOURCE.url,
      },
      {
        contextLabel: 'Code de la consommation, art. L221-18',
        title: `Signé hors de vos locaux, 14${NBSP}jours pour se rétracter`,
        text: `Un consommateur qui signe à distance ou hors de l’établissement du prestataire dispose de 14${NBSP}jours pour se rétracter, sans motif, à compter de la conclusion du contrat pour une prestation de services. L’article L221-3 étend cette règle à un professionnel d’au plus cinq salariés, quand la mission sort de son activité principale.`,
        sourceName: OFF_PREMISES_WITHDRAWAL_SOURCE.name,
        sourceUrl: OFF_PREMISES_WITHDRAWAL_SOURCE.url,
      },
      {
        contextLabel: 'Code civil, art. 1231-5',
        title: 'Une pénalité de retard peut être revue par le juge',
        text: `Quand le contrat fixe une somme à payer en cas de manquement, le juge peut, même d’office, la modérer ou l’augmenter si elle est manifestement excessive ou dérisoire, et la diminuer si l’engagement a été exécuté en partie. L’article 12 du modèle propose donc une pénalité par jour, plafonnée, ou aucune.`,
        sourceName: PENALTY_CLAUSE_SOURCE.name,
        sourceUrl: PENALTY_CLAUSE_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Contrat de prestation de services${NBSP}: vos questions`,
    questions: [
      {
        question: `Le modèle est-il gratuit, et pourquoi pas d’Excel${NBSP}?`,
        answer: `Oui, le Word et le PDF sont gratuits et se téléchargent sans inscription ni adresse e-mail. Un contrat se rédige et se signe, il ne se calcule pas${NBSP}: le Word suffit. Pour chiffrer la mission, le modèle de devis, dans les modèles gratuits, a sa version Excel qui calcule la TVA et suit vos devis.`,
      },
      {
        question: `Qu’est-ce qu’un contrat de prestation de services${NBSP}?`,
        answer: `C’est l’accord par lequel un prestataire indépendant réalise une mission pour un client, contre un prix, sans lien de subordination. Il fixe ce qui est fait, quand, à quel prix et ce qui se passe en cas de retard, de désaccord ou d’arrêt. Une fois signé, il fait loi entre les parties.`,
      },
      {
        question: `Un devis signé suffit-il, ou faut-il un contrat${NBSP}?`,
        answer: `Pour un petit travail, le devis signé «${NBSP}bon pour accord${NBSP}» est déjà une offre acceptée qui engage les deux parties. Le contrat devient utile quand la mission dure, livre des fichiers ou des documents, touche à des informations confidentielles, ou quand il faut prévoir la réception, la propriété des livrables et la résiliation. Les deux se complètent${NBSP}: le devis va en annexe du contrat.`,
      },
      {
        question: `Que se passe-t-il si le prix n’a pas été fixé${NBSP}?`,
        answer: `Dans un contrat de prestation de service, le code civil permet au prestataire de fixer le prix si rien n’a été convenu avant l’exécution, à condition de le motiver en cas de contestation. En cas d’abus, le client peut demander des dommages et intérêts au juge. Mieux vaut l’éviter${NBSP}: l’article 4 du modèle vous fait écrire un forfait ou un prix à l’heure, avec une estimation.`,
      },
      {
        question: `Auto-entrepreneur${NBSP}: comment éviter la requalification en contrat de travail${NBSP}?`,
        answer: `Immatriculé, vous êtes présumé ne pas être salarié de votre client. Un contrat de travail peut pourtant être reconnu si vous travaillez dans un lien de subordination juridique permanente à l’égard de ce client. L’article 6 du modèle écrit votre liberté d’organisation${NBSP}; encore faut-il que la mission se déroule vraiment ainsi. En cas de doute, demandez l’avis d’un juriste.`,
      },
      {
        question: `Avec un client particulier, qu’est-ce qui change${NBSP}?`,
        answer: `Deux choses. Si vous signez chez lui ou à distance, il dispose de 14${NBSP}jours pour se rétracter${NBSP}: cochez la seconde case de l’article 14 et joignez le formulaire. Et une somme versée d’avance est des arrhes sauf stipulation contraire${NBSP}: il peut renoncer en la perdant, et vous en rendant le double. Les pénalités de retard et l’indemnité de 40${NBSP}€ ne concernent que les clients professionnels.`,
      },
      {
        question: `Peut-on prévoir des pénalités si le prestataire est en retard${NBSP}?`,
        answer: `Oui, l’article 12 le permet, par jour de retard et avec un plafond. Le juge peut toutefois, même d’office, réduire ou augmenter une pénalité manifestement excessive ou dérisoire. Choisissez un montant en rapport avec le prix de la mission, et ne la faites jouer que pour un retard dû au prestataire, pas au client qui tarde à fournir ses informations.`,
      },
      {
        question: `Qui est propriétaire des livrables (logo, site, photos, code)${NBSP}?`,
        answer: `C’est à vous de l’écrire, et c’est souvent la clause la plus discutée. L’article 9 propose trois choix${NBSP}: des droits d’utilisation précisés (usages, durée, territoire) une fois le prix payé, des droits gardés par le prestataire, ou sans objet. Si le client doit pouvoir modifier ou revendre les livrables, faites relire cet article par un juriste avant de signer.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Word ne suffit plus${NBSP}?`,
    description: `Quand les contrats, les devis, les interventions et les factures vivent dans des dossiers séparés et que vous recopiez les mêmes informations à chaque mission, un outil qui les relie vous rend des heures. Décrivez-moi votre activité${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: `Quel logiciel de gestion d’interventions${NBSP}?`,
  },
}
