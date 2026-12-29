import type {
  DibodevSoftwareEndOfLifeActionKey,
  DibodevSoftwareEndOfLifeEntrySource,
  DibodevSoftwareEndOfLifePeriodKey,
  DibodevSoftwareEndOfLifeSource,
  DibodevSoftwareEndOfLifeSourceKey,
} from '~/core/types/DibodevSoftwareEndOfLifeCalendarPage'
import { JOOMLA_VERSION_GUIDE_SLUGS } from '~/core/constants/joomlaVersionCheck/pageShared'
import { PHP_UPDATE_SERVICE_ROUTE_NAME } from '~/core/constants/phpUpdateService/pageShared'
import { PHP_VULNERABILITY_CHECK_TEASER } from '~/core/constants/tools/toolTeasers'
import { VBSCRIPT_MACRO_CHECK_ROUTE_NAME } from '~/core/constants/vbscriptMacroCheck/pageShared'

/** Day the dates of the calendar were last read on their official pages: move it at each re-read. */
export const SOFTWARE_END_OF_LIFE_CALENDAR_PAGE_UPDATED_AT: string = '2026-12-29'

/** Route name of the page (`app/pages/software-end-of-life-calendar.vue`). */
export const SOFTWARE_END_OF_LIFE_CALENDAR_ROUTE_NAME: string = 'software-end-of-life-calendar'

/** Tables of the page, in display order. */
export const SOFTWARE_END_OF_LIFE_CALENDAR_PERIOD_KEYS: DibodevSoftwareEndOfLifePeriodKey[] = [
  'endedOrEndingIn2026',
  'endingIn2027',
  'endingIn2028',
  'withoutFixedDate',
]

/** In-page anchor of each table. */
export const SOFTWARE_END_OF_LIFE_CALENDAR_PERIOD_ANCHOR_IDS: Record<DibodevSoftwareEndOfLifePeriodKey, string> = {
  endedOrEndingIn2026: 'deja-termine-ou-2026',
  endingIn2027: 'fin-en-2027',
  endingIn2028: 'fin-en-2028',
  withoutFixedDate: 'sans-date-fixe',
}

/** Official pages read on 29 December 2026; Microsoft ends support at 6:59:59 AM PT the next day, the date printed is the last day. */
export const SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES: Record<
  DibodevSoftwareEndOfLifeSourceKey,
  DibodevSoftwareEndOfLifeSource
> = {
  // PHP 8.2 31 Dec 2026, 8.3 31 Dec 2027, 8.4 31 Dec 2028 (security support).
  phpSupportedVersions: { publisherName: 'php.net', url: 'https://www.php.net/supported-versions.php' },
  // PHP 8.1 end of life 31 Dec 2025.
  phpEndOfLife: { publisherName: 'php.net', url: 'https://www.php.net/eol.php' },
  // Joomla 5.x end of security support 12 October 2027, Joomla 6.x 16 October 2029.
  joomlaRoadmap: { publisherName: 'Joomla', url: 'https://developer.joomla.org/roadmap' },
  // "We'll support Joomla 4.4 until 14 October 2025 with security patches" (post of 30 September 2025).
  joomla4EndOfSupport: {
    publisherName: 'Joomla',
    url: 'https://www.joomla.org/announcements/release-news/joomla-5-3-4-security-bugfix-release.html',
  },
  // Windows 10 Home and Pro: end of support 14 October 2025 (retirement 10/15/2025 6:59:59 AM PT).
  windows10HomeAndPro: {
    publisherName: 'Microsoft',
    url: 'https://learn.microsoft.com/en-us/lifecycle/products/windows-10-home-and-pro',
  },
  // Consumer ESU: "extended security updates through October 12, 2027".
  windows10ConsumerEsu: {
    publisherName: 'Microsoft',
    url: 'https://www.microsoft.com/en-us/windows/extended-security-updates',
  },
  // Organizations: ESU "for a maximum of three years after end of support", $61 per device for Year One, price doubling each year.
  windows10EsuOrganizations: {
    publisherName: 'Microsoft',
    url: 'https://learn.microsoft.com/en-us/windows/whats-new/extended-security-updates',
  },
  // Windows 11 Home and Pro: 24H2 ends 10/14/2026, 25H2 10/13/2027, 26H2 10/10/2028 (6:59:59 AM PT).
  windows11HomeAndPro: {
    publisherName: 'Microsoft',
    url: 'https://learn.microsoft.com/en-us/lifecycle/products/windows-11-home-and-pro',
  },
  // Office 2016 extended end 10/15/2025 6:59:59 AM PT.
  office2016: {
    publisherName: 'Microsoft',
    url: 'https://learn.microsoft.com/en-us/lifecycle/products/microsoft-office-2016',
  },
  // Office 2019 extended end 10/15/2025 6:59:59 AM PT.
  office2019: {
    publisherName: 'Microsoft',
    url: 'https://learn.microsoft.com/en-us/lifecycle/products/microsoft-office-2019',
  },
  // Office 2021 retirement 10/14/2026 6:59:59 AM PT.
  office2021: { publisherName: 'Microsoft', url: 'https://learn.microsoft.com/en-us/lifecycle/products/office-2021' },
  // Windows Server 2016 extended end 1/13/2027 6:59:59 AM PT; paid ESU years 1 to 3 until 1/8/2030.
  windowsServer2016: {
    publisherName: 'Microsoft',
    url: 'https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2016',
  },
  // "only the latest version of WordPress is officially supported", older versions get backports "as a courtesy".
  wordpressSecurity: { publisherName: 'WordPress.org', url: 'https://wordpress.org/about/security/' },
  // Release schedule of the Node.js project: 20.x end of life 2026-04-30, 22.x 2027-04-30, 24.x 2028-04-30.
  nodejsReleaseSchedule: { publisherName: 'Node.js', url: 'https://github.com/nodejs/Release' },
  // "as of April 21, 2026, MySQL 8.0 is covered under Oracle Sustaining Support".
  mysqlEndOfLifeNotices: { publisherName: 'MySQL (Oracle)', url: 'https://www.mysql.com/support/eol-notice.html' },
  // Ubuntu 20.04 standard support May 2025 (Ubuntu Pro May 2030), 22.04 May 2027 (Ubuntu Pro May 2032).
  ubuntuReleaseCycle: { publisherName: 'Ubuntu (Canonical)', url: 'https://ubuntu.com/about/release-cycle' },
  // Drupal 7 end of life 5 January 2025, Drupal 10 11 December 2026, Drupal 11 early December 2028.
  drupalReleaseSchedule: {
    publisherName: 'Drupal',
    url: 'https://www.drupal.org/about/core/policies/core-release-cycles/schedule',
  },
  // "This maintenance period will end when PrestaShop 9.0.0 is released" (post of 5 January 2023 on 1.7.8).
  prestashop17EndOfMaintenance: {
    publisherName: 'PrestaShop',
    url: 'https://build.prestashop-project.org/news/2023/178-in-extended-support-phase/',
  },
  // "PrestaShop 9 is available", post of 10 June 2025.
  prestashop9Release: {
    publisherName: 'PrestaShop',
    url: 'https://build.prestashop-project.org/news/2025/prestashop-9-0-available/',
  },
  // 8.2.x extended support "will end when PrestaShop 10.0.0 is released" (post of 4 July 2025).
  prestashop82ExtendedSupport: {
    publisherName: 'PrestaShop',
    url: 'https://build.prestashop-project.org/news/2025/82x-extended-support-phase/',
  },
  // Dynamics NAV 2017 extended end 1/12/2027 6:59:59 AM PT; NAV 2018 1/12/2028 6:59:59 AM PT (same address, `dynamics-nav-2018`).
  dynamicsNav2017: {
    publisherName: 'Microsoft',
    url: 'https://learn.microsoft.com/en-us/lifecycle/products/dynamics-nav-2017',
  },
  // "mainstream maintenance until end of 2027 [...] including the latest three enhancement packages of: SAP ERP 6.0", optional extended maintenance "until end of 2030".
  sapBusinessSuite7Maintenance: {
    publisherName: 'SAP',
    url: 'https://support.sap.com/en/release-upgrade-maintenance/maintenance-information/maintenance-strategy/s4hana-business-suite7.html',
  },
  // Phase 2 "slated to align with the next annual feature update for Windows 11, planned for release in 2027": disabled by default; phase 3: removed from versions released after 2027.
  vbscriptDeprecation: {
    publisherName: 'Microsoft',
    url: 'https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478',
  },
}

/** Rows of the calendar, sorted by end date inside each table. */
export const SOFTWARE_END_OF_LIFE_CALENDAR_ENTRIES: DibodevSoftwareEndOfLifeEntrySource[] = [
  { entryKey: 'drupal7', periodKey: 'endedOrEndingIn2026', sourceKey: 'drupalReleaseSchedule' },
  { entryKey: 'ubuntu2004', periodKey: 'endedOrEndingIn2026', sourceKey: 'ubuntuReleaseCycle' },
  { entryKey: 'prestashop17', periodKey: 'endedOrEndingIn2026', sourceKey: 'prestashop17EndOfMaintenance' },
  { entryKey: 'windows10', periodKey: 'endedOrEndingIn2026', sourceKey: 'windows10HomeAndPro' },
  { entryKey: 'office2016And2019', periodKey: 'endedOrEndingIn2026', sourceKey: 'office2016' },
  { entryKey: 'joomla4', periodKey: 'endedOrEndingIn2026', sourceKey: 'joomla4EndOfSupport' },
  { entryKey: 'php81', periodKey: 'endedOrEndingIn2026', sourceKey: 'phpEndOfLife' },
  { entryKey: 'mysql80', periodKey: 'endedOrEndingIn2026', sourceKey: 'mysqlEndOfLifeNotices' },
  { entryKey: 'node20', periodKey: 'endedOrEndingIn2026', sourceKey: 'nodejsReleaseSchedule' },
  { entryKey: 'windows11Version24h2', periodKey: 'endedOrEndingIn2026', sourceKey: 'windows11HomeAndPro' },
  { entryKey: 'office2021', periodKey: 'endedOrEndingIn2026', sourceKey: 'office2021' },
  { entryKey: 'drupal10', periodKey: 'endedOrEndingIn2026', sourceKey: 'drupalReleaseSchedule' },
  { entryKey: 'php82', periodKey: 'endedOrEndingIn2026', sourceKey: 'phpSupportedVersions' },
  { entryKey: 'dynamicsNav2017And2018', periodKey: 'endingIn2027', sourceKey: 'dynamicsNav2017' },
  { entryKey: 'windowsServer2016', periodKey: 'endingIn2027', sourceKey: 'windowsServer2016' },
  { entryKey: 'node22', periodKey: 'endingIn2027', sourceKey: 'nodejsReleaseSchedule' },
  { entryKey: 'ubuntu2204', periodKey: 'endingIn2027', sourceKey: 'ubuntuReleaseCycle' },
  { entryKey: 'windows10ConsumerEsu', periodKey: 'endingIn2027', sourceKey: 'windows10ConsumerEsu' },
  { entryKey: 'joomla5', periodKey: 'endingIn2027', sourceKey: 'joomlaRoadmap' },
  { entryKey: 'windows11Version25h2', periodKey: 'endingIn2027', sourceKey: 'windows11HomeAndPro' },
  { entryKey: 'php83', periodKey: 'endingIn2027', sourceKey: 'phpSupportedVersions' },
  { entryKey: 'sapErp60', periodKey: 'endingIn2027', sourceKey: 'sapBusinessSuite7Maintenance' },
  { entryKey: 'node24', periodKey: 'endingIn2028', sourceKey: 'nodejsReleaseSchedule' },
  { entryKey: 'windows11Version26h2', periodKey: 'endingIn2028', sourceKey: 'windows11HomeAndPro' },
  { entryKey: 'drupal11', periodKey: 'endingIn2028', sourceKey: 'drupalReleaseSchedule' },
  { entryKey: 'php84', periodKey: 'endingIn2028', sourceKey: 'phpSupportedVersions' },
  { entryKey: 'wordpress', periodKey: 'withoutFixedDate', sourceKey: 'wordpressSecurity' },
  { entryKey: 'prestashop82', periodKey: 'withoutFixedDate', sourceKey: 'prestashop82ExtendedSupport' },
  { entryKey: 'vbscript', periodKey: 'withoutFixedDate', sourceKey: 'vbscriptDeprecation' },
]

/** Steps of the "what to do" section, in display order. */
export const SOFTWARE_END_OF_LIFE_CALENDAR_ACTION_KEYS: DibodevSoftwareEndOfLifeActionKey[] = [
  'phpVersionCheck',
  'phpUpdate',
  'websiteRepair',
  'vbscriptMacroCheck',
  'erpExportWebTool',
  'maintenance',
]

/** Route opened by each step of the "what to do" section. */
export const SOFTWARE_END_OF_LIFE_CALENDAR_ACTION_ROUTE_NAMES: Record<DibodevSoftwareEndOfLifeActionKey, string> = {
  phpVersionCheck: PHP_VULNERABILITY_CHECK_TEASER.routeName,
  phpUpdate: PHP_UPDATE_SERVICE_ROUTE_NAME,
  websiteRepair: 'website-repair-service',
  vbscriptMacroCheck: VBSCRIPT_MACRO_CHECK_ROUTE_NAME,
  erpExportWebTool: 'erp-export-web-tool-service',
  maintenance: 'maintenance-service',
}

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const SOFTWARE_END_OF_LIFE_CALENDAR_RELATED_ARTICLE_SLUGS: string[] = [
  JOOMLA_VERSION_GUIDE_SLUGS.php82EndOfLife,
  'hebergeur-arrete-anciennes-versions-php-que-faire',
  JOOMLA_VERSION_GUIDE_SLUGS.joomla6Upgrade,
]
