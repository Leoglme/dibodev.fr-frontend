import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevQuizDefinition } from '~/core/types/DibodevQuiz'
import type { DibodevTradeQuizConfig } from '~/core/types/DibodevTradeSoftwareQuiz'
import { HAIR_SALON_QUIZ_WORDING_EN } from '~/core/constants/tools/hairSalonSoftware/quizWording.en'
import { HAIR_SALON_QUIZ_WORDING_ES } from '~/core/constants/tools/hairSalonSoftware/quizWording.es'
import { HAIR_SALON_QUIZ_WORDING_FR } from '~/core/constants/tools/hairSalonSoftware/quizWording.fr'
import { buildTradeSoftwareQuiz } from '~/core/constants/tools/tradeSoftwareQuiz'

/** Hairdressing adds the chair calendar, beauty care the packages, home visits the round, retail the gift cards. */
const HAIR_SALON_QUIZ_CONFIG: DibodevTradeQuizConfig = {
  id: 'hair-salon-software',
  progressTravellerIcon: 'Scissors',
  leadingFeatureKey: 'onlineBooking',
  fallbackFeatureKeys: ['noShows', 'clientFile', 'commissions'],
  featureRules: [
    { questionId: 'scope', optionId: 'hairSalon', entryKey: 'chairPlanning' },
    { questionId: 'scope', optionId: 'beautyInstitute', entryKey: 'treatmentPackages' },
    { questionId: 'scope', optionId: 'homeVisits', entryKey: 'homeRounds' },
    { questionId: 'scope', optionId: 'retail', entryKey: 'productSales' },
  ],
  checkRules: [
    { questionId: 'scope', optionId: 'hairSalon', entryKey: 'chairPlanning' },
    { questionId: 'scope', optionId: 'beautyInstitute', entryKey: 'treatmentPackages' },
    { questionId: 'scope', optionId: 'homeVisits', entryKey: 'homeRounds' },
    { questionId: 'scope', optionId: 'retail', entryKey: 'productSales' },
  ],
}

/** The hair salon and beauty institute test in each language. */
export const HAIR_SALON_SOFTWARE_QUIZZES: Record<SupportedLocale, DibodevQuizDefinition> = {
  fr: buildTradeSoftwareQuiz(HAIR_SALON_QUIZ_CONFIG, HAIR_SALON_QUIZ_WORDING_FR),
  en: buildTradeSoftwareQuiz(HAIR_SALON_QUIZ_CONFIG, HAIR_SALON_QUIZ_WORDING_EN),
  es: buildTradeSoftwareQuiz(HAIR_SALON_QUIZ_CONFIG, HAIR_SALON_QUIZ_WORDING_ES),
}
