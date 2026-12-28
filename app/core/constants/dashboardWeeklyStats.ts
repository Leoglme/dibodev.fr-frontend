import type { DashboardSegmentOption } from '~/core/types/Dashboard'
import type {
  DashboardWeeklyStatChartDefinition,
  DashboardWeeklyStatRange,
  DashboardWeeklyStatTabKey,
  DashboardWeeklyStatVisitSource,
} from '~/core/types/DashboardWeeklyStats'
import {
  DASHBOARD_WEEKLY_AI_NAMED_ANSWER_COUNT,
  DASHBOARD_WEEKLY_CHATGPT_COLOR,
  DASHBOARD_WEEKLY_CHATGPT_NAMED_ANSWER_COUNT,
} from '~/core/constants/dashboardWeeklyPoints'

export const DASHBOARD_WEEKLY_STAT_DEFAULT_TAB: DashboardWeeklyStatTabKey = 'tableau'

export const DASHBOARD_WEEKLY_STAT_TABS: Array<DashboardSegmentOption & { value: DashboardWeeklyStatTabKey }> = [
  { value: 'tableau', label: 'Tableau' },
  { value: 'graphiques', label: 'Graphiques' },
  { value: 'pages', label: 'Pages créées' },
]

/** Number of points drawn by the "recent" range of the evolution charts. */
export const DASHBOARD_WEEKLY_STAT_RECENT_POINT_COUNT: number = 8

export const DASHBOARD_WEEKLY_STAT_DEFAULT_RANGE: DashboardWeeklyStatRange = 'all'

export const DASHBOARD_WEEKLY_STAT_RANGE_OPTIONS: Array<DashboardSegmentOption & { value: DashboardWeeklyStatRange }> =
  [
    { value: 'all', label: 'Depuis le début' },
    { value: 'recent', label: `${DASHBOARD_WEEKLY_STAT_RECENT_POINT_COUNT} derniers points` },
  ]

/** Largest count still drawn dot by dot; above it the same figure is drawn as bars. */
export const DASHBOARD_WEEKLY_STAT_LARGEST_DOT_COUNT: number = 10

/** Colour of a series that gathers "the rest" next to a named one. */
export const DASHBOARD_WEEKLY_STAT_REST_COLOR: string = '#8d8d86'

/** Colours of the goals reached and missed: green against a light grey, a pair a colour-blind reader tells apart (green against red is not). */
export const DASHBOARD_WEEKLY_STAT_REACHED_COLOR: string = '#1f9d63'
export const DASHBOARD_WEEKLY_STAT_MISSED_COLOR: string = '#a3a39b'

/** Evolution charts in display order: a filled line for a volume, bars for a weekly count, dots for a handful of units. */
export const DASHBOARD_WEEKLY_STAT_CHARTS: DashboardWeeklyStatChartDefinition[] = [
  {
    headlineMetric: 'googleImpressions',
    channel: 'google',
    form: 'area',
    series: [{ label: 'Impressions', color: null, metric: 'googleImpressions', subtractedMetric: null }],
    whole: null,
  },
  {
    headlineMetric: 'googleClicks',
    channel: 'google',
    form: 'bars',
    series: [{ label: 'Clics', color: null, metric: 'googleClicks', subtractedMetric: null }],
    whole: null,
  },
  {
    headlineMetric: 'bingImpressions',
    channel: 'bing',
    form: 'area',
    series: [{ label: 'Impressions', color: null, metric: 'bingImpressions', subtractedMetric: null }],
    whole: null,
  },
  {
    headlineMetric: 'bingClicks',
    channel: 'bing',
    form: 'bars',
    series: [{ label: 'Clics', color: null, metric: 'bingClicks', subtractedMetric: null }],
    whole: null,
  },
  {
    headlineMetric: 'chatgptPagesRead',
    channel: 'chatgpt',
    form: 'bars',
    series: [{ label: 'Pages lues', color: null, metric: 'chatgptPagesRead', subtractedMetric: null }],
    whole: null,
  },
  {
    headlineMetric: 'chatgptVisits',
    channel: 'chatgpt',
    form: 'bars',
    series: [{ label: 'Visites', color: null, metric: 'chatgptVisits', subtractedMetric: null }],
    whole: null,
  },
  {
    headlineMetric: 'chatgptNamedAnswers',
    channel: 'chatgpt',
    form: 'bars',
    series: [{ label: 'Réponses', color: null, metric: 'chatgptNamedAnswers', subtractedMetric: null }],
    whole: {
      totalCount: DASHBOARD_WEEKLY_CHATGPT_NAMED_ANSWER_COUNT,
      filledLabel: 'Réponses qui nomment Dibodev',
      emptyLabel: 'Autres réponses',
    },
  },
  {
    headlineMetric: 'chatgptContactRequests',
    channel: 'chatgpt',
    form: 'dots',
    series: [{ label: 'Demandes', color: null, metric: 'chatgptContactRequests', subtractedMetric: null }],
    whole: null,
  },
  {
    headlineMetric: 'copilotCitations',
    channel: 'aiAssistants',
    form: 'bars',
    series: [{ label: 'Citations', color: null, metric: 'copilotCitations', subtractedMetric: null }],
    whole: null,
  },
  {
    headlineMetric: 'aiNamedAnswers',
    channel: 'aiAssistants',
    form: 'bars',
    series: [{ label: 'Réponses', color: null, metric: 'aiNamedAnswers', subtractedMetric: null }],
    whole: {
      totalCount: DASHBOARD_WEEKLY_AI_NAMED_ANSWER_COUNT,
      filledLabel: 'Réponses qui nomment Dibodev',
      emptyLabel: 'Autres réponses',
    },
  },
  {
    headlineMetric: 'aiPagesRead',
    channel: 'aiAssistants',
    form: 'bars',
    series: [{ label: 'Pages lues', color: null, metric: 'aiPagesRead', subtractedMetric: null }],
    whole: null,
  },
  {
    headlineMetric: 'aiVisits',
    channel: 'aiAssistants',
    form: 'stackedBars',
    series: [
      { label: 'ChatGPT', color: DASHBOARD_WEEKLY_CHATGPT_COLOR, metric: 'chatgptVisits', subtractedMetric: null },
      {
        label: 'Autres assistants',
        color: DASHBOARD_WEEKLY_STAT_REST_COLOR,
        metric: 'aiVisits',
        subtractedMetric: 'chatgptVisits',
      },
    ],
    whole: null,
  },
  {
    headlineMetric: 'contactRequests',
    channel: 'site',
    form: 'dots',
    series: [{ label: 'Demandes', color: null, metric: 'contactRequests', subtractedMetric: null }],
    whole: null,
  },
  {
    headlineMetric: 'toolTestsStarted',
    channel: 'site',
    form: 'bars',
    series: [{ label: 'Tests lancés', color: null, metric: 'toolTestsStarted', subtractedMetric: null }],
    whole: null,
  },
  {
    headlineMetric: 'templateDownloads',
    channel: 'site',
    form: 'bars',
    series: [{ label: 'Téléchargements', color: null, metric: 'templateDownloads', subtractedMetric: null }],
    whole: null,
  },
  {
    headlineMetric: 'siteVisits',
    channel: 'site',
    form: 'area',
    series: [{ label: 'Visites', color: null, metric: 'siteVisits', subtractedMetric: null }],
    whole: null,
  },
]

/** Where the visits of a point came from: the three figures added up by the share bar. */
export const DASHBOARD_WEEKLY_STAT_VISIT_SOURCES: DashboardWeeklyStatVisitSource[] = [
  { label: 'Clics Google', metric: 'googleClicks', channel: 'google' },
  { label: 'Clics Bing', metric: 'bingClicks', channel: 'bing' },
  { label: 'Visites venues d’une IA', metric: 'aiVisits', channel: 'aiAssistants' },
]
