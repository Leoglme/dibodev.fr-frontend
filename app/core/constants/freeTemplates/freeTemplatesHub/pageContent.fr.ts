import type { DibodevFreeTemplateHubPageContent } from '~/core/types/DibodevFreeTemplateHubPage'
import { NBSP } from '~/core/constants/typography'

export const FREE_TEMPLATES_HUB_CONTENT_FR: DibodevFreeTemplateHubPageContent = {
  meta: {
    title: `Modèles gratuits par métier${NBSP}: devis, bons, plannings`,
    description: `42 modèles gratuits sans inscription${NBSP}: devis, bon de commande, bon de livraison, fiche de pointage, note de frais, PV de réception. PDF + Excel.`,
    inLanguage: 'fr-FR',
  },
  breadcrumbLabel: 'Modèles gratuits',
  shareImage: {
    titleLines: ['42 modèles gratuits', 'pour votre métier'],
    highlight: 'gratuits',
    subtitle: 'Devis, bons d’intervention, plannings, feuilles d’émargement : PDF à imprimer et Excel à adapter',
    badge: 'Sans inscription ni e-mail',
    icon: 'download',
    alt: `42 modèles gratuits par métier${NBSP}: devis, contrats, bons de commande et de livraison, attestations et plannings en PDF et Excel, sans inscription, sur dibodev.fr`,
  },
  hero: {
    titlePart1: 'Des modèles ',
    titleHighlight1: 'gratuits',
    titlePart2: ' pour votre métier, en PDF et en Excel',
    description: `Devis, bon de commande, bon de livraison, fiche de pointage, note de frais, PV de réception, bon d’intervention${NBSP}: quarante-deux modèles préparés pour les métiers des tests de ce site et pour les documents de tous les jours d’une petite entreprise, avec les mentions que la règle impose. Le PDF s’imprime, l’Excel calcule les totaux. Aucun formulaire, aucune adresse e-mail à laisser.`,
    cta: 'Choisir un modèle',
    templatesCountLabel: 'modèles par métier',
    formatsValue: '2',
    formatsLabel: 'formats, PDF et Excel',
    reassurances: [
      'Gratuits, sans inscription ni e-mail',
      'Mentions légales lues et datées',
      'Faits pour les artisans et les TPE',
    ],
  },
  catalog: {
    anchorId: 'modeles',
    eyebrow: 'Par métier',
    title: 'Choisissez votre modèle',
    intro:
      'Chaque modèle a sa page, qui détaille ce qu’il contient, comment le remplir et ce que la règle du métier impose. Le test du métier vous dit ensuite quel logiciel choisir quand Excel ne suffit plus.',
    templateLinkLabel: 'Voir le modèle',
    testLinkLabel: 'Faire le test du métier',
    cards: [
      {
        key: 'plumber-quote',
        tradeLabel: 'Plombier-chauffagiste',
        title: 'Devis + bon d’intervention',
        description: `Devis avec TVA à 5,5, 10 ou 20${NBSP}% et certification du client, bon d’intervention avec le relevé d’entretien de chaudière.`,
        formats: 'PDF 2 pages · Word · Excel 2 feuilles',
      },
      {
        key: 'intervention-slip',
        tradeLabel: 'Gestion d’interventions',
        title: 'Bon d’intervention + feuille de tournée',
        description:
          'Bon d’intervention signé sur place par le client, feuille de tournée du technicien avec les durées et les totaux calculés.',
        formats: 'PDF 2 pages · Word · Excel 2 feuilles',
      },
      {
        key: 'garage-repair-order',
        tradeLabel: 'Garage automobile',
        title: 'Ordre de réparation + devis',
        description:
          'Ordre de réparation avec l’état du véhicule, le kilométrage et les accords du client, devis avec pièces, main-d’œuvre et totaux.',
        formats: 'PDF 2 pages · Word · Excel 2 feuilles',
      },
      {
        key: 'electrician-commissioning-report',
        tradeLabel: 'Électricien',
        title: 'PV de mise en service + devis',
        description:
          'Devis d’électricité avec la TVA par ligne, PV de mise en service avec les essais et l’attestation Consuel.',
        formats: 'PDF 2 pages · Word · Excel 2 feuilles',
      },
      {
        key: 'personal-trainer-client-review',
        tradeLabel: 'Coach sportif',
        title: 'Bilan client + carnet de séances',
        description:
          'Bilan initial avec mesures et tests, carnet de séances avec le tonnage calculé séance après séance.',
        formats: 'PDF 2 pages · Word · Excel 2 feuilles',
      },
      {
        key: 'landscaping-maintenance-contract',
        tradeLabel: 'Paysagiste',
        title: 'Contrat d’entretien + devis d’aménagement',
        description: `Devis d’aménagement avec TVA à 10 ou 20${NBSP}%, contrat d’entretien de jardin avec les passages et les services à la personne.`,
        formats: 'PDF 2 pages · Word · Excel 2 feuilles',
      },
      {
        key: 'cleaning-schedule',
        tradeLabel: 'Entreprise de nettoyage',
        title: 'Planning des passages + contrôle qualité',
        description:
          'Planning de la semaine par site et par agent avec les heures calculées, fiche de contrôle qualité zone par zone avec le taux de conformité.',
        formats: 'PDF 2 pages · Word · Excel 2 feuilles',
      },
      {
        key: 'inventory-sheet',
        tradeLabel: 'Gestion de stock',
        title: 'Fiche d’inventaire + bon de réception',
        description:
          'Fiche d’inventaire tournant avec les écarts calculés, bon de réception fournisseur avec les quantités commandées, livrées et acceptées.',
        formats: 'PDF 2 pages · Word · Excel 2 feuilles',
      },
      {
        key: 'body-shop-claim-tracking',
        tradeLabel: 'Carrosserie',
        title: 'Suivi de sinistre + devis carrosserie',
        description:
          'Devis avec relevé photos, pièces de réemploi et part de l’assureur, fiche de suivi de sinistre, planning de la cabine et véhicules de prêt.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'carpentry-cutting-list',
        tradeLabel: 'Menuisier',
        title: 'Fiche de débit + devis avec métré',
        description:
          'Devis avec métré, fiche de débit et plan de coupe avec le coût matière calculé, PV de réception qui ouvre les garanties.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'training-attendance-sheet',
        tradeLabel: 'Organisme de formation',
        title: 'Feuille d’émargement + suivi des heures',
        description:
          'Émargement par demi-journée, présences de la semaine et suivi des heures par stagiaire avec les soldes calculés.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'booking-schedule',
        tradeLabel: 'Activités de loisirs',
        title: 'Planning de réservation + fiche d’inscription',
        description:
          'Planning des créneaux avec les places et les acomptes calculés, fiche d’inscription et de briefing, tableau d’organisation des secours.',
        formats: 'PDF 2 pages · Word · Excel 4 feuilles',
      },
      {
        key: 'equipment-rental-agreement',
        tradeLabel: 'Location de matériel',
        title: 'Contrat de location de matériel + état des lieux',
        description:
          'Contrat avec valeur de remplacement, dépôt de garantie, transport et casse, état des lieux de sortie et de retour, montants HT, TVA et TTC calculés.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'driving-school-contract',
        tradeLabel: 'Auto-école',
        title: 'Contrat de formation + fiche de suivi de l’élève',
        description:
          'Contrat avec évaluation de départ, heures prévues et échéancier, fiche de suivi des leçons et des 4 compétences du livret, heures et examens calculés.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'bike-repair-ticket',
        tradeLabel: 'Atelier vélo',
        title: 'Fiche de dépôt et de réparation vélo',
        description:
          'Fiche de dépôt avec le marquage du vélo et son état, devis accepté, pièces et main-d’œuvre, suivi des vélos à l’atelier et des pièces commandées.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'boiler-service-certificate',
        tradeLabel: 'Chauffagiste',
        title: 'Attestation d’entretien de chaudière + carnet',
        description:
          'Attestation avec les mentions de l’arrêté du 15 septembre 2009, carnet des visites sur dix ans, clients à relancer avant la date anniversaire.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'works-acceptance-report',
        tradeLabel: 'Bâtiment',
        title: 'PV de réception de travaux + levée des réserves',
        description:
          'Procès-verbal avec ou sans réserves, délais de levée, retenue de garantie, PV de levée des réserves et calendrier des garanties calculé.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'purchase-order',
        tradeLabel: 'Achats et ventes',
        title: 'Bon de commande + suivi des commandes',
        description:
          'Bon de commande à un fournisseur ou signé par un client, avec totaux HT, TVA et TTC, acompte ou arrhes, puis registre des commandes avec le reste à livrer et à payer.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'delivery-note',
        tradeLabel: 'Livraisons',
        title: 'Bon de livraison + fiche de réserves',
        description:
          'Bon de livraison avec quantités commandées, livrées et reste à livrer, fiche de réserves avec les délais pour écrire au transporteur, registre des livraisons.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'time-clock-sheet',
        tradeLabel: 'Heures de travail',
        title: 'Fiche de pointage + récapitulatif du mois',
        description:
          'Fiche de la semaine avec arrivée, pause et départ, heures du jour et heures supplémentaires calculées, récapitulatif du mois.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'attendance-list',
        tradeLabel: 'Réunions et équipes',
        title: 'Feuille de présence + liste du mois',
        description:
          'Feuille de présence d’une réunion ou d’une assemblée avec pouvoirs et quorum, liste de présence du mois avec les totaux par personne.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'expense-report',
        tradeLabel: 'Frais professionnels',
        title: 'Note de frais + relevé des trajets',
        description:
          'Note de frais du mois avec sous-totaux par nature et reste à rembourser, relevé des trajets en véhicule personnel, récapitulatif de l’année.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'meeting-minutes',
        tradeLabel: 'Réunions',
        title: 'Compte rendu de réunion + plan d’actions',
        description:
          'Compte rendu avec présents, points traités et décisions, relevé de décisions et plan d’actions dont les retards se calculent.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'meeting-agenda',
        tradeLabel: 'Réunions',
        title: 'Ordre du jour + convocation',
        description:
          'Ordre du jour minuté dont les heures se calculent, convocation avec coupon-réponse et suivi des réponses des convoqués.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'weekly-schedule',
        tradeLabel: 'Équipes et horaires',
        title: 'Planning hebdomadaire + semainier',
        description:
          'Planning de l’équipe du lundi au dimanche avec heures, totaux et repos contrôlés, semainier d’une personne à imprimer.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'payment-receipt',
        tradeLabel: 'Encaissements',
        title: 'Reçu de paiement + reçu d’acompte',
        description:
          'Carnet de trois reçus à découper avec leur souche, reçu d’acompte avec reste dû, registre numéroté et synthèse par mois.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'staff-register',
        tradeLabel: 'Employeurs',
        title: 'Registre unique du personnel',
        description:
          'Registre des salariés avec les mentions du Code du travail, partie stagiaires et service civique, effectif présent calculé.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'invoice-template',
        tradeLabel: 'Facturation',
        title: 'Modèle de facture + facture d’acompte',
        description:
          'Facture avec toutes les mentions obligatoires, plusieurs taux de TVA, facture d’acompte et registre numéroté qui signale les trous.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'payment-reminder-letter',
        tradeLabel: 'Encaissements',
        title: 'Lettres de relance + suivi des règlements',
        description:
          'Rappel courtois, relance ferme et mise en demeure, avec un suivi des factures impayées qui calcule les retards et la prochaine action.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'stock-issue-slip',
        tradeLabel: 'Stock et matériel',
        title: 'Bon de sortie de stock et de matériel',
        description:
          'Bon de sortie de stock et bon de sortie de matériel avec retour, journal des sorties et stock restant calculé.',
        formats: 'PDF 2 pages · Word · Excel 4 feuilles',
      },
      {
        key: 'job-description',
        tradeLabel: 'Employeurs',
        title: 'Fiche de poste + profil de poste',
        description:
          'Fiche de poste et profil de poste à remplir, avec une grille de compétences qui calcule les écarts.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'information-form',
        tradeLabel: 'Employeurs et accueil',
        title: 'Fiche de renseignements',
        description:
          'Fiche du salarié à l’embauche et fiche client, adhérent ou élève, avec le suivi des pièces manquantes dans l’Excel.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'leave-request',
        tradeLabel: 'Congés et absences',
        title: 'Demande de congé + planning des congés',
        description:
          'Demande de congé ou d’absence avec la réponse de l’employeur, lettres de congé sans solde, planning des congés et soldes calculés dans l’Excel.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'mission-order',
        tradeLabel: 'Déplacements',
        title: 'Ordre de mission + état de fin de mission',
        description:
          'Ordre de mission ponctuel ou permanent pour un salarié en déplacement, état de fin de mission, registre qui calcule l’écart entre coût prévu et réel.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'proforma-invoice',
        tradeLabel: 'Facturation',
        title: 'Facture pro forma + version export',
        description:
          'Pro forma avec TVA par taux et acompte, version pour l’export (Incoterm, origine, poids), registre des pro forma avec la facture qui a suivi.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'internal-memo',
        tradeLabel: 'Employeurs',
        title: 'Note de service + 3 exemples',
        description:
          'Note de service ou d’information à remplir, trois exemples rédigés (fermeture, horaires, sécurité), registre des notes et prise de connaissance signée.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'quote-template',
        tradeLabel: 'Tous métiers',
        title: 'Modèle de devis + suivi des devis',
        description:
          'Devis générique avec TVA par taux, acompte, mention 293 B pour la franchise, « bon pour accord », et un Excel qui calcule le devis et suit ceux envoyés.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'service-agreement',
        tradeLabel: 'Indépendants',
        title: 'Contrat de prestation de services',
        description:
          'Contrat de 15 articles entre un prestataire indépendant et son client : livrables, prix, paiement, réception, propriété, résiliation. Modèle à adapter.',
        formats: 'PDF 2 pages · Word',
      },
      {
        key: 'seasonal-rental-agreement',
        tradeLabel: 'Gîtes et meublés',
        title: 'Contrat de location saisonnière + état descriptif',
        description:
          'Contrat pour gîte ou meublé de tourisme (arrhes ou acompte, dépôt de garantie, taxe de séjour) et état descriptif avec état des lieux d’arrivée et de départ.',
        formats: 'PDF 2 pages · Word · Excel 2 feuilles',
      },
      {
        key: 'attendance-certificate',
        tradeLabel: 'Formation et stages',
        title: 'Attestation de présence + attestation de stage',
        description:
          'Attestation de présence à une formation, une réunion ou un événement, heures jour par jour, et attestation de fin de stage avec la durée effective.',
        formats: 'PDF 2 pages · Word · Excel 2 feuilles',
      },
      {
        key: 'email-address-change',
        tradeLabel: 'Messagerie',
        title: 'Changement d’adresse mail : messages + liste des comptes',
        description:
          'Trois messages prêts à copier pour prévenir clients et proches, une réponse automatique, et la liste à cocher des comptes où changer son adresse.',
        formats: 'PDF 2 pages · Word · Excel 3 feuilles',
      },
      {
        key: 'calendar-2027',
        tradeLabel: 'Calendrier et jours fériés',
        title: 'Calendrier 2027 + planning des congés',
        description:
          'L’année sur une page avec jours fériés, numéros de semaine et vacances scolaires des zones A, B et C, jours ouvrés calculés pour chaque mois et planning des congés.',
        formats: 'PDF 2 pages · Excel 4 feuilles',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Modèles gratuits${NBSP}: vos questions`,
    questions: [
      {
        question: `Les modèles sont-ils vraiment gratuits${NBSP}?`,
        answer: `Oui. Chaque modèle se télécharge en un clic, sans inscription ni adresse e-mail, et vous pouvez le modifier, l’imprimer et le réutiliser autant que vous voulez. Seule contrepartie${NBSP}: une ligne « modèle proposé par Dibodev » en pied de page, que vous pouvez retirer.`,
      },
      {
        question: `Quelle différence entre le PDF et l’Excel${NBSP}?`,
        answer: `Le PDF est fait pour être imprimé et rempli à la main, sur le chantier ou chez le client. L’Excel reprend les mêmes documents avec des formules${NBSP}: totaux HT et TTC, TVA par taux, heures, écarts d’inventaire ou soldes d’heures se calculent dès que vous saisissez les chiffres. Les deux s’impriment sur des pages A4.`,
      },
      {
        question: `Les mentions légales sont-elles à jour${NBSP}?`,
        answer: `Chaque modèle reprend les règles sourcées de la page outil de son métier (devis avant intervention, TVA réduite, entretien des chaudières, assurance décennale, émargement, affichages obligatoires…), avec la date de relecture en haut de sa page. Elles ne remplacent pas l’avis de votre comptable ou de votre assureur.`,
      },
      {
        question: `Puis-je adapter un modèle à mon entreprise${NBSP}?`,
        answer: `C’est prévu. Remplissez l’en-tête avec vos coordonnées, votre SIRET et vos assurances, ajoutez ou retirez des lignes, changez les taux par défaut, puis enregistrez le fichier comme votre propre modèle. Les formules de l’Excel suivent les lignes que vous ajoutez à l’intérieur des tableaux.`,
      },
      {
        question: `Mon métier n’a pas de modèle, que faire${NBSP}?`,
        answer: `Les modèles suivent les métiers des tests de ce site. Un devis d’un métier voisin se transforme souvent en quelques minutes (le devis plombier sert à n’importe quel artisan du bâtiment). Sinon, décrivez-moi votre document${NBSP}: je vous dis gratuitement si un modèle suffit ou s’il vaut mieux un outil.`,
      },
      {
        question: `Et quand les documents se multiplient${NBSP}?`,
        answer: `Un modèle suffit pour quelques documents par semaine. Quand ils se recopient d’un fichier à l’autre, un logiciel du marché ou un outil sur mesure prend le relais${NBSP}: le test de chaque métier vous dit lequel choisir et combien prévoir, avec les prix 2026 des logiciels.`,
      },
    ],
  },
  contactCta: {
    title: `Un modèle ne suffit plus${NBSP}?`,
    description: `Décrivez-moi votre activité et les documents que vous remplissez chaque semaine. Je vous réponds sous 24${NBSP}h, et si un logiciel du marché vous suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
  },
}
