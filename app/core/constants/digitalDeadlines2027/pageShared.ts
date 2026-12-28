import type {
  DibodevDigitalDeadline,
  DibodevDigitalDeadlineServiceKey,
} from '~/core/types/DibodevDigitalDeadlines2027Page'
import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'
import type { DibodevToolTeaserContent } from '~/core/types/DibodevToolTeaser'
import { E_INVOICING_SOURCES } from '~/core/constants/eInvoicingCheck/pageShared'
import { GMAIL_BUSINESS_EMAIL_SERVICE_ROUTE_NAME } from '~/core/constants/gmailBusinessEmailService/pageShared'
import { GMAIL_HELP_PAGE_URLS, GMAIL_SEND_AS_CHECK_TEASER } from '~/core/constants/gmailSendAsCheck/pageShared'
import { JOOMLA_UPDATE_SERVICE_ROUTE_NAME } from '~/core/constants/joomlaUpdateService/pageShared'
import { PHP_UPDATE_SERVICE_ROUTE_NAME } from '~/core/constants/phpUpdateService/pageShared'
import { SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES } from '~/core/constants/softwareEndOfLifeCalendar/pageShared'
import {
  E_INVOICING_SCOPE_TEASER,
  JOOMLA_VERSION_CHECK_TEASER,
  PHP_VULNERABILITY_CHECK_TEASER,
} from '~/core/constants/tools/toolTeasers'

/*
 * Sources, all read on 28 December 2026.
 * - php82, php83: https://www.php.net/supported-versions.php (security support until 31 Dec 2026 and 31 Dec 2027).
 * - gmailMailFetching: https://support.google.com/mail/answer/17101213?hl=fr (updated 16 December 2026: Gmailify and POP fetching removed in January 2027, no day given; "Send mail as" stays).
 * - windowsServer2016: https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2016 (1/13/2027 6:59:59 AM PT, so last day 12 January).
 * - microsoft365PasswordSending: https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078 (post of 16 December 2026: gradual rollout "toward the end of January 2027", exemption until 31 March 2027).
 * - securityCertificates: https://cabforum.org/working-groups/server/baseline-requirements/requirements/ (section 6.3.2: 100 days from 2027-03-15, 47 days from 2029-03-15).
 * - microsoft365EwsConnection: https://techcommunity.microsoft.com/blog/exchange/exchange-online-ews-your-time-is-almost-up/4492361 (permanently disabled from 1 April 2027) and https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-ews-exchange-online.
 * - node22: https://github.com/nodejs/Release (22.x end of life 2027-04-30).
 * - ubuntu2204: https://ubuntu.com/about/release-cycle (standard support until May 2027, no day given).
 * - eInvoicing: https://www.economie.gouv.fr/tout-savoir-sur-la-facturation-electronique-pour-les-entreprises (issuing on 1 September 2027 for SMEs and micro-enterprises).
 * - joomla5: https://developer.joomla.org/roadmap (end of security support for 5.x: 12 October 2027).
 * - windows10ConsumerEsu: https://www.microsoft.com/en-us/windows/extended-security-updates (through October 12, 2027).
 * - windows11Version25h2: https://learn.microsoft.com/en-us/lifecycle/products/windows-11-home-and-pro (10/13/2027 6:59:59 AM PT, so last day 12 October).
 * Fines for e-invoicing: facts already checked in `eInvoicingScope` (DGFiP guide, December 2026).
 * Prices: copied from the service pages of the site.
 */

/** Day the official pages were last read: move it at each re-read. */
export const DIGITAL_DEADLINES_2027_PAGE_UPDATED_AT: string = '2026-12-28'

/** Route name of the page (`app/pages/digital-deadlines-2027.vue`). */
export const DIGITAL_DEADLINES_2027_ROUTE_NAME: string = 'digital-deadlines-2027'

export const DIGITAL_DEADLINES_2027_TABLE_ANCHOR_ID: string = 'echeances'

export const DIGITAL_DEADLINES_2027_SERVICES_ANCHOR_ID: string = 'services'

/** The deadlines in calendar order; PHP 8.2 ends on the last day of 2026, so its effect starts on 1 January 2027. */
export const DIGITAL_DEADLINES_2027: DibodevDigitalDeadline[] = [
  { deadlineKey: 'php82', isoDate: '2026-12-31', isDayAnnounced: true },
  { deadlineKey: 'gmailMailFetching', isoDate: '2027-01-01', isDayAnnounced: false },
  { deadlineKey: 'windowsServer2016', isoDate: '2027-01-12', isDayAnnounced: true },
  { deadlineKey: 'microsoft365PasswordSending', isoDate: '2027-01-31', isDayAnnounced: false },
  { deadlineKey: 'securityCertificates', isoDate: '2027-03-15', isDayAnnounced: true },
  { deadlineKey: 'microsoft365EwsConnection', isoDate: '2027-04-01', isDayAnnounced: true },
  { deadlineKey: 'node22', isoDate: '2027-04-30', isDayAnnounced: true },
  { deadlineKey: 'ubuntu2204', isoDate: '2027-05-01', isDayAnnounced: false },
  { deadlineKey: 'eInvoicing', isoDate: '2027-09-01', isDayAnnounced: true },
  { deadlineKey: 'joomla5', isoDate: '2027-10-12', isDayAnnounced: true },
  { deadlineKey: 'windows10ConsumerEsu', isoDate: '2027-10-12', isDayAnnounced: true },
  { deadlineKey: 'windows11Version25h2', isoDate: '2027-10-12', isDayAnnounced: true },
  { deadlineKey: 'php83', isoDate: '2027-12-31', isDayAnnounced: true },
]

/** Free tools shown as cards at the bottom of the page, in the order of the "where to start" callout. */
export const DIGITAL_DEADLINES_2027_FREE_TOOL_TEASERS: DibodevToolTeaserContent[] = [
  GMAIL_SEND_AS_CHECK_TEASER,
  PHP_VULNERABILITY_CHECK_TEASER,
  E_INVOICING_SCOPE_TEASER,
  JOOMLA_VERSION_CHECK_TEASER,
]

/** Services of the "who can do it" section, in display order. */
export const DIGITAL_DEADLINES_2027_SERVICE_KEYS: DibodevDigitalDeadlineServiceKey[] = [
  'phpUpdate',
  'gmailBusinessEmail',
  'joomlaUpdate',
  'eInvoicingSoftwareAdaptation',
  'websiteRepair',
  'maintenance',
]

/** Page opened by each service of the "who can do it" section. */
export const DIGITAL_DEADLINES_2027_SERVICE_ROUTE_NAMES: Record<DibodevDigitalDeadlineServiceKey, string> = {
  phpUpdate: PHP_UPDATE_SERVICE_ROUTE_NAME,
  gmailBusinessEmail: GMAIL_BUSINESS_EMAIL_SERVICE_ROUTE_NAME,
  joomlaUpdate: JOOMLA_UPDATE_SERVICE_ROUTE_NAME,
  eInvoicingSoftwareAdaptation: 'e-invoicing-software-adaptation-service',
  websiteRepair: 'website-repair-service',
  maintenance: 'maintenance-service',
}

/** Official pages linked under the tables; the Google page takes its own `?hl=` in each language. */
export const DIGITAL_DEADLINES_2027_SOURCES: Record<
  | 'php'
  | 'gmail'
  | 'microsoftPasswordSending'
  | 'microsoftEws'
  | 'certificates'
  | 'eInvoicing'
  | 'eInvoicingFines'
  | 'joomla',
  DibodevSourceReference
> = {
  php: { name: 'php.net', url: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.phpSupportedVersions.url },
  gmail: { name: 'Google', url: GMAIL_HELP_PAGE_URLS.thirdPartyChanges },
  microsoftPasswordSending: {
    name: 'Microsoft',
    url: 'https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078',
  },
  microsoftEws: {
    name: 'Microsoft',
    url: 'https://techcommunity.microsoft.com/blog/exchange/exchange-online-ews-your-time-is-almost-up/4492361',
  },
  certificates: {
    name: 'CA/Browser Forum',
    url: 'https://cabforum.org/working-groups/server/baseline-requirements/requirements/',
  },
  eInvoicing: {
    name: 'economie.gouv.fr',
    url: 'https://www.economie.gouv.fr/tout-savoir-sur-la-facturation-electronique-pour-les-entreprises',
  },
  eInvoicingFines: { name: 'impots.gouv.fr', url: E_INVOICING_SOURCES.officialStarterGuide },
  joomla: { name: 'Joomla', url: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.joomlaRoadmap.url },
}
