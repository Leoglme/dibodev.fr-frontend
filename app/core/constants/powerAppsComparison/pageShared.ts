import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const POWER_APPS_COMPARISON_UPDATED_ON: string = '2026-12-29'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const POWER_APPS_COMPARISON_PAGE_PATH: string = '/power-apps-ou-application-web-sur-mesure'

/** `topic` query value that makes the contact form open with the "Power Apps or a custom web app" message. */
export const POWER_APPS_COMPARISON_CONTACT_TOPIC: string = 'power-apps-comparison'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const POWER_APPS_COMPARISON_CONTACT_QUERY: LocationQueryRaw = {
  topic: POWER_APPS_COMPARISON_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const POWER_APPS_COMPARISON_SERVICE_TYPES: string[] = [
  'Custom web app development',
  'Power Apps development',
  'Shared Excel file replacement',
  'Advice on replacing a shared Excel file',
  'Web app fed by an Excel or CSV export',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const POWER_APPS_COMPARISON_OFFER_PRICES_EUR: number[] = [0, 1500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const POWER_APPS_COMPARISON_RELATED_ARTICLE_SLUGS: string[] = [
  'application-metier-no-code-ia-limites',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'logiciel-metier-b2b-quitter-excel-signes',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'application-metier-sur-mesure-guide-tpe-pme',
]

/**
 * Official Microsoft pages quoted by the page, read on 29 December 2026:
 * French Power Apps pricing page (Premium €17.30 excl. VAT per user per month paid yearly, unlimited apps for that user; €10.40 only from 2,000 licences);
 * US Power Apps pricing page (Premium $20 per user per month paid yearly);
 * pay-as-you-go meters ($10 per active user, per app and per month, active = opened the app at least once in the month; an app with standard connectors is not counted for users with a Microsoft 365 plan that includes Power Apps);
 * licensing overview (some Microsoft 365 licences include limited Power Apps rights, meant for Microsoft 365 data and standard connectors);
 * Microsoft 365 service description ("Power Apps for Microsoft 365" included in Business Basic, Standard and Premium, E1, E3, E5 and F3, not in F1);
 * licensing FAQ (a standalone licence is required for premium, on-premises and custom connectors and for Dataverse; a guest needs the same licence as an employee);
 * list of premium connectors (SAP ERP, SAP OData, SQL Server, Salesforce, Dataverse…; SharePoint and Excel Online are not on it);
 * SAP ERP connector (premium, works through an on-premises data gateway);
 * Power Platform and SAP integration (each user needs a Power Apps Premium licence and an SAP named user licence);
 * Excel Online (Business) connector (25 MB maximum; the file may stay locked for updates up to 6 minutes after the last use; simultaneous manual edits are not supported and can cause conflicts);
 * delegation overview (when the data source cannot run a query itself, the app works on the first 500 rows, a setting that goes up to 10,000; the French translation still says 2,000);
 * import and export of Dataverse tables (import from Excel or CSV, export to CSV);
 * sharing an app (user or co-owner, a co-owner can edit; the data source, an Excel file for example, must be shared as well);
 * sharing an app with guests (guest account and licence needed, the rights included in Microsoft 365 are enough without a premium connector);
 * Power Apps mobile (iOS, Android, Windows) and offline use of canvas apps (data in Dataverse);
 * cleanup of environments (subscription expired: e-mails to the administrators, then the environments are disabled and deleted);
 * export and import of canvas apps (from one Power Apps environment to another);
 * Excel: co-authoring (Microsoft 365 subscription, file in OneDrive or SharePoint Online), show changes (who, what, when, over the past 365 days), protection (sheet protection "is not intended as a security feature"), limits (1,048,576 rows per sheet);
 * external sharing in SharePoint and OneDrive (a file can be shared with people outside the organisation when the company allows it);
 * Power BI: Power Apps visual page (Power BI for insights and decisions, Power Apps for apps connected to business data), Power BI tile control (a dashboard inside an app), sharing page (readers need a Pro or Premium Per User licence too, unless the content is on a Premium capacity) and French pricing page (Pro: €12.10 excl. VAT per user per month, paid yearly).
 *
 * Licence costs shown on the page, excl. VAT: €17.30 × 12 = €207.60 per user per year.
 * 10 people: €2,076 a year, €6,228 over three years; 20 people: €4,152 and €12,456; 50 people: €10,380 and €31,140.
 * Pay as you go for one app (needs an Azure subscription): 20 active people = $2,400 a year, $7,200 over three years; 50 active people = $6,000 a year, $18,000 over three years.
 * Basis of the comparison, not shown on the page: a custom web app over three years, maintenance included, is €5,000 + 36 × €100 = €8,600 to €15,000 + 36 × €300 = €25,800.
 */
export const POWER_APPS_COMPARISON_OFFICIAL_SOURCES: string[] = [
  'https://www.microsoft.com/fr-fr/power-platform/products/power-apps/pricing',
  'https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing',
  'https://learn.microsoft.com/en-us/power-platform/admin/pay-as-you-go-meters',
  'https://learn.microsoft.com/en-us/power-platform/admin/pricing-billing-skus',
  'https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-platform-service-description',
  'https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq',
  'https://learn.microsoft.com/en-us/connectors/connector-reference/connector-reference-premium-connectors',
  'https://learn.microsoft.com/en-us/connectors/saperp/',
  'https://learn.microsoft.com/en-us/power-platform/sap/explore/power-platform-and-sap-integration',
  'https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview',
  'https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app-guests',
  'https://learn.microsoft.com/en-us/power-apps/mobile/run-powerapps-on-mobile',
  'https://learn.microsoft.com/en-us/power-apps/mobile/canvas-mobile-offline-overview',
  'https://learn.microsoft.com/en-us/power-platform/admin/automatic-environment-cleanup',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/export-import-app',
  'https://support.microsoft.com/en-us/excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring',
  'https://support.microsoft.com/en-us/excel/show-changes-that-were-made-in-a-workbook',
  'https://support.microsoft.com/en-us/excel/protection-and-security-in-excel',
  'https://support.microsoft.com/en-us/excel/excel-specifications-and-limits',
  'https://learn.microsoft.com/en-us/sharepoint/external-sharing-overview',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/powerapps-custom-visual',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-power-bi-tile',
  'https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards',
  'https://www.microsoft.com/fr-fr/power-platform/products/power-bi/pricing',
]
