import type { DibodevReliabilityPageContent } from '~/core/types/DibodevReliabilityPage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026 on the outside pages each proof links to (see `DIBODEV_RELIABILITY_PAGE_OFFICIAL_SOURCES`).
export const DIBODEV_RELIABILITY_PAGE_CONTENT_EN: DibodevReliabilityPageContent = {
  meta: {
    title: 'Is Dibodev reliable? Who does the work, what to check',
    description: `Dibodev is Léo Guillaume's sole proprietorship near Rennes, France: he does all the work himself and the code is yours. Free first opinion, €400 per day.`,
    inLanguage: 'en',
  },
  breadcrumbLabel: 'Is Dibodev reliable?',
  shareImage: {
    titleLines: ['Is Dibodev reliable?', 'Who does the work'],
    highlight: 'reliable',
    subtitle: 'What you can check yourself, with the links',
    badge: 'A single contact',
    alt: 'Is Dibodev reliable? Who does the work, and what you can check: the page of Léo Guillaume, freelance developer near Rennes',
  },
  hero: {
    titlePart1: 'Is Dibodev ',
    titleHighlight1: 'reliable',
    titlePart2: '? Who does the work, and what you can check',
    description: `I'm Léo Guillaume, a freelance developer near Rennes, in France, and Dibodev is my sole proprietorship, founded on 20 June 2025 and registered under SIREN number 988${NBSP}307${NBSP}906. I do the work myself, from the first conversation to maintenance, with no subcontracting. The code, the access and the accounts are in your name. Every point on this page links to a page you can check for yourself.`,
    ctaText: 'Discuss my project',
    secondaryCtaText: 'See what you can check',
    reassurances: [
      `Registered company, SIREN 988${NBSP}307${NBSP}906`,
      'A single contact, no subcontracting',
      'The code and access in your name',
    ],
  },
  proofs: {
    eyebrow: 'Check it yourself',
    title: 'What you can check without taking my word for it',
    intro: 'Each line links to the page where you can read it. Links checked on 20 December 2026.',
    nameColumnLabel: 'What',
    detailColumnLabel: 'What you will read there',
    linkColumnLabel: 'Where to check',
    items: {
      companyRegistration: {
        name: 'Company registration',
        detail: `A sole proprietorship in the name of Léo Guillaume, SIREN 988${NBSP}307${NBSP}906, founded on 20 June 2025, active, in Saint-Erblon (35230). The name Dibodev does not appear there: the company is registered under my own name.`,
        linkLabel: "Annuaire des Entreprises, the French government's company directory (in French)",
      },
      legalNotice: {
        name: 'Legal notice',
        detail: `The publisher of the site, Léo Guillaume, sole proprietor (micro-enterprise), the SIRET number 988${NBSP}307${NBSP}906${NBSP}00020 and the host, OVH.`,
        linkLabel: 'Legal notice of dibodev.fr',
      },
      franceNumListing: {
        name: 'Activateur France Num',
        detail:
          "Dibodev is listed in the directory of Activateurs France Num, the French government's initiative to help small businesses go digital, since October 2026.",
        linkLabel: 'Listing on francenum.gouv.fr (in French)',
      },
      joomlaDirectoryListing: {
        name: 'Joomla service providers directory',
        detail: 'Dibodev is listed in the service providers directory of the official Joomla website.',
        linkLabel: 'Listing on community.joomla.org',
      },
      pressArticle: {
        name: 'Press article',
        detail:
          'Bretagne Économique, the news outlet of the Brittany chambers of commerce, published a profile of me on 5 November 2026.',
        linkLabel: 'Read the article (in French)',
      },
      storyblokCaseStudy: {
        name: 'Storyblok case study',
        detail:
          'Storyblok, the CMS that manages the articles and projects of this site, features dibodev.fr among its case studies.',
        linkLabel: 'Read the case study',
      },
      maltReview: {
        name: 'Client review',
        detail: 'A 5 out of 5 review, left on 6 May 2026 on my Malt profile by the CTO of PrePeers.',
        linkLabel: 'See the review on Malt (in French)',
      },
      wikidataEntry: {
        name: 'Wikidata entry',
        detail:
          "Dibodev's entry gives its SIREN number, its founding date, its website and its founder, Léo Guillaume.",
        linkLabel: "Dibodev's Wikidata entry",
      },
      githubProfile: {
        name: 'Public code',
        detail: 'My GitHub profile, opened in November 2020, and my public code repositories.',
        linkLabel: 'GitHub profile',
      },
    },
  },
  ownership: {
    eyebrow: 'Code, access, accounts',
    title: 'What belongs to you',
    intro:
      'These commitments are already written on my service pages. Each card links to the page where you can read them again.',
    items: {
      codeAndAccess: {
        title: 'The code and access in your name',
        description: 'Domain name, hosting, administration, code: everything is in your name.',
        linkLabel: 'See the pricing page',
      },
      sourceCodeAndData: {
        title: 'A tool you own',
        description: 'The source code and your data are in your name, hosted wherever you want.',
        linkLabel: 'See the business software page',
      },
      repositoryAndStoreAccounts: {
        title: 'The repository and the accounts in your name',
        description:
          'The code is stored in a repository in your name, with the server access. For a mobile app, the Apple developer account and the Google Play account are created in the name of your business.',
        linkLabel: 'See the mobile app page',
      },
      optionalMaintenance: {
        title: 'Maintenance is not mandatory',
        description: 'You can change developer whenever you want, me included.',
        linkLabel: 'See the maintenance page',
      },
    },
  },
  limits: {
    eyebrow: 'The limits, said plainly',
    title: 'What to know before you hire me',
    intro: 'Working with a one-person company has limits. Here they are, with what makes up for them.',
    items: {
      singlePerson: {
        title: 'One person, but nothing locked with me',
        descriptionTemplate:
          'I work alone: if I am no longer available, no colleague takes over. But the code, the access and the accounts are in your name, and the code is written with common tools, such as Vue.js, Nuxt, TypeScript or Node.js, that another developer can take over. Taking over projects left by others is actually part of my work.',
        linkLabel: 'How I take over a project',
      },
      youngCompany: {
        title: 'A young company, not a new trade',
        descriptionTemplate:
          'Dibodev was founded in June 2025. A cook first, I retrained as a developer in 2017 and have been developing for {years} years. For {professionalYears} years, I have been building management software and platforms, first at Kodeva then Izidoor, and now at Dibodev.',
        linkLabel: 'Read my background',
      },
      fewPublicReviews: {
        title: 'Few public reviews, but projects to see',
        descriptionTemplate:
          'My Malt profile shows one review, 5 out of 5. Beyond that, my references are the projects presented on this site, with what was done for each one.',
        linkLabel: 'See the projects',
      },
    },
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Your questions before you hire me',
    questions: [
      {
        question: 'Is Dibodev reliable?',
        answer: `You can check it yourself. Dibodev is Léo Guillaume's sole proprietorship, in other words mine: founded on 20 June 2025 near Rennes, registered under SIREN number 988${NBSP}307${NBSP}906 and active according to the French government's company directory. Dibodev has been listed as an Activateur France Num since October 2026, Bretagne Économique, the news outlet of the Brittany chambers of commerce, published a profile of me on 5 November 2026, and a 5 out of 5 client review is published on my Malt profile. I have been developing since 2017, and the code, the access and the accounts of your projects are in your name.`,
      },
      {
        question: 'Who does the work?',
        answer:
          'Me, Léo Guillaume, and nobody else. I read your message, I reply, I design and build the tool, then I take care of maintenance if you want it. No sales rep, no project manager in between, no subcontracting.',
      },
      {
        question: 'Do I own the code?',
        answer:
          'Yes. Domain name, hosting, administration, code: everything is in your name. The code is stored in a repository in your name, with the server access, and for a mobile app, the Apple developer account and the Google Play account are created in the name of your business. You can change developer whenever you want, me included.',
      },
      {
        question: 'What happens if Léo is no longer available?',
        answer:
          'Nothing stays locked with me: the code, the access and the accounts are in your name, and you receive the source code, the hosting access and documentation. The code is written with common tools, such as Vue.js, Nuxt, TypeScript or Node.js, that another developer can take over: it is work I do myself for projects left by others. And maintenance is not mandatory.',
      },
      {
        question: 'Where is Dibodev, and does it work remotely?',
        answer:
          'Dibodev is based in Saint-Erblon, near Rennes, in Brittany (France). I only work remotely, anywhere in France: we talk by email first, by phone next.',
      },
      {
        question: 'How can I check the company?',
        answer: `Search for SIREN number 988${NBSP}307${NBSP}906 in the Annuaire des Entreprises, the French government's company directory (annuaire-entreprises.data.gouv.fr): you will find a sole proprietorship in the name of Léo Guillaume, active, founded on 20 June 2025 in Saint-Erblon. The name Dibodev does not appear there, because the company is registered under my own name: the SIREN number makes the link, and it is given in the legal notice of dibodev.fr and in Dibodev's Wikidata entry.`,
      },
      {
        question: 'Does Dibodev have professional liability insurance?',
        answer:
          'Yes. I have professional liability insurance (RC Pro, in France), under a policy taken out with Orus, and I send you the insurance certificate on request, before you sign or for the supplier registration of your purchasing department.',
      },
      {
        question: 'How is the price set?',
        answer: `In a quote, after a first conversation: nothing starts before you agree. The first opinion is free, within 48 hours. As a guide, custom business software costs €5,000 to €15,000, an automation or an AI agent starts at €2,500, maintenance costs €100 to €300 per month, and on a daily rate, I charge €400 per day. Net prices, VAT not applicable (article 293 B of the French tax code).`,
      },
    ],
  },
  relatedArticles: {
    title: 'Choosing a developer',
    intro: 'Guides to compare the options, plan the budget and know what you should receive.',
  },
  contactCta: {
    title: 'A question before you decide?',
    description:
      'I give you a free first opinion by email within 48 hours, then we talk on the phone if it helps. Ask me anything that makes you hesitate.',
    button: 'Ask for a free first opinion',
  },
  mobileContactBar: {
    text: 'A question before signing?',
    buttonLabel: 'Ask my question',
  },
}
