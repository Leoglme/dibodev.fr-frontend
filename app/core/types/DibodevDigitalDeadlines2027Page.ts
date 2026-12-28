import type {
  DibodevReferenceDatesCallout,
  DibodevReferenceDatesPageContent,
} from '~/core/types/DibodevReferenceDatesPage'
import type { DibodevSectionHeadingContent } from '~/core/types/DibodevSectionHeading'

export type DibodevDigitalDeadlineKey =
  | 'php82'
  | 'gmailMailFetching'
  | 'windowsServer2016'
  | 'microsoft365PasswordSending'
  | 'securityCertificates'
  | 'microsoft365EwsConnection'
  | 'node22'
  | 'ubuntu2204'
  | 'eInvoicing'
  | 'joomla5'
  | 'windows10ConsumerEsu'
  | 'windows11Version25h2'
  | 'php83'

/** One deadline; when `isDayAnnounced` is false, only the month of `isoDate` is official and printed. */
export type DibodevDigitalDeadline = {
  deadlineKey: DibodevDigitalDeadlineKey
  isoDate: string
  isDayAnnounced: boolean
}

/** Texts of one deadline for both tables; an empty `dateNote` prints nothing under the date. */
export type DibodevDigitalDeadlineWording = {
  name: string
  dateNote: string
  change: string
  audience: string
  selfCheck: string
  action: string
  provider: string
  price: string
}

export type DibodevDigitalDeadlineServiceKey =
  | 'phpUpdate'
  | 'gmailBusinessEmail'
  | 'joomlaUpdate'
  | 'eInvoicingSoftwareAdaptation'
  | 'websiteRepair'
  | 'maintenance'

export type DibodevDigitalDeadlineServiceWording = {
  title: string
  description: string
  linkLabel: string
}

/** Content of the 2027 digital deadlines page in one language; the dates live in `digitalDeadlines2027/pageShared.ts`. */
export type DibodevDigitalDeadlines2027PageContent = DibodevReferenceDatesPageContent & {
  deadlines: Record<DibodevDigitalDeadlineKey, DibodevDigitalDeadlineWording>
  calendar: DibodevSectionHeadingContent & {
    nameColumnLabel: string
    dateColumnLabel: string
    changeColumnLabel: string
    audienceColumnLabel: string
    dateTemplate: string
    startCallout: DibodevReferenceDatesCallout
  }
  actions: DibodevSectionHeadingContent & {
    nameColumnLabel: string
    actionColumnLabel: string
    providerColumnLabel: string
    undatedCallout: DibodevReferenceDatesCallout
  }
  services: DibodevSectionHeadingContent & {
    items: Record<DibodevDigitalDeadlineServiceKey, DibodevDigitalDeadlineServiceWording>
  }
  freeTools: {
    eyebrow: string
    title: string
    pillsTitle: string
  }
}
