import type { DashboardSelectOption } from '~/core/types/Dashboard'
import type { DashboardSeriesChartPoint, DashboardSeriesChartSeries } from '~/core/types/DashboardSeriesChart'
import type { DashboardShareBarSegment } from '~/core/types/DashboardShareBar'
import type {
  DashboardWeeklyChannelKey,
  DashboardWeeklyMetricKey,
  DashboardWeeklyPoint,
  DashboardWeeklyTarget,
} from '~/core/types/DashboardWeeklyPoint'
import type { DashboardWeeklyChannelDefinition } from '~/core/types/DashboardWeeklyPointsPage'
import type {
  DashboardWeeklyLooseTarget,
  DashboardWeeklyRecapGroup,
  DashboardWeeklyRecapRow,
  DashboardWeeklyStatChart,
  DashboardWeeklyStatChartDefinition,
  DashboardWeeklyStatRange,
  DashboardWeeklyStatSeriesDefinition,
  DashboardWeeklyStatVisitCount,
  DashboardWeeklyStatVisitSource,
  DashboardWeeklyTargetHistory,
} from '~/core/types/DashboardWeeklyStats'
import { DASHBOARD_WEEKLY_CHANNELS, DASHBOARD_WEEKLY_METRICS } from '~/core/constants/dashboardWeeklyPoints'
import {
  DASHBOARD_WEEKLY_STAT_CHARTS,
  DASHBOARD_WEEKLY_STAT_LARGEST_DOT_COUNT,
  DASHBOARD_WEEKLY_STAT_MISSED_COLOR,
  DASHBOARD_WEEKLY_STAT_REACHED_COLOR,
  DASHBOARD_WEEKLY_STAT_RECENT_POINT_COUNT,
  DASHBOARD_WEEKLY_STAT_REST_COLOR,
  DASHBOARD_WEEKLY_STAT_VISIT_SOURCES,
} from '~/core/constants/dashboardWeeklyStats'
import { DashboardFormatUtils } from '~/core/utils/DashboardFormatUtils'
import { WeeklyPointUtils } from '~/core/utils/WeeklyPointUtils'

/** Builds what the statistics page of the weekly points draws: evolution charts, recap table, goals and shares. */
export class WeeklyStatsUtils {
  /**
   * Names the point that follows: the next recorded one, otherwise the next number.
   *
   * @param {DashboardWeeklyPoint[]} sortedPoints - Points from the oldest to the latest.
   * @param {DashboardWeeklyPoint} point - The point.
   * @returns {string} The id of the following point ("S19").
   */
  public static resolveNextPointId(sortedPoints: DashboardWeeklyPoint[], point: DashboardWeeklyPoint): string {
    return sortedPoints[sortedPoints.indexOf(point) + 1]?.id ?? `S${point.number + 1}`
  }

  /**
   * Lists the points for the menu, the latest first.
   *
   * @param {DashboardWeeklyPoint[]} sortedPoints - Points from the oldest to the latest.
   * @returns {DashboardSelectOption[]} One option per point ("S18 · 27 déc.").
   */
  public static buildPointOptions(sortedPoints: DashboardWeeklyPoint[]): DashboardSelectOption[] {
    return [...sortedPoints].reverse().map(
      (point: DashboardWeeklyPoint): DashboardSelectOption => ({
        value: point.id,
        label: `${point.id} · ${WeeklyPointUtils.formatShortDay(point.date)}`,
      }),
    )
  }

  /**
   * Builds the evolution charts; a figure never measured over the range gets no chart.
   *
   * @param {DashboardWeeklyPoint[]} sortedPoints - Points from the oldest to the latest.
   * @param {DashboardWeeklyPoint} selectedPoint - The point whose value and goal head each chart.
   * @param {DashboardWeeklyStatRange} range - Every point, or the latest ones.
   * @returns {DashboardWeeklyStatChart[]} The charts in display order.
   */
  public static buildCharts(
    sortedPoints: DashboardWeeklyPoint[],
    selectedPoint: DashboardWeeklyPoint,
    range: DashboardWeeklyStatRange,
  ): DashboardWeeklyStatChart[] {
    const visiblePoints: DashboardWeeklyPoint[] =
      range === 'recent' ? sortedPoints.slice(-DASHBOARD_WEEKLY_STAT_RECENT_POINT_COUNT) : sortedPoints
    const previousPoint: DashboardWeeklyPoint | null = sortedPoints[sortedPoints.indexOf(selectedPoint) - 1] ?? null
    const nextPointId: string = WeeklyStatsUtils.resolveNextPointId(sortedPoints, selectedPoint)

    return DASHBOARD_WEEKLY_STAT_CHARTS.flatMap(
      (definition: DashboardWeeklyStatChartDefinition): DashboardWeeklyStatChart[] => {
        const everyPoint: DashboardSeriesChartPoint[] = visiblePoints.map(
          (point: DashboardWeeklyPoint): DashboardSeriesChartPoint => ({
            id: point.id,
            caption: WeeklyPointUtils.formatWeekRange(point.weekStart, point.weekEnd),
            values: definition.series.map((series: DashboardWeeklyStatSeriesDefinition): number | null =>
              WeeklyStatsUtils.readSeriesValue(point, series),
            ),
          }),
        )
        const firstMeasuredIndex: number = everyPoint.findIndex((point: DashboardSeriesChartPoint): boolean =>
          point.values.some((value: number | null): boolean => value !== null),
        )

        if (firstMeasuredIndex < 0) {
          return []
        }
        const points: DashboardSeriesChartPoint[] = everyPoint.slice(firstMeasuredIndex)
        const metricKey: DashboardWeeklyMetricKey = definition.headlineMetric
        const title: string = DASHBOARD_WEEKLY_METRICS[metricKey].label
        const color: string = WeeklyStatsUtils.resolveChannelColor(definition.channel)
        const value: number | null = WeeklyStatsUtils.readValue(selectedPoint, metricKey)
        const previousValue: number | null = previousPoint ? WeeklyStatsUtils.readValue(previousPoint, metricKey) : null
        const goal: number | null = WeeklyStatsUtils.findGoal(selectedPoint.nextTargets, metricKey)
        const valueLabel: string =
          value === null ? WeeklyPointUtils.MISSING_VALUE_LABEL : WeeklyPointUtils.formatMetricValue(metricKey, value)
        const hasTooManyUnitsForDots: boolean =
          definition.form === 'dots' &&
          Math.max(goal ?? 0, ...points.map((point: DashboardSeriesChartPoint): number => point.values[0] ?? 0)) >
            DASHBOARD_WEEKLY_STAT_LARGEST_DOT_COUNT

        return [
          {
            key: metricKey,
            channelKey: definition.channel,
            title,
            hint: DASHBOARD_WEEKLY_METRICS[metricKey].hint,
            color,
            valueLabel,
            delta: WeeklyPointUtils.buildEvolution(metricKey, value, previousValue),
            comparisonLabel:
              previousPoint && previousValue !== null
                ? `contre ${WeeklyPointUtils.formatMetricValue(metricKey, previousValue)} au point ${previousPoint.id}`
                : `point ${selectedPoint.id}`,
            targetLabel:
              goal === null ? null : `Objectif ${nextPointId} : ${WeeklyPointUtils.formatMetricValue(metricKey, goal)}`,
            form: hasTooManyUnitsForDots ? 'bars' : definition.form,
            series: definition.series.map(
              (series: DashboardWeeklyStatSeriesDefinition): DashboardSeriesChartSeries => ({
                label: series.label,
                color: series.color ?? color,
              }),
            ),
            points,
            highlightedPointId: points.some(
              (point: DashboardSeriesChartPoint): boolean => point.id === selectedPoint.id,
            )
              ? selectedPoint.id
              : null,
            target:
              goal === null
                ? null
                : { value: goal, label: `Objectif ${nextPointId} · ${DashboardFormatUtils.formatNumber(goal)}` },
            whole:
              definition.whole === null || value === null
                ? null
                : {
                    ...definition.whole,
                    filledCount: value,
                    goalCount: goal,
                    description: `${title} au point ${selectedPoint.id} : ${valueLabel}.`,
                  },
            description: `${title}, du point ${points[0]!.id} au point ${points[points.length - 1]!.id} : ${valueLabel} au point ${selectedPoint.id}.`,
          },
        ]
      },
    )
  }

  /**
   * Builds the recap table of a point, channel by channel: value, evolution, goal it had and goal it sets.
   *
   * @param {DashboardWeeklyPoint[]} sortedPoints - Points from the oldest to the latest.
   * @param {DashboardWeeklyPoint} selectedPoint - The point read.
   * @returns {DashboardWeeklyRecapGroup[]} The channels that have at least one figure or one goal.
   */
  public static buildRecapGroups(
    sortedPoints: DashboardWeeklyPoint[],
    selectedPoint: DashboardWeeklyPoint,
  ): DashboardWeeklyRecapGroup[] {
    const previousPoint: DashboardWeeklyPoint | null = sortedPoints[sortedPoints.indexOf(selectedPoint) - 1] ?? null

    return DASHBOARD_WEEKLY_CHANNELS.flatMap(
      (channel: DashboardWeeklyChannelDefinition): DashboardWeeklyRecapGroup[] => {
        const rows: DashboardWeeklyRecapRow[] = channel.metrics.flatMap(
          (metricKey: DashboardWeeklyMetricKey): DashboardWeeklyRecapRow[] => {
            const value: number | null = WeeklyStatsUtils.readValue(selectedPoint, metricKey)
            const previousValue: number | null = previousPoint
              ? WeeklyStatsUtils.readValue(previousPoint, metricKey)
              : null
            const pointGoal: number | null = previousPoint
              ? WeeklyStatsUtils.findGoal(previousPoint.nextTargets, metricKey)
              : null
            const nextGoal: number | null = WeeklyStatsUtils.findGoal(selectedPoint.nextTargets, metricKey)

            if (value === null && nextGoal === null) {
              return []
            }
            return [
              {
                metricKey,
                label: DASHBOARD_WEEKLY_METRICS[metricKey].channelLabel,
                hint: DASHBOARD_WEEKLY_METRICS[metricKey].hint,
                valueLabel:
                  value === null
                    ? WeeklyPointUtils.MISSING_VALUE_LABEL
                    : WeeklyPointUtils.formatMetricValue(metricKey, value),
                delta: WeeklyPointUtils.buildEvolution(metricKey, value, previousValue),
                pointTarget:
                  value === null || pointGoal === null
                    ? null
                    : { goalLabel: DashboardFormatUtils.formatNumber(pointGoal), isReached: value >= pointGoal },
                nextTarget:
                  nextGoal === null
                    ? null
                    : {
                        goalLabel: DashboardFormatUtils.formatNumber(nextGoal),
                        percent: value === null || nextGoal <= 0 ? null : Math.round((value / nextGoal) * 100),
                      },
              },
            ]
          },
        )

        return rows.length > 0 ? [{ channelKey: channel.key, label: channel.label, rows }] : []
      },
    )
  }

  /**
   * Lists the goals of the next point that follow no figure of the table.
   *
   * @param {DashboardWeeklyPoint} selectedPoint - The point that set the goals.
   * @returns {DashboardWeeklyLooseTarget[]} Their labels and numbers.
   */
  public static buildLooseTargets(selectedPoint: DashboardWeeklyPoint): DashboardWeeklyLooseTarget[] {
    return selectedPoint.nextTargets
      .filter((target: DashboardWeeklyTarget): boolean => !target.metric)
      .map(
        (target: DashboardWeeklyTarget): DashboardWeeklyLooseTarget => ({
          label: target.label,
          goalLabel: DashboardFormatUtils.formatNumber(target.goal),
        }),
      )
  }

  /**
   * Counts, for each point, the goals of the point before that it reached and missed.
   *
   * @param {DashboardWeeklyPoint[]} sortedPoints - Points from the oldest to the latest.
   * @returns {DashboardWeeklyTargetHistory} Two stacked series; points that had no measurable goal are left out.
   */
  public static buildTargetHistory(sortedPoints: DashboardWeeklyPoint[]): DashboardWeeklyTargetHistory {
    const points: DashboardSeriesChartPoint[] = sortedPoints.flatMap(
      (point: DashboardWeeklyPoint, index: number): DashboardSeriesChartPoint[] => {
        const outcomes: boolean[] = (sortedPoints[index - 1]?.nextTargets ?? []).flatMap(
          (target: DashboardWeeklyTarget): boolean[] => {
            const value: number | null = target.metric ? WeeklyStatsUtils.readValue(point, target.metric) : null

            return value === null ? [] : [value >= target.goal]
          },
        )
        const reachedCount: number = outcomes.filter((isReached: boolean): boolean => isReached).length

        return outcomes.length === 0
          ? []
          : [
              {
                id: point.id,
                caption: WeeklyPointUtils.formatWeekRange(point.weekStart, point.weekEnd),
                values: [reachedCount, outcomes.length - reachedCount],
              },
            ]
      },
    )

    return {
      series: [
        { label: 'Atteints', color: DASHBOARD_WEEKLY_STAT_REACHED_COLOR },
        { label: 'Manqués', color: DASHBOARD_WEEKLY_STAT_MISSED_COLOR },
      ],
      points,
      description: 'Objectifs atteints et manqués à chaque point, parmi ceux fixés au point précédent.',
    }
  }

  /**
   * Splits the visits of a point by where they came from: Google, Bing, an AI assistant.
   *
   * @param {DashboardWeeklyPoint} selectedPoint - The point read.
   * @returns {DashboardShareBarSegment[]} The measured sources with their share; empty when nothing was measured.
   */
  public static buildVisitShare(selectedPoint: DashboardWeeklyPoint): DashboardShareBarSegment[] {
    const visitCounts: DashboardWeeklyStatVisitCount[] = DASHBOARD_WEEKLY_STAT_VISIT_SOURCES.flatMap(
      (source: DashboardWeeklyStatVisitSource): DashboardWeeklyStatVisitCount[] => {
        const value: number | null = WeeklyStatsUtils.readValue(selectedPoint, source.metric)

        return value === null || value <= 0
          ? []
          : [
              {
                label: source.label,
                channelKey: source.channel,
                color: WeeklyStatsUtils.resolveChannelColor(source.channel),
                value,
              },
            ]
      },
    )
    const total: number = visitCounts.reduce(
      (sum: number, visitCount: DashboardWeeklyStatVisitCount): number => sum + visitCount.value,
      0,
    )

    return visitCounts.map(
      (visitCount: DashboardWeeklyStatVisitCount): DashboardShareBarSegment => ({
        label: visitCount.label,
        channelKey: visitCount.channelKey,
        color: visitCount.color,
        valueLabel: DashboardFormatUtils.formatNumber(visitCount.value),
        percent: Math.round((visitCount.value / total) * 100),
      }),
    )
  }

  /**
   * Reads one figure of a point.
   *
   * @param {DashboardWeeklyPoint} point - The point.
   * @param {DashboardWeeklyMetricKey} metricKey - The figure.
   * @returns {number | null} Its value, null when it was not measured at that point.
   */
  private static readValue(point: DashboardWeeklyPoint, metricKey: DashboardWeeklyMetricKey): number | null {
    return point.metrics[metricKey]?.value ?? null
  }

  /**
   * Reads the value of a chart series, taking away the subtracted figure when the series is a remainder.
   *
   * @param {DashboardWeeklyPoint} point - The point.
   * @param {DashboardWeeklyStatSeriesDefinition} series - The series.
   * @returns {number | null} Its value, null when a figure it needs was not measured.
   */
  private static readSeriesValue(
    point: DashboardWeeklyPoint,
    series: DashboardWeeklyStatSeriesDefinition,
  ): number | null {
    const value: number | null = WeeklyStatsUtils.readValue(point, series.metric)

    if (value === null || series.subtractedMetric === null) {
      return value
    }
    const subtractedValue: number | null = WeeklyStatsUtils.readValue(point, series.subtractedMetric)

    return subtractedValue === null ? null : Math.max(0, value - subtractedValue)
  }

  /**
   * Finds the goal set for one figure.
   *
   * @param {DashboardWeeklyTarget[]} targets - Goals set at a point.
   * @param {DashboardWeeklyMetricKey} metricKey - The figure.
   * @returns {number | null} The goal, null when the point set none for that figure.
   */
  private static findGoal(targets: DashboardWeeklyTarget[], metricKey: DashboardWeeklyMetricKey): number | null {
    return targets.find((target: DashboardWeeklyTarget): boolean => target.metric === metricKey)?.goal ?? null
  }

  /**
   * Reads the colour of a channel.
   *
   * @param {DashboardWeeklyChannelKey} channelKey - The channel.
   * @returns {string} Its colour, the neutral one when the channel is unknown.
   */
  private static resolveChannelColor(channelKey: DashboardWeeklyChannelKey): string {
    return (
      DASHBOARD_WEEKLY_CHANNELS.find((channel: DashboardWeeklyChannelDefinition): boolean => channel.key === channelKey)
        ?.color ?? DASHBOARD_WEEKLY_STAT_REST_COLOR
    )
  }
}
