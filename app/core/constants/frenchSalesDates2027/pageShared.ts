import type {
  DibodevSalesPeriod,
  DibodevSalesRuleKey,
  DibodevSalesSeasonKey,
  DibodevSalesTerritory,
  DibodevShopCheck,
} from '~/core/types/DibodevFrenchSalesDates2027Page'
import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'

/*
 * Sources, all read on 28 December 2026:
 * Service Public Entreprendre, news A17952 updated on 23 December 2026 (winter 2027 from 6 January, 8 am, to 9 February included, five weeks under the order of 22 December 2026; start dates by territory; online sales on the national dates): https://entreprendre.service-public.gouv.fr/actualites/A17952
 * Service Public, news A15407 updated on 23 December 2026 (same dates): https://www.service-public.gouv.fr/particuliers/actualites/A15407
 * Direction générale des Entreprises, updated on 23 December 2026 (same dates): https://www.entreprises.gouv.fr/espace-entreprises/s-informer-sur-la-reglementation/les-dates-des-soldes
 * Service Public Entreprendre, page F24037 (calculation rule of both seasons, four weeks, stock, display, resale at a loss, guarantees, fines): https://entreprendre.service-public.gouv.fr/vosdroits/F24037
 * Institut national de la consommation, pages checked by it on 4 June 2026 (goods offered for sale and paid for at least one month before, no orders before 8 am, lowest price of the last thirty days): https://www.inc-conso.fr/content/les-soldes and https://www.inc-conso.fr/content/promotions-et-soldes-une-difference
 * Sénat, answer of 6 August 2015 (floating sales abolished on 1 January 2015 by the law of 18 June 2014): https://www.senat.fr/questions/base/2015/qSEQ150516316.html
 * Ministère de l'Économie, page written on 23 December 2026, read in a browser (first and last day of the winter sales in each territory; summer sales on Réunion from 6 February to 12 March): https://www.economie.gouv.fr/particuliers/dates-soldes
 * Légifrance, order of 27 May 2019 with its annex as amended on 21 April 2023, read in a browser (start rule of each territory; French Guiana and Mayotte are not listed, so the national dates apply there): https://www.legifrance.gouv.fr/loda/id/LEGITEXT000038524717/
 */

/** Day the official pages were last read: move it at each re-read. */
export const FRENCH_SALES_DATES_2027_PAGE_UPDATED_AT: string = '2026-12-28'

/** Route name of the page (`app/pages/french-sales-dates-2027.vue`). */
export const FRENCH_SALES_DATES_2027_ROUTE_NAME: string = 'french-sales-dates-2027'

export const FRENCH_SALES_DATES_2027_TABLE_ANCHOR_ID: string = 'dates-des-soldes'

export const SALES_DATES_SOURCE: DibodevSourceReference = {
  name: 'Service Public Entreprendre',
  url: 'https://entreprendre.service-public.gouv.fr/actualites/A17952',
}

export const SALES_RULES_SOURCE: DibodevSourceReference = {
  name: 'Service Public Entreprendre',
  url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F24037',
}

export const SALES_TERRITORIES_SOURCE: DibodevSourceReference = {
  name: 'Ministère de l’Économie',
  url: 'https://www.economie.gouv.fr/particuliers/dates-soldes',
}

export const SALES_TERRITORY_RULES_SOURCE: DibodevSourceReference = {
  name: 'Légifrance',
  url: 'https://www.legifrance.gouv.fr/loda/id/LEGITEXT000038524717/',
}

export const SALES_STOCK_SOURCE: DibodevSourceReference = {
  name: 'Institut national de la consommation',
  url: 'https://www.inc-conso.fr/content/les-soldes',
}

export const SALES_REFERENCE_PRICE_SOURCE: DibodevSourceReference = {
  name: 'Institut national de la consommation',
  url: 'https://www.inc-conso.fr/content/promotions-et-soldes-une-difference',
}

export const SALES_SEASON_KEYS: DibodevSalesSeasonKey[] = ['winter', 'summer']

/** Winter is published. Summer comes from the rule: the last Wednesday of June 2027 is the 30th, after the 28th, so the sales start one Wednesday earlier, for four weeks. */
export const NATIONAL_SALES_2027_PERIODS: Record<DibodevSalesSeasonKey, DibodevSalesPeriod> = {
  winter: { firstDay: '2027-01-06', lastDay: '2027-02-09', isPublished: true },
  summer: { firstDay: '2027-06-23', lastDay: '2027-07-20', isPublished: false },
}

/**
 * Territories with their own dates. The winter dates, and the summer dates of Réunion, are published with their last day.
 * The other summer dates are counted for four weeks from the start set by the annex to the order of 27 May 2019: Corsica second Wednesday of July, Guadeloupe last Saturday of September, Martinique first Thursday of October,
 * Saint-Pierre and Miquelon first Wednesday after 14 July, Saint Barthélemy and Saint Martin second Saturday of October.
 */
export const SALES_2027_TERRITORIES: DibodevSalesTerritory[] = [
  {
    territoryKey: 'lorraine',
    periods: { winter: { firstDay: '2027-01-02', lastDay: '2027-02-05', isPublished: true }, summer: null },
  },
  {
    territoryKey: 'corsica',
    periods: { winter: null, summer: { firstDay: '2027-07-14', lastDay: '2027-08-10', isPublished: false } },
  },
  {
    territoryKey: 'guadeloupe',
    periods: {
      winter: { firstDay: '2027-01-02', lastDay: '2027-02-05', isPublished: true },
      summer: { firstDay: '2027-09-25', lastDay: '2027-10-22', isPublished: false },
    },
  },
  {
    territoryKey: 'martinique',
    periods: { winter: null, summer: { firstDay: '2027-10-07', lastDay: '2027-11-03', isPublished: false } },
  },
  {
    territoryKey: 'reunion',
    periods: {
      winter: { firstDay: '2027-09-04', lastDay: '2027-10-01', isPublished: true },
      summer: { firstDay: '2027-02-06', lastDay: '2027-03-12', isPublished: true },
    },
  },
  {
    territoryKey: 'saintPierreAndMiquelon',
    periods: {
      winter: { firstDay: '2027-01-20', lastDay: '2027-02-23', isPublished: true },
      summer: { firstDay: '2027-07-21', lastDay: '2027-08-17', isPublished: false },
    },
  },
  {
    territoryKey: 'saintBarthelemyAndSaintMartin',
    periods: {
      winter: { firstDay: '2027-05-01', lastDay: '2027-06-04', isPublished: true },
      summer: { firstDay: '2027-10-09', lastDay: '2027-11-05', isPublished: false },
    },
  },
]

export const SALES_RULE_KEYS: DibodevSalesRuleKey[] = [
  'openingTime',
  'stockAge',
  'restocking',
  'referencePrice',
  'priceDisplay',
  'resaleAtLoss',
  'guaranteesAndReturns',
]

/** The prices quoted in the cards are copied from each service page. */
export const SALES_SHOP_CHECKS: DibodevShopCheck[] = [
  { checkKey: 'speed', icon: 'Zap', routeName: 'website-speed-service' },
  { checkKey: 'phpVersion', icon: 'Server', routeName: 'woocommerce-php-update-service' },
  { checkKey: 'backup', icon: 'ShieldCheck', routeName: 'maintenance-service' },
  { checkKey: 'payment', icon: 'Wrench', routeName: 'website-repair-service' },
  { checkKey: 'orderEmails', icon: 'Mail', routeName: 'email-deliverability-service' },
  { checkKey: 'stock', icon: 'Store', routeName: 'software-integration-service' },
]
