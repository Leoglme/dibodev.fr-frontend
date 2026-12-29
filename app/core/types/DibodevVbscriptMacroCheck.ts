export type DibodevMacroReadErrorKind =
  | 'tooBig'
  | 'passwordProtected'
  | 'unsupportedFile'
  | 'browserTooOld'
  | 'unreadable'
  | 'empty'

/** The lines the VBA editor hides are left out of the code, so its line numbers match the ones it shows. */
export type DibodevMacroModule = {
  name: string
  code: string
}

/** `referencePaths` are the libraries ticked in « Tools > References »; `hasExcel4Macros` tells of macro sheets older than VBA, whose formulas are not read. */
export type DibodevMacroProject = {
  modules: DibodevMacroModule[]
  referencePaths: string[]
  hasExcel4Macros: boolean
}

export type DibodevMacroReadResult =
  | { isRead: true; project: DibodevMacroProject }
  | { isRead: false; errorKind: DibodevMacroReadErrorKind }

export type DibodevVbscriptUsageKey =
  | 'scriptFile'
  | 'scriptMention'
  | 'namedEngine'
  | 'scriptHost'
  | 'scriptControl'
  | 'scriptComponent'
  | 'regExpObject'
  | 'regExpReference'
  | 'excel4Macros'

/** What happens to a macro once Windows turns VBScript off. */
export type DibodevVbscriptUsageImpact = 'stops' | 'toCheck' | 'dependsOnOffice'

/** Objects often taken for VBScript, which Microsoft keeps. */
export type DibodevUnaffectedObjectKey = 'fileSystemObject' | 'dictionary' | 'shell' | 'network'

/** `lineNumber` is 0 when the whole project is concerned: a reference, a script file, macro sheets. */
export type DibodevVbscriptUsagePlace = {
  moduleName: string
  lineNumber: number
  lineText: string
}

export type DibodevVbscriptUsage = {
  key: DibodevVbscriptUsageKey
  impact: DibodevVbscriptUsageImpact
  places: DibodevVbscriptUsagePlace[]
}

export type DibodevVbscriptVerdict = DibodevVbscriptUsageImpact | 'clear'

export type DibodevVbscriptCheckResult = {
  verdict: DibodevVbscriptVerdict
  usages: DibodevVbscriptUsage[]
  unaffectedObjectKeys: DibodevUnaffectedObjectKey[]
  moduleCount: number
  lineCount: number
}
