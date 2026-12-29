import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Prices read on 6 December 2026 in the site's own pages (pricing page, llms.txt); no outside legal or publisher fact is stated.
export const BUSINESS_DASHBOARD_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build a dashboard from all my business software?',
    description:
      'Figures spread across your till, accounting, payroll and scheduling? Léo Guillaume (Dibodev) gathers them in one custom dashboard, remotely.',
    serviceName: 'Custom dashboard that gathers the figures of several software tools',
  },
  breadcrumbLabel: 'Custom business dashboard',
  shareImage: {
    titleLines: ['Your figures live in 4 software tools?', 'I gather them'],
    highlight: 'I gather them',
    subtitle: 'Till, invoicing, accounting, payroll, scheduling: one single dashboard',
    badge: 'Free first opinion within 48 h',
    alt: 'Your figures live in several software tools? I gather them in one custom dashboard, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can gather the figures of all your software? ',
    titleHighlight1: 'I build your dashboard',
    titlePart2: ', made to measure',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I work remotely anywhere in France. I build online dashboards that fetch the figures of your software on their own (till or invoicing, accounting, payroll, scheduling), sort them by site or by activity and compare them with last month, last year and your budget. It starts with a free first opinion within 48 hours, by email; a dashboard that reads one or two software tools costs €2,500 to €7,000, on a quote by options, and nothing is built before you agree on a price.',
    ctaText: 'Ask for a first opinion',
    secondaryCtaText: 'See the price guide',
    reassurances: ['Free first opinion within 48 h', 'You keep your software', 'Nothing built without your agreement'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on how many tools there are and what they let you read',
    intro:
      'I cannot price a dashboard before knowing where your figures come from: it all depends on what each software tool lets you read. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You write me the names of your software tools and the figures you copy by hand today. Within 48 hours, I tell you by email what each tool lets you read, what will still have to be exported by hand, and whether the statistics screen you already have is enough. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Dashboard plugged into one or two software tools',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'This is the price of an add-on plugged into existing software. For example, invoicing and accounting on one screen: revenue, margin, cash and late invoices, compared with last month and last year. Paid once, on top of your current subscriptions.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
      {
        title: 'Custom management tool',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'When the figures come from several software tools and several sites: access rights per person, comparison with the budget, history, alerts. This is the price of a business application, custom management software, for most small and medium businesses.',
        isHighlighted: false,
        link: { label: 'The custom business software offer', to: '/en/custom-business-software-rennes' },
      },
    ],
    notes: [
      'If a well-kept spreadsheet or the statistics screen of your software is enough, I tell you so in the first opinion: you have nothing to order from me.',
      'Maintenance afterwards, if you wish: €100 to €300 per month.',
      'These are guide prices, not a quote: the price of your dashboard is written in the quote by options, after I have seen your software.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Ask for a first opinion',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Retyping from one tool to another? Connect two software tools',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every project',
    title: 'What stays the same, whatever your software',
    intro: 'A dashboard is only useful if you can trust its figures. Hence these precautions.',
    items: [
      {
        title: 'Nothing is built before you agree',
        description:
          'The first opinion and the review are a reading. The work starts when you have said yes to a price.',
      },
      {
        title: 'The dashboard reads, it writes nothing',
        description:
          'Your software does not change. Your team keeps typing where it types today, and the dashboard only reads.',
      },
      {
        title: 'Every figure has a written definition',
        description:
          'What you call margin, the period, with or without tax, the tool that is the reference: it is written down before any development, so everyone reads the same thing.',
      },
      {
        title: 'Checked against a closed month',
        description:
          'Before it goes live, the dashboard is compared with your figures for a month that is already over. It opens to your team when both match.',
      },
      {
        title: 'Access and code stay yours',
        description:
          'The access keys to your software are created in your name, the code is stored in a repository in your name, and you decide who sees what. You can change developer whenever you want, me included.',
      },
      {
        title: 'Written report',
        description:
          'Where each figure comes from, how it is calculated, when it is updated and what to do if a tool stops answering, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small or medium business whose figures sit in three or four software tools, where someone copies them by hand to see them together.',
    items: [
      {
        title: 'Monday morning goes into copying figures',
        description:
          'Someone opens the till or invoicing, the accounting, the payroll and the schedule, and copies figures into a spreadsheet. The table arrives late, with mistakes, and compares neither with the budget nor with last year. That spreadsheet is what I replace.',
      },
      {
        title: 'Several sites, a total to redo every week',
        description:
          'Three shops, two branches, several worksites. Each one has its figures, and the total only exists in someone’s file. The dashboard sorts everything by site or by activity, and adds it up on its own.',
      },
      {
        title: 'Hours, payroll and revenue side by side',
        description:
          'The schedule says how many hours were worked, payroll what they cost, invoicing what they brought in. On the same screen, these three figures show the share of payroll in your revenue, week after week.',
      },
      {
        title: 'Cash and late payments',
        description:
          'The balance expected at the end of the month and the invoices that are slow to be paid sit in invoicing and accounting. Nobody looks at them together. The dashboard puts them side by side, with the list of late customers.',
      },
      {
        title: 'Your figures arrive in Excel files',
        description:
          'An export of the accounts, a sales tracker, a timesheet: every month, someone opens the files and redraws the same charts. You drop in the new file, and the dashboard updates the charts.',
        link: { label: 'With Microsoft 365: an app in Power Apps', to: '/en/freelance-power-apps-developer' },
      },
      {
        title: 'Already done for an accounting firm',
        description:
          'At Kodeva, between 2020 and 2022, I worked on an app in Power Apps for Initia and Prolib, a firm in Rennes: charts on the firm’s accounts and figures, built from their own files.',
      },
      {
        title: 'What I have already built',
        description:
          'Gest-Time tracks working time, with timesheets, hours per worksite and real-time reporting. Stockpme tracks inventory movements and turns them into statistics. I worked on Izidoor, a booking software whose back office handles scheduling, payments and invoicing, adopted by around thirty organisations. Three business applications I created are still in production in small and medium businesses.',
      },
      {
        title: 'You do not need me: one software tool, one or two people',
        description:
          'If your whole business fits in one software tool, its statistics screen is often enough. So is a well-kept spreadsheet, when filling it in takes only a few minutes. I tell you so in the first opinion.',
        isOutOfScope: true,
      },
      {
        title: 'Not possible: software with no API and no export',
        description:
          'If a tool has neither an API nor an export, we can only read what you export yourself by hand. The dashboard can accept that file, but that part will stay manual, and I tell you before.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: large groups, or bookkeeping',
        description:
          'A large group that already has a management control team and an analytics tool in place does not need me. And the dashboard shows management figures: it replaces neither your accountant nor your tax return.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it goes',
    title: 'Four steps, from your message to your first dashboard',
    intro: 'You can stop after each step. Your software keeps running as before.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You write me the names of your software tools and the figures you follow. I read what their publishers publish and answer by email: what can be read automatically, what will stay manual, and whether a tool you already have is enough.',
      },
      {
        label: 'Review',
        title: 'Your figures today, and what they mean',
        description:
          'You show me the current spreadsheet. Together we write the definition of each figure: what you call margin, the period, with or without tax, the tool that is the reference.',
      },
      {
        label: 'Quote',
        title: 'The figures that matter first',
        description:
          'A dashboard that reads one or two software tools, or a management tool with several sites and the budget. Each option has its price, and you choose.',
      },
      {
        label: 'Go-live',
        title: 'Checked on a closed month, then online',
        description:
          'The dashboard is compared with a month that is already over. When the figures match, it opens on computer and phone, and you receive a written report.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Who can build me a dashboard that gathers the figures of my software?',
        answer:
          'A developer who can read what each of your software tools lets out, then put those figures on a single screen. I am Léo Guillaume (Dibodev), a freelance developer near Rennes, and I do it remotely, anywhere in France, for small and medium businesses. The first opinion is free, within 48 hours, by email. A dashboard that reads one or two tools costs €2,500 to €7,000, and a management tool that reads several of them, for several sites, €5,000 to €15,000, on a quote by options.',
      },
      {
        question: 'How does a dashboard get the figures from several software tools?',
        answer:
          'There are three cases. First: the tool has an API, that is a door provided by the publisher so another program can read the data without going through the screen; the dashboard then fetches the figures on its own, every night or every hour. Second: the tool can produce an automatic export, a file sent or dropped at a set time, which the dashboard reads as soon as it arrives. Third: the tool has neither, and someone drops the export by hand. In the first opinion, I tell you which case each of your tools is in.',
      },
      {
        question: 'How much does a custom dashboard cost for a small business?',
        answer:
          'It depends on how many tools have to be read and what they allow, and I only know after seeing them. The first opinion is free. To give you an idea, here are the prices shown on this site: €2,500 to €7,000, paid once, for a dashboard plugged into one or two software tools, €5,000 to €15,000 for a management tool with several sources, several sites, access rights and the budget, then €100 to €300 per month of maintenance if you want it. Your price is written in a quote by options, before any development.',
      },
      {
        question: 'Do I need a custom dashboard, or is a spreadsheet enough?',
        answer:
          'Often, a spreadsheet is enough. If you have only one software tool, its statistics screen already gives the essentials, and I tell you so. Analytics tools such as Excel, Power BI or Looker Studio are options too; with each of them, the question stays the same: how the figures get there, and who updates them. Custom work is worth it when someone spends hours every week copying figures, when several sites have to be added up, or when each person must only see their own figures.',
      },
      {
        question: 'Can the figures be compared with the budget and with last year?',
        answer:
          'Yes. The budget is entered once, or taken from your current spreadsheet, and the dashboard sets it against the actual figures, month by month. For last year, it all depends on what your software has kept: if it stores the sales of past years, we bring them in at the start; if not, the history starts on the go-live day and then builds up on its own.',
      },
      {
        question: 'Can I see the dashboard on my phone?',
        answer:
          'Yes. The dashboard is a web page protected by a login, which opens on a computer as well as on a phone, with no app to install. Each person has an account, and you choose what they see: all sites, or only their own.',
      },
      {
        question: 'My software has no API: is a dashboard still possible?',
        answer:
          'Often, yes, through an export. Look in the settings or the help of your software for the words "export", "API" or "integrations", and check whether your subscription plan includes them. If the tool can send an export at a set time, the dashboard reads it on its own. If it can only be exported by hand, that part will stay manual: I tell you before, and you decide whether it is worth it.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: for a dashboard, everything is done with access created in your name.',
      },
      {
        question: 'What is the difference with connecting two software tools?',
        answer:
          'Connecting two tools is about not retyping: a sale entered in one arrives on its own in the other. The dashboard changes nothing in your software: it reads the figures that sit in several of them and shows them in one place. If you have both problems, I tell you in the first opinion which one to start with. The "Connect two software tools" page of this site covers the first one.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before deciding',
    intro:
      'Leaving the spreadsheet, tracking hours, off-the-shelf or custom software, the price of software: what I have written on these topics.',
  },
  contactCta: {
    title: 'Write me the names of your software tools and the figures you follow',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options, and nothing is built before you agree on a price.',
    button: 'Ask for a first opinion',
  },
  mobileContactBar: {
    text: 'Figures spread across several tools?',
    buttonLabel: 'Ask for a first opinion',
  },
}
