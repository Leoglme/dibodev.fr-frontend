import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated. */
export const WIX_MIGRATION_SERVICE_UPDATED_ON: string = '2026-12-20'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const WIX_MIGRATION_SERVICE_PAGE_PATH: string = '/quitter-wix-refaire-site-internet'

/** `topic` query value that makes the contact form open with the "my Wix website is too limited" message. */
export const WIX_MIGRATION_SERVICE_CONTACT_TOPIC: string = 'wix-migration'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const WIX_MIGRATION_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: WIX_MIGRATION_SERVICE_CONTACT_TOPIC,
  type: 'website',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const WIX_MIGRATION_SERVICE_TYPES: string[] = [
  'Wix website migration',
  'Website redesign',
  'Custom brochure website',
  'SEO-safe site migration with 301 redirects',
  'Domain name transfer',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const WIX_MIGRATION_SERVICE_OFFER_PRICES_EUR: number[] = [0, 1500, 290, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const WIX_MIGRATION_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'site-web-artisans-attirer-clients-locaux',
  'site-vitrine-ou-outil-metier-sur-mesure-que-choisir',
  'aides-creation-site-internet-logiciel-2026',
  'pass-commerce-artisanat-rennes-site-internet',
  'mise-a-jour-google-novembre-2026-site-touche-que-faire',
  'etre-cite-par-chatgpt-site-petite-entreprise',
]

/**
 * Official sources quoted by the page, read on 20 December 2026:
 * Wix Help Center "Exporting or Embedding Your Wix Site Elsewhere" (updated 7 December 2026: a Wix site can only be hosted and run on Wix's servers; its domain can be bought and managed elsewhere);
 * Wix Help Center "Wix Editor Request: Storing a Backup of Your Site Outside of Wix" (updated 20 July 2026: it is currently not possible to back up a site outside of Wix);
 * Wix Help Center "Wix Blog Request: Exporting Blog Posts to Other Platforms" (updated 2 July 2025: blog posts cannot be exported to other platforms);
 * Wix Help Center "CMS: Exporting Content from Your Collection" (updated 10 November 2026: the content of a CMS collection exports as a CSV file);
 * Wix Help Center "Wix Stores: Exporting Your Product List" (updated 2 December 2025: products export as a CSV file, digital products excepted);
 * Wix Help Center "Wix Contacts: Exporting Your Contacts" (updated 5 October 2026: contacts export as a CSV file, by the site owner);
 * Wix Help Center "Transferring Your Wix Domain Away from Wix" (updated 7 December 2026: unlock the domain, transfer code sent to the registrant email address, usually up to 7 days, not possible within 60 days of the purchase, of a registrant change or of a previous transfer; the email (MX) records must be added again);
 * Wix Help Center "Connecting a Wix Domain to an External Site via Pointing" (updated 7 December 2026: a domain bought from Wix can point to a site hosted elsewhere by editing its A and CNAME records in Wix, without a transfer; DNS changes can take up to 48 hours, during which some visitors still see the previous site);
 * Wix Help Center "Canceling a Wix Premium or Studio Plan" (updated 11 December 2026: the plan stays active until the end of the paid period; the site then stays online on the free Wix address with Wix ads until it is unpublished, and its content is not deleted; the domain, business email and apps are canceled separately);
 * Google Search Central "How to move a site" (map each old URL to its new URL; permanent server-side redirects; do not redirect many old URLs to one irrelevant URL such as the home page; keep the redirects at least one year; temporary ranking fluctuations, a few weeks or more for a medium-sized site; submit the sitemap);
 * Google Search Central "Redirects and Google Search" (301 and 308 mean that a page has permanently moved; a permanent server-side redirect is recommended).
 */
export const WIX_MIGRATION_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere',
  'https://support.wix.com/en/article/wix-editor-request-storing-a-backup-of-your-site-outside-of-wix',
  'https://support.wix.com/en/article/wix-blog-request-exporting-blog-posts-to-other-platforms',
  'https://support.wix.com/en/article/cms-formerly-content-manager-exporting-content-from-your-collection',
  'https://support.wix.com/en/article/wix-stores-exporting-your-product-list',
  'https://support.wix.com/en/article/exporting-your-contacts',
  'https://support.wix.com/en/article/transferring-your-wix-domain-away-from-wix-2477749',
  'https://support.wix.com/en/article/connecting-a-wix-domain-to-an-external-site',
  'https://support.wix.com/en/article/canceling-a-wix-premium-plan',
  'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes',
  'https://developers.google.com/search/docs/crawling-indexing/301-redirects',
]
