import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const DESKTOP_SOFTWARE_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const DESKTOP_SOFTWARE_SERVICE_PAGE_PATH: string = '/logiciel-windows-mac-sur-mesure'

/** `topic` query value that makes the contact form open with the "build a Windows and Mac program for my business" message. */
export const DESKTOP_SOFTWARE_SERVICE_CONTACT_TOPIC: string = 'desktop-software'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const DESKTOP_SOFTWARE_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: DESKTOP_SOFTWARE_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const DESKTOP_SOFTWARE_SERVICE_TYPES: string[] = [
  'Custom desktop software development',
  'Windows application development',
  'macOS application development',
  'Offline-first business software',
  'Tauri application development',
  'Cross-platform app development',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const DESKTOP_SOFTWARE_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const DESKTOP_SOFTWARE_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-gestion-interventions-techniciens-hors-ligne',
  'application-metier-sur-mesure-guide-tpe-pme',
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'logiciel-metier-b2b-quitter-excel-signes',
  'developpement-logiciel-b2b-sur-mesure-prix',
]

/**
 * Pages quoted by the page, read on 28 December 2026:
 * Tauri home page (Linux, macOS, Windows, Android and iOS from a single codebase);
 * Tauri "What is Tauri?" (uses the webview already on the system, a minimal app can be less than 600 KB, any frontend that compiles to HTML, JavaScript and CSS);
 * Tauri "Updater" (automatic updates from a server or a static file, the signature of the updates cannot be disabled);
 * README of the official Tauri updater plugin (supported on Linux, Windows and macOS, not on Android or iOS);
 * README of the official Tauri SQL plugin (SQLite, MySQL and PostgreSQL databases, on Windows, macOS, Linux, Android and iOS);
 * Tauri "Windows Installer" (the installer can embed the WebView2 component to install without an internet connection, about 127 MB more);
 * Apple "What's included" (Apple Developer Program: 99 US dollars per membership year, or in local currency where available);
 * Apple "Create Developer ID certificates" (Mac software downloaded outside the Mac App Store: Developer ID certificate and notarization by Apple, checked by Gatekeeper);
 * Apple Support "Safely open apps on your Mac" (macOS checks the Developer ID signature and, by default since Catalina, the notarization; alert when the developer cannot be verified);
 * Microsoft "SmartScreen reputation" (unsigned file: "Windows protected your PC" and "Run anyway"; signed file: publisher name displayed, warning possible until the reputation builds up);
 * Microsoft "Code signing options" (Azure Artifact Signing about 9.99 dollars per month, open to organizations of the European Union; OV certificate 150 to 300 dollars per year).
 */
export const DESKTOP_SOFTWARE_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://tauri.app/',
  'https://tauri.app/start/',
  'https://tauri.app/plugin/updater/',
  'https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/README.md',
  'https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/README.md',
  'https://tauri.app/distribute/windows-installer/',
  'https://developer.apple.com/programs/whats-included/',
  'https://developer.apple.com/help/account/certificates/create-developer-id-certificates/',
  'https://support.apple.com/en-us/102445',
  'https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation',
  'https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options',
]
