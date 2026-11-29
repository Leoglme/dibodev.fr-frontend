import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  AMICABLE_RECOVERY_SOURCE,
  COMMERCIAL_LIMITATION_SOURCE,
  FORMAL_NOTICE_INTEREST_SOURCE,
  LATE_PAYMENT_PENALTIES_SOURCE,
  LIMITATION_INTERRUPTION_SOURCE,
  PAYMENT_ORDER_SOURCE,
  PAYMENT_REMINDER_LETTER_TEMPLATE_DOCX_PATH,
  PAYMENT_REMINDER_LETTER_TEMPLATE_PDF_PATH,
  PAYMENT_REMINDER_LETTER_TEMPLATE_UPDATED_AT,
  PAYMENT_REMINDER_LETTER_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/paymentReminderLetter/pageShared'
import { NBSP } from '~/core/constants/typography'

export const PAYMENT_REMINDER_LETTER_TEMPLATE_CONTENT_FR: DibodevFreeTemplatePageContent = {
  meta: {
    title: `Lettre de relance facture impayée${NBSP}: modèle gratuit Word`,
    description: `3 lettres de relance de facture impayée gratuites en Word et PDF (rappel, relance ferme, mise en demeure) et un suivi des règlements Excel, retards calculés.`,
    inLanguage: 'fr-FR',
    schemaAbout:
      'Modèles de lettre de relance de facture impayée, de mise en demeure de payer et de tableau de suivi des règlements',
  },
  breadcrumbLabel: 'Lettre de relance de facture impayée',
  shareImage: {
    titleLines: ['Lettre de relance', 'de facture impayée'],
    highlight: 'Lettre de relance',
    subtitle: 'Rappel, relance ferme et mise en demeure en Word et PDF, suivi des règlements en Excel',
    badge: 'Gratuit, sans inscription',
    icon: 'fileText',
    alt: `Modèles gratuits de lettres de relance de facture impayée${NBSP}: rappel, relance ferme et mise en demeure de payer en PDF et Word, tableau de suivi des règlements en Excel, à télécharger sans inscription sur dibodev.fr`,
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Lettre de relance de facture impayée',
    titleAfter: `${NBSP}: 3 modèles gratuits Word et PDF (+ suivi des règlements Excel)`,
    reassurances: [
      'Rappel, relance ferme, mise en demeure',
      'Excel qui dit qui relancer aujourd’hui',
      'Sans inscription ni e-mail',
    ],
    aboutTitle: 'À propos du modèle',
    description: `Une facture impayée ne se règle pas avec une seule lettre, mais avec la bonne lettre au bon moment. Le modèle en donne trois, à envoyer l’une après l’autre${NBSP}: un rappel courtois qui laisse la porte ouverte à l’oubli, une relance ferme qui fixe une date, puis une mise en demeure de payer qui détaille la somme due. Le fichier Excel fait le reste${NBSP}: une ligne par facture, les jours de retard, le niveau de relance atteint, et chaque matin la liste des clients à relancer, le plus ancien retard en premier.`,
    authorIntro: 'Modèle préparé par',
    authorBio:
      'développeur d’applications métier près de Rennes. J’ai lu le Code de commerce sur les délais de paiement, le Code civil sur la mise en demeure et la prescription, et les fiches Service-Public sur le recouvrement amiable et l’injonction de payer, pour que chaque lettre ne réclame que ce que vous avez le droit de réclamer.',
    updatedAt: PAYMENT_REMINDER_LETTER_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Téléchargement gratuit',
    lead: `Pour les artisans, les indépendants, les petites entreprises et les associations qui facturent et attendent d’être payés. Trois fichiers, aucun formulaire à remplir${NBSP}: le Word contient les trois lettres à adapter, le PDF les montre telles qu’elles s’impriment, l’Excel suit chaque facture jusqu’à son règlement.`,
    files: [
      {
        label: 'Télécharger le modèle PDF',
        href: PAYMENT_REMINDER_LETTER_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, 3 lettres à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: PAYMENT_REMINDER_LETTER_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, retards calculés',
      },
      {
        label: 'Télécharger la version Word',
        href: PAYMENT_REMINDER_LETTER_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, 3 lettres modifiables',
      },
    ],
    footnote:
      'Modèle libre d’utilisation, à adapter à vos factures et à vos conditions de vente. Il ne remplace pas l’avis d’un juriste ou d’un commissaire de justice.',
  },
  contents: {
    anchorId: 'contenu',
    eyebrow: 'Ce que contient le modèle',
    title: 'Trois lettres qui montent d’un cran, et un tableau qui sait où en est chaque facture',
    intro: `Le PDF et le Word tiennent sur deux pages A4${NBSP}: les deux relances sur la première, la mise en demeure et un mémo sur la seconde. L’Excel n’a pas d’équivalent papier${NBSP}: c’est lui qui dit quelle lettre envoyer, à qui, et quand.`,
    documents: [
      {
        title: 'Première et deuxième relance',
        format: 'Page 1 du PDF et du Word',
        items: [
          `Un encadré pour la facture en retard${NBSP}: numéro, montant TTC, échéance`,
          `Première relance, le rappel courtois${NBSP}: «${NBSP}sauf erreur de ma part${NBSP}», copie de la facture jointe, une date de règlement, votre IBAN, et une phrase pour le cas où le paiement a croisé le courrier`,
          `Une invitation à dire ce qui pose question sur la facture${NBSP}: un désaccord se règle avant de relancer, pas après`,
          `Deuxième relance, la relance ferme${NBSP}: rappel de la première, date limite, proposition de paiement en plusieurs fois par écrit, annonce de la mise en demeure`,
          `Un paragraphe marqué «${NBSP}client professionnel seulement${NBSP}»${NBSP}: pénalités de retard au taux de vos factures et indemnité forfaitaire de 40${NBSP}€, à retirer pour un particulier`,
          'Sur chaque lettre, expéditeur, destinataire, lieu, date, objet, pièces jointes et signature',
        ],
      },
      {
        title: 'Mise en demeure de payer et mémo',
        format: 'Page 2 du PDF et du Word',
        items: [
          `Un encadré d’envoi${NBSP}: numéro du recommandé, date de dépôt, date de réception`,
          'La facture, ce qu’elle concerne, sa date d’échéance, les dates des relances restées sans effet',
          `La formule «${NBSP}je vous mets en demeure de me payer${NBSP}», un délai en jours à compter de la réception, et la somme réclamée`,
          `Un tableau de la somme${NBSP}: montant de la facture, sommes déjà réglées, pénalités de retard et indemnité de 40${NBSP}€ pour un client professionnel, total à payer`,
          `Une case «${NBSP}client particulier${NBSP}» pour les intérêts au taux légal, et l’annonce de la suite${NBSP}: le tribunal, par une requête en injonction de payer`,
          `Un mémo en quatre encadrés${NBSP}: ce que vaut la mise en demeure, ce que vous pouvez réclamer, l’injonction de payer, les délais pour agir`,
        ],
      },
      {
        title: 'Suivi des règlements',
        format: `Feuilles «${NBSP}Suivi des règlements${NBSP}», «${NBSP}Clients à relancer${NBSP}» et «${NBSP}Synthèse${NBSP}» de l’Excel`,
        items: [
          `Une ligne par facture, 100 lignes${NBSP}: client, téléphone, type de client, montant, échéance, déjà réglé, date du solde, dates des trois lettres, notes`,
          `Calculés${NBSP}: le reste dû, les jours de retard, le niveau de relance atteint, la prochaine action et la date à partir de laquelle la faire`,
          `Pour un client professionnel, les pénalités de retard estimées avec votre taux, l’indemnité de 40${NBSP}€ et le total à réclamer, prêts à recopier dans la mise en demeure`,
          `Une colonne d’alerte${NBSP}: échéance manquante, numéro en double, plus réglé que facturé, délai pour agir en justice qui approche`,
          `«${NBSP}Clients à relancer${NBSP}»${NBSP}: les clients qui doivent de l’argent, triés du retard le plus ancien au plus récent, avec le téléphone, le total dû et la prochaine action`,
          `«${NBSP}Synthèse${NBSP}»${NBSP}: la dette par ancienneté (non échue, 1 à 30 jours, 31 à 60, 61 à 90, plus de 90), par niveau de relance, et l’âge moyen de la dette en retard`,
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'remplir',
    eyebrow: 'Comment s’en servir',
    title: 'Relancer une facture impayée en quatre étapes',
    intro: `Tout part de l’Excel${NBSP}: vous saisissez les colonnes blanches, les colonnes grises se calculent. Les lignes «${NBSP}exemple${NBSP}» montrent chaque cas, de la facture non échue à la mise en demeure${NBSP}; effacez-les avant de commencer.`,
    steps: [
      {
        label: 'Étape 1',
        title: 'Entrez vos factures et vos délais',
        description: `Une ligne par facture envoyée, avec son échéance et le type de client. Dans les cases jaunes, fixez votre rythme${NBSP}: à partir de combien de jours de retard part la première relance, combien de jours avant la deuxième, puis avant la mise en demeure. Les valeurs proposées (5, 10, 10 et 8 jours) sont un point de départ, aucun texte ne les impose.`,
      },
      {
        label: 'Étape 2',
        title: 'Chaque matin, la liste des clients à relancer',
        description: `Ouvrez la feuille «${NBSP}Clients à relancer${NBSP}»${NBSP}: le retard le plus ancien est en haut, avec le téléphone et la prochaine action, en rouge quand elle est à faire aujourd’hui. Relisez vos notes avant d’appeler${NBSP}: si le client conteste la facture, c’est le désaccord qu’il faut régler, pas une lettre de plus qu’il faut envoyer.`,
      },
      {
        label: 'Étape 3',
        title: 'Envoyez la lettre du niveau, notez la date',
        description: `Ouvrez le Word, gardez la lettre qui correspond, complétez les blancs avec les montants de la ligne. Les deux relances partent par e-mail ou par courrier${NBSP}; la mise en demeure, en recommandé avec accusé de réception. Notez la date d’envoi dans le suivi${NBSP}: le niveau monte et la prochaine action se recalcule.`,
      },
      {
        label: 'Étape 4',
        title: 'À chaque règlement, soldez la ligne',
        description: `Un paiement partiel va dans «${NBSP}Déjà réglé${NBSP}», un paiement complet dans «${NBSP}Soldée le${NBSP}»${NBSP}: la facture sort de la liste des clients à relancer. Une fois par mois, la synthèse par ancienneté montre où part votre trésorerie, et quelles dettes approchent d’un délai pour agir.`,
      },
    ],
  },
  rules: {
    anchorId: 'regles',
    eyebrow: 'Ce que dit la règle',
    title: 'Ce qu’une relance peut réclamer, et ce qui se passe quand elle ne suffit pas',
    intro: `Aucun texte n’impose de relancer avant d’agir, ni ne fixe un nombre de lettres. Six règles disent en revanche ce que vous pouvez réclamer, à qui, et jusqu’à quand${NBSP}; le modèle ne remplace pas l’avis d’un juriste ou d’un commissaire de justice.`,
    facts: [
      {
        contextLabel: 'Entre professionnels, Code de commerce, L441-10',
        title: `En retard dès le lendemain de l’échéance${NBSP}: pénalités sans rappel et 40${NBSP}€`,
        text: `Sans accord, une facture se paie 30 jours après la réception des marchandises ou la prestation${NBSP}; le délai convenu ne dépasse pas 60 jours après la date de la facture, ou 45 jours fin de mois. Passé la date de règlement, les pénalités de retard courent dès le lendemain, sans rappel ni mise en demeure, au taux de vos conditions de vente, jamais moins de trois fois le taux d’intérêt légal${NBSP}: la fiche Service-Public donne les taux du semestre. S’y ajoute une indemnité forfaitaire de 40${NBSP}€ pour frais de recouvrement, due une fois par facture, même après un paiement partiel, et non soumise à la TVA.`,
        sourceName: LATE_PAYMENT_PENALTIES_SOURCE.name,
        sourceUrl: LATE_PAYMENT_PENALTIES_SOURCE.url,
      },
      {
        contextLabel: 'Recouvrement amiable',
        title: 'La relance n’est pas obligatoire, et une seule peut suffire',
        text: `Pour Service-Public, le recouvrement amiable compte deux étapes, la relance et la mise en demeure, et aucune n’est obligatoire avant de saisir le tribunal. S’il y a un différend avec le client, il faut d’abord lui trouver une solution. Et si la relance ne fonctionne pas, il n’est pas nécessaire d’en faire d’autres${NBSP}: la deuxième lettre du modèle sert quand vous tenez à la relation, pas par obligation.`,
        sourceName: AMICABLE_RECOVERY_SOURCE.name,
        sourceUrl: AMICABLE_RECOVERY_SOURCE.url,
      },
      {
        contextLabel: 'Code civil, art. 1344 et 1344-1',
        title: 'La mise en demeure fait courir les intérêts au taux légal',
        text: `Un débiteur est mis en demeure par une sommation ou par un acte qui l’interpelle suffisamment, ou par la seule échéance si le contrat le prévoit. En pratique${NBSP}: une lettre recommandée avec accusé de réception rédigée en termes clairs, ou une sommation remise par un commissaire de justice. La mise en demeure de payer une somme d’argent fait courir les intérêts au taux légal, sans que vous ayez à prouver un préjudice.`,
        sourceName: FORMAL_NOTICE_INTEREST_SOURCE.name,
        sourceUrl: FORMAL_NOTICE_INTEREST_SOURCE.url,
      },
      {
        contextLabel: 'Si rien ne vient',
        title: 'L’injonction de payer, sans audience et quel que soit le montant',
        text: `Elle vise une somme certaine, d’un montant déterminé, échue et non prescrite. La demande se fait par formulaire, sans avocat obligatoire${NBSP}: cerfa n°${NBSP}12946 au tribunal de commerce entre commerçants, avec des frais de greffe, cerfa n°${NBSP}12948 au tribunal judiciaire dans les autres cas, sans frais de greffe. Depuis le 1er${NBSP}septembre 2026, l’ordonnance se fait signifier par un commissaire de justice dans les 3${NBSP}mois, sinon elle tombe${NBSP}; le client a ensuite 1${NBSP}mois pour s’y opposer.`,
        sourceName: PAYMENT_ORDER_SOURCE.name,
        sourceUrl: PAYMENT_ORDER_SOURCE.url,
      },
      {
        contextLabel: 'Prescription',
        title: `5${NBSP}ans entre professionnels, 2${NBSP}ans face à un particulier`,
        text: `Les obligations nées du commerce se prescrivent par cinq ans (Code de commerce, art. L110-4). L’action d’un professionnel pour les biens ou les services qu’il fournit à un consommateur se prescrit par deux ans (Code de la consommation, art. L218-2)${NBSP}: la facture d’un particulier ne peut pas attendre. L’Excel signale les lignes qui approchent de ces délais, comptés depuis l’échéance${NBSP}; pour une dette ancienne, faites vérifier le point de départ par un juriste.`,
        sourceName: COMMERCIAL_LIMITATION_SOURCE.name,
        sourceUrl: COMMERCIAL_LIMITATION_SOURCE.url,
      },
      {
        contextLabel: 'Code civil, art. 2240 à 2244',
        title: 'Une lettre, même recommandée, n’arrête pas le délai',
        text: `Le Code civil ne retient que trois événements qui interrompent la prescription${NBSP}: la reconnaissance de la dette par le client, une demande en justice, même en référé, et une mesure conservatoire ou d’exécution forcée. Ni la relance ni la mise en demeure n’y figurent. Quand un client demande à payer en plusieurs fois, faites-lui signer l’échéancier${NBSP}: c’est une reconnaissance écrite de ce qu’il doit.`,
        sourceName: LIMITATION_INTERRUPTION_SOURCE.name,
        sourceUrl: LIMITATION_INTERRUPTION_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Relance de facture impayée${NBSP}: vos questions`,
    questions: [
      {
        question: `Les modèles de lettre de relance sont-ils gratuits, et existent-ils en Word${NBSP}?`,
        answer: `Oui aux deux. Le Word, le PDF et l’Excel se téléchargent sans inscription ni adresse e-mail, et vous pouvez les modifier et les réutiliser autant que vous voulez. Seule contrepartie${NBSP}: une ligne «${NBSP}modèle proposé par Dibodev${NBSP}» en pied de page, que vous pouvez retirer avant d’envoyer vos lettres.`,
      },
      {
        question: `Quand relancer une facture impayée, et combien de fois${NBSP}?`,
        answer: `Dès que l’échéance est passée${NBSP}: aucun texte ne demande d’attendre. Je n’ai pas trouvé non plus de règle sur le nombre de lettres. Service-Public dit même que, si la relance ne fonctionne pas, il n’est pas nécessaire d’en faire d’autres avant la mise en demeure. Un rappel courtois quelques jours après l’échéance, une relance ferme une dizaine de jours plus tard, puis la mise en demeure${NBSP}: c’est le rythme proposé dans l’Excel, et vous le changez dans les cases jaunes.`,
      },
      {
        question: `Peut-on relancer une facture impayée par e-mail${NBSP}?`,
        answer: `Oui, pour les deux relances${NBSP}: elles se font par téléphone ou par écrit, et un e-mail avec la facture en pièce jointe arrive plus vite qu’un courrier. Copiez le texte de la lettre dans le message et reprenez son objet, avec le numéro de la facture. Pour la mise en demeure, gardez le recommandé avec accusé de réception ou le commissaire de justice${NBSP}: c’est la preuve de la date et du contenu qui compte.`,
      },
      {
        question: `Que doit contenir une mise en demeure de payer${NBSP}?`,
        answer: `Le Code civil demande un acte qui interpelle suffisamment le débiteur, et Service-Public une lettre rédigée en termes clairs et formels. Le modèle écrit donc les mots «${NBSP}je vous mets en demeure de me payer${NBSP}», la facture concernée, la somme détaillée, un délai précis et ce que vous ferez ensuite. Joignez la copie de la facture et de vos relances, et gardez l’accusé de réception.`,
      },
      {
        question: `Peut-on réclamer des pénalités de retard et les 40${NBSP}€ de frais de recouvrement${NBSP}?`,
        answer: `À un client professionnel, oui${NBSP}: les pénalités de retard au taux écrit sur votre facture, dues sans rappel dès le lendemain de l’échéance, et l’indemnité forfaitaire de 40${NBSP}€ par facture payée en retard. À un particulier, non${NBSP}: l’indemnité de 40${NBSP}€ ne le concerne pas, et ce sont les intérêts au taux légal qui courent, à partir de la mise en demeure. L’Excel fait la différence selon le type de client choisi sur la ligne.`,
      },
      {
        question: `Combien de temps a-t-on pour réclamer une facture impayée${NBSP}?`,
        answer: `Cinq ans entre professionnels, deux ans quand le client est un particulier. Attention${NBSP}: vos lettres ne rallongent pas ce délai. Seules une reconnaissance de la dette par le client, une demande en justice ou une mesure d’exécution l’interrompent. D’où l’intérêt de faire signer un échéancier quand un client demande à payer en plusieurs fois, et de ne pas laisser dormir la facture d’un particulier. L’Excel signale les lignes qui approchent du délai.`,
      },
      {
        question: `Que faire si le client ne paie toujours pas après la mise en demeure${NBSP}?`,
        answer: `La voie la plus simple est la requête en injonction de payer${NBSP}: un formulaire déposé au tribunal de commerce ou au tribunal judiciaire, sans audience ni avocat obligatoire, quel que soit le montant. Si le juge l’accepte, un commissaire de justice signifie l’ordonnance au client, qui a un mois pour s’y opposer. Service-Public cite aussi le référé-provision et l’assignation en paiement, plus longs. Pour une somme importante ou un client qui conteste, voyez un commissaire de justice ou un avocat.`,
      },
      {
        question: `Comment fonctionne le tableau Excel de suivi des factures impayées${NBSP}?`,
        answer: `Trois feuilles. «${NBSP}Suivi des règlements${NBSP}»${NBSP}: une ligne par facture${NBSP}; le reste dû, les jours de retard, le niveau de relance et la prochaine action se calculent à partir de l’échéance et des dates de vos lettres. «${NBSP}Clients à relancer${NBSP}»${NBSP}: les clients qui doivent de l’argent, triés seuls du retard le plus ancien au plus récent, avec le total dû par client. «${NBSP}Synthèse${NBSP}»${NBSP}: la dette par tranche d’ancienneté et par niveau de relance. Il n’y a ni macro ni mot de passe.`,
      },
      {
        question: `Mon logiciel de facturation ne devrait-il pas faire ces relances${NBSP}?`,
        answer: `Certains le font, d’autres s’arrêtent à l’envoi de la facture, et un tableau tenu à côté reste alors le plus simple. Avant d’en changer, vérifiez un autre point${NBSP}: est-il prêt pour la facture électronique${NBSP}? Le vérificateur de la page outil vous le dit à partir de son nom.`,
      },
    ],
  },
  excelLimits: {
    title: `Quand Excel ne suffit plus${NBSP}?`,
    description: `Quand les factures se comptent par dizaines chaque mois, que les relances partent de plusieurs boîtes mail et que personne ne sait plus qui a été appelé, un outil qui envoie la bonne lettre au bon niveau, à la bonne date, et garde la trace de chaque échange vous rend des heures et de la trésorerie. Décrivez-moi votre façon de facturer${NBSP}: je vous réponds sous 24${NBSP}h, et si un logiciel du marché suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
    toolPageLinkLabel: `Vérifier mon logiciel de facturation${NBSP}: facture électronique`,
  },
}
