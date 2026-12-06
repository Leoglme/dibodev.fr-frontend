import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevQuizDefinition } from '~/core/types/DibodevQuiz'
import type { DibodevTradeQuizConfig } from '~/core/types/DibodevTradeSoftwareQuiz'
import { CONSTRUCTION_COMPANY_QUIZ_WORDING_EN } from '~/core/constants/tools/constructionCompanySoftware/quizWording.en'
import { CONSTRUCTION_COMPANY_QUIZ_WORDING_ES } from '~/core/constants/tools/constructionCompanySoftware/quizWording.es'
import { CONSTRUCTION_COMPANY_QUIZ_WORDING_FR } from '~/core/constants/tools/constructionCompanySoftware/quizWording.fr'
import { buildTradeSoftwareQuiz } from '~/core/constants/tools/tradeSoftwareQuiz'

/** Masonry adds the materials to order, renovation the subcontractors, finishing trades the room-by-room measurements, works contracts the retention money. */
const CONSTRUCTION_COMPANY_QUIZ_CONFIG: DibodevTradeQuizConfig = {
  id: 'construction-company-software',
  progressTravellerIcon: 'Hammer',
  leadingFeatureKey: 'jobCosting',
  fallbackFeatureKeys: ['quotes', 'progressInvoices', 'siteTracking'],
  featureRules: [
    { questionId: 'scope', optionId: 'masonry', entryKey: 'materials' },
    { questionId: 'scope', optionId: 'renovation', entryKey: 'subcontractors' },
    { questionId: 'scope', optionId: 'finishing', entryKey: 'measurements' },
    { questionId: 'scope', optionId: 'contracts', entryKey: 'retention' },
  ],
  checkRules: [
    { questionId: 'scope', optionId: 'masonry', entryKey: 'materials' },
    { questionId: 'scope', optionId: 'renovation', entryKey: 'subcontractors' },
    { questionId: 'scope', optionId: 'finishing', entryKey: 'measurements' },
    { questionId: 'scope', optionId: 'contracts', entryKey: 'retention' },
  ],
}

/** The construction company test in each language. */
export const CONSTRUCTION_COMPANY_SOFTWARE_QUIZZES: Record<SupportedLocale, DibodevQuizDefinition> = {
  fr: buildTradeSoftwareQuiz(CONSTRUCTION_COMPANY_QUIZ_CONFIG, CONSTRUCTION_COMPANY_QUIZ_WORDING_FR),
  en: buildTradeSoftwareQuiz(CONSTRUCTION_COMPANY_QUIZ_CONFIG, CONSTRUCTION_COMPANY_QUIZ_WORDING_EN),
  es: buildTradeSoftwareQuiz(CONSTRUCTION_COMPANY_QUIZ_CONFIG, CONSTRUCTION_COMPANY_QUIZ_WORDING_ES),
}
