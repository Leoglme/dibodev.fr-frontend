import type { LocationQueryRaw } from 'vue-router'
import type { DibodevSourceReference } from '~/core/types/DibodevSoftwareToolPage'
import type { DibodevToolTeaserContent } from '~/core/types/DibodevToolTeaser'
import type { DibodevUnaffectedObjectKey } from '~/core/types/DibodevVbscriptMacroCheck'
import { NBSP } from '~/core/constants/typography'

/** Day the pages of Microsoft below were last read: move it at each re-read. */
export const VBSCRIPT_MACRO_CHECK_PAGE_UPDATED_AT: string = '2026-12-29'

export const VBSCRIPT_MACRO_CHECK_ROUTE_NAME: string = 'tools-vbscript-macro-check'

export const VBSCRIPT_MACRO_CHECK_ANCHOR_ID: string = 'test'

export const VBSCRIPT_MACRO_CHECK_TRACKING_LOCATION: string = 'vbscript_macro_check'

/** The `topic` that opens the contact form on the message of the tool. */
export const VBSCRIPT_MACRO_CHECK_CONTACT_TOPIC: string = 'vbscript-macro-check'

export const VBSCRIPT_MACRO_CHECK_CONTACT_QUERY: LocationQueryRaw = {
  topic: VBSCRIPT_MACRO_CHECK_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Files offered by the picker: what `MacroFileUtils` reads. */
export const VBSCRIPT_MACRO_CHECK_ACCEPTED_TYPES: string =
  '.xlsm,.xlam,.xlsb,.xltm,.xls,.xla,.docm,.dotm,.doc,.pptm,.potm,.ppam,.bas,.cls,.frm,.vbs,.txt'

/** Names of the objects Microsoft keeps, as they are written in the code. */
export const UNAFFECTED_OBJECT_NAMES: Record<DibodevUnaffectedObjectKey, string> = {
  fileSystemObject: 'FileSystemObject',
  dictionary: 'Dictionary',
  shell: 'WScript.Shell',
  network: 'WScript.Network',
}

/** FAQ of the Windows team, 11 December 2026: the three phases, the versions concerned, how to turn VBScript back on, the event 4096. */
export const VBSCRIPT_FAQ_SOURCE: DibodevSourceReference = {
  name: 'Microsoft (techcommunity.microsoft.com)',
  url: 'https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478',
}

/** Page of the Office team, 9 September 2025: what VBA projects use of VBScript, and RegExp included in VBA from Microsoft 365 version 2508 (build 19127.20154). In its comments, the author answers on 15 September 2025 that FileSystemObject and Dictionary do not change. */
export const VBA_PROJECTS_SOURCE: DibodevSourceReference = {
  name: 'Microsoft (devblogs.microsoft.com)',
  url: 'https://devblogs.microsoft.com/microsoft365dev/how-to-prepare-vba-projects-for-vbscript-deprecation/',
}

/** The tool, teased from the tools hub, the footer and the service pages about Excel and Access. */
export const VBSCRIPT_MACRO_CHECK_TEASER: DibodevToolTeaserContent = {
  toolId: 'vbscript-macro-check',
  routeName: VBSCRIPT_MACRO_CHECK_ROUTE_NAME,
  icon: 'Zap',
  wording: {
    fr: {
      emphasizedIntro: `Vos macros passeront-elles la mise à jour 2027 de Windows${NBSP}11${NBSP}?`,
      text: `Windows va désactiver VBScript par défaut. Déposez votre fichier Excel${NBSP}: l’outil montre les lignes concernées et ce qu’il faut faire. Il est lu dans votre navigateur et n’est envoyé nulle part.`,
      linkLabel: 'Tester mes macros',
      listLabel: 'Tester ses macros Excel (fin de VBScript)',
      hubDescription: `Windows${NBSP}11 va désactiver VBScript par défaut. Déposez un fichier à macros${NBSP}: l’outil montre les lignes qui en dépendent, et quoi faire.`,
      hubMeta: '1 fichier · 1 minute',
    },
    en: {
      emphasizedIntro: 'Will your macros survive the 2027 update of Windows 11?',
      text: 'Windows is about to turn VBScript off by default. Drop in your Excel file: the tool shows the lines that rely on it and what to do. It is read in your browser and is not sent anywhere.',
      linkLabel: 'Check my macros',
      listLabel: 'Check Excel macros for VBScript',
      hubDescription:
        'Windows 11 is about to turn VBScript off by default. Drop in a file with macros: the tool shows the lines that rely on it, and what to do.',
      hubMeta: '1 file · 1 minute',
    },
    es: {
      emphasizedIntro: '¿Tus macros sobrevivirán a la actualización de 2027 de Windows 11?',
      text: 'Windows va a desactivar VBScript por defecto. Suelta tu archivo de Excel: la herramienta muestra las líneas afectadas y qué hacer. Se lee en tu navegador y no se envía a ningún sitio.',
      linkLabel: 'Comprobar mis macros',
      listLabel: 'Comprobar macros de Excel (fin de VBScript)',
      hubDescription:
        'Windows 11 va a desactivar VBScript por defecto. Suelta un archivo con macros: la herramienta muestra las líneas que dependen de él y qué hacer.',
      hubMeta: '1 archivo · 1 minuto',
    },
  },
}
