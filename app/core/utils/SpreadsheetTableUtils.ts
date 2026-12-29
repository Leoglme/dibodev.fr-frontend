import type {
  DibodevSpreadsheetColumn,
  DibodevSpreadsheetColumnKind,
  DibodevSpreadsheetColumnRole,
  DibodevSpreadsheetColumnRoles,
  DibodevSpreadsheetRowStatus,
  DibodevSpreadsheetTable,
  DibodevSpreadsheetTableChanges,
  DibodevSpreadsheetTableOptions,
  DibodevSpreadsheetTableRow,
} from '~/core/types/DibodevSpreadsheet'
import { QuizTextUtils } from '~/core/utils/QuizTextUtils'
import { SpreadsheetCellUtils } from '~/core/utils/SpreadsheetCellUtils'

/** The columns and the rows of a sheet, before the tool chooses a key and the part of each column. */
type SpreadsheetSheetContent = {
  columns: DibodevSpreadsheetColumn[]
  rows: string[][]
  isMonthFirst: boolean
}

type SpreadsheetCellsDescription = {
  kind: DibodevSpreadsheetColumnKind
  filterValues: string[]
}

/** The header is looked for in the first rows: exports often start with a title, a date and an empty line. */
const HEADER_SEARCH_ROW_COUNT: number = 15
const HEADER_MINIMUM_FILL_RATIO: number = 0.6
const HEADER_MINIMUM_TEXT_RATIO: number = 0.7
/** Share of the filled cells that must be numbers for the whole column to count as such; a date column often holds a few words (« à définir »). */
const NUMBER_COLUMN_MINIMUM_RATIO: number = 0.8
const DATE_COLUMN_MINIMUM_RATIO: number = 0.6
/** Share of the rows whose key must be complete, and share of the columns two versions of a list have in common. */
const KEY_MINIMUM_FILL_RATIO: number = 0.8
const SHARED_COLUMN_MINIMUM_RATIO: number = 0.5
const MAXIMUM_FILTER_VALUE_COUNT: number = 60
/** A filter chosen without a word in its header needs few values, each used several times. */
const MAXIMUM_GUESSED_CATEGORY_VALUE_COUNT: number = 12
const MINIMUM_ROW_COUNT_PER_GUESSED_CATEGORY: number = 3
const KEY_SEPARATOR: string = ' / '
const LETTER_COUNT: number = 26
const YEAR_REGEX: RegExp = /^(?:19|20)\d{2}$/
/** The lines of dashes that frame a list saved as text by an ERP. */
const RULE_LINE_REGEX: RegExp = /^[-=_]{3,}$/
/** « Total », « Sous-total Durand », « Grand total », « Totaux ». */
const TOTAL_LABEL_REGEX: RegExp = /^(?:(?:sous|sub|grand)[ -]?)?tota(?:l|ux|les)\b/

/** Words that give a column its part, without accents, in French, English and Spanish, with the abbreviations of the ERPs; most telling first. */
const ROLE_HEADER_WORDS: Record<DibodevSpreadsheetColumnRole, string[]> = {
  title:
    'designation libelle description intitule objet article produit prestation tache chantier projet short item product task project title subject texto descripcion articulo producto tarea proyecto asunto'.split(
      ' ',
    ),
  subtitle:
    'client fournisseur tiers societe raison customer supplier vendor account company cliente proveedor empresa nom name nombre'.split(
      ' ',
    ),
  person:
    'acheteur commercial responsable technicien vendeur representant chauffeur livreur preparateur gestionnaire collaborateur salarie assigne affecte suivi pilote operateur buyer owner assignee assigned salesperson technician driver manager responsible comprador vendedor tecnico comercial asignado conductor encargado'.split(
      ' ',
    ),
  category:
    'statut etat type categorie famille site agence depot magasin service secteur region priorite status state category family branch warehouse department area priority estado tipo categoria familia sede almacen departamento zona prioridad'.split(
      ' ',
    ),
  date: 'echeance limite livraison livr liv prevue prevu relance due deadline delivery deliv planned expected vencimiento entrega prevista limite'.split(
    ' ',
  ),
}
/** Words of a column that holds a reference. */
const REFERENCE_HEADER_WORDS: string[] =
  'n no num numero number ref reference id identifiant code commande cde cmd order pedido facture invoice factura doc document piece dossier ticket bon bl devis quote matricule matricula immatriculation plaque plate serie serial siret siren telephone tel phone mobile portable telefono email mail courriel correo'.split(
    ' ',
  )
/** Words of the columns that number the lines of an order. */
const LINE_NUMBER_HEADER_WORDS: string[] = 'ligne line linea poste position pos item rang'.split(' ')
/** Words of a header that names nothing else than a number: « N° », « N° de ligne ». */
const BARE_NUMBER_HEADER_WORDS: string[] = [...'n no num numero number de'.split(' '), ...LINE_NUMBER_HEADER_WORDS]
/** Words of the references the list can hold twice: a line number, a customer, an item, a phone number. */
const SHARED_REFERENCE_HEADER_WORDS: string[] = [
  ...LINE_NUMBER_HEADER_WORDS,
  ...'client fournisseur tiers article produit vendeur acheteur customer supplier vendor account product cliente proveedor articulo producto siret siren telephone tel phone mobile portable telefono email mail courriel correo'.split(
    ' ',
  ),
]
/** Words of the columns that never identify a row: an amount, a quantity or a comment changes from one day to the next, a postcode is shared. */
const CHANGING_HEADER_WORDS: string[] =
  'statut etat status state estado commentaire remarque observation note comment remark comentario observacion nota avancement progress'.split(
    ' ',
  )
const MEASURE_HEADER_WORDS: string[] =
  'qte quantite qty quantity cantidad montant amount importe total prix price precio cout cost coste reste solde balance saldo taux rate postal postale postcode postcodes zip cp'.split(
    ' ',
  )

const STATUS_HEADER_WORDS: string[] = 'statut etat avancement status state progress estado'.split(' ')
/** What a status cell holds, alone and without accents, once the row is over; « Livré » as a title also announces a column to tick. */
const DONE_STATUS_TEXTS: string[] =
  'termine terminee fini finie fait faite traite traitee solde soldee livre livree paye payee regle reglee clos close cloture cloturee ferme fermee resolu resolue annule annulee done completed complete finished processed settled delivered paid closed resolved cancelled canceled terminado terminada finalizado finalizada hecho hecha completado completada entregado entregada pagado pagada cerrado cerrada resuelto resuelta anulado anulada cancelado cancelada'.split(
    ' ',
  )
const IN_PROGRESS_STATUS_TEXTS: string[] = ['en cours', 'in progress', 'en curso']
const TICK_TEXTS: string[] = 'x oui ok vrai true yes si ✓ ✔'.split(' ')

/** Turns the rows of a sheet into a table a web tool can work with: header, column kinds, key and part of each column. */
export class SpreadsheetTableUtils {
  /**
   * Finds the table of a sheet, its key and the part of each column.
   * @param {string[][]} rows - The rows read in the file.
   * @param {DibodevSpreadsheetTableOptions} options - How the file writes its numbers and its dates.
   * @returns {DibodevSpreadsheetTable | null} The table, or null when the sheet holds no row under a header.
   */
  static build(rows: string[][], options: DibodevSpreadsheetTableOptions): DibodevSpreadsheetTable | null {
    const content: SpreadsheetSheetContent | null = this.readSheet(rows, options)

    if (!content) {
      return null
    }
    const { columns, isMonthFirst } = content
    const keyColumnIndexes: number[] = this.findKeyColumnIndexes(columns, content.rows)
    const roles: DibodevSpreadsheetColumnRoles = this.guessRoles(columns, content.rows, keyColumnIndexes)

    return {
      columns,
      rows: this.buildKeyedRows(content.rows, keyColumnIndexes, columns),
      keyColumnIndexes,
      roles,
      isDateDeadline:
        roles.date !== null &&
        this.findHeaderWordIndex(columns[roles.date]?.label ?? '', ROLE_HEADER_WORDS.date) !== null,
      isMonthFirst,
    }
  }

  /**
   * Reads the next version of a list: same key, same parts, even when a column was added, emptied or moved.
   * @param {DibodevSpreadsheetTable} previousTable - The table shown until now.
   * @param {string[][]} rows - The rows of the new file.
   * @param {DibodevSpreadsheetTableOptions} options - How the new file writes its numbers and its dates.
   * @returns {DibodevSpreadsheetTable | null} The table, or null when the file is another list.
   */
  static buildNextVersion(
    previousTable: DibodevSpreadsheetTable,
    rows: string[][],
    options: DibodevSpreadsheetTableOptions,
  ): DibodevSpreadsheetTable | null {
    const content: SpreadsheetSheetContent | null = this.readSheet(rows, {
      ...options,
      isMonthFirstByDefault: previousTable.isMonthFirst,
    })

    if (!content) {
      return null
    }
    const { columns, isMonthFirst } = content
    const labels: string[] = columns.map((column: DibodevSpreadsheetColumn): string => column.label)
    const previousLabels: string[] = previousTable.columns.map(
      (column: DibodevSpreadsheetColumn): string => column.label,
    )
    const hasSameLabels: boolean = labels.join('\n') === previousLabels.join('\n')
    const sharedLabelCount: number = previousLabels.filter((label: string): boolean => labels.includes(label)).length
    const toNewIndex: (previousIndex: number | null) => number | null = (
      previousIndex: number | null,
    ): number | null => {
      const newIndex: number = hasSameLabels
        ? (previousIndex ?? -1)
        : labels.indexOf(previousLabels[previousIndex ?? -1] ?? '')

      return newIndex === -1 ? null : newIndex
    }
    const keyColumnIndexes: number[] = previousTable.keyColumnIndexes
      .map(toNewIndex)
      .filter((index: number | null): index is number => index !== null)

    if (
      keyColumnIndexes.length < previousTable.keyColumnIndexes.length ||
      sharedLabelCount < Math.max(labels.length, previousLabels.length) * SHARED_COLUMN_MINIMUM_RATIO
    ) {
      return null
    }
    const { roles: previousRoles } = previousTable
    const date: number | null = toNewIndex(previousRoles.date)
    const table: DibodevSpreadsheetTable = {
      columns,
      rows: this.buildKeyedRows(content.rows, keyColumnIndexes, columns),
      keyColumnIndexes,
      roles: {
        title: toNewIndex(previousRoles.title) ?? this.guessRoles(columns, content.rows, keyColumnIndexes).title,
        subtitle: toNewIndex(previousRoles.subtitle),
        person: toNewIndex(previousRoles.person),
        category: toNewIndex(previousRoles.category),
        date,
      },
      isDateDeadline: date !== null && previousTable.isDateDeadline,
      isMonthFirst,
    }
    return hasSameLabels || this.compare(previousTable, table).keptCount > 0 ? table : null
  }

  /**
   * Compares two exports of the same list, by the key of their rows.
   * @param {DibodevSpreadsheetTable} previousTable - The export shown until now.
   * @param {DibodevSpreadsheetTable} nextTable - The export that replaces it.
   * @returns {DibodevSpreadsheetTableChanges} The rows added, and the counts of rows gone and kept.
   */
  static compare(
    previousTable: DibodevSpreadsheetTable,
    nextTable: DibodevSpreadsheetTable,
  ): DibodevSpreadsheetTableChanges {
    const previousKeys: Set<string> = new Set(
      previousTable.rows.map((row: DibodevSpreadsheetTableRow): string => row.key),
    )
    const addedKeys: string[] = nextTable.rows
      .map((row: DibodevSpreadsheetTableRow): string => row.key)
      .filter((key: string): boolean => !previousKeys.has(key))
    const keptCount: number = nextTable.rows.length - addedKeys.length

    return { addedKeys, keptCount, removedCount: previousTable.rows.length - keptCount }
  }

  /**
   * Gives each row its status in the file and its key: the cells of the key columns, or the whole row when one of them is empty; a repeated key gets a number.
   * @param {string[][]} rows - The cells of each row.
   * @param {number[]} keyColumnIndexes - The columns that identify a row, empty when none does.
   * @param {DibodevSpreadsheetColumn[]} columns - The columns.
   * @returns {DibodevSpreadsheetTableRow[]} The rows.
   */
  static buildKeyedRows(
    rows: string[][],
    keyColumnIndexes: number[],
    columns: DibodevSpreadsheetColumn[],
  ): DibodevSpreadsheetTableRow[] {
    const readStatus: (cells: string[]) => DibodevSpreadsheetRowStatus = this.createStatusReader(columns)
    const occurrenceByKey: Map<string, number> = new Map()

    return rows.map((cells: string[]): DibodevSpreadsheetTableRow => {
      const key: string = this.joinKey(cells, keyColumnIndexes) ?? cells.join(KEY_SEPARATOR)
      const occurrence: number = (occurrenceByKey.get(key) ?? 0) + 1

      occurrenceByKey.set(key, occurrence)
      return { key: occurrence === 1 ? key : `${key} (${occurrence})`, cells, statusInFile: readStatus(cells) }
    })
  }

  /**
   * Lowercases a text and removes its accents, to compare headers and searches.
   * @param {string} text - The text.
   * @returns {string} The plain text.
   */
  static toPlainText(text: string): string {
    return text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
  }

  /**
   * Writes the letters of a column, as Excel shows them (0 is A, 27 is AB).
   * @param {number} index - Its position.
   * @returns {string} The letters.
   */
  static buildColumnLetters(index: number): string {
    const lastLetter: string = String.fromCharCode(65 + (index % LETTER_COUNT))

    return index < LETTER_COUNT
      ? lastLetter
      : `${this.buildColumnLetters(Math.floor(index / LETTER_COUNT) - 1)}${lastLetter}`
  }

  /**
   * Reads the columns and the rows of a sheet: header found, empty columns, printed frames and lines of totals left out, dates in ISO format.
   * @param {string[][]} rows - The rows of the sheet.
   * @param {DibodevSpreadsheetTableOptions} options - How the file writes its numbers and its dates.
   * @returns {SpreadsheetSheetContent | null} The content, or null when the sheet holds no row under a header.
   */
  private static readSheet(rows: string[][], options: DibodevSpreadsheetTableOptions): SpreadsheetSheetContent | null {
    const headerRowIndex: number = this.findHeaderRowIndex(rows)
    const headerCells: string[] = rows[headerRowIndex] ?? []
    const bodyRows: string[][] = rows
      .slice(headerRowIndex + 1)
      .map((row: string[]): string[] => row.map((cell: string): string => cell.trim()))
      .filter((row: string[]): boolean => !this.isPrintedFrame(row, headerCells) && !this.isTotalRow(row, headerCells))
    const columnCount: number = Math.max(0, ...rows.map((row: string[]): number => row.length))
    const filledColumnIndexes: number[] = Array.from(
      { length: columnCount },
      (_: unknown, index: number): number => index,
    ).filter((index: number): boolean => bodyRows.some((row: string[]): boolean => (row[index] ?? '') !== ''))

    if (filledColumnIndexes.length === 0) {
      return null
    }
    const rawCellsByColumn: string[][] = filledColumnIndexes.map((index: number): string[] =>
      bodyRows.map((row: string[]): string => row[index] ?? ''),
    )
    const isMonthFirst: boolean =
      SpreadsheetCellUtils.findDateOrder(
        rawCellsByColumn
          .filter(
            (cells: string[]): boolean =>
              this.toIsoDates(cells, false) !== null || this.toIsoDates(cells, true) !== null,
          )
          .flat(),
      ) ?? options.isMonthFirstByDefault
    const cellsByColumn: string[][] = rawCellsByColumn.map(
      (cells: string[]): string[] => this.toIsoDates(cells, isMonthFirst) ?? cells,
    )

    return {
      columns: filledColumnIndexes.map(
        (sourceIndex: number, position: number): DibodevSpreadsheetColumn => ({
          label:
            (headerCells[sourceIndex] ?? '').replace(/\s+/g, ' ').trim() ||
            QuizTextUtils.fillTemplate(options.unnamedColumnTemplate, { letter: this.buildColumnLetters(sourceIndex) }),
          ...this.describeCells(cellsByColumn[position] ?? []),
          hasDotDecimals: options.hasDotDecimals,
        }),
      ),
      rows: bodyRows.map((_: string[], rowIndex: number): string[] =>
        cellsByColumn.map((cells: string[]): string => cells[rowIndex] ?? ''),
      ),
      isMonthFirst,
    }
  }

  /**
   * Finds the header among the first rows: the first one nearly as wide as the table, and made of texts.
   * @param {string[][]} rows - The rows of the sheet.
   * @returns {number} Its position, or -1 when the sheet starts with its data.
   */
  private static findHeaderRowIndex(rows: string[][]): number {
    const widestCount: number = Math.max(0, ...rows.map((row: string[]): number => this.getFilledCells(row).length))
    const headerRowIndex: number = rows
      .slice(0, HEADER_SEARCH_ROW_COUNT)
      .findIndex(
        (row: string[]): boolean =>
          this.isMadeOfTitles(row) &&
          this.getFilledCells(row).length >= Math.max(1, widestCount * HEADER_MINIMUM_FILL_RATIO),
      )

    return headerRowIndex !== -1 && this.isSecondTitleRow(rows[headerRowIndex] ?? [], rows[headerRowIndex + 1] ?? [])
      ? headerRowIndex + 1
      : headerRowIndex
  }

  /**
   * Whether the cells of a row read as titles of columns: texts for the most part, or different years.
   * @param {string[]} row - The row.
   * @returns {boolean} True for titles.
   */
  private static isMadeOfTitles(row: string[]): boolean {
    const labels: string[] = this.getFilledCells(row)
    const years: string[] = labels.filter((label: string): boolean => YEAR_REGEX.test(label))
    const areYearsTitles: boolean = years.length > 1 && new Set(years).size === years.length
    const titleCount: number = labels.filter((label: string): boolean =>
      YEAR_REGEX.test(label)
        ? areYearsTitles
        : !SpreadsheetCellUtils.isNumber(label) && SpreadsheetCellUtils.parseDate(label, false) === null,
    ).length

    return labels.length > 0 && titleCount >= labels.length * HEADER_MINIMUM_TEXT_RATIO
  }

  /**
   * Whether a row completes the titles above it: « Commandée, Livrée, Reste » under « Quantités », beside titles merged over the two rows.
   * @param {string[]} titleRow - The first row of titles.
   * @param {string[]} nextRow - The row under it.
   * @returns {boolean} True when the second row is the one to read.
   */
  private static isSecondTitleRow(titleRow: string[], nextRow: string[]): boolean {
    return (
      this.getFilledCells(nextRow).length > this.getFilledCells(titleRow).length &&
      this.isMadeOfTitles(nextRow) &&
      titleRow.some((title: string, index: number): boolean => title.trim() !== '' && title === nextRow[index])
    )
  }

  /**
   * Lists the cells of a row that hold something.
   * @param {string[]} row - The row.
   * @returns {string[]} The texts.
   */
  private static getFilledCells(row: string[]): string[] {
    return row.map((cell: string): string => cell.trim()).filter((cell: string): boolean => cell !== '')
  }

  /**
   * Whether a row only frames a printed list: a line of dashes, or the header repeated on each page.
   * @param {string[]} row - The row.
   * @param {string[]} headerCells - The header, empty when the sheet has none.
   * @returns {boolean} True for a row to leave out.
   */
  private static isPrintedFrame(row: string[], headerCells: string[]): boolean {
    const isRepeatedHeader: boolean =
      headerCells.length > 0 &&
      headerCells.every((label: string, index: number): boolean => label.trim() === (row[index] ?? ''))

    return isRepeatedHeader || row.every((cell: string): boolean => cell === '' || RULE_LINE_REGEX.test(cell))
  }

  /**
   * Whether a row adds up the others: a first word such as « Total », then only numbers, no reference, and holes.
   * @param {string[]} row - The row.
   * @param {string[]} headerCells - The header, empty when the sheet has none.
   * @returns {boolean} True for a row to leave out: nobody follows up a total.
   */
  private static isTotalRow(row: string[], headerCells: string[]): boolean {
    const [labelIndex, ...valueIndexes]: number[] = row.flatMap((cell: string, index: number): number[] =>
      cell === '' ? [] : [index],
    )

    return (
      labelIndex !== undefined &&
      valueIndexes.length + 1 < headerCells.length &&
      TOTAL_LABEL_REGEX.test(this.toPlainText(row[labelIndex] ?? '')) &&
      valueIndexes.every(
        (index: number): boolean =>
          SpreadsheetCellUtils.isNumber(row[index] ?? '') && !this.isReferenceHeader(headerCells[index] ?? ''),
      )
    )
  }

  /**
   * Turns the cells of a date column into ISO dates.
   * @param {string[]} cells - The cells of the column.
   * @param {boolean} isMonthFirst - Whether the month comes before the day.
   * @returns {string[] | null} The cells, those that hold no date left as they are; null when the column is not made of dates.
   */
  private static toIsoDates(cells: string[], isMonthFirst: boolean): string[] | null {
    const dates: (string | null)[] = cells.map((cell: string): string | null =>
      SpreadsheetCellUtils.parseDate(cell, isMonthFirst),
    )
    const dateCount: number = dates.filter((date: string | null): boolean => date !== null).length
    const filledCount: number = cells.filter((cell: string): boolean => cell !== '').length

    return dateCount > 0 && dateCount >= filledCount * DATE_COLUMN_MINIMUM_RATIO
      ? cells.map((cell: string, index: number): string => dates[index] ?? cell)
      : null
  }

  /**
   * Tells what a column holds, and its values when they are few enough to be a filter.
   * @param {string[]} cells - Its cells, dates already in ISO format.
   * @returns {SpreadsheetCellsDescription} The kind and the values.
   */
  private static describeCells(cells: string[]): SpreadsheetCellsDescription {
    const filledCells: string[] = cells.filter((cell: string): boolean => cell !== '')
    const numberCount: number = filledCells.filter((cell: string): boolean =>
      SpreadsheetCellUtils.isNumber(cell),
    ).length
    const values: string[] = [...new Set(filledCells)]
    let kind: DibodevSpreadsheetColumnKind = 'text'

    if (this.toIsoDates(cells, false) !== null) {
      kind = 'date'
    } else if (numberCount >= filledCells.length * NUMBER_COLUMN_MINIMUM_RATIO) {
      kind = 'number'
    }
    return {
      kind,
      filterValues:
        values.length <= MAXIMUM_FILTER_VALUE_COUNT
          ? values.sort((first: string, second: string): number =>
              first.localeCompare(second, undefined, { numeric: true }),
            )
          : [],
    }
  }

  /**
   * Prepares the reading of the status a file gives to its rows: « Terminé » or « En cours » under « Statut », a tick under « Fait ».
   * @param {DibodevSpreadsheetColumn[]} columns - The columns.
   * @returns {(cells: string[]) => DibodevSpreadsheetRowStatus} Reads the status of a row, « to do » when the file says nothing.
   */
  private static createStatusReader(
    columns: DibodevSpreadsheetColumn[],
  ): (cells: string[]) => DibodevSpreadsheetRowStatus {
    const statusIndexes: number[] = this.findColumnIndexes(columns, (column: DibodevSpreadsheetColumn): boolean =>
      this.hasHeaderWord(column.label, STATUS_HEADER_WORDS),
    )
    const tickIndexes: number[] = this.findColumnIndexes(columns, (column: DibodevSpreadsheetColumn): boolean =>
      DONE_STATUS_TEXTS.includes(this.splitHeaderWords(column.label).join('')),
    )

    return (cells: string[]): DibodevSpreadsheetRowStatus => {
      const hasText: (indexes: number[], texts: string[]) => boolean = (indexes: number[], texts: string[]): boolean =>
        indexes.some((index: number): boolean => texts.includes(this.toPlainText(cells[index] ?? '')))

      if (hasText(statusIndexes, DONE_STATUS_TEXTS) || hasText(tickIndexes, TICK_TEXTS)) {
        return 'done'
      }
      return hasText(statusIndexes, IN_PROGRESS_STATUS_TEXTS) ? 'inProgress' : 'todo'
    }
  }

  /**
   * Finds what identifies a row: a reference with its line number when the list has one, a reference alone or with another column, or a text without a repeat; never an amount, which changes from one day to the next.
   * @param {DibodevSpreadsheetColumn[]} columns - The columns.
   * @param {string[][]} rows - The cells of each row.
   * @returns {number[]} The positions of the key columns, empty when nothing identifies a row.
   */
  private static findKeyColumnIndexes(columns: DibodevSpreadsheetColumn[], rows: string[][]): number[] {
    const isShared: (column: DibodevSpreadsheetColumn) => boolean = (column: DibodevSpreadsheetColumn): boolean =>
      this.hasHeaderWord(column.label, SHARED_REFERENCE_HEADER_WORDS)
    const isReference: (column: DibodevSpreadsheetColumn) => boolean = (column: DibodevSpreadsheetColumn): boolean =>
      column.kind !== 'date' && this.isReferenceHeader(column.label)
    const isStable: (index: number) => boolean = (index: number): boolean =>
      !this.isRowCounter(columns[index]?.label ?? '', index, rows)
    const announcedIndexes: number[] = [
      ...this.findColumnIndexes(
        columns,
        (column: DibodevSpreadsheetColumn): boolean => isReference(column) && !isShared(column),
      ),
      ...this.findColumnIndexes(
        columns,
        (column: DibodevSpreadsheetColumn): boolean => isReference(column) && isShared(column),
      ),
    ]
    const referenceIndexes: number[] = announcedIndexes.filter(isStable)
    const lineNumberIndexes: number[] = this.findColumnIndexes(
      columns,
      (column: DibodevSpreadsheetColumn): boolean =>
        column.kind === 'number' && this.hasHeaderWord(column.label, LINE_NUMBER_HEADER_WORDS),
    ).filter(isStable)
    const textIndexes: number[] = this.findColumnIndexes(
      columns,
      (column: DibodevSpreadsheetColumn): boolean =>
        column.kind === 'text' && !this.hasHeaderWord(column.label, CHANGING_HEADER_WORDS),
    )
    const buildPairs: (referenceIndex: number, secondIndexes: number[]) => number[][] = (
      referenceIndex: number,
      secondIndexes: number[],
    ): number[][] =>
      secondIndexes
        .filter((index: number): boolean => index !== referenceIndex)
        .map((index: number): number[] => [referenceIndex, index])
    const candidates: number[][] = [
      ...referenceIndexes.flatMap((index: number): number[][] => [...buildPairs(index, lineNumberIndexes), [index]]),
      ...referenceIndexes.flatMap((index: number): number[][] =>
        buildPairs(index, [...referenceIndexes, ...textIndexes]),
      ),
      ...[...announcedIndexes, ...textIndexes].map((index: number): number[] => [index]),
    ]
    return candidates.find((indexes: number[]): boolean => this.isUniqueKey(indexes, rows)) ?? []
  }

  /**
   * Lists the positions of the columns that meet a condition.
   * @param {DibodevSpreadsheetColumn[]} columns - The columns.
   * @param {(column: DibodevSpreadsheetColumn) => boolean} isAccepted - The condition.
   * @returns {number[]} Their positions.
   */
  private static findColumnIndexes(
    columns: DibodevSpreadsheetColumn[],
    isAccepted: (column: DibodevSpreadsheetColumn) => boolean,
  ): number[] {
    return columns.flatMap((column: DibodevSpreadsheetColumn, index: number): number[] =>
      isAccepted(column) ? [index] : [],
    )
  }

  /**
   * Whether a column only numbers the rows of the file, 1, 2, 3 from top to bottom: once the first row is gone, each number goes to another row.
   * @param {string} label - Its header.
   * @param {number} index - Its position.
   * @param {string[][]} rows - The cells of each row.
   * @returns {boolean} True for a counter, false for a number that belongs to the row (« Commande », « Ticket »).
   */
  private static isRowCounter(label: string, index: number, rows: string[][]): boolean {
    return (
      this.splitHeaderWords(label).every(
        (word: string): boolean => word === '' || BARE_NUMBER_HEADER_WORDS.includes(word),
      ) && rows.every((cells: string[], rowIndex: number): boolean => Number(cells[index]) === rowIndex + 1)
    )
  }

  /**
   * Whether these columns are filled on nearly every row and never repeat together.
   * @param {number[]} indexes - The columns.
   * @param {string[][]} rows - The cells of each row.
   * @returns {boolean} True for a key.
   */
  private static isUniqueKey(indexes: number[], rows: string[][]): boolean {
    const keys: Set<string> = new Set()

    for (const cells of rows) {
      const key: string | null = this.joinKey(cells, indexes)

      if (key !== null && keys.has(key)) {
        return false
      }
      if (key !== null) {
        keys.add(key)
      }
    }
    return keys.size >= rows.length * KEY_MINIMUM_FILL_RATIO
  }

  /**
   * Joins the cells that identify a row.
   * @param {string[]} cells - The cells of the row.
   * @param {number[]} indexes - The key columns.
   * @returns {string | null} The key, or null when one of the cells is empty or without a key column.
   */
  private static joinKey(cells: string[], indexes: number[]): string | null {
    const keyCells: string[] = indexes.map((index: number): string => cells[index] ?? '')

    return keyCells.length === 0 || keyCells.includes('') ? null : keyCells.join(KEY_SEPARATOR)
  }

  /**
   * Whether the title of a column announces a reference: « N° commande », not « Quantité commandée » nor « Code postal ».
   * @param {string} label - The header.
   * @returns {boolean} True for a reference.
   */
  private static isReferenceHeader(label: string): boolean {
    return (
      this.hasHeaderWord(label, REFERENCE_HEADER_WORDS) &&
      !this.hasHeaderWord(label, MEASURE_HEADER_WORDS) &&
      !this.hasHeaderWord(label, CHANGING_HEADER_WORDS)
    )
  }

  /**
   * Guesses the part of each column from the words of its header, then from its values; « Statut du suivi » is a status, although « suivi » also announces a person.
   * @param {DibodevSpreadsheetColumn[]} columns - The columns.
   * @param {string[][]} rows - The cells of each row.
   * @param {number[]} keyColumnIndexes - The columns that identify a row, never used as a title.
   * @returns {DibodevSpreadsheetColumnRoles} The columns chosen.
   */
  private static guessRoles(
    columns: DibodevSpreadsheetColumn[],
    rows: string[][],
    keyColumnIndexes: number[],
  ): DibodevSpreadsheetColumnRoles {
    const isGroup: (column: DibodevSpreadsheetColumn) => boolean = (column: DibodevSpreadsheetColumn): boolean =>
      column.kind !== 'date' && column.filterValues.length > 1 && column.filterValues.length < rows.length
    const isGroupOfPeople: (column: DibodevSpreadsheetColumn) => boolean = (
      column: DibodevSpreadsheetColumn,
    ): boolean => isGroup(column) && !this.hasHeaderWord(column.label, CHANGING_HEADER_WORDS)
    const isText: (column: DibodevSpreadsheetColumn) => boolean = (column: DibodevSpreadsheetColumn): boolean =>
      column.kind === 'text'
    const person: number | null = this.findByHeader(columns, ROLE_HEADER_WORDS.person, isGroupOfPeople, [])
    const title: number | null =
      this.findByHeader(columns, ROLE_HEADER_WORDS.title, isText, [person]) ??
      this.findByHeader(columns, ROLE_HEADER_WORDS.subtitle, isText, [person]) ??
      this.findLongestTextColumn(columns, rows, [person, ...keyColumnIndexes]) ??
      keyColumnIndexes[0] ??
      0
    const subtitle: number | null = this.findByHeader(columns, ROLE_HEADER_WORDS.subtitle, isText, [person, title])
    const usedIndexes: (number | null)[] = [person, title, subtitle, ...keyColumnIndexes]
    const guessedCategory: number = columns.findIndex(
      (column: DibodevSpreadsheetColumn, index: number): boolean =>
        isText(column) &&
        !usedIndexes.includes(index) &&
        column.filterValues.length > 1 &&
        column.filterValues.length <= MAXIMUM_GUESSED_CATEGORY_VALUE_COUNT &&
        column.filterValues.length * MINIMUM_ROW_COUNT_PER_GUESSED_CATEGORY <= rows.length,
    )
    const firstDate: number = columns.findIndex((column: DibodevSpreadsheetColumn): boolean => column.kind === 'date')

    return {
      title,
      subtitle,
      person,
      category:
        this.findByHeader(columns, ROLE_HEADER_WORDS.category, isGroup, usedIndexes) ??
        (guessedCategory === -1 ? null : guessedCategory),
      date:
        this.findByHeader(
          columns,
          ROLE_HEADER_WORDS.date,
          (column: DibodevSpreadsheetColumn): boolean => column.kind === 'date',
          [],
        ) ?? (firstDate === -1 ? null : firstDate),
    }
  }

  /**
   * Finds the column whose header holds the most telling word of a list.
   * @param {DibodevSpreadsheetColumn[]} columns - The columns.
   * @param {string[]} words - The words, most telling first.
   * @param {(column: DibodevSpreadsheetColumn) => boolean} isAccepted - Whether the values of a column fit the part.
   * @param {(number | null)[]} excludedIndexes - The columns that already play a part.
   * @returns {number | null} Its position, or null.
   */
  private static findByHeader(
    columns: DibodevSpreadsheetColumn[],
    words: string[],
    isAccepted: (column: DibodevSpreadsheetColumn) => boolean,
    excludedIndexes: (number | null)[],
  ): number | null {
    let bestIndex: number | null = null
    let bestRank: number = Infinity

    columns.forEach((column: DibodevSpreadsheetColumn, index: number): void => {
      const rank: number | null = this.findHeaderWordIndex(column.label, words)

      if (rank !== null && rank < bestRank && !excludedIndexes.includes(index) && isAccepted(column)) {
        bestIndex = index
        bestRank = rank
      }
    })
    return bestIndex
  }

  /**
   * Finds the first word of a list that a header holds, whole or as the start of a longer word (« livraison » in « livraisons »).
   * @param {string} label - The header.
   * @param {string[]} words - The words, most telling first.
   * @returns {number | null} Its position in the list, or null when the header holds none.
   */
  private static findHeaderWordIndex(label: string, words: string[]): number | null {
    const headerWords: string[] = this.splitHeaderWords(label)
    const rank: number = words.findIndex((word: string): boolean =>
      headerWords.some(
        (headerWord: string): boolean => headerWord === word || (word.length > 4 && headerWord.startsWith(word)),
      ),
    )

    return rank === -1 ? null : rank
  }

  /**
   * Whether a header holds one of these words, alone or in the plural: « commandes » is « commande », « commandée » is not.
   * @param {string} label - The header.
   * @param {string[]} words - The words.
   * @returns {boolean} True when it does.
   */
  private static hasHeaderWord(label: string, words: string[]): boolean {
    return this.splitHeaderWords(label).some(
      (headerWord: string): boolean => words.includes(headerWord) || words.includes(headerWord.replace(/s$/, '')),
    )
  }

  /**
   * Splits a header into plain words: « N° Cde », « due_date », « OrderNumber ».
   * @param {string} label - The header.
   * @returns {string[]} The words, without accents.
   */
  private static splitHeaderWords(label: string): string[] {
    return this.toPlainText(label.replace(/(\p{Ll})(\p{Lu})/gu, '$1 $2')).split(/[^a-z0-9]+/)
  }

  /**
   * Finds the text column with the longest cells, checkboxes left aside, for a file whose headers say nothing.
   * @param {DibodevSpreadsheetColumn[]} columns - The columns.
   * @param {string[][]} rows - The cells of each row.
   * @param {(number | null)[]} excludedIndexes - The columns that already play a part.
   * @returns {number | null} Its position, or null without a text column.
   */
  private static findLongestTextColumn(
    columns: DibodevSpreadsheetColumn[],
    rows: string[][],
    excludedIndexes: (number | null)[],
  ): number | null {
    let longestIndex: number | null = null
    let longestLength: number = 0

    columns.forEach((column: DibodevSpreadsheetColumn, index: number): void => {
      const totalLength: number = rows.reduce(
        (total: number, cells: string[]): number => total + (cells[index]?.length ?? 0),
        0,
      )
      const isAccepted: boolean =
        column.kind === 'text' &&
        !excludedIndexes.includes(index) &&
        !column.filterValues.some((value: string): boolean => SpreadsheetCellUtils.isCheckbox(value))

      if (isAccepted && totalLength > longestLength) {
        longestIndex = index
        longestLength = totalLength
      }
    })
    return longestIndex
  }
}
