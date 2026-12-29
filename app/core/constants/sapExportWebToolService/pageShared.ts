import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const SAP_EXPORT_WEB_TOOL_SERVICE_UPDATED_ON: string = '2026-12-29'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const SAP_EXPORT_WEB_TOOL_SERVICE_PAGE_PATH: string = '/outil-web-a-partir-export-sap'

/** `topic` query value that makes the contact form open with the "turn our SAP export into a shared web tool" message. */
export const SAP_EXPORT_WEB_TOOL_SERVICE_CONTACT_TOPIC: string = 'sap-export-web-tool'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const SAP_EXPORT_WEB_TOOL_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: SAP_EXPORT_WEB_TOOL_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const SAP_EXPORT_WEB_TOOL_SERVICE_TYPES: string[] = [
  'Web application built from SAP exports',
  'Shared follow-up tool used alongside SAP',
  'Spreadsheet export to web application',
  'Excel and CSV import with data checks',
  'Internal business tool development',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const SAP_EXPORT_WEB_TOOL_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const SAP_EXPORT_WEB_TOOL_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-b2b-quitter-excel-signes',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'application-metier-no-code-ia-limites',
]

/**
 * Official SAP pages quoted by the page, read on 29 December 2026:
 * SAP Help, SAP NetWeaver 7.5, "Exporting to Spreadsheets" (a list is exported from its menu, List > Export > Spreadsheet; the system administrator can restrict the formats);
 * SAP Help, ABAP platform 2025, the base of SAP S/4HANA 2025, "Export to Spreadsheet" (table and list data still go to a spreadsheet from the Export button: a list exports before and after the change of version);
 * SAP Help, "Using the Export Button" (SAP Fiori elements: the Export button is enabled and displayed by default in the table toolbar of the list report and the object page; the application can disable it);
 * SAP Help, SAP Business One 10.0, "Data Export" (nearly all objects and data, and the results of reports, go to Microsoft Excel from the toolbar);
 * SAP Help, SAP Business One Web Client, "Table Toolbar" (export to Microsoft Excel, subject to an authorization);
 * SAP Support, "Maintenance 2040" (mainstream maintenance of SAP Business Suite 7, including the latest three enhancement packages of SAP ERP 6.0, until the end of 2027, then an optional extended maintenance, charged on top, until the end of 2030);
 * SAP News, 7 October 2026 (these dates have not changed: 31 December 2027, then the optional extension to 31 December 2030);
 * SAP Software Use Rights, version 7-2026, page 1 (using exported data in a non-SAP application needs no licence of its own under conditions: a predefined query created by a licensed person, run automatically on a schedule, no update or processing triggered in SAP). The page only says that conditions exist and sends the reader to their own contract, because a file exported by hand is not the case described there;
 * SAP, "Indirect Access Guide for SAP Installed Base Customers", April 2018 (names the SAP ERP customers "ECC and SAP S/4HANA"; each case of exported data is assessed under the customer's own contract).
 */
export const SAP_EXPORT_WEB_TOOL_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://help.sap.com/doc/saphelp_nw75/7.5.5/en-US/4d/6200a8d79751b0e10000000a42189c/content.htm',
  'https://help.sap.com/docs/ABAP_PLATFORM_NEW/b1c834a22d05483b8a75710743b5ff26/e18dd05de0b24f46a701edc9607431bc.html',
  'https://help.sap.com/docs/ABAP_PLATFORM_NEW/468a97775123488ab3345a0c48cadd8f/4bab6f2043814257974b52d4dafe1dcd.html',
  'https://help.sap.com/docs/SAP_BUSINESS_ONE/68a2e87fb29941b5bf959a184d9c6727/4505bc1f24a70489e10000000a155369.html',
  'https://help.sap.com/docs/SAP_BUSINESS_ONE_WEB_CLIENT/2554bf7e9aa347729b0547a737e123ac/c327494cbc84438c84e78f095f393de9.html',
  'https://support.sap.com/en/release-upgrade-maintenance/maintenance-information/maintenance-strategy/s4hana-business-suite7.html',
  'https://news.sap.com/2026/10/beyond-2030-sap-business-suite-7-sap-netweaver-customers-third-party-databases-java/',
  'https://assets.cdn.sap.com/agreements/product-use-and-support-terms/sur/sap-software-use-rights-english-v7-2026.pdf',
  'https://news.sap.com/wp-content/blogs.dir/1/files/Indirect_Access_Guide_for_SAP_Installed_Base.pdf',
]
