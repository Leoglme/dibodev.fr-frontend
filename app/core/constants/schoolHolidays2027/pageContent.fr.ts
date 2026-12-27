import type { DibodevSchoolHolidays2027PageContent } from '~/core/types/DibodevSchoolHolidays2027Page'
import { SCHOOL_HOLIDAYS_SOURCE } from '~/core/constants/freeTemplates/calendar2027/pageShared'
import {
  PAID_LEAVE_DATES_SOURCE,
  SCHOOL_CALENDAR_MINISTRY_SOURCE,
  SCHOOL_CALENDAR_OPEN_DATA_SOURCE,
} from '~/core/constants/schoolHolidays2027/pageShared'
import { NBSP } from '~/core/constants/typography'

/** French content of the 2027 school holidays page; official pages read on 28 December 2026. */
export const SCHOOL_HOLIDAYS_2027_PAGE_CONTENT_FR: DibodevSchoolHolidays2027PageContent = {
  meta: {
    title: `Vacances scolaires 2027${NBSP}: dates des zones A, B et C`,
    description: `Hiver, printemps, pont de l’Ascension, été, Toussaint, Noël${NBSP}: les dates officielles des vacances scolaires 2027 par zone, et comment prévoir les congés.`,
    inLanguage: 'fr-FR',
    schemaAbout: 'Dates des vacances scolaires 2027 en France pour les zones A, B et C',
  },
  breadcrumbLabel: 'Vacances scolaires 2027',
  hero: {
    titlePart1: `Vacances scolaires 2027${NBSP}: `,
    titleHighlight: 'les dates des zones A, B et C',
    titlePart2: ' pour préparer les congés de l’équipe',
    description:
      'Toutes les vacances de l’année 2027, de janvier à Noël, zone par zone. Avec les semaines où une partie de votre équipe risque de demander ses congés en même temps.',
    cta: 'Voir les dates',
    ctaSecondary: 'Télécharger le calendrier 2027',
    reassurances: ['Dates publiées par le ministère', `Relues le 28${NBSP}décembre 2026`, 'Zones A, B et C'],
    stats: [
      { value: `6${NBSP}février`, label: 'premier départ en hiver, zone C' },
      { value: `3${NBSP}juillet`, label: 'début des vacances d’été' },
      { value: `2${NBSP}septembre`, label: 'rentrée des élèves' },
    ],
  },
  zoneLabelTemplate: `Zone${NBSP}{zone}`,
  dates: {
    eyebrow: 'Les dates',
    title: 'Les vacances scolaires de 2027, zone par zone',
    intro:
      'Les trois zones partent à des dates différentes en hiver et au printemps. Le reste de l’année, elles ont les mêmes vacances.',
    holidayColumnLabel: 'Vacances',
    backToSchoolTemplate: 'Reprise le {day}',
    noClassLabel: 'Pas de classe ce jour-là',
    items: {
      christmas2026: 'Noël 2026 (fin en janvier)',
      winter: 'Hiver',
      spring: 'Printemps',
      ascension: 'Pont de l’Ascension',
      summer: 'Été',
      allSaints: 'Toussaint',
      christmas2027: 'Noël 2027',
    },
    callout: {
      emphasizedIntro: `Comment lire ces dates${NBSP}:`,
      text: 'les vacances commencent après la classe le jour indiqué. Un élève qui n’a pas cours le samedi est donc en vacances dès le vendredi soir. Les cours reprennent le matin du jour de reprise.',
      footnote: `Dates publiées par le ministère, relues le 28${NBSP}décembre 2026. La Toussaint et Noël 2027 viennent du calendrier 2027-2028, fixé par l’arrêté du 21${NBSP}juillet 2026.`,
    },
  },
  zones: {
    eyebrow: 'Les zones',
    title: 'Quelle zone pour votre académie',
    intro: 'La zone dépend de l’académie de l’école, pas de l’adresse de l’entreprise.',
    zoneColumnLabel: 'Zone',
    academiesColumnLabel: 'Académies',
    academies: {
      A: 'Besançon, Bordeaux, Clermont-Ferrand, Dijon, Grenoble, Limoges, Lyon, Poitiers',
      B: 'Aix-Marseille, Amiens, Lille, Nancy-Metz, Nantes, Nice, Normandie, Orléans-Tours, Reims, Rennes, Strasbourg',
      C: 'Créteil, Montpellier, Paris, Toulouse, Versailles',
    },
    callout: {
      emphasizedIntro: `Corse et outre-mer${NBSP}:`,
      text: 'ces académies ont leur propre calendrier. Consultez la page du ministère, en lien dans les sources plus bas.',
      footnote: '',
    },
  },
  weeks: {
    eyebrow: 'Semaine par semaine',
    title: 'Les semaines où tout le monde demande ses congés',
    intro:
      'Si vos salariés ont des enfants dans des zones différentes, regardez les semaines où deux zones se croisent. L’été, la Toussaint et Noël concernent tout le monde.',
    weeksColumnLabel: 'Semaines',
    zonesColumnLabel: 'En vacances',
    zoneListConjunction: 'et',
    singleZoneTemplate: `Zone${NBSP}{zones} seulement`,
    severalZonesTemplate: `Zones${NBSP}{zones}`,
    allZonesLabel: 'Les trois zones',
  },
  leavePlanning: {
    eyebrow: 'Pour l’employeur',
    title: 'S’en servir pour le planning des congés',
    intro: 'Quatre gestes simples pour éviter que toute l’équipe parte la même semaine.',
    steps: {
      askZones: {
        title: 'Demandez à chacun ses contraintes',
        description:
          'Une équipe peut avoir des enfants dans deux zones, surtout près d’une limite d’académie. Notez les zones utiles, puis reportez les congés sur un calendrier commun. Notre modèle Excel affiche déjà les trois zones.',
        linkLabel: 'Prendre le calendrier 2027',
      },
      announcePeriod: {
        title: 'Annoncez la période des congés à temps',
        description: `La période des congés payés doit être annoncée au moins 2${NBSP}mois avant son ouverture. Si elle s’ouvre le 1er${NBSP}mai, prévenez donc avant le 1er${NBSP}mars 2027. Pensez aussi aux ponts de mai et de novembre.`,
        linkLabel: 'Voir les jours fériés et les ponts 2027',
      },
      setOrder: {
        title: 'Fixez l’ordre des départs',
        description: `Sans accord dans l’entreprise ou la branche, l’employeur tient compte de la situation de famille, de l’ancienneté et d’un éventuel autre emploi. Chacun doit connaître ses dates au moins 1${NBSP}mois avant de partir. Vérifiez ensuite qui reste, semaine par semaine.`,
        linkLabel: 'Prendre le planning hebdomadaire',
      },
      writtenRequest: {
        title: 'Gardez une trace de chaque demande',
        description:
          'Une demande écrite, avec la date de réception et votre réponse, évite les malentendus quand deux personnes veulent la même semaine.',
        linkLabel: 'Prendre le modèle de demande de congé',
      },
    },
  },
  sources: {
    eyebrow: 'Sources',
    title: 'D’où viennent ces dates',
    intro: `Les pages officielles, relues le 28${NBSP}décembre 2026.`,
    facts: [
      {
        contextLabel: 'Janvier à août 2027',
        title: 'Calendrier scolaire 2026-2027',
        text: `Fixé par l’arrêté du 22${NBSP}octobre 2025. Il donne l’hiver, le printemps, le vendredi 7${NBSP}mai sans classe et le début de l’été, le samedi 3${NBSP}juillet 2027.`,
        sourceName: SCHOOL_HOLIDAYS_SOURCE.name,
        sourceUrl: SCHOOL_HOLIDAYS_SOURCE.url,
      },
      {
        contextLabel: 'Septembre à décembre 2027',
        title: 'Calendrier scolaire 2027-2028',
        text: `Fixé par l’arrêté du 21${NBSP}juillet 2026. Il donne la rentrée des élèves du jeudi 2${NBSP}septembre 2027, la Toussaint et Noël. Les mêmes dates figurent dans les données ouvertes du ministère.`,
        sourceName: SCHOOL_CALENDAR_OPEN_DATA_SOURCE.name,
        sourceUrl: SCHOOL_CALENDAR_OPEN_DATA_SOURCE.url,
      },
      {
        contextLabel: 'Corse et outre-mer',
        title: 'Un calendrier à part',
        text: 'Le ministère publie le calendrier de chaque territoire. Service-Public indique que celui de 2027-2028 n’est pas encore connu pour la Corse et l’outre-mer.',
        sourceName: SCHOOL_CALENDAR_MINISTRY_SOURCE.name,
        sourceUrl: SCHOOL_CALENDAR_MINISTRY_SOURCE.url,
      },
      {
        contextLabel: 'Secteur privé',
        title: `Congés payés${NBSP}: la période et l’ordre des départs`,
        text: 'Service-Public détaille les délais, les critères pour fixer l’ordre des départs et le droit des couples mariés ou pacsés de la même entreprise à un congé simultané.',
        sourceName: PAID_LEAVE_DATES_SOURCE.name,
        sourceUrl: PAID_LEAVE_DATES_SOURCE.url,
      },
    ],
    author: {
      emphasizedIntro: `Qui tient cette page${NBSP}:`,
      text: 'Léo Guillaume (Dibodev), développeur de logiciels de gestion près de Rennes. Le tableau des semaines est calculé à partir des dates officielles.',
      footnote:
        'Un calendrier scolaire peut être modifié. Avant une décision importante, vérifiez la date sur la page officielle.',
    },
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Vacances scolaires 2027${NBSP}: vos questions`,
    questions: [
      {
        question: `Quelles sont les dates des vacances de février 2027${NBSP}?`,
        answer: `Zone${NBSP}C${NBSP}: du samedi 6 au lundi 22${NBSP}février. Zone${NBSP}A${NBSP}: du samedi 13${NBSP}février au lundi 1er${NBSP}mars. Zone${NBSP}B${NBSP}: du samedi 20${NBSP}février au lundi 8${NBSP}mars. Le lundi est le jour de la reprise des cours.`,
      },
      {
        question: `Quand sont les vacances de Pâques 2027${NBSP}?`,
        answer: `Les vacances de printemps commencent le samedi 3${NBSP}avril en zone${NBSP}C, le 10${NBSP}avril en zone${NBSP}A et le 17${NBSP}avril en zone${NBSP}B, pour deux semaines. Le lundi de Pâques, le 29${NBSP}mars 2027, tombe avant les vacances des trois zones.`,
      },
      {
        question: `Quand commencent les vacances d’été 2027${NBSP}?`,
        answer: `Le samedi 3${NBSP}juillet 2027 pour les zones A, B et C. La rentrée des élèves est le jeudi 2${NBSP}septembre 2027.`,
      },
      {
        question: `Y a-t-il école le vendredi 7${NBSP}mai 2027${NBSP}?`,
        answer: `Non, il n’y a pas classe ce vendredi dans les zones A, B et C. Avec l’Ascension le jeudi 6${NBSP}mai et le 8${NBSP}mai un samedi, les élèves ont quatre jours de repos. Dans l’entreprise, ce pont n’est pas automatique.`,
      },
      {
        question: `Quelles sont les dates des vacances de la Toussaint et de Noël 2027${NBSP}?`,
        answer: `Pour les trois zones, la Toussaint va du samedi 23${NBSP}octobre au lundi 8${NBSP}novembre 2027, et Noël du samedi 18${NBSP}décembre 2027 au lundi 3${NBSP}janvier 2028. Le lundi est le jour de la reprise.`,
      },
      {
        question: `Paris, Lyon, Marseille, Rennes${NBSP}: quelle zone${NBSP}?`,
        answer: `Paris est en zone${NBSP}C, avec Créteil et Versailles. Lyon est en zone${NBSP}A. Marseille et Rennes sont en zone${NBSP}B, comme Lille, Nantes, Nice et Strasbourg.`,
      },
      {
        question: `Un employeur peut-il refuser des congés pendant les vacances scolaires${NBSP}?`,
        answer:
          'Oui. Sans accord sur le sujet, c’est l’employeur qui fixe les dates et l’ordre des départs. Il tient compte de la situation de famille, de l’ancienneté et d’un éventuel autre emploi. Une fois les dates données, il ne peut plus les changer moins d’un mois avant le départ, sauf circonstances exceptionnelles.',
      },
    ],
  },
  contactCta: {
    title: `Le planning des congés déborde du tableur${NBSP}?`,
    description: `Je suis Léo Guillaume (Dibodev). Je développe des outils de planning, de congés et de pointage sur mesure${NBSP}: 2${NBSP}500 à 7${NBSP}000${NBSP}€ pour un complément à votre logiciel, 5${NBSP}000 à 15${NBSP}000${NBSP}€ pour un outil complet. Le premier avis est gratuit.`,
    button: 'Demander un avis gratuit',
  },
}
