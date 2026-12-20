import type { LocationQueryRaw } from 'vue-router'
import type {
  DibodevReliabilityLimitKey,
  DibodevReliabilityOwnershipKey,
  DibodevReliabilityProofKey,
  DibodevReliabilityProofLink,
  DibodevReliabilitySitePageLink,
} from '~/core/types/DibodevReliabilityPage'
import {
  COMPANY_DIRECTORY_PROFILE_URL,
  FRANCE_NUM_PROFILE_URL,
  GITHUB_PROFILE_URL,
  JOOMLA_DIRECTORY_LISTING_URL,
  MALT_PROFILE_URL,
  STORYBLOK_CASE_STUDY_URL,
  WIKIDATA_URL,
} from '~/config/contact'
import { BRETAGNE_ECONOMIQUE_2026_ARTICLE } from '~/core/constants/pressArticles'

/** Day the page was last updated, which is also the day every link of the proofs table was checked. */
export const DIBODEV_RELIABILITY_PAGE_UPDATED_ON: string = '2026-12-20'

/** `location` sent with the PostHog events of the page; each block adds its own suffix (`_provider`, `_related`, `_contact_cta`, `_mobile_bar`). */
export const DIBODEV_RELIABILITY_PAGE_TRACKING_LOCATION: string = 'dibodev_reliability_page'

/** `topic` query value that makes the contact form open with the "a few questions before deciding" message. */
export const DIBODEV_RELIABILITY_PAGE_CONTACT_TOPIC: string = 'dibodev-reliability'

/** Query of the contact page opened by the buttons of the page: the topic writes the message, the kind of project is left to the visitor, the budget stays open. */
export const DIBODEV_RELIABILITY_PAGE_CONTACT_QUERY: LocationQueryRaw = {
  topic: DIBODEV_RELIABILITY_PAGE_CONTACT_TOPIC,
  budget: 'unknown',
}

/** Id of the proofs table, scrolled to by the secondary button of the page header. */
export const DIBODEV_RELIABILITY_PAGE_PROOFS_ANCHOR_ID: string = 'proofs'

/** Lines of the proofs table, in display order: official records first, then what others publish about Dibodev. */
export const DIBODEV_RELIABILITY_PAGE_PROOF_KEYS: DibodevReliabilityProofKey[] = [
  'companyRegistration',
  'legalNotice',
  'franceNumListing',
  'joomlaDirectoryListing',
  'pressArticle',
  'storyblokCaseStudy',
  'maltReview',
  'wikidataEntry',
  'githubProfile',
]

/** Page where each proof can be read; the legal notice is the only page of this site in the table. */
export const DIBODEV_RELIABILITY_PAGE_PROOF_LINKS: Record<DibodevReliabilityProofKey, DibodevReliabilityProofLink> = {
  companyRegistration: { kind: 'otherSite', url: COMPANY_DIRECTORY_PROFILE_URL },
  legalNotice: { kind: 'thisSite', routeName: 'legal' },
  franceNumListing: { kind: 'otherSite', url: FRANCE_NUM_PROFILE_URL },
  joomlaDirectoryListing: { kind: 'otherSite', url: JOOMLA_DIRECTORY_LISTING_URL },
  pressArticle: { kind: 'otherSite', url: BRETAGNE_ECONOMIQUE_2026_ARTICLE.url },
  storyblokCaseStudy: { kind: 'otherSite', url: STORYBLOK_CASE_STUDY_URL },
  maltReview: { kind: 'otherSite', url: MALT_PROFILE_URL },
  wikidataEntry: { kind: 'otherSite', url: WIKIDATA_URL },
  githubProfile: { kind: 'otherSite', url: GITHUB_PROFILE_URL },
}

/** Tiles of the "what belongs to you" section, in display order. */
export const DIBODEV_RELIABILITY_PAGE_OWNERSHIP_KEYS: DibodevReliabilityOwnershipKey[] = [
  'codeAndAccess',
  'sourceCodeAndData',
  'repositoryAndStoreAccounts',
  'optionalMaintenance',
]

/** Page of the site where each commitment is already written, with the anchor of its section. */
export const DIBODEV_RELIABILITY_PAGE_OWNERSHIP_PAGES: Record<
  DibodevReliabilityOwnershipKey,
  DibodevReliabilitySitePageLink
> = {
  codeAndAccess: { routeName: 'pricing', hash: '#included' },
  sourceCodeAndData: { routeName: 'custom-business-software', hash: '#guarantees' },
  repositoryAndStoreAccounts: { routeName: 'mobile-app-service', hash: '' },
  optionalMaintenance: { routeName: 'maintenance-service', hash: '' },
}

/** Tiles of the limits section, in display order. */
export const DIBODEV_RELIABILITY_PAGE_LIMIT_KEYS: DibodevReliabilityLimitKey[] = [
  'singlePerson',
  'youngCompany',
  'fewPublicReviews',
]

/** Page that tells more about each limit: the takeover service, the career on the About page, the projects. */
export const DIBODEV_RELIABILITY_PAGE_LIMIT_PAGES: Record<DibodevReliabilityLimitKey, DibodevReliabilitySitePageLink> =
  {
    singlePerson: { routeName: 'project-takeover-service', hash: '' },
    youngCompany: { routeName: 'about', hash: '' },
    fewPublicReviews: { routeName: 'projects', hash: '' },
  }

/** Articles listed at the bottom of the page; the untranslated or unpublished ones are left out automatically. */
export const DIBODEV_RELIABILITY_PAGE_RELATED_ARTICLE_SLUGS: string[] = [
  'freelance-ou-agence-rennes-outil-metier-sur-mesure',
  'application-metier-sur-mesure-guide-tpe-pme',
  'developpement-logiciel-b2b-sur-mesure-prix',
]

/**
 * Outside pages read on 20 December 2026 for the facts of the page:
 * the State's company search API, which feeds annuaire-entreprises.data.gouv.fr (the directory page itself asks browsers for a human check): SIREN 988 307 906, "LEO GUILLAUME", individual entrepreneur (legal category 1000), created on 20 June 2025, active, head office in Saint-Erblon (35230), APE 62.01Z, no trade name nor sign (so "Dibodev" is not shown);
 * France Num activator listing "Dibodev" (live, updated on 17 December 2026, Saint-Erblon and Rennes);
 * Joomla Service Providers Directory listing 572 "Dibodev" (live, Rennes, France, link to dibodev.fr);
 * Bretagne Économique article "Les IA développés par le Rennais Léo Guillaume séduisent les entreprises", 5 November 2026, by Véronique Maignant (cook first, self-taught programmer in 2017, Epitech Rennes, Kodeva, Izidoor, Dibodev in 2025);
 * Storyblok case study "Dibodev" (dibodev.fr built with Nuxt 4, TypeScript and Storyblok);
 * Malt profile: one review, 5.0, left on 6 May 2026 by the CTO of PrePeers;
 * Wikidata Q141592139: SIREN 988307906, inception 20 June 2025, founder Q141592129, website https://dibodev.fr;
 * GitHub profile Leoglme: "Léo Guillaume", created on 9 November 2020, public repositories.
 */
export const DIBODEV_RELIABILITY_PAGE_OFFICIAL_SOURCES: string[] = [
  'https://recherche-entreprises.api.gouv.fr/search?q=988307906',
  COMPANY_DIRECTORY_PROFILE_URL,
  FRANCE_NUM_PROFILE_URL,
  JOOMLA_DIRECTORY_LISTING_URL,
  BRETAGNE_ECONOMIQUE_2026_ARTICLE.url,
  STORYBLOK_CASE_STUDY_URL,
  MALT_PROFILE_URL,
  WIKIDATA_URL,
  GITHUB_PROFILE_URL,
]
