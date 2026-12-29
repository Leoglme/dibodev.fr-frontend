import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const FREELANCE_POWER_APPS_DEVELOPER_SERVICE_UPDATED_ON: string = '2026-12-29'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const FREELANCE_POWER_APPS_DEVELOPER_SERVICE_PAGE_PATH: string = '/developpeur-power-apps-freelance'

/** `topic` query value that makes the contact form open with the "I am looking for a freelance Power Apps developer" message. */
export const FREELANCE_POWER_APPS_DEVELOPER_SERVICE_CONTACT_TOPIC: string = 'power-apps-development'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const FREELANCE_POWER_APPS_DEVELOPER_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: FREELANCE_POWER_APPS_DEVELOPER_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const FREELANCE_POWER_APPS_DEVELOPER_SERVICE_TYPES: string[] = [
  'Freelance Power Apps development',
  'Canvas app development in Microsoft 365',
  'Charts built from Excel files in Power Apps',
  'Takeover of an existing Power Apps app',
  'Correction of a slow Power Apps app',
  'Power Apps app maintenance',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const FREELANCE_POWER_APPS_DEVELOPER_SERVICE_OFFER_PRICES_EUR: number[] = [0, 1500, 5000, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const FREELANCE_POWER_APPS_DEVELOPER_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'application-metier-no-code-ia-limites',
  'logiciel-metier-b2b-quitter-excel-signes',
  'application-metier-sur-mesure-guide-tpe-pme',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'developpement-logiciel-b2b-sur-mesure-prix',
]

/**
 * Official Microsoft pages quoted by the page, read on 29 December 2026.
 *
 * Where to keep the data (comparison table):
 * creating an app from Excel data (connecting to a workbook kept online is the fast way to start from an existing table);
 * data in apps, Copilot Studio documentation (SharePoint for a straightforward team list such as requests or inventories; Dataverse when the app needs relationships and security);
 * Excel Online (Business) connector (25 MB maximum; users should avoid writing to one file from several clients at the same time; the file may stay locked up to 6 minutes);
 * other performance considerations (with Excel the app only loads the first 500 rows, a setting that goes up to 10,000, and "Excel isn't a relational database system"; too many SharePoint lookup columns slow the data down);
 * delegation overview (when the source cannot run a query itself, the app works on the first 500 rows, 10,000 at most, and the result can be incorrect);
 * SharePoint connection (filter, sort, equals and "starts with" run on the whole list);
 * working with data sources (searching inside a text column of SharePoint is not run by the source; Dataverse has the broadest support; the warning shows in Power Apps Studio);
 * `Patch` function (an error tells the app that another user changed the same record in the meantime);
 * customising the permissions of a SharePoint list (rights per item are "not recommended", supported within reasonable use) and SharePoint limits (50,000 unique permissions per list supported, 5,000 recommended);
 * sharing the resources of an app (an Excel workbook must be shared with the users of the app);
 * ownership-based security in Dataverse (a role can let users read only the records they own);
 * SharePoint lookup columns (a list shows information from another list) and Dataverse table relationships;
 * offline canvas apps (built in with Dataverse; small amounts of data and no conflict handling with the other sources; only in the Power Apps mobile app, not in a browser);
 * previous versions of Office files (kept in OneDrive or SharePoint) and versioning in SharePoint lists ("now turned on by default when you create a new library or list", older lists may not have it; another Microsoft page, "View the version history", still says it is off by default in lists, hence "check it on an older list");
 * backup of environments (system backups kept seven days by default).
 *
 * Licences:
 * Microsoft 365 service description ("Power Apps for Microsoft 365" included in Business Basic, Standard and Premium, E1, E3, E5 and F3, not in F1), licensing overview (rights meant for Microsoft 365 data and standard connectors), licensing FAQ (a standalone licence is needed by every user of an app that runs on Dataverse or uses a premium connector), list of premium connectors (SAP, SQL Server, Dataverse; SharePoint and Excel Online are not on it).
 *
 * Charts:
 * creating an app from Excel data (the file must be kept online and its data formatted as a table);
 * column and line chart controls (nine series at most) and pie chart control;
 * Dataverse connection (sums and averages are calculated by the database, over 50,000 rows at most; with Excel only the first rows count, see the delegation overview);
 * Power BI tile control (a Power BI dashboard inside an app, to be shared with its readers as well) and its licensing page (each reader needs Power BI Pro or Premium Per User, unless the report is kept on a Premium capacity);
 * French Power BI pricing page (Pro: €12.10 excl. VAT per user per month, paid yearly).
 *
 * Accounts, owners and versions:
 * inviting guests (a guest can create apps once the administrator has set guest access to the most inclusive level, turned on `enableGuestsToMake` and given the Environment Maker role; a licence is needed to build with Dataverse), tenant settings (`enableGuestsToMake` is false by default) and guest access to Dataverse (restricted at first in new environments);
 * sharing an app (a co-owner can use, edit and share it, but not delete it or change its owner; users open it in a browser or in the mobile app) and sharing with guests (each guest is invited and needs a licence, their own or yours: without one a canvas app does not open, the one included in Microsoft 365 is enough with standard connectors);
 * `Set-AdminPowerAppOwner` and deleting an app (when the owner is unavailable, an administrator can set a new one);
 * orphaned flows (the flows of a person who left can fail, an administrator can give them a new owner);
 * restoring an app (an earlier saved version can be restored, then published);
 * fast page load, query patterns and small payloads (causes of a slow app: too much data loaded at the start, too many calculations when the app opens, one lookup per displayed row).
 */
export const FREELANCE_POWER_APPS_DEVELOPER_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/get-started-create-from-blank',
  'https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/data-and-connections',
  'https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/app-performance-considerations',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-sharepoint-online',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/working-with-data-sources',
  'https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-patch',
  'https://support.microsoft.com/en-us/sharepoint/lists/sharepoint-sharing-and-permissions/customize-permissions-for-a-sharepoint-list-or-library',
  'https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app-resources',
  'https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds',
  'https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/create-list-relationships-by-using-lookup-columns',
  'https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/offline-apps',
  'https://support.microsoft.com/en-us/office/collab-files/view-previous-versions-of-office-files',
  'https://support.microsoft.com/en-us/sharepoint/lists/documents-and-library/how-versioning-works-in-lists-and-libraries',
  'https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments',
  'https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-platform-service-description',
  'https://learn.microsoft.com/en-us/power-platform/admin/pricing-billing-skus',
  'https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq',
  'https://learn.microsoft.com/en-us/connectors/connector-reference/connector-reference-premium-connectors',
  'https://learn.microsoft.com/en-us/power-platform/admin/invite-users-azure-active-directory-b2b-collaboration',
  'https://learn.microsoft.com/en-us/power-platform/admin/list-tenantsettings',
  'https://learn.microsoft.com/en-us/power-platform/admin/security/guest-access',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app-guests',
  'https://learn.microsoft.com/en-us/powershell/module/microsoft.powerapps.administration.powershell/set-adminpowerappowner?view=pa-ps-latest',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delete-app',
  'https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-management/manage-orphan-flow-when-owner-leaves-org',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/restore-an-app',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/fast-app-page-load',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/optimized-query-data-patterns',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/small-data-payloads',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-excel',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-column-line-chart',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-pie-chart',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-common-data-service',
  'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-power-bi-tile',
  'https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-embed-secure',
  'https://www.microsoft.com/fr-fr/power-platform/products/power-bi/pricing',
]
