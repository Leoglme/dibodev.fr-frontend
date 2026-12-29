import type { DashboardToolPage } from '~/core/types/DashboardSearchPerformancePage'

export const DASHBOARD_TOOL_HUB_ROUTE_NAME: string = 'tools'

/** Route families shown in the tool pages tab: a hub named after the family, and its pages named `<family>-<page>`. */
export const DASHBOARD_TOOL_ROUTE_FAMILIES: string[] = [DASHBOARD_TOOL_HUB_ROUTE_NAME, 'trade-websites']

/** By route name without its locale suffix; a tool page missing here is labelled from its French slug and shows no online date. */
export const DASHBOARD_TOOL_PAGES: Record<string, DashboardToolPage> = {
  tools: { label: 'Page « Outils » (hub)', onlineSince: '2026-10-01' },
  'tools-driving-school-software': { label: 'Logiciel auto-école', onlineSince: '2026-09-30' },
  'tools-event-rental-software': { label: 'Logiciel location de matériel événementiel', onlineSince: '2026-09-30' },
  'tools-bike-shop-software': { label: 'Logiciel atelier vélo', onlineSince: '2026-09-30' },
  'tools-auto-repair-shop-software': { label: 'Logiciel garage automobile', onlineSince: '2026-09-30' },
  'tools-public-aid-simulator': { label: 'Simulateur d’aides publiques', onlineSince: '2026-10-11' },
  'tools-plumbing-heating-software': { label: 'Logiciel plombier-chauffagiste', onlineSince: '2026-10-19' },
  'tools-field-service-software': { label: 'Logiciel gestion d’interventions', onlineSince: '2026-10-19' },
  'tools-electrician-software': { label: 'Logiciel électricien', onlineSince: '2026-10-19' },
  'tools-personal-trainer-software': { label: 'Logiciel coach sportif', onlineSince: '2026-10-19' },
  'tools-php-vulnerability-check': { label: 'Faille PHP : vérifier mon site', onlineSince: '2026-10-21' },
  'tools-e-invoicing-software-check': { label: 'Facture électronique : mon logiciel', onlineSince: '2026-10-23' },
  'tools-e-invoicing-scope-check': { label: 'Facture électronique : suis-je concerné ?', onlineSince: '2026-10-25' },
  'tools-wordpress-hack-check': { label: 'Site WordPress piraté : vérifier', onlineSince: '2026-10-26' },
  'tools-joomla-version-check': { label: 'Version Joomla : prêt pour Joomla 6 ?', onlineSince: '2026-11-09' },
  'tools-landscaping-software': { label: 'Logiciel paysagiste', onlineSince: '2026-10-26' },
  'tools-cleaning-business-software': { label: 'Logiciel entreprise de nettoyage', onlineSince: '2026-10-26' },
  'tools-cold-calling-check': { label: 'Démarchage téléphonique : puis-je appeler ?', onlineSince: '2026-10-26' },
  'tools-carpentry-software': { label: 'Logiciel menuisier', onlineSince: '2026-11-01' },
  'tools-training-center-software': { label: 'Logiciel organisme de formation', onlineSince: '2026-11-01' },
  'tools-leisure-booking-software': { label: 'Logiciel réservation activités de loisirs', onlineSince: '2026-11-01' },
  'tools-body-shop-software': { label: 'Logiciel carrosserie', onlineSince: '2026-11-01' },
  'tools-inventory-management-software': { label: 'Logiciel de gestion de stock', onlineSince: '2026-11-01' },
  'tools-construction-company-software': { label: 'Logiciel entreprise du bâtiment', onlineSince: '2026-12-06' },
  'tools-time-tracking-software': { label: 'Logiciel de pointage et de planning', onlineSince: '2026-12-06' },
  'tools-restaurant-software': { label: 'Logiciel restaurant', onlineSince: '2026-12-13' },
  'tools-hair-salon-software': { label: 'Logiciel coiffure', onlineSince: '2026-12-13' },
  'tools-lodging-software': { label: 'Logiciel gîte et hôtel', onlineSince: '2026-12-13' },
  'tools-business-ai-assistant': { label: 'Quelle IA pour mon entreprise ?', onlineSince: '2026-12-28' },
  'tools-email-deliverability-check': { label: 'E-mails en spam : SPF, DKIM, DMARC', onlineSince: '2026-11-01' },
  'tools-website-health-check': { label: 'Tester mon site : 8 vérifications', onlineSince: '2026-11-02' },
  'tools-gdpr-cookie-check': { label: 'Site conforme RGPD : test des cookies', onlineSince: '2026-11-09' },
  'tools-gmail-send-as-check': {
    label: 'Gmail, janvier 2027 : mon adresse est-elle concernée ?',
    onlineSince: '2026-11-19',
  },
  'tools-ai-readability-check': { label: 'Site lisible par ChatGPT : test des robots d’IA', onlineSince: '2026-11-16' },
  'tools-legal-notice-generator': {
    label: 'Générateur de mentions légales et confidentialité',
    onlineSince: '2026-11-09',
  },
  'tools-web-accessibility-scope-check': {
    label: 'Accessibilité numérique : suis-je concerné ?',
    onlineSince: '2026-11-09',
  },
  'tools-google-update-impact-check': {
    label: 'Mise à jour Google : mon site est-il touché ?',
    onlineSince: '2026-11-16',
  },
  'tools-project-specification': { label: 'Générateur de cahier des charges', onlineSince: '2026-11-02' },
  'tools-project-specification-showcase-website': {
    label: 'Modèle cahier des charges site vitrine',
    onlineSince: '2026-11-02',
  },
  'tools-project-specification-online-store': {
    label: 'Modèle cahier des charges e-commerce',
    onlineSince: '2026-11-02',
  },
  'tools-project-specification-business-software': {
    label: 'Modèle cahier des charges application métier',
    onlineSince: '2026-11-02',
  },
  'tools-project-specification-mobile-app': {
    label: 'Modèle cahier des charges application mobile',
    onlineSince: '2026-11-02',
  },
  'tools-web-host-status': { label: 'Hébergeur en panne (hub)', onlineSince: '2026-11-01' },
  'tools-web-host-status-provider': { label: 'Hébergeur en panne : pages par hébergeur', onlineSince: '2026-11-01' },
  'tools-free-templates': { label: 'Modèles gratuits (hub)', onlineSince: '2026-11-01' },
  'tools-free-templates-plumber-quote': { label: 'Modèle devis plombier-chauffagiste', onlineSince: '2026-11-01' },
  'tools-free-templates-intervention-slip': { label: 'Modèle bon d’intervention', onlineSince: '2026-11-01' },
  'tools-free-templates-garage-repair-order': { label: 'Modèle ordre de réparation garage', onlineSince: '2026-11-01' },
  'tools-free-templates-electrician-commissioning-report': {
    label: 'Modèle PV de mise en service électricien',
    onlineSince: '2026-11-01',
  },
  'tools-free-templates-personal-trainer-client-review': {
    label: 'Modèle bilan client coach sportif',
    onlineSince: '2026-11-01',
  },
  'tools-free-templates-landscaping-maintenance-contract': {
    label: 'Modèle contrat d’entretien espaces verts',
    onlineSince: '2026-11-01',
  },
  'tools-free-templates-cleaning-schedule': {
    label: 'Modèle planning de passages nettoyage',
    onlineSince: '2026-11-01',
  },
  'tools-free-templates-inventory-sheet': { label: 'Modèle fiche d’inventaire', onlineSince: '2026-11-01' },
  'tools-free-templates-body-shop-claim-tracking': {
    label: 'Modèle suivi de sinistre carrosserie',
    onlineSince: '2026-11-01',
  },
  'tools-free-templates-carpentry-cutting-list': {
    label: 'Modèle fiche de débit menuiserie',
    onlineSince: '2026-11-01',
  },
  'tools-free-templates-training-attendance-sheet': {
    label: 'Modèle feuille d’émargement formation',
    onlineSince: '2026-11-01',
  },
  'tools-free-templates-booking-schedule': {
    label: 'Modèle planning de réservations loisirs',
    onlineSince: '2026-11-01',
  },
  'tools-free-templates-equipment-rental-agreement': {
    label: 'Modèle contrat de location de matériel',
    onlineSince: '2026-11-08',
  },
  'tools-free-templates-driving-school-contract': {
    label: 'Modèle contrat de formation auto-école',
    onlineSince: '2026-11-08',
  },
  'tools-free-templates-bike-repair-ticket': {
    label: 'Modèle fiche de réparation vélo',
    onlineSince: '2026-11-08',
  },
  'tools-free-templates-boiler-service-certificate': {
    label: 'Modèle attestation d’entretien de chaudière',
    onlineSince: '2026-11-08',
  },
  'tools-free-templates-works-acceptance-report': {
    label: 'Modèle PV de réception de travaux',
    onlineSince: '2026-11-08',
  },
  'tools-free-templates-purchase-order': {
    label: 'Modèle bon de commande',
    onlineSince: '2026-11-15',
  },
  'tools-free-templates-delivery-note': {
    label: 'Modèle bon de livraison',
    onlineSince: '2026-11-15',
  },
  'tools-free-templates-time-clock-sheet': {
    label: 'Modèle fiche de pointage',
    onlineSince: '2026-11-15',
  },
  'tools-free-templates-attendance-list': {
    label: 'Modèle feuille de présence',
    onlineSince: '2026-11-15',
  },
  'tools-free-templates-expense-report': {
    label: 'Modèle note de frais',
    onlineSince: '2026-11-15',
  },
  'tools-free-templates-meeting-minutes': {
    label: 'Modèle compte rendu de réunion',
    onlineSince: '2026-11-22',
  },
  'tools-free-templates-meeting-agenda': {
    label: 'Modèle ordre du jour',
    onlineSince: '2026-11-22',
  },
  'tools-free-templates-weekly-schedule': {
    label: 'Modèle planning hebdomadaire',
    onlineSince: '2026-11-22',
  },
  'tools-free-templates-payment-receipt': {
    label: 'Modèle reçu de paiement',
    onlineSince: '2026-11-22',
  },
  'tools-free-templates-staff-register': {
    label: 'Modèle registre du personnel',
    onlineSince: '2026-11-22',
  },
  'tools-free-templates-invoice-template': {
    label: 'Modèle de facture',
    onlineSince: '2026-11-29',
  },
  'tools-free-templates-payment-reminder-letter': {
    label: 'Modèle lettres de relance',
    onlineSince: '2026-11-29',
  },
  'tools-free-templates-stock-issue-slip': {
    label: 'Modèle bon de sortie',
    onlineSince: '2026-11-29',
  },
  'tools-free-templates-job-description': {
    label: 'Modèle fiche de poste',
    onlineSince: '2026-11-29',
  },
  'tools-free-templates-information-form': {
    label: 'Modèle fiche de renseignements',
    onlineSince: '2026-11-29',
  },
  'tools-free-templates-leave-request': {
    label: 'Modèle demande de congé',
    onlineSince: '2026-12-06',
  },
  'tools-free-templates-mission-order': {
    label: 'Modèle ordre de mission',
    onlineSince: '2026-12-06',
  },
  'tools-free-templates-proforma-invoice': {
    label: 'Modèle facture pro forma',
    onlineSince: '2026-12-06',
  },
  'tools-free-templates-internal-memo': {
    label: 'Modèle note de service',
    onlineSince: '2026-12-06',
  },
  'tools-free-templates-quote-template': { label: 'Modèle de devis', onlineSince: '2026-12-13' },
  'tools-free-templates-service-agreement': { label: 'Contrat de prestation de services', onlineSince: '2026-12-13' },
  'tools-free-templates-seasonal-rental-agreement': {
    label: 'Contrat de location saisonnière',
    onlineSince: '2026-12-13',
  },
  'tools-free-templates-attendance-certificate': { label: 'Attestation de présence', onlineSince: '2026-12-13' },
  'tools-free-templates-email-address-change': { label: 'Modèle changement d’adresse mail', onlineSince: '2026-12-14' },
  'tools-free-templates-calendar-2027': { label: 'Modèle calendrier 2027', onlineSince: '2026-12-21' },
  'tools-work-hours-calculator': { label: 'Calcul des heures de travail', onlineSince: '2026-11-22' },
  'tools-vat-calculator': { label: 'Calcul de TVA, HT et TTC', onlineSince: '2026-11-22' },
  'tools-spf-record-generator': { label: 'Générateur SPF et DMARC', onlineSince: '2026-12-13' },
  'tools-spreadsheet-web-app-preview': { label: 'Fichier Excel en application web', onlineSince: '2026-12-29' },
  'tools-vbscript-macro-check': { label: 'Macros Excel et VBScript', onlineSince: '2026-12-29' },
  'trade-websites': { label: 'Sites internet par métier (hub)', onlineSince: '2026-11-02' },
  'trade-websites-plumber': { label: 'Site internet pour plombier', onlineSince: '2026-11-02' },
  'trade-websites-electrician': { label: 'Site internet pour électricien', onlineSince: '2026-11-02' },
  'trade-websites-garage': { label: 'Site internet pour garage', onlineSince: '2026-11-02' },
  'trade-websites-landscaper': { label: 'Site internet pour paysagiste', onlineSince: '2026-11-02' },
  'trade-websites-carpenter': { label: 'Site internet pour menuisier', onlineSince: '2026-11-02' },
  'trade-websites-restaurant': { label: 'Site internet pour restaurant', onlineSince: '2026-11-02' },
  'trade-websites-hair-salon': { label: 'Site internet pour coiffeur', onlineSince: '2026-11-02' },
  'trade-websites-dentist': { label: 'Site internet pour dentiste', onlineSince: '2026-11-02' },
}
