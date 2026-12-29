import type {
  DibodevSpreadsheetAppWording,
  DibodevSpreadsheetDemoSectionWording,
} from '~/core/types/DibodevSpreadsheetApp'
import { NBSP } from '~/core/constants/typography'

export const SPREADSHEET_APP_WORDING_FR: DibodevSpreadsheetAppWording = {
  personViewLabel: 'Vue de',
  everyoneLabel: 'Toute l’équipe',
  personViewNoteTemplate: `{person} ouvre l’outil et ne trouve que ses lignes${NBSP}: {count} sur {total}.`,
  listLabels: { all: 'Toutes', todo: 'À traiter', inProgress: 'En cours', done: 'Traitées', late: 'En retard' },
  statusLabels: { todo: 'À traiter', inProgress: 'En cours', done: 'Traité' },
  statusFieldLabel: 'Statut',
  searchLabel: 'Rechercher une ligne',
  allCategoriesTemplate: `{column}${NBSP}: tout`,
  lateTemplate: `{count}${NBSP}j de retard`,
  newRowLabel: 'Nouveau',
  commentLabel: 'Commentaire',
  commentPlaceholder: `Ex.${NBSP}: rappelé ce matin, réponse demain`,
  historyTitle: 'Historique',
  emptyHistoryText: 'Personne n’a encore touché à cette ligne.',
  commentChangedLabel: 'commentaire modifié',
  selfAuthorName: 'Vous',
  exportButton: 'Exporter le suivi',
  exportFileName: 'suivi',
  exportStatusHeader: 'Statut du suivi',
  exportCommentHeader: 'Commentaire du suivi',
  shownCountTemplate: `Lignes affichées${NBSP}: {count} sur {total}`,
  showMoreButton: 'Afficher la suite',
  noMatchText: 'Aucune ligne ne correspond. Retirez un filtre ou changez de vue.',
  unnamedColumnTemplate: 'Colonne {letter}',
  notSavedNote: `Aperçu dans votre navigateur${NBSP}: rien n’est enregistré.`,
}

export const SPREADSHEET_DEMO_SECTION_WORDING_FR: DibodevSpreadsheetDemoSectionWording = {
  eyebrow: 'La démo',
  title: 'L’export d’un côté, l’outil de l’autre',
  intro: `Les mêmes lignes, avec des données inventées. Changez un statut, ouvrez une ligne, choisissez une personne${NBSP}: tout répond.`,
  exportTitle: 'Ce que donne l’export',
  exportText: 'Des codes à déchiffrer, et un fichier de plus à chaque envoi.',
  toolTitle: 'Ce que votre équipe ouvre',
  toolText: 'Chacun ses lignes, un statut, un commentaire, et les retards en tête.',
  nextExportButton: 'Déposer l’export du lendemain',
  nextExportNoticeTemplate: `Export du lendemain lu${NBSP}: {added} lignes nouvelles, {removed} absentes du nouveau fichier. Vos statuts et vos commentaires sont restés.`,
  firstExportButton: 'Revenir au premier export',
  ownFileLinkText: 'Essayer avec mon propre fichier',
}
