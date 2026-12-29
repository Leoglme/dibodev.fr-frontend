export type DibodevFileToolContactPrompt = {
  title: string
  text: string
  button: string
}

export type DibodevFileToolLayoutProps = {
  anchorId: string
  resultLabel: string
  isExampleShown: boolean
  returnToExampleLabel: string
  contactPrompt: DibodevFileToolContactPrompt
  contactRoute: string
  trackingLocation: string
}
