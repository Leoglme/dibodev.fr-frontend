import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const ERP_EXPORT_WEB_TOOL_SERVICE_UPDATED_ON: string = '2026-12-29'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const ERP_EXPORT_WEB_TOOL_SERVICE_PAGE_PATH: string = '/outil-web-a-partir-export-sage-ebp'

/** `topic` query value that makes the contact form open with the "a web tool alongside our management software" message. */
export const ERP_EXPORT_WEB_TOOL_SERVICE_CONTACT_TOPIC: string = 'erp-export-web-tool'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const ERP_EXPORT_WEB_TOOL_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: ERP_EXPORT_WEB_TOOL_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const ERP_EXPORT_WEB_TOOL_SERVICE_TYPES: string[] = [
  'Custom web tool built from ERP exports',
  'Web tool fed by Sage 100 exports',
  'Web tool fed by EBP exports',
  'Delivery tracking tool',
  'Workshop scheduling tool',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const ERP_EXPORT_WEB_TOOL_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const ERP_EXPORT_WEB_TOOL_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-b2b-quitter-excel-signes',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'logiciel-gestion-de-stock-sur-mesure-pme-inventaire',
  'logiciel-gestion-interventions-techniciens-hors-ligne',
  'artisan-btp-gerer-ses-chantiers-sans-excel-avec-un-outil-dedie',
]

/**
 * Official pages quoted by the page, read on 29 December 2026:
 * Sage knowledge base, "Copier / Coller des listes dans Excel" (Sage 100: the lines selected in a list are copied with the context menu "Copier les éléments sélectionnés" or CTRL+C, then pasted into Excel with the titles of the displayed columns);
 * Sage knowledge base, "Exporter la liste des articles non mouvementés" (Sage 100 Gestion commerciale: Fichier > Exporter > Format sage, with the "format Excel" option);
 * Sage knowledge base, "Exporter des éléments de la comptabilité sous différents formats" (Sage 100 Comptabilité: Fichier - Export - Format Sage, HTML…, then the "Fonctions" button to choose text, Excel, HTML, Sylk or XML);
 * Sage knowledge base, "Configurer le Format import / export paramétrable" (Sage 100: created in Fichier > Format import/export paramétrable, used in Fichier > Exporter or Importer > Format Paramétrable, text file, recommended for transfers with the software of another publisher);
 * Sage knowledge base, factoring set-up (Sage 100: "informations libres", fields added by the company, on third parties, accounting entries and document headers);
 * Sage marketplace in France, three applications listed for Sage 100: e-commerce integration (posts the accounting entries of Shopify, WooCommerce, PrestaShop and Amazon sales, not the invoices), Caisse LinkUP (cash register synchronised with Gestion commerciale), Nuxidev Mobile (order preparation, goods reception);
 * EBP Gestion Commerciale PRO (lists exported to XML, TXT, Excel or HTML; configurable import and export of customers, items and sales documents);
 * EBP Gestion Commerciale ELITE (custom fields, lists exported to XML, TXT, Excel or HTML, configurable import and export);
 * EBP online help, "Exporter un fichier au format txt dans EBP Gestion Commerciale" (Imports / Exports > Exports paramétrables, data and fields chosen in a wizard, .txt file);
 * EBP point of sale module (the module exists);
 * EBP technical documentation of the SDK module, April 2021 (export templates created in Outils/Exports paramétrables, import templates in Outils/Imports paramétrables; orders, delivery notes, invoices, manufacturing orders and projects among the exportable data; writing to the database by any other means than the application or the SDK is strongly discouraged).
 */
export const ERP_EXPORT_WEB_TOOL_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://fr-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=211010150096063',
  'https://fr-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=210905150062925',
  'https://fr-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=211010150064573',
  'https://fr-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=211010150051441',
  'https://fr-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=211010150076462',
  'https://fr-marketplace.sage.com/fr-FR/apps/134298/int%C3%A9gration-e-commerce',
  'https://fr-marketplace.sage.com/fr-FR/apps/128632/caisse-linkup',
  'https://fr-marketplace.sage.com/fr-fr/apps/132756/nuxidev-mobile-sage-100',
  'https://www.ebp.com/logiciel-facturation/gestion-commerciale-pro/',
  'https://www.ebp.com/logiciel-facturation/gestion-commerciale-elite/',
  'https://support.ebp.com/hc/fr/articles/360020389037-Exporter-un-fichier-au-format-txt-dans-EBP-Gestion-Commerciale',
  'https://www.ebp.com/logiciel-facturation/module-point-de-vente/',
  'https://static.ebp.com/CI/2021/PDF/Supports-multiproduits/ebp-documentation_SDK_0120.pdf',
]
