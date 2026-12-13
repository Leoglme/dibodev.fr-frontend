import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevQuizDefinition } from '~/core/types/DibodevQuiz'
import type { DibodevTradeQuizConfig } from '~/core/types/DibodevTradeSoftwareQuiz'
import { LODGING_QUIZ_WORDING_EN } from '~/core/constants/tools/lodgingSoftware/quizWording.en'
import { LODGING_QUIZ_WORDING_ES } from '~/core/constants/tools/lodgingSoftware/quizWording.es'
import { LODGING_QUIZ_WORDING_FR } from '~/core/constants/tools/lodgingSoftware/quizWording.fr'
import { buildTradeSoftwareQuiz } from '~/core/constants/tools/tradeSoftwareQuiz'

/** Each booking platform chosen adds its own link to the result: Airbnb, Booking.com, Gîtes de France or a direct booking engine. */
const LODGING_QUIZ_CONFIG: DibodevTradeQuizConfig = {
  id: 'lodging-software',
  progressTravellerIcon: 'KeyRound',
  leadingFeatureKey: 'calendarSync',
  fallbackFeatureKeys: ['cleaning', 'touristTax', 'invoices'],
  featureRules: [
    { questionId: 'scope', optionId: 'airbnb', entryKey: 'airbnbSync' },
    { questionId: 'scope', optionId: 'booking', entryKey: 'bookingSync' },
    { questionId: 'scope', optionId: 'gitesDeFrance', entryKey: 'gitesDeFranceLink' },
    { questionId: 'scope', optionId: 'direct', entryKey: 'directBooking' },
  ],
  checkRules: [
    { questionId: 'scope', optionId: 'airbnb', entryKey: 'airbnbSync' },
    { questionId: 'scope', optionId: 'booking', entryKey: 'bookingSync' },
    { questionId: 'scope', optionId: 'gitesDeFrance', entryKey: 'gitesDeFranceLink' },
    { questionId: 'scope', optionId: 'direct', entryKey: 'directBooking' },
  ],
}

/** The holiday rental, guest room and small hotel test in each language. */
export const LODGING_SOFTWARE_QUIZZES: Record<SupportedLocale, DibodevQuizDefinition> = {
  fr: buildTradeSoftwareQuiz(LODGING_QUIZ_CONFIG, LODGING_QUIZ_WORDING_FR),
  en: buildTradeSoftwareQuiz(LODGING_QUIZ_CONFIG, LODGING_QUIZ_WORDING_EN),
  es: buildTradeSoftwareQuiz(LODGING_QUIZ_CONFIG, LODGING_QUIZ_WORDING_ES),
}
