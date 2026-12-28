import type { LocationQueryRaw } from 'vue-router'

/** Day the page was last updated and its outside facts were read. */
export const WORKS_COUNCIL_APP_SERVICE_UPDATED_ON: string = '2026-12-28'

/** French path of the page, the `@id` of its Service JSON-LD. */
export const WORKS_COUNCIL_APP_SERVICE_PAGE_PATH: string = '/application-cse-sur-mesure'

/** `topic` query value that makes the contact form open with the "build an app for our works council" message. */
export const WORKS_COUNCIL_APP_SERVICE_CONTACT_TOPIC: string = 'works-council-app'

/** Query of the contact page opened by the buttons of the service page: the topic writes the message, the budget stays open. */
export const WORKS_COUNCIL_APP_SERVICE_CONTACT_QUERY: LocationQueryRaw = {
  topic: WORKS_COUNCIL_APP_SERVICE_CONTACT_TOPIC,
  type: 'software',
  budget: 'unknown',
}

/** Kinds of service declared in the JSON-LD, in English as schema.org readers expect. */
export const WORKS_COUNCIL_APP_SERVICE_TYPES: string[] = [
  'Works council app development',
  'Employee information app',
  'Activity registration and booking software',
  'Reimbursement request management',
  'Progressive web app development',
  'Custom business software',
]

/** Starting prices of the JSON-LD offers in euros, in the order of the cards of the page (0 = free first opinion). */
export const WORKS_COUNCIL_APP_SERVICE_OFFER_PRICES_EUR: number[] = [0, 5000, 2500, 100]

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const WORKS_COUNCIL_APP_SERVICE_RELATED_ARTICLE_SLUGS: string[] = [
  'logiciel-metier-saas-etagere-ou-sur-mesure',
  'logiciel-reservation-en-ligne-sur-mesure-loisirs',
  'application-metier-sur-mesure-guide-tpe-pme',
  'creer-application-mobile-rennes-etapes-prix',
  'developpement-logiciel-b2b-sur-mesure-prix',
]

/**
 * Pages quoted by the page, read on 28 December 2026:
 * Service Public "Un salarié peut-il encore profiter du CSE…" (checked on 11 September 2026: the social and cultural activities are for employees, their families and interns; the CSE may vary the benefits by criteria such as income or the age of the children, but may not set any seniority condition);
 * Service Public Entreprendre "Critère d'ancienneté et CSE" (updated on 8 December 2026: seniority condition forbidden after a ruling of the Cour de cassation, compliance deadline 31 December 2026);
 * Urssaf "Règles applicables aux prestations versées par le CSE" (no distinction based on the employment contract, job category, working time or presence; the amount may vary by objective, predetermined social criteria such as the family quotient or the reference tax income, without depriving some employees of the benefit; the criteria must be known to everyone in the company; seniority deadline 31 December 2026);
 * Leeto pricing page (prices on quote, based on headcount and chosen offer; catalogue of more than 500,000 offers; mobile app; reimbursement on invoice);
 * UniCSE "Combien coûte une plateforme CSE" (updated on 11 October 2026: subscription based on the size of the committee and the modules, no amount displayed, proposal after a meeting; almost no vendor displays its prices);
 * UniCSE "Subventions CSE" (amounts can vary by family quotient);
 * UniCSE "Site et espace CSE" (news, documents, online registrations with a maximum number of participants);
 * HappyPal home page (subsidies, news feed, registrations for events and trips, mobile app, "Demander un devis", no amount displayed);
 * Pluxee "Billetterie CSE" (60,000 events, subsidies and eligibility criteria set by the CSE, "Obtenir un devis", no amount displayed).
 */
export const WORKS_COUNCIL_APP_SERVICE_OFFICIAL_SOURCES: string[] = [
  'https://www.service-public.gouv.fr/particuliers/vosdroits/F13479',
  'https://entreprendre.service-public.gouv.fr/actualites/A18665',
  'https://www.urssaf.fr/accueil/employeur/gerer-entreprise/comite-social-et-economique/regle-prestations-cse.html',
  'https://www.leeto.co/tarifs',
  'https://www.uni-cse.fr/combien-coute-une-plateforme-cse/',
  'https://www.uni-cse.fr/subventions-cse/',
  'https://www.uni-cse.fr/site-espace-cse/',
  'https://www.happypal.fr/',
  'https://www.pluxee.fr/produits/titres-cadeaux/pluxee-billeterie-et-gestion-cse/',
]
