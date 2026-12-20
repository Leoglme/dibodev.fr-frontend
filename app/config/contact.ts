/**
 * Contact info used site-wide (phone, email, profiles).
 * Single source of truth for tel:/mailto: links and display.
 */

/** Numéro au format affichage (ex. 06 xx xx xx xx). */
export const PHONE_DISPLAY: string = '06 42 19 38 12'

/** Numéro au format E.164 pour tel: (sans espaces, avec indicatif). */
export const PHONE_E164: string = '+33642193812'

/** Public contact email address. */
export const CONTACT_EMAIL: string = 'contact@dibodev.fr'

/** Public Malt profile, which also hosts the client reviews. */
export const MALT_PROFILE_URL: string = 'https://www.malt.fr/profile/leoguillaume2'
/** Malt logo, shown beside the links to the profile and its reviews. */
export const MALT_LOGO_SRC: string = '/images/about/profiles/malt.png'
/** Google Business listing (map, opening hours and client reviews). */
export const GOOGLE_BUSINESS_URL: string = 'https://www.google.com/maps?cid=6567115254526097431'
/** Google Knowledge Graph entity of that listing (kgmid read on its Google panel on 27 October 2026). */
export const GOOGLE_KNOWLEDGE_GRAPH_URL: string = 'https://www.google.com/search?kgmid=/g/11zxfsxt6r'
/** Google Knowledge Graph entity of Léo himself (kgmid read on his person panel on 1 November 2026). */
export const PERSON_GOOGLE_KNOWLEDGE_GRAPH_URL: string = 'https://www.google.com/search?kgmid=/g/11p1cz5mnt'
/** Online booking page (Cal.com): a 30 min first call, by Google Meet or phone, chosen by the visitor. */
export const BOOKING_URL: string = 'https://cal.com/dibodev/premier-echange'
/** Short booking address shown as the link text. */
export const BOOKING_URL_DISPLAY: string = 'cal.com/dibodev'

/** Dibodev's listing in the France Num directory of the State (DGE), live since 26 October 2026. */
export const FRANCE_NUM_PROFILE_URL: string = 'https://www.francenum.gouv.fr/activateurs/dibodev'
/** France Num page that the brand guide asks activators to link from their website. */
export const FRANCE_NUM_ACTIVATOR_INFO_URL: string =
  'https://www.francenum.gouv.fr/experts-du-numerique/pourquoi-faire-appel-un-expert-du-numerique-reference-par-france-num'
/** Official "Activateur France Num" logo, shown as it is: the brand guide forbids any change to it. */
export const FRANCE_NUM_ACTIVATOR_LOGO_SRC: string = '/images/badges/logo-activateur-france-num.jpg'

/** Record of the company in the State's company directory: SIREN 988 307 906, registered under Léo Guillaume's name. */
export const COMPANY_DIRECTORY_PROFILE_URL: string =
  'https://annuaire-entreprises.data.gouv.fr/entreprise/leo-guillaume-988307906'
/** Listing of Dibodev in the service providers directory of the official Joomla site (listing 572). */
export const JOOMLA_DIRECTORY_LISTING_URL: string =
  'https://community.joomla.org/service-providers-directory/listings/572:dibodev.html'
/** Case study in which Storyblok, the CMS of the articles and projects of dibodev.fr, presents the site (in English). */
export const STORYBLOK_CASE_STUDY_URL: string = 'https://www.storyblok.com/cs/dibodev'
/** Wikidata item of Dibodev (Q141592139), with its SIREN, its founding date and its founder. */
export const WIKIDATA_URL: string = 'https://www.wikidata.org/wiki/Q141592139'
/** Léo Guillaume's GitHub profile, with his public code repositories. */
export const GITHUB_PROFILE_URL: string = 'https://github.com/Leoglme'
