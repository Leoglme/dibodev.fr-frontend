/** Time left to the browser to start the download before its address is released. */
const DOWNLOAD_URL_LIFETIME_MS: number = 10_000

/** Hands a file written in the browser to the visitor. */
export class FileDownloadUtils {
  /**
   * Starts the download of a text file.
   * @param {string} text - Its content.
   * @param {string} fileName - Its name, with the extension.
   * @param {string} mimeType - Its type (« text/csv »).
   * @returns {void}
   */
  static downloadText(text: string, fileName: string, mimeType: string): void {
    const url: string = URL.createObjectURL(new Blob([text], { type: `${mimeType};charset=utf-8` }))
    const link: HTMLAnchorElement = document.createElement('a')

    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout((): void => URL.revokeObjectURL(url), DOWNLOAD_URL_LIFETIME_MS)
  }
}
