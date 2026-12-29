import type { LocationQueryRaw } from 'vue-router'
import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'
import type { DibodevToolTeaserContent } from '~/core/types/DibodevToolTeaser'
import { NBSP } from '~/core/constants/typography'

/** Day the official pages below were last read: move it at each re-read. */
export const SPREADSHEET_APP_PREVIEW_PAGE_UPDATED_AT: string = '2026-12-29'

export const SPREADSHEET_APP_PREVIEW_ROUTE_NAME: string = 'tools-spreadsheet-web-app-preview'

export const SPREADSHEET_APP_PREVIEW_ANCHOR_ID: string = 'apercu'

export const SPREADSHEET_APP_PREVIEW_TRACKING_LOCATION: string = 'spreadsheet_app_preview'

/** The `topic` that opens the contact form on the message of the tool. */
export const SPREADSHEET_APP_PREVIEW_CONTACT_TOPIC: string = 'spreadsheet-app-preview'

export const SPREADSHEET_APP_PREVIEW_CONTACT_QUERY: LocationQueryRaw = {
  topic: SPREADSHEET_APP_PREVIEW_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Files offered by the picker: what `SpreadsheetFileUtils` reads. */
export const SPREADSHEET_APP_PREVIEW_ACCEPTED_TYPES: string = '.xlsx,.xlsm,.csv,.txt,.tsv'

/** Microsoft Support on co-authoring, read on 29 December 2026: Microsoft 365 subscription, file in OneDrive or SharePoint Online; the "Show Changes" pane gives the previous cell values. */
export const EXCEL_COAUTHORING_SOURCE: DibodevSourceReference = {
  name: 'Microsoft (support.microsoft.com)',
  url: 'https://support.microsoft.com/fr-fr/excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring',
}

/** Microsoft price page of Power Apps, read on 29 December 2026: Premium at 17,30 € excluding VAT per user per month, paid yearly (US price $20). An app from an Excel or CSV file: https://learn.microsoft.com/fr-fr/power-apps/maker/canvas-apps/get-started-create-from-blank */
export const POWER_APPS_PRICING_SOURCE: DibodevSourceReference = {
  name: 'Microsoft (microsoft.com)',
  url: 'https://www.microsoft.com/fr-fr/power-platform/products/power-apps/pricing',
}

/** Google AppSheet price page, read on 29 December 2026: $5, $10 and $20 per user per month, tests with up to 10 users at no cost, Core included in most paid Google Workspace plans. */
export const APPSHEET_PRICING_SOURCE: DibodevSourceReference = {
  name: 'Google (about.appsheet.com)',
  url: 'https://about.appsheet.com/pricing/',
}

/** Appizy home page, read on 29 December 2026: "Convert your spreadsheets to online calculator", free to start. */
export const APPIZY_SOURCE: DibodevSourceReference = {
  name: 'Appizy (appizy.com)',
  url: 'https://www.appizy.com/',
}

/** The tool, teased from the tools hub, the footer and the service pages about Excel and the exports of an ERP. */
export const SPREADSHEET_APP_PREVIEW_TEASER: DibodevToolTeaserContent = {
  toolId: 'spreadsheet-app-preview',
  routeName: SPREADSHEET_APP_PREVIEW_ROUTE_NAME,
  icon: 'FileSpreadsheet',
  wording: {
    fr: {
      emphasizedIntro: `Et si votre fichier devenait une application${NBSP}?`,
      text: `Déposez un fichier Excel ou CSV et voyez-le en outil d’équipe${NBSP}: un statut par ligne, les retards en tête, une vue par personne. Il est lu dans votre navigateur et n’est envoyé nulle part.`,
      linkLabel: 'Voir mon fichier en application web',
      listLabel: 'Voir un fichier Excel en application web',
      hubDescription: `Votre fichier Excel ou CSV ouvert en outil d’équipe${NBSP}: statuts, retards, vue par personne, historique. Il est lu dans votre navigateur et n’est envoyé nulle part.`,
      hubMeta: '1 fichier · 1 minute',
    },
    en: {
      emphasizedIntro: 'What if your file became an app?',
      text: 'Drop in an Excel or CSV file and see it as a team tool: a status on each row, the late ones first, a view per person. It is read in your browser and is not sent anywhere.',
      linkLabel: 'See my file as a web app',
      listLabel: 'See an Excel file as a web app',
      hubDescription:
        'Your Excel or CSV file opened as a team tool: statuses, late rows, a view per person, history. It is read in your browser and is not sent anywhere.',
      hubMeta: '1 file · 1 minute',
    },
    es: {
      emphasizedIntro: '¿Y si tu archivo se convirtiera en una aplicación?',
      text: 'Suelta un archivo Excel o CSV y míralo como herramienta de equipo: un estado por línea, los retrasos primero, una vista por persona. Se lee en tu navegador y no se envía a ningún sitio.',
      linkLabel: 'Ver mi archivo como aplicación web',
      listLabel: 'Ver un archivo Excel como aplicación web',
      hubDescription:
        'Tu archivo Excel o CSV abierto como herramienta de equipo: estados, retrasos, vista por persona, historial. Se lee en tu navegador y no se envía a ningún sitio.',
      hubMeta: '1 archivo · 1 minuto',
    },
  },
}
