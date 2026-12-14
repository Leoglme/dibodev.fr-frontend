import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const ACCESS_MIGRATION_SERVICE_UPDATED_ON: string = '2026-12-14'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const ACCESS_MIGRATION_SERVICE_PAGE_PATH: string = '/remplacer-base-access-application-web'

/** `topic` query value that makes the contact form open with the "replace our Access database with a web app" message. */
export const ACCESS_MIGRATION_SERVICE_CONTACT_TOPIC: string = 'access-migration'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const ACCESS_MIGRATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: ACCESS_MIGRATION_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const ACCESS_MIGRATION_SERVICE_TYPES: string[] = [
  'Microsoft Access database migration',
  'Excel macro workbook replacement',
  'Custom web business application',
  'Data migration',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const ACCESS_MIGRATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const ACCESS_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-b2b-quitter-excel-signes',
  'application-metier-sur-mesure-guide-tpe-pme',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'application-metier-no-code-ia-limites',
]

/**
 * Official sources quoted by the page, read on 14 December 2026:
 * Microsoft Support "Access specifications" (Access for Microsoft 365, 2024, 2021, 2019, 2016: a database is limited to 2 GB minus the system objects, 255 concurrent users);
 * Microsoft Support "Access Services in SharePoint Roadmap" (no new Access web apps in Microsoft 365 and SharePoint Online from June 2017, the remaining ones shut down by April 2018, Access desktop databases (.accdb) not impacted);
 * Microsoft Lifecycle "Microsoft 365 Apps" (Modern Lifecycle Policy, in support);
 * Microsoft Lifecycle "Office 2016" and "Office 2019" (extended support ended on 14 October 2025, Pacific Time: retirement 10/15/2025 6:59:59 AM PT).
 */
export const ACCESS_MIGRATION_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://support.microsoft.com/en-us/office/access-specifications-0cf3c66f-9cf2-4e32-9568-98c1025bb47c',
  'https://support.microsoft.com/en-us/access/access-services-in-sharepoint-roadmap',
  'https://learn.microsoft.com/en-us/lifecycle/products/microsoft-365-apps',
  'https://learn.microsoft.com/en-us/lifecycle/products/microsoft-office-2016',
  'https://learn.microsoft.com/en-us/lifecycle/products/microsoft-office-2019',
]
