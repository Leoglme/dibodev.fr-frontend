import type { SupportedLocale } from '~/core/constants/categorySlugs'
import type { DibodevResourceCard, DibodevResourceCardLink } from '~/core/types/DibodevResourceCardsSection'
import type { DibodevReferenceDatesResources } from '~/core/types/DibodevReferenceDatesPage'
import { CALENDAR_2027_TEMPLATE_ROUTE_NAME } from '~/core/constants/freeTemplates/calendar2027/pageShared'
import { LEAVE_REQUEST_TEMPLATE_ROUTE_NAME } from '~/core/constants/freeTemplates/leaveRequest/pageShared'
import { WEEKLY_SCHEDULE_TEMPLATE_ROUTE_NAME } from '~/core/constants/freeTemplates/weeklySchedule/pageShared'
import { TIME_TRACKING_SOFTWARE_TEASER } from '~/core/constants/tools/toolTeasers'
import { NBSP } from '~/core/constants/typography'

type TeamPlanningCardWording = Omit<DibodevResourceCard, 'icon'>

/**
 * Adds its page and icon to each card, in the same order in every language.
 * @param {TeamPlanningCardWording} calendar - Texts of the 2027 calendar card.
 * @param {TeamPlanningCardWording} leaveRequest - Texts of the leave request card.
 * @param {TeamPlanningCardWording} weeklySchedule - Texts of the weekly schedule card.
 * @param {TeamPlanningCardWording} softwareTest - Texts of the time tracking test card.
 * @returns {DibodevResourceCardLink[]} The four cards, each with its route and icon.
 */
function buildCards(
  calendar: TeamPlanningCardWording,
  leaveRequest: TeamPlanningCardWording,
  weeklySchedule: TeamPlanningCardWording,
  softwareTest: TeamPlanningCardWording,
): DibodevResourceCardLink[] {
  return [
    {
      ...calendar,
      icon: 'CalendarCheck',
      routeName: CALENDAR_2027_TEMPLATE_ROUTE_NAME,
      toolId: CALENDAR_2027_TEMPLATE_ROUTE_NAME,
    },
    {
      ...leaveRequest,
      icon: 'ClipboardCheck',
      routeName: LEAVE_REQUEST_TEMPLATE_ROUTE_NAME,
      toolId: LEAVE_REQUEST_TEMPLATE_ROUTE_NAME,
    },
    {
      ...weeklySchedule,
      icon: 'FileSpreadsheet',
      routeName: WEEKLY_SCHEDULE_TEMPLATE_ROUTE_NAME,
      toolId: WEEKLY_SCHEDULE_TEMPLATE_ROUTE_NAME,
    },
    {
      ...softwareTest,
      icon: TIME_TRACKING_SOFTWARE_TEASER.icon,
      routeName: TIME_TRACKING_SOFTWARE_TEASER.routeName,
      toolId: TIME_TRACKING_SOFTWARE_TEASER.toolId,
    },
  ]
}

/** Free templates and test shown at the bottom of the pages about public and school holidays. */
export const TEAM_PLANNING_RESOURCES: Record<SupportedLocale, DibodevReferenceDatesResources> = {
  fr: {
    eyebrow: 'Outils gratuits',
    title: 'Pour préparer le planning de votre équipe',
    cards: buildCards(
      {
        label: 'Modèle Excel et PDF',
        title: 'Calendrier 2027 et planning des congés',
        description: 'L’année sur une page, les jours ouvrés de chaque mois et un planning des congés à remplir.',
      },
      {
        label: 'Modèle à remplir',
        title: 'Demande de congé',
        description: 'Un formulaire avec la réponse de l’employeur, et le solde de chacun calculé dans l’Excel.',
      },
      {
        label: 'Modèle à remplir',
        title: 'Planning hebdomadaire',
        description: 'Qui travaille quand, du lundi au dimanche, avec les heures et les totaux.',
      },
      {
        label: 'Test, 6 questions',
        title: `Quel logiciel de planning et de pointage${NBSP}?`,
        description: 'Le test compare les logiciels du marché et leurs prix 2026 selon votre équipe.',
      },
    ),
    pillsTitle: 'À lire aussi',
  },
  en: {
    eyebrow: 'Free tools',
    title: 'To plan your team’s year',
    cards: buildCards(
      {
        label: 'Excel and PDF template',
        title: '2027 calendar and leave planner',
        description: 'The year on one page, the working days of each month and a leave planner to fill in (in French).',
      },
      {
        label: 'Template to fill in',
        title: 'Leave request form',
        description: 'A form in French with the employer’s answer, and each person’s balance calculated in Excel.',
      },
      {
        label: 'Template to fill in',
        title: 'Weekly schedule',
        description: 'Who works when, Monday to Sunday, with hours and totals (in French).',
      },
      {
        label: 'Test, 6 questions',
        title: 'Which scheduling and time tracking software?',
        description: 'The test compares the software on the French market and its 2026 prices for your team.',
      },
    ),
    pillsTitle: 'Also useful',
  },
  es: {
    eyebrow: 'Herramientas gratuitas',
    title: 'Para preparar el año de tu equipo',
    cards: buildCards(
      {
        label: 'Plantilla Excel y PDF',
        title: 'Calendario 2027 y planificador de vacaciones',
        description:
          'El año en una página, los días laborables de cada mes y un planificador de vacaciones (en francés).',
      },
      {
        label: 'Plantilla para rellenar',
        title: 'Solicitud de vacaciones',
        description: 'Un formulario en francés con la respuesta de la empresa, y el saldo de cada persona en Excel.',
      },
      {
        label: 'Plantilla para rellenar',
        title: 'Planning semanal',
        description: 'Quién trabaja y cuándo, de lunes a domingo, con las horas y los totales (en francés).',
      },
      {
        label: 'Test, 6 preguntas',
        title: '¿Qué software de planificación y control horario?',
        description: 'El test compara los programas del mercado francés y sus precios de 2026 según tu equipo.',
      },
    ),
    pillsTitle: 'También te puede servir',
  },
}
