import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevSpfRecordGeneratorPageContent } from '~/core/types/DibodevSpfRecordGeneratorPage'
import { SPF_RECORD_GENERATOR_PAGE_EN } from '~/core/constants/spfRecordGenerator/pageContent.en'
import { SPF_RECORD_GENERATOR_PAGE_ES } from '~/core/constants/spfRecordGenerator/pageContent.es'
import { SPF_RECORD_GENERATOR_PAGE_FR } from '~/core/constants/spfRecordGenerator/pageContent.fr'

export const SPF_RECORD_GENERATOR_PAGES: Record<SupportedLocale, DibodevSpfRecordGeneratorPageContent> = {
  fr: SPF_RECORD_GENERATOR_PAGE_FR,
  en: SPF_RECORD_GENERATOR_PAGE_EN,
  es: SPF_RECORD_GENERATOR_PAGE_ES,
}
