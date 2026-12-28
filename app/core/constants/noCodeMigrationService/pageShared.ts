import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const NO_CODE_MIGRATION_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const NO_CODE_MIGRATION_SERVICE_PAGE_PATH: string = '/remplacer-airtable-bubble-application-sur-mesure'

/** `topic` query value that makes the contact form open with the "replace our no-code tool with a custom app" message. */
export const NO_CODE_MIGRATION_SERVICE_CONTACT_TOPIC: string = 'no-code-migration'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const NO_CODE_MIGRATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: NO_CODE_MIGRATION_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const NO_CODE_MIGRATION_SERVICE_TYPES: string[] = [
  'No-code application replacement',
  'Airtable to custom application migration',
  'Bubble to custom application migration',
  'Data migration',
  'Software integration',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const NO_CODE_MIGRATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const NO_CODE_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'application-metier-no-code-ia-limites',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
  'logiciel-metier-b2b-quitter-excel-signes',
]

/**
 * Official pages quoted by the page, read on 28 December 2026:
 * Airtable pricing page (Team at $20 and Business at $45 per user per month when billed annually; charged per seat, for the users who have edit permissions; no charge for read-only collaborators, form submissions or share links);
 * Airtable "Plans overview" (records per base, all tables added up: 1,000 on Free, 50,000 on Team, 125,000 on Business; owners, creators, editors and commenters billed on Team);
 * Airtable "Applying for non-profit, education, and student plans" (50% monthly discount per user on Team for qualifying non-profits, $12 instead of $24 per user per month; international organisations eligible, with registration documents);
 * Airtable "Getting started with views" (one CSV per table, no export of a full base as a single file, attachment files not included, record comments not exported);
 * Airtable "Attachment URL behavior" (the attachment links of a CSV export expire a couple of hours after they are generated);
 * Bubble pricing page (Starter at $32 per month with 175,000 workload units, Growth at $119 with 250,000, Team at $349 with 500,000, all billed annually; workload = the server resources needed to host, run and scale the app);
 * Bubble manual "FAQ: Pricing and Workload" ($0.30 per 1,000 extra workload units without a workload tier; with overages disabled, the app is taken offline at the limit, until the next billing period or a purchase);
 * Bubble manual "Application and data ownership" (the customer owns the design and the data, Bubble keeps the underlying code; the data is exported as CSV);
 * Bubble manual "Exporting your Bubble app" (no export as ready-to-run code; data exported as CSV or JSON, one data type at a time; user passwords not exported; files given as URLs);
 * Glide documentation "Glide Tables" (25,000 rows in total across the tables of spreadsheet sources; CSV export table by table);
 * Glide documentation "Big Tables" (up to 10 million rows; several calculations limited to 100 matching rows; CSV export sent by email);
 * Softr pricing page (Pro at $99 per month billed annually: 10 team users and 50 client users included, then from $1 per extra user per month; the right to restrict who can edit, delete or add records comes with the advanced permissions, from the Business plan at $329 per month billed annually);
 * Notion Help "Export your content" (a full page database is exported as a CSV file).
 */
export const NO_CODE_MIGRATION_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://airtable.com/pricing',
  'https://support.airtable.com/articles/2277136852-airtable-plans-overview',
  'https://support.airtable.com/articles/4920135568-applying-for-non-profit-education-and-student-airtable-plans',
  'https://support.airtable.com/articles/5189551686-getting-started-with-airtable-views',
  'https://support.airtable.com/articles/9671148410-airtable-attachment-url-behavior',
  'https://bubble.io/pricing',
  'https://manual.bubble.io/account-and-marketplace/account-and-billing/pricing-plans/pricing-faq',
  'https://manual.bubble.io/account-and-marketplace/application-and-data-ownership',
  'https://manual.bubble.io/account-and-marketplace/application-and-data-ownership/exporting-your-bubble-app',
  'https://www.glideapps.com/docs/essentials/data-sources/glide-tables',
  'https://www.glideapps.com/docs/essentials/data-sources/big-tables',
  'https://www.softr.io/pricing',
  'https://www.notion.com/help/export-your-content',
]
