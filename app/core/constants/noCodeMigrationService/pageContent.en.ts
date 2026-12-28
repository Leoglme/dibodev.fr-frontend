import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: the pricing pages and official help pages of Airtable, Bubble, Glide, Softr and Notion (see `NO_CODE_MIGRATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the custom business software, software integration and maintenance pages of the site.
export const NO_CODE_MIGRATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can replace our Airtable or Bubble tool, at what price?',
    description:
      'Has your Airtable, Bubble or Glide tool hit a wall? Léo Guillaume (Dibodev) turns it into a custom app, €5,000 to €15,000. Free first opinion.',
    serviceName:
      'Replacement of a no-code tool (Airtable, Notion, Bubble, Glide, Softr) with a custom app, including data migration',
  },
  breadcrumbLabel: 'Replace Airtable or Bubble',
  shareImage: {
    titleLines: ['Airtable or Bubble holding you back?', 'I build what comes next'],
    highlight: 'I build what comes next',
    subtitle: 'Your data moved, the code and the hosting in your name',
    badge: 'Free first opinion within 48 h',
    alt: 'Our Airtable, Bubble or Glide tool has reached its limits: who can replace it? Léo Guillaume turns it into a custom app, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Replace ',
    titleHighlight1: 'your Airtable or Bubble tool',
    titlePart2: '',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. When a no-code tool (Airtable, Notion, Bubble, Glide, Softr) reaches its limits, I extend it or replace it with a custom app, with your data in it.\n\nFree first opinion within 48 h, by email, even if the answer is to keep your tool. A custom app costs €5,000 to €15,000, with a quote by options.',
    ctaText: 'Describe our tool',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Your data moved and checked',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'Extend your tool, or replace it',
    intro:
      'There are two routes: keep the tool and plug in what it lacks, or replace it. The first opinion is free and tells you which one I would choose. Then you receive a quote by options. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me what your tool does, how many people use it and where it gets stuck. A few screenshots are enough. Within 48 hours, I tell you by email whether to keep it, extend it or replace it, with a price range. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Custom app',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'It replaces the tool: your data, the screens you really use, your rules, access rights per person. This is the price of most tools for small businesses. It depends on the number of screens and rules, and it is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'Market prices of custom software', to: '/en/custom-software-price-barometer' },
      },
      {
        title: 'Add-on plugged into your tool',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'Your tool does most of the job and one thing is missing: a link to your invoicing, a calculation, a document to produce, a screen for your customers. You keep the tool, and the add-on is paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Hosting, backups, updates and fixes, depending on the tool. Larger changes are priced separately. The app stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'With an add-on, you keep paying the subscription of your tool to its vendor. With a custom app, that subscription ends when you cancel it.',
      'What raises the price: several types of users with different rights, many automations to rebuild, untidy data, several software tools to connect.',
      'These are guide prices, not a quote: the price of your app is written in the quote by options. Remote work, anywhere in France.',
      'Prices exclude VAT (20% in France).',
    ],
    ctaLabel: 'Describe our tool',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write our specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What you end up with',
    title: 'What the tool already does well, without what holds you back',
    intro: 'Your current tool is the best specification there is: it shows what you need. I start from it.',
    items: [
      {
        title: 'Your data moved, then compared',
        description:
          'Tables, links between records and attachments. The move is done on a copy first, and we compare the figures before and after, table by table.',
      },
      {
        title: 'Access rights by role',
        description:
          'An employee sees their files, a volunteer their schedule, a customer their own records, management everything. Each right is written down with you, then tested before launch.',
      },
      {
        title: 'A link to your other software',
        description:
          'Invoicing, accounting, calendar, email sending: the app exchanges data with them when they allow it. I check that before the quote.',
      },
      {
        title: 'Your automations, rebuilt and explained',
        description:
          'An email that goes out, a status that changes, an alert: I list what runs today, you keep what is useful, and each rule is written in plain language.',
      },
      {
        title: 'No more price per user or per row',
        description:
          'Adding a colleague or thousands of records does not change your subscription: there is none. What remains is the hosting, included in the maintenance if you take it.',
      },
      {
        title: 'The code, the data and the hosting in your name',
        description:
          'The code sits in a repository in your name, the hosting is in your name, and the data can be exported whenever you like. You can change developer, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Stay or leave',
    title: 'When to keep your tool, and when to move on',
    intro:
      'A small business or a non-profit that built its own tool, uses it every day, and is now running into a limit.',
    items: [
      {
        title: 'The price rises with the team',
        description:
          'Airtable charges for each person who can edit or comment: 20 dollars per month on the Team plan, billed annually (page read on 28 December 2026). With ten people, that is 2,400 dollars a year. Those who only read are not charged: start by sorting that out.',
      },
      {
        title: 'You are getting close to the maximum number of rows',
        description:
          'An Airtable base is limited to 1,000 records on the free plan, 50,000 on Team and 125,000 on Business, all tables added up. At Glide, standard tables stop at 25,000 rows in total, and Big Tables go up to 10 million, with more limited calculations (pages read on 28 December 2026).',
      },
      {
        title: 'The bill depends on how busy the app is',
        description:
          'Bubble counts the work of its servers in workload units: 175,000 per month on the Starter plan, at 32 dollars per month billed annually, 250,000 on Growth, at 119 dollars. Beyond that, you pay for the extra, or the app is taken offline if you have turned that extra off (pages read on 28 December 2026).',
      },
      {
        title: 'The access rights are too simple',
        description:
          'Everyone sees too much, or can delete someone else’s record. Check the next plan up first: at Softr, restricting who can edit, delete or add a record starts with the Business plan, at 329 dollars per month billed annually (page read on 28 December 2026).',
      },
      {
        title: 'It is slow, or another tool will not connect',
        description:
          'Screens that take time to open, a calculation worked around with three tables, figures copied by hand into the invoicing software. A tidier base or an add-on is sometimes enough. I look at that first.',
      },
      {
        title: 'Your tool was made with an AI',
        description:
          'With Lovable, Bolt or Cursor, there is real code that can often be kept and fixed. It is not the same work, nor the same price.',
        link: { label: 'The AI app takeover offer', to: '/en/take-over-lovable-bolt-app' },
      },
      {
        title: 'What I have already built',
        description:
          'Stockpme, stock management software with QR labels. Gest-Time, which tracks hours by work site. A driving school app with the lesson schedule and the hours left. And Izidoor, a booking platform for sports and leisure, which I worked on.',
        link: { label: 'See the projects', to: '/en/projects' },
      },
      {
        title: 'Keep your tool: it does the job',
        description:
          'Few users, data far from the limit, simple rules, and someone on your side who knows how to change it. In that case, stay. The same goes if the way you work still changes every month: a no-code tool is quicker to modify.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: emergencies and on-site work',
        description:
          'I work only remotely, with no on-call service. I answer within 48 hours, by email first, by phone next.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Six steps, from your no-code tool to your own app',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You show me your tool with a few screenshots and tell me what is blocking you. I answer by email: keep it, extend it or replace it, with a price range.',
      },
      {
        label: 'Inventory',
        title: 'What is useful, what no longer is',
        description:
          'Tables, screens, automations, accounts and rights, reviewed with you. We keep what is used every week. The rest is noted, not rebuilt.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'What is essential to leave the tool, what can wait, what would be a plus: you choose, and the price is set before we start.',
      },
      {
        label: 'Build',
        title: 'One part after another',
        description:
          'I show you each part as soon as it works. The data is moved on a copy first, and the calculations must give the same results as your current tool.',
      },
      {
        label: 'Side by side',
        title: 'The old and the new run together',
        description:
          'Part of the team uses the app while the old tool stays available. Whatever is missing or gets in the way is fixed before the switch.',
      },
      {
        label: 'Switch',
        title: 'One last data move, then the report',
        description:
          'The latest data is moved and the old tool is archived. You receive a written report: where the code and the backups are, how to add a person. You cancel the subscription only after that.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'Our Airtable, Bubble or Glide tool has reached its limits: who can replace it with a custom app, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, replaces no-code tools (Airtable, Notion, Bubble, Glide, Softr) with custom apps, remotely, anywhere in France. He moves your data, rebuilds the screens and rules you really use, adds access rights per person, and leaves the code, the data and the hosting in your name. A custom app costs €5,000 to €15,000 for most tools, an add-on plugged into the tool you keep €2,500 to €7,000, and maintenance €100 to €300 per month if you want it. The first opinion is free, within 48 hours, by email.',
      },
      {
        question: 'When is it better to stay on Airtable, Notion or Bubble?',
        answer:
          'When the tool does its job. If few people use it, if the data is far from the limit and if someone on your side knows how to change it, keep it. Price alone rarely justifies leaving: ten people on Airtable’s Team plan, at 20 dollars per month each billed annually, is 2,400 dollars a year (page read on 28 December 2026). It takes several years of subscription to reach the price of a custom app. You leave when several limits add up, or when one of them blocks your activity.',
      },
      {
        question: 'We are a non-profit: is there a reduced price before we change everything?',
        answer:
          'At Airtable, yes. Its help page (read on 28 December 2026) offers a 50% discount per user on the Team plan paid monthly, so 12 dollars instead of 24, for non-profit organisations that meet its conditions, including outside the United States, with proof of registration. Ask for it first. If price is your only problem, that may be enough.',
      },
      {
        question: 'Can we get our data out of Airtable, Bubble, Glide or Notion?',
        answer:
          'Yes, all four export their data as CSV, a table file that any software can read (pages read on 28 December 2026). Each has its traps. Airtable gives one file per table, without the attachments, and their links expire after a few hours. Bubble exports one type of data at a time, and never the passwords: your users will choose a new one. I take care of these details during the move, then we compare the figures.',
      },
      {
        question: 'Can the code of a Bubble app be exported?',
        answer:
          'No, not in a form that is ready to run elsewhere. The Bubble manual (read on 28 December 2026) states that your data and the design of your app are yours, that Bubble keeps the code that powers it, and that there is no export as ready-to-run code. So the app has to be rebuilt. Your screens and your rules serve as the model: we already know what works, and we do not rebuild what is no longer used.',
      },
      {
        question: 'Can we keep Airtable and only add what is missing?',
        answer:
          'Yes, and it is often the first route to look at. The tool stays in place, and a custom add-on plugs into it: a link to your invoicing, a generated document, a screen reserved for your customers. It costs €2,500 to €7,000, paid once, and you keep paying the subscription. This route does not solve everything: if you are hitting the number of rows or the price per person, the add-on will only postpone the question.',
      },
      {
        question: 'What if we then depend on you instead of the vendor?',
        answer:
          'That is a good question to ask any developer. The code is in a repository in your name, the hosting is in your name, and the data can be exported whenever you like. The written report explains how the app works. So another developer can take it over, and maintenance is not compulsory.',
      },
      {
        question: 'Does our tool stop during the project?',
        answer:
          'No. You keep working in it during the build. Then the old tool and the app run side by side for a period we agree on, and the latest data is moved. Do not cancel the subscription before checking that everything is there. The timeline is written in the quote, next to the price.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'The limits of no-code, off-the-shelf or custom software, the price of a business tool: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your tool',
    description:
      'What it does, how many people use it, and what is blocking you. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe our tool',
  },
  mobileContactBar: {
    text: 'Has your no-code tool hit a wall?',
    buttonLabel: 'Describe our tool',
  },
}
