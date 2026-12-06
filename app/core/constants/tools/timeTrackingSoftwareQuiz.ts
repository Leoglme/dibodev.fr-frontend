import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevQuizDefinition } from '~/core/types/DibodevQuiz'
import type { DibodevTradeQuizConfig } from '~/core/types/DibodevTradeSoftwareQuiz'
import { TIME_TRACKING_QUIZ_WORDING_EN } from '~/core/constants/tools/timeTrackingSoftware/quizWording.en'
import { TIME_TRACKING_QUIZ_WORDING_ES } from '~/core/constants/tools/timeTrackingSoftware/quizWording.es'
import { TIME_TRACKING_QUIZ_WORDING_FR } from '~/core/constants/tools/timeTrackingSoftware/quizWording.fr'
import { buildTradeSoftwareQuiz } from '~/core/constants/tools/tradeSoftwareQuiz'

/** Fixed hours add the time clock, rotating shifts the rota rules, field work clocking in by phone, part-time work the notice of rota changes. */
const TIME_TRACKING_QUIZ_CONFIG: DibodevTradeQuizConfig = {
  id: 'time-tracking-software',
  progressTravellerIcon: 'Clock',
  leadingFeatureKey: 'payrollPreparation',
  fallbackFeatureKeys: ['hoursCollection', 'weeklyPlanning', 'overtime'],
  featureRules: [
    { questionId: 'scope', optionId: 'fixedHours', entryKey: 'timeClock' },
    { questionId: 'scope', optionId: 'rotatingShifts', entryKey: 'shiftRules' },
    { questionId: 'scope', optionId: 'fieldWork', entryKey: 'mobileClockIn' },
    { questionId: 'scope', optionId: 'partTime', entryKey: 'partTimeNotice' },
  ],
  checkRules: [
    { questionId: 'scope', optionId: 'fixedHours', entryKey: 'timeClock' },
    { questionId: 'scope', optionId: 'rotatingShifts', entryKey: 'shiftRules' },
    { questionId: 'scope', optionId: 'fieldWork', entryKey: 'mobileClockIn' },
    { questionId: 'scope', optionId: 'partTime', entryKey: 'partTimeNotice' },
  ],
}

/** The time tracking and scheduling software test in each language. */
export const TIME_TRACKING_SOFTWARE_QUIZZES: Record<SupportedLocale, DibodevQuizDefinition> = {
  fr: buildTradeSoftwareQuiz(TIME_TRACKING_QUIZ_CONFIG, TIME_TRACKING_QUIZ_WORDING_FR),
  en: buildTradeSoftwareQuiz(TIME_TRACKING_QUIZ_CONFIG, TIME_TRACKING_QUIZ_WORDING_EN),
  es: buildTradeSoftwareQuiz(TIME_TRACKING_QUIZ_CONFIG, TIME_TRACKING_QUIZ_WORDING_ES),
}
