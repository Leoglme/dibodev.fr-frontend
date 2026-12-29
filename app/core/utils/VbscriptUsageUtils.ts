import type {
  DibodevMacroModule,
  DibodevMacroProject,
  DibodevUnaffectedObjectKey,
  DibodevVbscriptCheckResult,
  DibodevVbscriptUsage,
  DibodevVbscriptUsageImpact,
  DibodevVbscriptUsageKey,
  DibodevVbscriptUsagePlace,
} from '~/core/types/DibodevVbscriptMacroCheck'

/** Code split between what it says and the texts it quotes, without its comments. */
type MacroCode = {
  codeOutsideTexts: string
  quotedTexts: string[]
}

/** A line of a module; `instruction` is the whole instruction it belongs to, which can run over several lines. */
type MacroCodeLine = MacroCode & {
  moduleName: string
  lineNumber: number
  lineText: string
  instruction: MacroCode
}

type VbscriptFinding = {
  key: DibodevVbscriptUsageKey
  place: DibodevVbscriptUsagePlace
}

/** Effect of each usage, from the pages of Microsoft read on 29 December 2026; the usages they do not mention are to check by hand. */
const USAGE_IMPACTS: Record<DibodevVbscriptUsageKey, DibodevVbscriptUsageImpact> = {
  scriptFile: 'stops',
  scriptMention: 'toCheck',
  namedEngine: 'stops',
  scriptHost: 'toCheck',
  scriptControl: 'toCheck',
  scriptComponent: 'toCheck',
  regExpObject: 'dependsOnOffice',
  regExpReference: 'dependsOnOffice',
  excel4Macros: 'toCheck',
}
/** From the most to the least urgent. */
const IMPACTS_BY_URGENCY: DibodevVbscriptUsageImpact[] = ['stops', 'toCheck', 'dependsOnOffice']

/** A script file by its name, or VBScript written in an address: « relances.vbs », « mshta vbscript: ». */
const SCRIPT_FILE_PATTERN: RegExp = /\.vb[se](?![\w.])|\bvbscript:/i
/** Every script of a folder: « *.vbs » in a file filter runs nothing. */
const SCRIPT_FILTER_PATTERN: RegExp = /\*\.vb[se]\b/i
/** The words of VBA that start another program, and the programs that run a script. */
const LAUNCH_CODE_PATTERN: RegExp = /\b(?:Shell(?:Execute\w*)?|Run|Exec|FollowHyperlink|CreateProcess\w*|Open)\b/i
const LAUNCH_TEXT_PATTERN: RegExp = /\b[cw]script\b|\bvbscript:/i
/** What each usage looks like in a quoted text; a line gives one usage only, the first that matches. */
const QUOTED_TEXT_PATTERNS: [DibodevVbscriptUsageKey, RegExp][] = [
  ['scriptFile', SCRIPT_FILE_PATTERN],
  ['namedEngine', /^\s*vbscript\s*$|\/e:vbscript\b/i],
  ['regExpObject', /\bvbscript\.regexp\b/i],
  ['scriptControl', /\bscriptcontrol\b/i],
  ['scriptComponent', /\.(?:wsf|wsc|hta)(?![\w.])|\btext\/vbscript\b|\blanguage\s*=\s*["']*vbscript\b/i],
  ['scriptHost', /\b[cw]script(?:\.exe\b|(?![\w.]))/i],
]
/** What each usage looks like in the code itself. */
const CODE_PATTERNS: [DibodevVbscriptUsageKey, RegExp][] = [
  ['regExpObject', /\bVBScript_RegExp_\d+\b|\b(?:As|New)\s+RegExp\b/i],
  ['scriptControl', /\b(?:As|New)\s+(?:MSScriptControl\.)?ScriptControl\b/i],
]
/** A script written in JScript does not need VBScript. */
const JSCRIPT_PATTERN: RegExp = /\.js(?![\w.])|\be:jscript\b/i
const VBSCRIPT_LIBRARY_FILE_NAME: string = 'vbscript.dll'
const VBSCRIPT_FILE_NAME_PATTERN: RegExp = /\.vb[se]$/i
/** A project can hold a class of its own named RegExp: its « New RegExp » is not the one of VBScript. */
const REGEXP_CLASS_NAME: string = 'regexp'

/** A quoted text, or a comment: from an apostrophe or « Rem » to the end of the line. */
const COMMENT_OR_QUOTED_TEXT_PATTERN: RegExp = /"((?:[^"]|"")*)"|'.*$|(?:^|:)\s*Rem\b.*$/gi
/** A space and an underscore at the end of a line carry the instruction, or the comment, to the next one. */
const CONTINUED_LINE_PATTERN: RegExp = /\s_\s*$/

const UNAFFECTED_OBJECT_PATTERNS: [DibodevUnaffectedObjectKey, RegExp][] = [
  ['fileSystemObject', /\bFileSystemObject\b/i],
  ['dictionary', /\bScripting\.Dictionary\b|\bNew\s+Dictionary\b/i],
  ['shell', /\bWScript\.Shell\b|\bWshShell\b/i],
  ['network', /\bWScript\.Network\b|\bWshNetwork\b/i],
]

/** Finds in the text of macros what depends on VBScript, which Windows 11 turns off by default from its 2027 update. */
export class VbscriptUsageUtils {
  /**
   * Checks the macros of a file.
   * @param {DibodevMacroProject} project - The macros and the references of the project.
   * @returns {DibodevVbscriptCheckResult} What depends on VBScript, the most urgent first.
   */
  static check(project: DibodevMacroProject): DibodevVbscriptCheckResult {
    const modules: DibodevMacroModule[] = project.modules.filter(
      (macroModule: DibodevMacroModule): boolean => macroModule.code.trim() !== '',
    )
    const lines: MacroCodeLine[] = modules.flatMap((macroModule: DibodevMacroModule): MacroCodeLine[] =>
      this.splitLines(macroModule),
    )
    const hasOwnRegExpClass: boolean = project.modules.some(
      (macroModule: DibodevMacroModule): boolean => macroModule.name.toLowerCase() === REGEXP_CLASS_NAME,
    )
    const usages: DibodevVbscriptUsage[] = this.groupFindings([
      ...this.findInProject(project),
      ...this.findInLines(lines, hasOwnRegExpClass),
    ])

    return {
      verdict: usages[0]?.impact ?? 'clear',
      usages,
      unaffectedObjectKeys: this.findUnaffectedObjects(lines),
      moduleCount: modules.length,
      lineCount: lines.length,
    }
  }

  /**
   * Finds what concerns a whole project: a script file, the VBScript library ticked in its references, macro sheets of Excel 4.
   * @param {DibodevMacroProject} project - The project.
   * @returns {VbscriptFinding[]} The usages, without a line.
   */
  private static findInProject(project: DibodevMacroProject): VbscriptFinding[] {
    const wholeProject: DibodevVbscriptUsagePlace = { moduleName: '', lineNumber: 0, lineText: '' }
    const findings: VbscriptFinding[] = project.modules
      .filter((macroModule: DibodevMacroModule): boolean => VBSCRIPT_FILE_NAME_PATTERN.test(macroModule.name))
      .map(
        (macroModule: DibodevMacroModule): VbscriptFinding => ({
          key: 'scriptFile',
          place: { ...wholeProject, moduleName: macroModule.name },
        }),
      )

    if (
      project.referencePaths.some((path: string): boolean => path.toLowerCase().includes(VBSCRIPT_LIBRARY_FILE_NAME))
    ) {
      findings.push({ key: 'regExpReference', place: wholeProject })
    }
    if (project.hasExcel4Macros) {
      findings.push({ key: 'excel4Macros', place: wholeProject })
    }
    return findings
  }

  /**
   * Finds the lines that use VBScript.
   * @param {MacroCodeLine[]} lines - The lines of every module.
   * @param {boolean} hasOwnRegExpClass - Whether the project defines its own RegExp class.
   * @returns {VbscriptFinding[]} The usages, line by line.
   */
  private static findInLines(lines: MacroCodeLine[], hasOwnRegExpClass: boolean): VbscriptFinding[] {
    const launchingModuleNames: Set<string> = new Set(
      lines
        .filter((line: MacroCodeLine): boolean => this.isLaunch(line.instruction))
        .map((line: MacroCodeLine): string => line.moduleName),
    )

    return lines.flatMap((line: MacroCodeLine): VbscriptFinding[] => {
      const { moduleName, lineNumber, lineText } = line
      const usageKey: DibodevVbscriptUsageKey | null = this.findUsage(line, hasOwnRegExpClass)

      if (!usageKey) {
        return []
      }
      const isOnlyMentioned: boolean = usageKey === 'scriptFile' && !this.isScriptLaunched(line, launchingModuleNames)

      return [{ key: isOnlyMentioned ? 'scriptMention' : usageKey, place: { moduleName, lineNumber, lineText } }]
    })
  }

  /**
   * Gathers the places of each usage, the most urgent usage first.
   * @param {VbscriptFinding[]} findings - The usages found, place by place.
   * @returns {DibodevVbscriptUsage[]} The usages.
   */
  private static groupFindings(findings: VbscriptFinding[]): DibodevVbscriptUsage[] {
    const keys: Set<DibodevVbscriptUsageKey> = new Set(
      findings.map((finding: VbscriptFinding): DibodevVbscriptUsageKey => finding.key),
    )

    return [...keys]
      .map(
        (key: DibodevVbscriptUsageKey): DibodevVbscriptUsage => ({
          key,
          impact: USAGE_IMPACTS[key],
          places: findings
            .filter((finding: VbscriptFinding): boolean => finding.key === key)
            .map((finding: VbscriptFinding): DibodevVbscriptUsagePlace => finding.place),
        }),
      )
      .sort(
        (usage: DibodevVbscriptUsage, otherUsage: DibodevVbscriptUsage): number =>
          IMPACTS_BY_URGENCY.indexOf(usage.impact) - IMPACTS_BY_URGENCY.indexOf(otherUsage.impact),
      )
  }

  /**
   * Finds the objects of the macros often taken for VBScript.
   * @param {MacroCodeLine[]} lines - The lines of every module.
   * @returns {DibodevUnaffectedObjectKey[]} The objects.
   */
  private static findUnaffectedObjects(lines: MacroCodeLine[]): DibodevUnaffectedObjectKey[] {
    return UNAFFECTED_OBJECT_PATTERNS.filter(([, pattern]: [DibodevUnaffectedObjectKey, RegExp]): boolean =>
      lines.some((line: MacroCodeLine): boolean => pattern.test(line.codeOutsideTexts) || this.isQuoted(line, pattern)),
    ).map(([key]: [DibodevUnaffectedObjectKey, RegExp]): DibodevUnaffectedObjectKey => key)
  }

  /**
   * Whether an instruction starts another program.
   * @param {MacroCode} code - The instruction.
   * @returns {boolean} True when it does.
   */
  private static isLaunch(code: MacroCode): boolean {
    return LAUNCH_CODE_PATTERN.test(code.codeOutsideTexts) || this.isQuoted(code, LAUNCH_TEXT_PATTERN)
  }

  /**
   * Whether a macro runs the script a line names: on the spot, or later from the variable that keeps its name.
   * @param {MacroCodeLine} line - The line that names the script.
   * @param {Set<string>} launchingModuleNames - The modules that start other programs.
   * @returns {boolean} False for a name in a message or in a file filter.
   */
  private static isScriptLaunched(line: MacroCodeLine, launchingModuleNames: Set<string>): boolean {
    const { instruction, moduleName } = line

    if (this.isQuoted(line, SCRIPT_FILTER_PATTERN)) {
      return false
    }
    return (
      this.isLaunch(instruction) || (instruction.codeOutsideTexts.includes('=') && launchingModuleNames.has(moduleName))
    )
  }

  /**
   * Finds the usage of VBScript on a line.
   * @param {MacroCodeLine} line - The line.
   * @param {boolean} hasOwnRegExpClass - Whether the project defines its own RegExp class.
   * @returns {DibodevVbscriptUsageKey | null} The usage, or null.
   */
  private static findUsage(line: MacroCodeLine, hasOwnRegExpClass: boolean): DibodevVbscriptUsageKey | null {
    const quotedUsage: [DibodevVbscriptUsageKey, RegExp] | undefined = QUOTED_TEXT_PATTERNS.find(
      ([, pattern]: [DibodevVbscriptUsageKey, RegExp]): boolean => this.isQuoted(line, pattern),
    )

    if (quotedUsage) {
      return quotedUsage[0] === 'scriptHost' && this.isQuoted(line, JSCRIPT_PATTERN) ? null : quotedUsage[0]
    }
    const codeUsage: [DibodevVbscriptUsageKey, RegExp] | undefined = CODE_PATTERNS.find(
      ([, pattern]: [DibodevVbscriptUsageKey, RegExp]): boolean => pattern.test(line.codeOutsideTexts),
    )

    return codeUsage && !(codeUsage[0] === 'regExpObject' && hasOwnRegExpClass) ? codeUsage[0] : null
  }

  /**
   * Whether one of the texts quoted in some code matches a pattern.
   * @param {MacroCode} code - The code.
   * @param {RegExp} pattern - The pattern.
   * @returns {boolean} True when it does.
   */
  private static isQuoted(code: MacroCode, pattern: RegExp): boolean {
    return code.quotedTexts.some((quotedText: string): boolean => pattern.test(quotedText))
  }

  /**
   * Splits a module into its lines, comments left out, numbered as in the VBA editor; the lines of one instruction share the same `instruction`, which each of them completes.
   * @param {DibodevMacroModule} macroModule - The module.
   * @returns {MacroCodeLine[]} Its lines.
   */
  private static splitLines(macroModule: DibodevMacroModule): MacroCodeLine[] {
    let instruction: MacroCode = { codeOutsideTexts: '', quotedTexts: [] }
    let isInstructionContinued: boolean = false
    let isCommentContinued: boolean = false

    return macroModule.code.split('\n').map((lineText: string, index: number): MacroCodeLine => {
      const quotedTexts: string[] = []
      let hasComment: boolean = isCommentContinued
      const codeOutsideTexts: string = isCommentContinued
        ? ''
        : lineText.replace(COMMENT_OR_QUOTED_TEXT_PATTERN, (_: string, quotedText: string | undefined): string => {
            if (quotedText === undefined) {
              hasComment = true
              return ''
            }
            quotedTexts.push(quotedText.replaceAll('""', '"'))
            return '""'
          })
      const isContinued: boolean = CONTINUED_LINE_PATTERN.test(lineText)

      if (!isInstructionContinued) {
        instruction = { codeOutsideTexts: '', quotedTexts: [] }
      }
      instruction.codeOutsideTexts += ` ${codeOutsideTexts}`
      instruction.quotedTexts.push(...quotedTexts)
      isInstructionContinued = isContinued && !hasComment
      isCommentContinued = isContinued && hasComment

      return {
        moduleName: macroModule.name,
        lineNumber: index + 1,
        lineText: lineText.trim(),
        codeOutsideTexts,
        quotedTexts,
        instruction,
      }
    })
  }
}
