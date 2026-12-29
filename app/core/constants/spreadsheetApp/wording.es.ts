import type {
  DibodevSpreadsheetAppWording,
  DibodevSpreadsheetDemoSectionWording,
} from '~/core/types/DibodevSpreadsheetApp'

export const SPREADSHEET_APP_WORDING_ES: DibodevSpreadsheetAppWording = {
  personViewLabel: 'Vista de',
  everyoneLabel: 'Todo el equipo',
  personViewNoteTemplate: '{person} abre la herramienta y solo ve sus líneas: {count} de {total}.',
  listLabels: { all: 'Todas', todo: 'Por hacer', inProgress: 'En curso', done: 'Hechas', late: 'Con retraso' },
  statusLabels: { todo: 'Por hacer', inProgress: 'En curso', done: 'Hecha' },
  statusFieldLabel: 'Estado',
  searchLabel: 'Buscar una línea',
  allCategoriesTemplate: '{column}: todo',
  lateTemplate: '{count} d de retraso',
  newRowLabel: 'Nueva',
  commentLabel: 'Comentario',
  commentPlaceholder: 'Ej.: llamado esta mañana, respuesta mañana',
  historyTitle: 'Historial',
  emptyHistoryText: 'Nadie ha tocado todavía esta línea.',
  commentChangedLabel: 'comentario modificado',
  selfAuthorName: 'Tú',
  exportButton: 'Exportar el seguimiento',
  exportFileName: 'seguimiento',
  exportStatusHeader: 'Estado del seguimiento',
  exportCommentHeader: 'Comentario del seguimiento',
  shownCountTemplate: 'Líneas mostradas: {count} de {total}',
  showMoreButton: 'Mostrar más',
  noMatchText: 'Ninguna línea coincide. Quita un filtro o cambia de vista.',
  unnamedColumnTemplate: 'Columna {letter}',
  notSavedNote: 'Vista previa en tu navegador: no se guarda nada.',
}

export const SPREADSHEET_DEMO_SECTION_WORDING_ES: DibodevSpreadsheetDemoSectionWording = {
  eyebrow: 'La demo',
  title: 'La exportación a un lado, la herramienta al otro',
  intro: 'Las mismas líneas, con datos inventados. Cambia un estado, abre una línea, elige una persona: todo funciona.',
  exportTitle: 'Lo que da la exportación',
  exportText: 'Códigos que descifrar y un archivo más en cada envío.',
  toolTitle: 'Lo que abre tu equipo',
  toolText: 'Cada uno sus líneas, un estado, un comentario y los retrasos primero.',
  nextExportButton: 'Cargar la exportación siguiente',
  nextExportNoticeTemplate:
    'Exportación del día siguiente leída: {added} líneas nuevas, {removed} que ya no están en el archivo. Tus estados y comentarios siguen ahí.',
  firstExportButton: 'Volver a la primera exportación',
  ownFileLinkText: 'Probar con mi propio archivo',
}
