import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type {
  DibodevSpreadsheetColumn,
  DibodevSpreadsheetColumnKind,
  DibodevSpreadsheetTable,
} from '~/core/types/DibodevSpreadsheet'
import type {
  DibodevSpreadsheetDemoDefinition,
  DibodevSpreadsheetDemoExport,
  DibodevSpreadsheetDemoFollowUp,
  DibodevSpreadsheetDemoLine,
  DibodevSpreadsheetFollowUp,
  DibodevSpreadsheetFollowUps,
} from '~/core/types/DibodevSpreadsheetApp'
import { CalendarDateUtils } from '~/core/utils/CalendarDateUtils'
import { SpreadsheetTableUtils } from '~/core/utils/SpreadsheetTableUtils'

const DEMO_COLUMN_KINDS: DibodevSpreadsheetColumnKind[] = [
  'text',
  'number',
  'text',
  'text',
  'number',
  'date',
  'text',
  'text',
]
const DEMO_KEY_COLUMN_INDEXES: number[] = [0, 1]
const DEMO_SITE_COLUMN_INDEX: number = 6
const DEMO_PERSON_COLUMN_INDEX: number = 7

/** Builds the examples of the web tool: an invented export, dated from today, and the same rows in the tool. */
export class SpreadsheetDemoUtils {
  /**
   * Builds the export of today, or the one of the next day: orders gone, lines added, a due day put back.
   * @param {DibodevSpreadsheetDemoDefinition} definition - The invented list.
   * @param {SupportedLocale} locale - The language.
   * @param {string} today - The day, as YYYY-MM-DD.
   * @param {boolean} isNextExport - True for the export of the next day.
   * @returns {DibodevSpreadsheetDemoExport} The raw rows and the table of the tool.
   */
  static buildExport(
    definition: DibodevSpreadsheetDemoDefinition,
    locale: SupportedLocale,
    today: string,
    isNextExport: boolean,
  ): DibodevSpreadsheetDemoExport {
    const lines: DibodevSpreadsheetDemoLine[] = isNextExport ? this.applyNextExport(definition) : [...definition.lines]

    return {
      rawHeaders: definition.rawHeaders[locale],
      rawRows: lines.map((line: DibodevSpreadsheetDemoLine): string[] =>
        this.buildRawRow(definition, line, locale, today),
      ),
      table: this.buildTable(definition, lines, locale, today),
    }
  }

  /**
   * Builds the follow-ups already noted when the example opens.
   * @param {DibodevSpreadsheetDemoDefinition} definition - The invented list.
   * @param {SupportedLocale} locale - The language.
   * @param {string} timeLabel - When they were noted, in words.
   * @returns {DibodevSpreadsheetFollowUps} The follow-ups, by row key.
   */
  static buildFollowUps(
    definition: DibodevSpreadsheetDemoDefinition,
    locale: SupportedLocale,
    timeLabel: string,
  ): DibodevSpreadsheetFollowUps {
    return Object.fromEntries(
      definition.followUps.map((followUp: DibodevSpreadsheetDemoFollowUp): [string, DibodevSpreadsheetFollowUp] => [
        SpreadsheetTableUtils.buildKeyedRows(
          [[followUp.orderNumber, followUp.lineNumber]],
          DEMO_KEY_COLUMN_INDEXES,
          [],
        )[0]?.key ?? '',
        {
          status: followUp.status,
          comment: followUp.comments[locale],
          history: [
            {
              authorName: definition.personNames[followUp.personCode] ?? '',
              timeLabel,
              status: followUp.status,
            },
          ],
        },
      ]),
    )
  }

  /**
   * Applies what the export of the next day changes.
   * @param {DibodevSpreadsheetDemoDefinition} definition - The invented list.
   * @returns {DibodevSpreadsheetDemoLine[]} The lines of the next day.
   */
  private static applyNextExport(definition: DibodevSpreadsheetDemoDefinition): DibodevSpreadsheetDemoLine[] {
    return [
      ...definition.lines
        .filter(
          (line: DibodevSpreadsheetDemoLine): boolean => !definition.removedOrderNumbers.includes(line.orderNumber),
        )
        .map(
          (line: DibodevSpreadsheetDemoLine): DibodevSpreadsheetDemoLine => ({
            ...line,
            dueDayOffset: definition.postponedDueDayOffsets[line.orderNumber] ?? line.dueDayOffset,
          }),
        ),
      ...definition.addedLines,
    ]
  }

  /**
   * Writes a line as the export does: a code for the third party, the site and the person, dates in the format of the software.
   * @param {DibodevSpreadsheetDemoDefinition} definition - The invented list.
   * @param {DibodevSpreadsheetDemoLine} line - The line.
   * @param {SupportedLocale} locale - The language.
   * @param {string} today - The day, as YYYY-MM-DD.
   * @returns {string[]} The cells.
   */
  private static buildRawRow(
    definition: DibodevSpreadsheetDemoDefinition,
    line: DibodevSpreadsheetDemoLine,
    locale: SupportedLocale,
    today: string,
  ): string[] {
    return [
      line.orderNumber,
      line.lineNumber,
      line.thirdPartyCode,
      line.thirdPartyName,
      line.itemNames[locale],
      String(line.quantity),
      definition.rawUnits[locale],
      CalendarDateUtils.addDays(today, line.dueDayOffset).split('-').reverse().join(definition.rawDateSeparator),
      line.siteCode,
      line.personCode,
    ]
  }

  /**
   * Writes the same lines for the tool: the codes replaced by the names of the sites and of the people.
   * @param {DibodevSpreadsheetDemoDefinition} definition - The invented list.
   * @param {DibodevSpreadsheetDemoLine[]} lines - The lines.
   * @param {SupportedLocale} locale - The language.
   * @param {string} today - The day, as YYYY-MM-DD.
   * @returns {DibodevSpreadsheetTable} The table.
   */
  private static buildTable(
    definition: DibodevSpreadsheetDemoDefinition,
    lines: DibodevSpreadsheetDemoLine[],
    locale: SupportedLocale,
    today: string,
  ): DibodevSpreadsheetTable {
    const columns: DibodevSpreadsheetColumn[] = definition.columnLabels[locale].map(
      (label: string, index: number): DibodevSpreadsheetColumn => ({
        label,
        kind: DEMO_COLUMN_KINDS[index] ?? 'text',
        filterValues: this.getFilterValues(definition, index),
        hasDotDecimals: true,
      }),
    )

    return {
      columns,
      rows: SpreadsheetTableUtils.buildKeyedRows(
        lines.map((line: DibodevSpreadsheetDemoLine): string[] => [
          line.orderNumber,
          line.lineNumber,
          line.thirdPartyName,
          line.itemNames[locale],
          String(line.quantity),
          CalendarDateUtils.addDays(today, line.dueDayOffset),
          definition.siteNames[line.siteCode] ?? line.siteCode,
          definition.personNames[line.personCode] ?? line.personCode,
        ]),
        DEMO_KEY_COLUMN_INDEXES,
        columns,
      ),
      keyColumnIndexes: DEMO_KEY_COLUMN_INDEXES,
      roles: {
        title: 3,
        subtitle: 2,
        person: DEMO_PERSON_COLUMN_INDEX,
        category: DEMO_SITE_COLUMN_INDEX,
        date: 5,
      },
      isDateDeadline: true,
      isMonthFirst: false,
    }
  }

  /**
   * Lists the values of the two columns used as filters in the example: the site and the person.
   * @param {DibodevSpreadsheetDemoDefinition} definition - The invented list.
   * @param {number} columnIndex - The column.
   * @returns {string[]} Its values, empty for the other columns.
   */
  private static getFilterValues(definition: DibodevSpreadsheetDemoDefinition, columnIndex: number): string[] {
    if (columnIndex === DEMO_SITE_COLUMN_INDEX) {
      return Object.values(definition.siteNames)
    }
    return columnIndex === DEMO_PERSON_COLUMN_INDEX ? Object.values(definition.personNames) : []
  }
}
