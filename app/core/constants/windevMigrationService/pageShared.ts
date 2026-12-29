import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const WINDEV_MIGRATION_SERVICE_UPDATED_ON: string = '2026-12-29'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const WINDEV_MIGRATION_SERVICE_PAGE_PATH: string = '/remplacer-application-windev-application-web'

/** `topic` query value that makes the contact form open with the "rebuild our WinDev software as a web app" message. */
export const WINDEV_MIGRATION_SERVICE_CONTACT_TOPIC: string = 'windev-migration'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const WINDEV_MIGRATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: WINDEV_MIGRATION_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const WINDEV_MIGRATION_SERVICE_TYPES: string[] = [
  'Replacement of WinDev software by a web application',
  'Module by module software rebuild',
  'Web tool added next to existing software',
  'Data import from HFSQL, Excel or CSV exports',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const WINDEV_MIGRATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const WINDEV_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'logiciel-gestion-interventions-techniciens-hors-ligne',
  'application-metier-no-code-ia-limites',
]

/**
 * Pages of the official PC SOFT online documentation quoted by the page, read on 29 December 2026:
 * WDMap (exports the records on display to Excel, XML or a text file; not available with HFSQL Client/Server);
 * HFSQL ODBC driver (lets another program read and write an HFSQL Classic or Client/Server database; Classic needs the .WDD file and the data folder, Client/Server the server address, port, database name, user and password);
 * HFSQL OLE DB provider (same access, for programs that handle OLE DB);
 * HFSQL functions, and HExporteCSV (a WINDEV program can export a data file to CSV, Excel, XML or JSON);
 * elements shared between a WINDEV and a WEBDEV project (database description, classes, procedures, reports, queries, as long as the code is compatible with WEBDEV);
 * import of a WINDEV project into WEBDEV (windows become pages, the controls WEBDEV does not handle are not imported);
 * turning a Windows application into a website (an assistant converts the chosen windows; scanner, Bluetooth and other features missing on the web need specific development);
 * tutorial of that conversion (advises to start with one or two windows; needs WINDEV 2026 with WEBDEV 2026 included, or WEBDEV 2026);
 * WINDEV licence (sold as a subscription, valid for the period written in the order form);
 * WEBDEV application server (from the "July 2026" version, every new installation needs a subscription).
 */
export const WINDEV_MIGRATION_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://doc.windev.com/fr-FR/?3517010=',
  'https://doc.windev.com/fr-FR/?3044179=',
  'https://doc.windev.com/fr-FR/?9000059=',
  'https://doc.windev.com/fr-FR/?3044156=',
  'https://doc.windev.com/fr-FR/?1000023935=',
  'https://doc.windev.com/fr-FR/?3084026=',
  'https://doc.windev.com/fr-FR/?2030002=',
  'https://doc.windev.com/fr-FR/?9500225=',
  'https://doc.pcsoft.fr/fr-FR/?8010005=',
  'https://doc.windev.com/fr-FR/?1410087509=',
  'https://doc.windev.com/fr-FR/?1410087326=',
]
