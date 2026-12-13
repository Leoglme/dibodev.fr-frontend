import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevQuizDefinition } from '~/core/types/DibodevQuiz'
import type { DibodevTradeQuizConfig } from '~/core/types/DibodevTradeSoftwareQuiz'
import { RESTAURANT_QUIZ_WORDING_EN } from '~/core/constants/tools/restaurantSoftware/quizWording.en'
import { RESTAURANT_QUIZ_WORDING_ES } from '~/core/constants/tools/restaurantSoftware/quizWording.es'
import { RESTAURANT_QUIZ_WORDING_FR } from '~/core/constants/tools/restaurantSoftware/quizWording.fr'
import { buildTradeSoftwareQuiz } from '~/core/constants/tools/tradeSoftwareQuiz'

/** Table service adds the floor plan, quick service the online orders, a central kitchen the production, groups the group bookings. */
const RESTAURANT_QUIZ_CONFIG: DibodevTradeQuizConfig = {
  id: 'restaurant-software',
  progressTravellerIcon: 'Utensils',
  leadingFeatureKey: 'dailyFigures',
  fallbackFeatureKeys: ['cashUp', 'staffPlanning', 'recipeCosting'],
  featureRules: [
    { questionId: 'scope', optionId: 'tableService', entryKey: 'floorPlan' },
    { questionId: 'scope', optionId: 'quickService', entryKey: 'onlineOrders' },
    { questionId: 'scope', optionId: 'centralKitchen', entryKey: 'production' },
    { questionId: 'scope', optionId: 'events', entryKey: 'groupBookings' },
  ],
  checkRules: [
    { questionId: 'scope', optionId: 'tableService', entryKey: 'floorPlan' },
    { questionId: 'scope', optionId: 'quickService', entryKey: 'onlineOrders' },
    { questionId: 'scope', optionId: 'centralKitchen', entryKey: 'production' },
    { questionId: 'scope', optionId: 'events', entryKey: 'groupBookings' },
  ],
}

/** The restaurant test in each language. */
export const RESTAURANT_SOFTWARE_QUIZZES: Record<SupportedLocale, DibodevQuizDefinition> = {
  fr: buildTradeSoftwareQuiz(RESTAURANT_QUIZ_CONFIG, RESTAURANT_QUIZ_WORDING_FR),
  en: buildTradeSoftwareQuiz(RESTAURANT_QUIZ_CONFIG, RESTAURANT_QUIZ_WORDING_EN),
  es: buildTradeSoftwareQuiz(RESTAURANT_QUIZ_CONFIG, RESTAURANT_QUIZ_WORDING_ES),
}
