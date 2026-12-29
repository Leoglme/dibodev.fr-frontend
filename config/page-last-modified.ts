/** Date of the last change of the texts of each page, read from the Git history: the sitemap tells Google which pages to read again. */

import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { posix } from 'node:path'

const PAGES_DIRECTORY: string = 'app/pages'
const CONSTANTS_DIRECTORY: string = 'app/core/constants'
/** Address of a page in the three languages. An address with a variable part, such as "[provider]", does not match. */
const LOCALISED_PATHS_PATTERN: RegExp = /paths:\s*\{\s*fr:\s*'([^'[]+)',\s*en:\s*'([^'[]+)',\s*es:\s*'([^'[]+)',?\s*\}/
/** Constants file imported by a page, such as "customCrmServicePage" or "pricingPage/pageContent.fr". */
const CONSTANTS_IMPORT_PATTERN: RegExp = /from '~\/core\/constants\/([^']+)'/g
/** Folder of the French texts imported by a file, such as "customCrmService" in "customCrmService/pageContent.fr". */
const FRENCH_TEXTS_IMPORT_PATTERN: RegExp = /from '~\/core\/constants\/([^']+)\/pageContent\.fr'/g
const COMMIT_TIME_MARKER: string = '@'
const MILLISECONDS_PER_SECOND: number = 1000
const GIT_OUTPUT_MAX_BYTES: number = 64 * 1024 * 1024

export type PageLastModified = {
  loc: string
  lastmod: string
}

/**
 * Runs a Git command at the root of the repository.
 *
 * @param {readonly string[]} commandArguments - Arguments of the command.
 * @returns {string} What Git printed.
 * @throws {Error} When Git is missing or answers with an error.
 */
function runGit(commandArguments: readonly string[]): string {
  return execFileSync('git', commandArguments, { encoding: 'utf8', maxBuffer: GIT_OUTPUT_MAX_BYTES })
}

/**
 * Reads the time of the last commit of every constants file, where the texts of the pages are.
 *
 * @returns {Map<string, number>} Unix time in seconds, by file path.
 */
function readLastCommitTimeByFile(): Map<string, number> {
  const lastCommitTimeByFile: Map<string, number> = new Map()
  const history: string = runGit(['log', `--format=${COMMIT_TIME_MARKER}%ct`, '--name-only', '--', CONSTANTS_DIRECTORY])
  let commitTime: number = 0
  for (const line of history.split('\n')) {
    if (line.startsWith(COMMIT_TIME_MARKER)) {
      commitTime = Number(line.slice(COMMIT_TIME_MARKER.length))
    } else if (line && !lastCommitTimeByFile.has(line)) {
      lastCommitTimeByFile.set(line, commitTime)
    }
  }
  return lastCommitTimeByFile
}

/**
 * Lists the page components of a folder and of its subfolders.
 *
 * @param {string} directory - Folder to walk.
 * @returns {string[]} Paths of the .vue files.
 */
function listPageFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry): string[] => {
    const entryPath: string = posix.join(directory, entry.name)
    if (entry.isDirectory()) {
      return listPageFiles(entryPath)
    }
    return entry.name.endsWith('.vue') ? [entryPath] : []
  })
}

/**
 * Lists the folders that hold the texts of a page: it imports them itself, or through a constants file.
 *
 * @param {string} pageSource - Source code of the page component.
 * @returns {string[]} Paths of the folders.
 */
function listPageTextDirectories(pageSource: string): string[] {
  const constantsSources: string[] = [...pageSource.matchAll(CONSTANTS_IMPORT_PATTERN)]
    .map((match): string => posix.join(CONSTANTS_DIRECTORY, `${match[1]}.ts`))
    .filter((constantsFile: string): boolean => existsSync(constantsFile))
    .map((constantsFile: string): string => readFileSync(constantsFile, 'utf8'))
  return [pageSource, ...constantsSources].flatMap((source: string): string[] =>
    [...source.matchAll(FRENCH_TEXTS_IMPORT_PATTERN)].map((match): string =>
      posix.join(CONSTANTS_DIRECTORY, match[1] ?? ''),
    ),
  )
}

/**
 * Gives the date of the last change of the texts of each page that has its own folder of texts, in the three languages.
 * The other pages are left out: their texts live in shared files, so their real date is unknown.
 * A page whose data changes elsewhere (JSON file, quiz) gets a new date when its own UPDATED_AT constant moves.
 *
 * @returns {PageLastModified[]} One entry per address, none when the clone is shallow (every file would look new).
 */
export function getPagesLastModified(): PageLastModified[] {
  if (runGit(['rev-parse', '--is-shallow-repository']).trim() === 'true') {
    console.warn('[sitemap] shallow Git clone: the pages are listed without the date of their last change')
    return []
  }
  const lastCommitTimeByFile: Map<string, number> = readLastCommitTimeByFile()
  return listPageFiles(PAGES_DIRECTORY).flatMap((pageFile: string): PageLastModified[] => {
    const pageSource: string = readFileSync(pageFile, 'utf8')
    const localisedPaths: RegExpMatchArray | null = pageSource.match(LOCALISED_PATHS_PATTERN)
    const textDirectories: string[] = listPageTextDirectories(pageSource)
    const commitTimes: number[] = [...lastCommitTimeByFile]
      .filter(([file]): boolean =>
        textDirectories.some((directory: string): boolean => file.startsWith(`${directory}/`)),
      )
      .map(([, commitTime]): number => commitTime)
    if (!localisedPaths || !commitTimes.length) {
      return []
    }
    const lastmod: string = new Date(Math.max(...commitTimes) * MILLISECONDS_PER_SECOND).toISOString()
    const [, frenchPath = '', englishPath = '', spanishPath = ''] = localisedPaths
    return [frenchPath, `/en${englishPath}`, `/es${spanishPath}`].map(
      (loc: string): PageLastModified => ({ loc, lastmod }),
    )
  })
}
