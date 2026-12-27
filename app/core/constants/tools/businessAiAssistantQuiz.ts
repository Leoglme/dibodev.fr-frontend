import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevQuizDefinition } from '~/core/types/DibodevQuiz'
import type { DibodevTradeAnswerRule, DibodevTradeQuizConfig } from '~/core/types/DibodevTradeSoftwareQuiz'
import { BUSINESS_AI_ASSISTANT_QUIZ_WORDING_EN } from '~/core/constants/tools/businessAiAssistant/quizWording.en'
import { BUSINESS_AI_ASSISTANT_QUIZ_WORDING_ES } from '~/core/constants/tools/businessAiAssistant/quizWording.es'
import { BUSINESS_AI_ASSISTANT_QUIZ_WORDING_FR } from '~/core/constants/tools/businessAiAssistant/quizWording.fr'
import { buildTradeSoftwareQuiz } from '~/core/constants/tools/tradeSoftwareQuiz'

/** Data that must stay in Europe brings the same entry to the advice of a subscription and to the plan of a custom tool. */
const EUROPEAN_HOSTING_RULE: DibodevTradeAnswerRule = {
  questionId: 'data',
  optionId: 'europe',
  entryKey: 'europeanHosting',
}

/** The office suite decides which assistant to look at first, so its rules come before the data ones; the `sites` question of the shared engine counts the software to connect. */
const BUSINESS_AI_ASSISTANT_QUIZ_CONFIG: DibodevTradeQuizConfig = {
  id: 'business-ai-assistant',
  progressTravellerIcon: 'MessageCircle',
  leadingFeatureKey: 'softwareLink',
  fallbackFeatureKeys: ['humanApproval', 'documentSearch', 'repetitiveTask'],
  featureRules: [EUROPEAN_HOSTING_RULE],
  checkRules: [
    { questionId: 'scope', optionId: 'microsoft', entryKey: 'copilotFirst' },
    { questionId: 'scope', optionId: 'google', entryKey: 'geminiFirst' },
    { questionId: 'scope', optionId: 'other', entryKey: 'standaloneFirst' },
    { questionId: 'data', optionId: 'customers', entryKey: 'customerData' },
    { questionId: 'data', optionId: 'sensitive', entryKey: 'sensitiveData' },
    EUROPEAN_HOSTING_RULE,
  ],
}

/** The "which AI for my business" test in each language. */
export const BUSINESS_AI_ASSISTANT_QUIZZES: Record<SupportedLocale, DibodevQuizDefinition> = {
  fr: buildTradeSoftwareQuiz(BUSINESS_AI_ASSISTANT_QUIZ_CONFIG, BUSINESS_AI_ASSISTANT_QUIZ_WORDING_FR),
  en: buildTradeSoftwareQuiz(BUSINESS_AI_ASSISTANT_QUIZ_CONFIG, BUSINESS_AI_ASSISTANT_QUIZ_WORDING_EN),
  es: buildTradeSoftwareQuiz(BUSINESS_AI_ASSISTANT_QUIZ_CONFIG, BUSINESS_AI_ASSISTANT_QUIZ_WORDING_ES),
}
