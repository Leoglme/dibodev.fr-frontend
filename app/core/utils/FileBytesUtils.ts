/** `unreadable` when the browser cannot open the file: moved, kept online only, or locked by another program. */
export type FileReadErrorKind = 'empty' | 'tooBig' | 'unreadable'

export type FileReadResult = { isRead: true; bytes: Uint8Array } | { isRead: false; errorKind: FileReadErrorKind }

/** Reads the files a visitor drops in a tool. */
export class FileBytesUtils {
  /**
   * Reads a whole file in the browser.
   * @param {Blob} file - The file dropped or chosen.
   * @param {number} maximumSize - The size a file cannot exceed, in bytes.
   * @returns {Promise<FileReadResult>} Its bytes, or why they are not read.
   */
  static async read(file: Blob, maximumSize: number): Promise<FileReadResult> {
    if (file.size === 0) {
      return { isRead: false, errorKind: 'empty' }
    }
    if (file.size > maximumSize) {
      return { isRead: false, errorKind: 'tooBig' }
    }
    try {
      return { isRead: true, bytes: new Uint8Array(await file.arrayBuffer()) }
    } catch {
      return { isRead: false, errorKind: 'unreadable' }
    }
  }
}
