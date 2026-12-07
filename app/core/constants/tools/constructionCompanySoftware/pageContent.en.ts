import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  BUILDING_WORKS_QUOTE_SOURCE,
  CONSTRUCTION_COMPANY_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  CONSTRUCTION_COMPANY_PAGE_PROJECT_SLUG,
  CONSTRUCTION_COMPANY_PAGE_RELATED_ARTICLE_SLUGS,
  CONSTRUCTION_COMPANY_PAGE_SCREENSHOT_URL,
  CONSTRUCTION_COMPANY_PAGE_UPDATED_AT,
  E_INVOICING_CALENDAR_SOURCE,
  SITE_WASTE_ON_QUOTES_SOURCE,
} from '~/core/constants/tools/constructionCompanySoftware/pageShared'
import {
  DECENNIAL_INSURANCE_SOURCE,
  REDUCED_VAT_WORKS_SOURCE,
} from '~/core/constants/tools/plumbingHeatingSoftware/pageShared'
import {
  RETENTION_MONEY_SOURCE,
  WORKS_ACCEPTANCE_REPORT_TEMPLATE_PDF_PATH,
  WORKS_ACCEPTANCE_REPORT_TEMPLATE_ROUTE_NAME,
  WORKS_ACCEPTANCE_REPORT_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/worksAcceptanceReport/pageShared'

export const CONSTRUCTION_COMPANY_PAGE_CONTENT_EN: DibodevSoftwareToolPageContent = {
  meta: {
    title: 'Construction company software in France: 2026 prices',
    description:
      'Software for builders and renovation companies in France: 2026 prices (Tolteck, Obat, Batappli, Batigest…), quotes, invoices, job sites, free 6-question test.',
    inLanguage: 'en',
    schemaAbout: 'Management software for construction companies in France (masonry, renovation, finishing trades)',
  },
  breadcrumbLabel: 'Construction company software',
  shareImage: {
    titleLines: ['Which software for your', 'construction company?'],
    highlight: 'construction company',
    subtitle:
      'Six questions, 2026 prices of the construction software sold in France and a free handover report template',
    badge: 'Free test, in 2 minutes',
    icon: 'hammer',
    alt: 'Which software for your construction company? Free 6-question test, 2026 prices of quoting, invoicing and job tracking software in France, and a handover report template, on dibodev.fr',
  },
  hero: {
    titleBefore: 'Which software for your ',
    titleHighlight: 'construction company',
    titleAfter: '?',
    description:
      'Answer six questions about your team, your job sites and what takes up your time. Masonry, renovation or finishing trades, based on the French market the test tells you which kind of software to choose for your quotes, purchases, progress invoices, job tracking and invoices, and how much to budget.',
    reassurances: ['2 minutes', 'No sign-up, no email', 'Instant result'],
    authorIntro: 'Test designed by',
    authorBio:
      'a business software developer near Rennes, France. At Kodeva I built from scratch time-tracking software per job site, still used by small and mid-sized companies.',
    updatedAt: CONSTRUCTION_COMPANY_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'software',
    eyebrow: '2026 public prices',
    title: 'Construction software sold in France and its prices',
    intro:
      'The prices the publishers show on their own websites. All of them handle quotes and invoices. What changes from one plan to the next: job tracking, purchases, scheduling, team hours and the number of users included in the price.',
    productColumnLabel: 'Software',
    coverageColumnLabel: 'What it handles',
    priceColumnLabel: 'Public price',
    products: [
      {
        name: 'Tolteck',
        coverage:
          'Quotes and invoices, work item library, deposits, progress billing and retention money, margins, link with building material suppliers, e-invoicing (receiving and issuing); unlimited users and devices, works offline; no scheduling or job tracking announced',
        price: '€25 excl. VAT per month',
        priceCondition: '€19 excl. VAT per month paid yearly (€228 a year), a single plan, one-month free trial',
      },
      {
        name: 'Costructor',
        coverage:
          'Unlimited quotes and invoices and e-invoicing from the free plan; work item library and deposits (Pro); detailed progress invoices, retention money, purchases, purchase orders, stock, scheduling and job tracking (Business+); timesheets and clocking (Premium)',
        price: 'Free to €60 excl. VAT per month',
        priceCondition:
          'Starter free, Pro €15, Business+ €30 (2 employees included), Premium €60 (unlimited employees); €12.50, €25 and €50 excl. VAT per month paid yearly; extra user access €10 excl. VAT per month; no commitment',
      },
      {
        name: 'Batappli',
        coverage:
          'AI-assisted quotes (8 or 16 a month), deposits, progress invoices, import of supplier price lists, profitability tracking (Devis); stock, supplier orders and invoices, job tracking, maintenance contracts and online payment (Artisan)',
        price: '€39 or €79 excl. VAT per month',
        priceCondition:
          'Devis or Artisan, for 1 user; €19 per month per extra user; €9 per month per extra Batichiffrage price set; 10-day trial',
      },
      {
        name: 'Mediabat',
        coverage:
          'Quotes, invoices, deposits, progress invoices, quantity take-offs, VAT reverse charge, retention money, energy-saving grants (CEE), import of supplier catalogues; job tracking (progress, team hours, scheduling, final account, profitability), supplier invoices, mobile app',
        price: '€37 to €67 per month',
        priceCondition:
          'Excl. or incl. VAT not stated; with commitment (length not stated): PRO €37, VIP €67 with support; without commitment: PRO €47 (4 months minimum); extra user €15 per month; 15-day trial',
      },
      {
        name: 'Obat',
        coverage:
          'Unlimited quotes and invoices, 30,000 work items with prices and labour times, deposits, progress invoices, retention money, shared site costs (compte prorata), handover reports, direct cost and margin, e-invoicing (through Iopole); purchases, purchase orders, scheduling, time spent and profitability per job in the Croissance plan',
        price: '€49 to €129 excl. VAT per month',
        priceCondition:
          'Pro, Croissance or Booster for a VAT-registered company, €39 to €109 excl. VAT per month paid yearly; €32 to €95 excl. VAT per month for a micro-business not registered for VAT (€25 to €85 paid yearly); extra user licence €20 excl. VAT per month; no commitment on the monthly plan',
      },
      {
        name: 'Sage Batigest Connect',
        coverage:
          'Cost estimates, work item libraries, final accounts with variations, deposits and credit notes; simplified (Standard) or advanced (Premium) job tracking, gaps between planned, actual and invoiced; price lists of more than 700 manufacturers with the Sage e-tarif module; Windows only',
        price: '€36.08 to €122.25 excl. VAT per month',
        priceCondition:
          '“From” prices: Essentials (1 user), Standard €55.33 (up to 10), Premium (up to 50); demo on request',
      },
      {
        name: 'hemea Club Pro',
        coverage:
          'Quotes, invoices, price database, e-signature and dashboard (Essentiel); job tracking, subcontracting orders, MaPrimeRénov’ and CEE grant compliance (Pro); team scheduling and purchase orders announced as “coming soon”',
        price: '€59 to €199 excl. VAT per month',
        priceCondition:
          'Essentiel €59, Pro €99, Expert €199; €649, €990 or €1,990 excl. VAT paid yearly; reserved for companies with a turnover under €1 million; optional purchasing group, €990 excl. VAT a year per trade',
      },
      {
        name: 'EBP Bâtiment ELITE',
        coverage:
          'Quotes, orders and invoices by work phases, progress invoices, job tracking (planned, actual, gap), scheduling, time entry, supplier orders, stock, subcontractors, Batiprix and BatiChiffrage price libraries, Factur-X and Chorus Pro',
        price: 'On quote',
        priceCondition: 'Price not published on the publisher’s page',
      },
    ],
    calloutEmphasizedIntro: 'Before signing:',
    calloutText:
      'run a real job through the software. The quote for a bathroom or an extension with your work items, the customer’s VAT statement and the site waste section, the supplier orders, the team’s hours, two progress invoices with retention money, the handover report, and at the end the margin of the job, with nothing retyped.',
    calloutFootnote: 'Prices checked on 6 December 2026 on the publishers’ pricing pages. Non-exhaustive list.',
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'France in 2026',
    title:
      'Quotes, ten-year insurance, waste, VAT, retention money: what your construction software must track in France in 2026',
    intro:
      'In France, a detailed quote, the ten-year insurance certificate, site waste, reduced VAT, retention money and e-invoicing: in construction, the rules go through your quotes, your progress invoices and your invoices. Good software fills them in for you.',
    facts: [
      {
        contextLabel: 'Before the works',
        title: 'A detailed quote, compulsory in construction',
        text: 'Building works and repairs are among the activities where a quote is compulsory in France. It states at least its date, the name and address of the company, the customer’s name, the start date and duration of the works, the detailed breakdown of each service in quantity and unit price, labour, travel costs and the amount to pay excluding and including VAT.',
        sourceName: BUILDING_WORKS_QUOTE_SOURCE.name,
        sourceUrl: BUILDING_WORKS_QUOTE_SOURCE.url,
      },
      {
        contextLabel: 'With every quote and invoice',
        title: 'The ten-year insurance certificate',
        text: 'As a professional builder, you take out ten-year liability insurance (assurance décennale), and its certificate is attached to your quotes and invoices. Having no insurance is punished by 6 months’ imprisonment and a €75,000 fine, or one of the two. Subcontractors are not subject to it.',
        sourceName: DECENNIAL_INSURANCE_SOURCE.name,
        sourceUrl: DECENNIAL_INSURANCE_SOURCE.url,
      },
      {
        contextLabel: 'Since 1 July 2021',
        title: 'Site waste, costed on the quote',
        text: 'Quotes for the construction, renovation and demolition of buildings state an estimate of the quantity of waste, the sorting planned on site, the collection points (company name, address, type of facility) and an estimate of the removal cost. The deposit slip, signed with the collection point, is kept.',
        sourceName: SITE_WASTE_ON_QUOTES_SOURCE.name,
        sourceUrl: SITE_WASTE_ON_QUOTES_SOURCE.url,
      },
      {
        contextLabel: '10% or 5.5% VAT',
        title: 'The customer’s certification on the quote or the invoice',
        text: 'In a home completed more than 2 years ago, improvement, conversion, fitting-out and maintenance works are at 10%, energy renovation works at 5.5%, the rest at 20%. The customer certifies on the quote or the invoice that the conditions of the reduced rate are met.',
        sourceName: REDUCED_VAT_WORKS_SOURCE.name,
        sourceUrl: REDUCED_VAT_WORKS_SOURCE.url,
      },
      {
        contextLabel: 'Law of 16 July 1971',
        title: 'Retention money: 5% at most, released after one year',
        text: 'On a private works contract, the customer may retain up to 5% of each interim payment. The sum is placed with a third party, or replaced by a bank guarantee, and comes back to you one year after the handover, with or without snags, unless a reasoned objection is sent by registered letter. The rule also applies to subcontracting.',
        sourceName: RETENTION_MONEY_SOURCE.name,
        sourceUrl: RETENTION_MONEY_SOURCE.url,
      },
      {
        contextLabel: '1 September 2027',
        title: 'E-invoicing',
        text: 'Every French company must be able to receive e-invoices since 1 September 2026; small and mid-sized companies and micro-businesses will have to issue them from 1 September 2027.',
        sourceName: E_INVOICING_CALENDAR_SOURCE.name,
        sourceUrl: E_INVOICING_CALENDAR_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'What a custom tool does not replace:',
    calloutText:
      'your accounting software, nor the publishers’ price libraries (Batiprix, BatiChiffrage), nor your builders’ merchants’ catalogues. Invoices go to your accounts (export or Factur-X), and the tool imports your suppliers’ prices.',
  },
  freeTemplate: {
    anchorId: 'template',
    eyebrow: 'Free template',
    title: 'A handover report and a snag clearance report, ready to fill in',
    description:
      'The handover report (procès-verbal de réception) is signed at the end of the job, with or without snags, and starts the warranties; the clearance report then records that each snag has been fixed. In French: the PDF is printed; the Excel file tracks the clearance of each snag and calculates the end of the warranties and the release date of the retention money.',
    items: [
      'Handover report: parties, job site and contract, the customer’s decision in 3 boxes, 10 snag lines with photo and repair deadline, retention money, ten-year insurance, signatures',
      'Snag clearance report: one line per snag, work done, clearance date, the customer’s agreement, defects reported during the one-year completion warranty',
      'Warranty calendar (Excel): end of the completion warranty (1 year), of the two-year warranty and of the ten-year warranty, release of the retention money one year after the handover',
    ],
    downloads: [
      {
        label: 'Download the PDF template',
        href: WORKS_ACCEPTANCE_REPORT_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: WORKS_ACCEPTANCE_REPORT_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 sheets, calculated dates, in French',
      },
    ],
    footnote: 'Free to use and adapt to your job. It does not replace the advice of a lawyer or of your insurer.',
    pageLinkLabel: 'See the template page',
    pageLinkRouteName: WORKS_ACCEPTANCE_REPORT_TEMPLATE_ROUTE_NAME,
  },
  comparison: {
    eyebrow: 'The three options',
    title: 'Off-the-shelf software, an extension or a custom tool?',
    intro:
      'Each one has its place. The test points you in a direction; this table shows what you gain and what you accept with each one.',
    criterionLabel: 'Criterion',
    columns: ['Off-the-shelf software', 'Off-the-shelf software + extension', 'Custom tool'],
    rows: [
      {
        label: 'Price',
        cells: [
          {
            state: 'yes',
            text: 'Free to €199 excl. VAT per month depending on the publisher and the plan; €10 to €20 per month per extra user with four publishers',
          },
          { state: 'partial', text: 'Your subscription, plus €2,500 to €7,000 paid once' },
          { state: 'partial', text: '€5,000 to €15,000 paid once, plus €100 to €300 per month for maintenance' },
        ],
      },
      {
        label: 'Quotes, progress invoices, invoices',
        cells: [
          { state: 'yes', text: 'Included in construction software' },
          { state: 'yes', text: 'Stay in your current software' },
          { state: 'yes', text: 'Designed around your work items, your trades and your contracts' },
        ],
      },
      {
        label: 'From quote to margin: purchases, hours and subcontracting per job',
        cells: [
          { state: 'partial', text: 'In the higher plans with most publishers' },
          { state: 'yes', text: 'The extension adds the tracking your software lacks' },
          { state: 'yes', text: 'One tool, from the quote to the margin of each job' },
        ],
      },
      {
        label: 'Your rules: in-house work items, direct costs, progress invoices, retention money',
        cells: [
          { state: 'partial', text: 'Within the settings the publisher provides' },
          { state: 'yes', text: 'For the points the extension adds' },
          { state: 'yes', text: 'Designed around the way you work' },
        ],
      },
      {
        label: 'Getting started',
        cells: [
          { state: 'yes', text: 'A few days' },
          { state: 'partial', text: '2 to 6 weeks' },
          { state: 'partial', text: '5 to 20 weeks, in stages' },
        ],
      },
      {
        label: 'Your data',
        cells: [
          { state: 'partial', text: 'With the publisher, export depending on the software' },
          { state: 'partial', text: 'Split between the two tools' },
          { state: 'yes', text: 'Yours, code included' },
        ],
      },
    ],
    rowsShownOnSmallScreens: CONSTRUCTION_COMPANY_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: CONSTRUCTION_COMPANY_PAGE_PROJECT_SLUG,
    screenshotUrl: CONSTRUCTION_COMPANY_PAGE_SCREENSHOT_URL,
    showBrowserFrame: true,
    eyebrow: 'Already built',
    title: 'Time-tracking software per job site, already in production',
    description:
      'Gest-Time is the working-time software I built from scratch at Kodeva, during my work-study years. Teams enter their hours by project or job site on a tablet, and managers approve them every week. It is not construction software. But the cost price of a job comes in two halves: purchases, which you read on supplier invoices, and hours, which have to be counted. Gest-Time already does the second.',
    highlights: [
      'Hours entered by job site, designed for tablets',
      'Weekly approval, alerts on missing hours',
      'Reporting by project, Excel and PDF exports',
    ],
    linkLabel: 'See the Gest-Time project',
    imageAlt: 'Gest-Time report: hours, absences and travel time by employee and by week, with Excel export',
    browserBarCaption: 'Gest-Time · hours report by employee',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Construction software: your questions',
    questions: [
      {
        question: 'How much does construction software cost in France?',
        answer:
          'From €0 to €199 excl. VAT per month depending on the publisher and the plan. Costructor has a free Starter plan, then €15, €30 or €60 excl. VAT per month. Tolteck costs €25 excl. VAT per month (€19 paid yearly), Batappli €39 or €79 excl. VAT, Obat €49 to €129 excl. VAT (€39 to €109 paid yearly), Sage Batigest Connect €36.08 to €122.25 excl. VAT, hemea Club Pro €59 to €199 excl. VAT. Mediabat shows €37 to €67 per month, without stating whether VAT is included, and Extrabat charges per user: €49, €69 or €99 excl. VAT per month. EBP Bâtiment ELITE is on quote (prices checked on 6 December 2026). A custom extension costs €2,500 to €7,000 paid once, a complete tool €5,000 to €15,000, then €100 to €300 per month for maintenance.',
      },
      {
        question: 'Which quoting software for a builder or a renovation company?',
        answer:
          'First look at where your prices come from. Obat announces 30,000 work items with their prices and labour times, Tolteck a built-in work item library, and Batappli includes one Batichiffrage price set of your choice (€9 per month per extra set). The Batichiffrage library is an option at Mediabat, Batiprix a paid add-on at hemea (included in the Expert plan), and EBP Bâtiment ELITE offers both. If you mostly buy from manufacturers, Sage Batigest Connect announces the price lists of more than 700 manufacturers with its e-tarif module. Then check that your own prices and labour times can be saved in the library: that is what makes a quote accurate.',
      },
      {
        question: 'Is there free construction software?',
        answer:
          'Among the software compared here, only one: Costructor’s Starter plan is free, with unlimited quotes and invoices and e-invoicing. The work item library requires the Pro plan (€15 excl. VAT per month), detailed progress invoices and job tracking the Business+ plan (€30 excl. VAT). Other publishers can be tried for free: one month at Tolteck, 15 days at Mediabat, 10 days at Batappli. To start, the free template on this page (handover report and snag clearance report, as PDF and Excel, in French) gets a small company by.',
      },
      {
        question: 'Which software handles progress invoices and retention money?',
        answer:
          'Obat announces progress invoices, detailed progress invoices, retention money and shared site costs (compte prorata) in all its plans. Tolteck announces progress billing and retention money, Mediabat progress invoices, retention money and the final account (DGD), Batappli progress invoices from the Devis plan. At Costructor, detailed progress invoices and retention money tracking require the Business+ plan. Sage Batigest Connect announces final accounts with variation management. The French rule to follow: the retention does not exceed 5% of each interim payment and comes back to the company one year after the handover, unless a reasoned objection is sent (law of 16 July 1971).',
      },
      {
        question: 'Which software for job tracking and team hours?',
        answer:
          'Job tracking is rarely in the first plan. At Obat, scheduling, time spent and profitability per job come with the Croissance plan (€79 excl. VAT per month, €69 paid yearly). At Costructor, scheduling and job tracking require the Business+ plan, timesheets and clocking the Premium plan. At Batappli, job tracking is in the Artisan plan, at hemea in the Pro plan, at Sage Batigest Connect from the Standard plan. Mediabat announces progress, team hours and scheduling in its full version. Tolteck announces neither scheduling nor job tracking.',
      },
      {
        question: 'What must a works quote state in France?',
        answer:
          'At least: the date of the quote, the name and address of the company, the customer’s name, the start date and duration of the works, the detailed breakdown of each service and product in quantity and unit price, the price of labour and travel costs if any, and the amount to pay excluding and including VAT (economie.gouv.fr). In construction, add the ten-year insurance certificate attached to the quote, the customer’s statement for 10% or 5.5% VAT, and the management of site waste: estimated quantity, sorting, collection points and cost. Leaving waste out of the quote carries a fine of up to €3,000 for an individual and €15,000 for a company (article L541-21-2-3 of the French Environment Code).',
      },
      {
        question: 'Which VAT rate applies to renovation works in France?',
        answer:
          'In a home completed more than 2 years ago: 10% for improvement, conversion, fitting-out and maintenance works, 5.5% for energy renovation works, and 20% for the rest (Entreprendre.Service-Public.fr, page checked on 21 February 2026). The customer certifies on the quote or the invoice that the conditions of the reduced rate are met; the French tax doctrine (BOFiP) publishes models of this statement (BOI-LETTRE-000280). Your software must therefore handle VAT per line and print the statement on the quote.',
      },
      {
        question: 'In subcontracting, who invoices the VAT?',
        answer:
          'For building construction works carried out under a subcontract in France, the subcontractor does not charge VAT to the company that entrusts it with the works: its invoice is exclusive of VAT and bears the word “autoliquidation” (reverse charge). The main contractor declares and pays the VAT (Entreprendre.Service-Public.fr, page checked on 23 September 2026). Mediabat lists the reverse charge among its features; for the other software, ask before signing.',
      },
      {
        question: 'Which warranties after the handover of the works?',
        answer:
          'Three warranties start at the handover (réception): the completion warranty (1 year, for the snags in the report and the defects appearing during the year), the two-year warranty (for detachable equipment) and the ten-year warranty (for what compromises the soundness of the structure or makes it unfit for use). The dated and signed handover report sets this starting point: it is the free template on this page, with the snags and their clearance (Service-Public.fr, page checked on 25 September 2026).',
      },
      {
        question: 'Is my construction software ready for French e-invoicing?',
        answer:
          'Every French company must be able to receive e-invoices since 1 September 2026, and small and mid-sized companies and micro-businesses will have to issue them from 1 September 2027. Tolteck announces receiving and issuing, Obat e-invoicing through Iopole, Costructor e-invoicing from its free plan, EBP Bâtiment ELITE the Factur-X format and Chorus Pro. Sage writes that Batigest Connect “will include” the features that comply with the reform. Mediabat’s pricing page does not mention it: ask the publisher.',
      },
      {
        question: 'Can my data be moved from my current software?',
        answer:
          'If your software exports your customers, jobs, work items and quotes to Excel or CSV, I import them into the new tool; it is planned in the quote. Check this export option before signing with a publisher.',
      },
    ],
  },
  relatedArticles: {
    title: 'Read next',
    slugs: CONSTRUCTION_COMPANY_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: 'Not sure which tool suits your company?',
    description:
      'Tell me about your job sites, your team and your current tools in a few lines. I reply within 24 hours, and if off-the-shelf software is enough for you, I will tell you.',
    button: 'Discuss my project',
  },
}
