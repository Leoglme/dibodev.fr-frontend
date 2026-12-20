import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const EXCEL_MIGRATION_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const EXCEL_MIGRATION_SERVICE_PAGE_PATH: string = '/remplacer-fichier-excel-application-web'

/** `topic` query value that makes the contact form open with the "replace our shared Excel macro workbook with a web app" message. */
export const EXCEL_MIGRATION_SERVICE_CONTACT_TOPIC: string = 'excel-migration'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const EXCEL_MIGRATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: EXCEL_MIGRATION_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const EXCEL_MIGRATION_SERVICE_TYPES: string[] = [
  'Excel macro workbook replacement',
  'Shared spreadsheet to web application migration',
  'Custom web business application',
  'Data migration',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const EXCEL_MIGRATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const EXCEL_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-b2b-quitter-excel-signes',
  'application-metier-sur-mesure-guide-tpe-pme',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'application-metier-no-code-ia-limites',
  'logiciel-gestion-des-temps-feuilles-heures-excel',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * Microsoft Support "Work with VBA macros in Excel for the web" (VBA macros cannot be created, run or edited in Excel for the web; a workbook that contains macros opens and can be edited there, and its macros stay in it);
 * Microsoft Support "Collaborate on Excel workbooks at the same time with co-authoring" (only with a Microsoft 365 subscription, for a file saved in OneDrive, OneDrive for Business or a SharePoint Online library, in .xlsx, .xlsm or .xlsb; one person opening the file with a version that does not support co-authoring gives everyone else the "locked" error);
 * Microsoft Support "Excel file is locked for editing" (server paths such as \\server\folder do not support co-authoring and give the "locked" error; the other people wait, open the file read-only or ask the editor to close it);
 * Microsoft Support "About the shared workbook feature" (legacy feature with many limitations, replaced by co-authoring: no editing in Excel for the web, no tables, no PivotTables, no macro writing or changing);
 * Microsoft Learn "Licensing overview for Microsoft Power Platform" (updated 16 October 2026: some Microsoft 365 licenses include limited Power Apps use rights, for Microsoft 365 data and standard connectors, not the rights of a standalone premium license).
 */
export const EXCEL_MIGRATION_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://support.microsoft.com/en-us/office/work-with-vba-macros-in-excel-for-the-web-98784ad0-898c-43aa-a1da-4f0fb5014343',
  'https://support.microsoft.com/en-us/office/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring-7152aa8b-b791-414c-a3bb-3024e46fb104',
  'https://support.microsoft.com/en-us/office/excel-file-is-locked-for-editing-6fa93887-2c2c-45f0-abcc-31b04aed68b3',
  'https://support.microsoft.com/en-us/excel/about-the-shared-workbook-feature',
  'https://learn.microsoft.com/en-us/power-platform/admin/pricing-billing-skus',
]
