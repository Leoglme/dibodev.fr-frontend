import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: HelloAsso, AssoConnect, benevol.app, BenevolOps and Qoezion pages, HelloAsso API documentation, Apple and Google Play developer fees (see `VOLUNTEER_APP_SERVICE_OFFICIAL_SOURCES`); the prices come from the mobile app, software integration and maintenance offers of the site.
export const VOLUNTEER_APP_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can build a mobile app for our nonprofit’s volunteers?',
    description:
      'Léo Guillaume (Dibodev) builds your nonprofit’s volunteer app: from €3,500, or €5,000 to €15,000 with a full back office. Free first opinion within 48 h.',
    serviceName: 'Mobile app for the volunteers of a nonprofit: outing schedule, sign-ups and memberships',
  },
  breadcrumbLabel: 'Volunteer app',
  shareImage: {
    titleLines: ['Your volunteers, your outings', 'in one single app'],
    highlight: 'in one single app',
    subtitle: 'Schedule, sign-ups, waiting list and memberships, on the phone',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can build a mobile app for the volunteers of a nonprofit? Léo Guillaume brings schedule, sign-ups and memberships together, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can build ',
    titleHighlight1: 'a mobile app for the volunteers',
    titlePart2: ' of our nonprofit?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I build apps for nonprofits: outing schedule, sign-ups and memberships, on volunteers’ phones. I work remotely, anywhere in France.\n\nFree first opinion within 48 h, by email: I first tell you whether an off-the-shelf tool is enough. If not, a mobile app starts at €3,500, and costs €5,000 to €15,000 with a back office for the board.',
    ctaText: 'Describe our nonprofit',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'If an existing tool is enough, I say so',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on your rules and your tools',
    intro:
      'I cannot price your app without knowing how you run your outings, how many volunteers sign up and which tools you are keeping. The first opinion is free. Then you receive a quote by options and the committee chooses. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You describe your outings, your sign-ups and your memberships. Within 48 hours, I tell you by email whether an off-the-shelf tool will do, which one to look at, or what would need to be built. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Mobile app',
        price: 'From €3,500',
        description:
          'An app for your volunteers, on iPhone and Android, and on the web if you want, written once. This is the starting price, for clearly defined screens and features, such as the schedule and signing up for outings.',
        isHighlighted: false,
        link: { label: 'The mobile app offer', to: '/en/mobile-app-development-small-business' },
      },
      {
        title: 'App with a back office for the committee',
        price: '€5,000 to €15,000',
        description:
          'When there is also a full management space behind it: outings, memberships and their renewal, access rights, a history and exports. The price depends on the number of screens and rules, and it is set in the quote.',
        isHighlighted: false,
        link: { label: 'The custom software offer', to: '/en/custom-business-software-rennes' },
      },
      {
        title: 'Add-on connected to your membership tool',
        price: '€2,500 to €7,000',
        description:
          'When your membership tool does its job well and only one thing is missing: a small custom tool connected to it, if that tool allows it. You pay for it once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
    ],
    notes: [
      'Afterwards, if you wish, maintenance (hosting, backups, updates and fixes) costs €100 to €300 per month depending on the tool. Keep that amount in mind before voting the budget: it comes back every year.',
      'For an app published in the stores, the Apple and Google fees come on top, paid directly to them, on accounts in the name of the nonprofit.',
      'These are guide prices, not a quote: the price of your app is written in the quote by options, before anything is built.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe our nonprofit',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write our specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What the app does',
    title: 'What your volunteers and your committee get',
    intro: 'You choose what is useful to you: each part is a line of the quote, and nothing forces you to take it all.',
    items: [
      {
        title: 'The outing schedule, on the phone',
        description:
          'The date, the place, the person in charge, the places left. Everyone reads the same up-to-date schedule, without asking for the latest version of the spreadsheet.',
      },
      {
        title: 'Signing up in one tap',
        description:
          'Volunteers press a button to sign up or drop out. The person in charge sees who is coming, without scrolling back through the group chat.',
      },
      {
        title: 'The waiting list',
        description:
          'When an outing is full, the next people join a waiting list. If someone drops out, the first person on the list is told.',
      },
      {
        title: 'Reminders before the outing',
        description:
          'An email goes out before the date, with the time and place. SMS or WhatsApp are possible as an option: the messages are then paid to the operator or to Meta, on an account in your name.',
        link: { label: 'The SMS or WhatsApp reminder offer', to: '/en/appointment-reminders-sms-whatsapp' },
      },
      {
        title: 'Memberships and their renewal',
        description:
          'Who is up to date, who has to renew, who has not answered. If you already collect memberships with an online tool, we keep it, and the app reads its data when the tool allows it.',
      },
      {
        title: 'A screen for the committee, the code yours',
        description:
          'The committee creates outings, manages access rights and exports its lists to Excel. The code sits in a repository in the name of the nonprofit, and you can change developer whenever you like, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A sports, nature, boating, charity or cultural nonprofit that runs outings or missions with volunteers, and whose rules do not fit into a ready-made tool.',
    items: [
      {
        title: 'Conditions to meet for each outing',
        description:
          'A required level or certificate, one leader for so many participants, a medical certificate that is still valid. Some tools handle a skill per position, BenevolOps for one: a custom app makes sense when your conditions combine and none of the tools you tried can follow them.',
      },
      {
        title: 'Pairs or teams to put together',
        description:
          'A beginner with an experienced member, two drivers per vehicle, someone trained in first aid in every group. The app applies your rule, and the person in charge can still change the result.',
      },
      {
        title: 'Equipment to book with the outing',
        description:
          'Boats, bikes, a minibus, tents or a sound system. The outing and its equipment are booked together, and the same equipment does not go to two places on the same day.',
      },
      {
        title: 'Several branches, one committee',
        description:
          'Each branch runs its own outings and volunteers, and the committee sees the whole picture. Someone who helps in two branches has a single account.',
      },
      {
        title: 'Three tools the committee copies by hand',
        description:
          'The schedule in a spreadsheet, sign-ups in a WhatsApp group, memberships in a form. If each tool suits you, connecting them costs less than rebuilding everything.',
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'What I have already built',
        description:
          'GoupixDex, my own software for reselling Pokémon cards, runs on the web, on mobile and on desktop. The subject has nothing to do with yours, but the technique is the same.',
        link: { label: 'See my mobile apps', to: '/en/projects/category/mobile-app' },
      },
      {
        title: 'Not for: a simple schedule and standard memberships',
        description:
          'An off-the-shelf tool is enough, and costs far less. Pages of these French tools read on 28 December 2026: for memberships and payments, HelloAsso charges the nonprofit no fee and no commission (payers can leave a voluntary contribution), and AssoConnect has a free plan, then an Essentiel plan shown at €26 per month including VAT, billed yearly, with a price that depends on the number of contacts. For volunteer scheduling, benevol.app is free, BenevolOps shows €120 per year including VAT up to 50 members and €240 up to 300, and Qoezion €200 per year excluding VAT for 100 volunteers. Try them first.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: emergencies and on-site work',
        description:
          'I work only remotely, with no on-call service. I answer within 48 hours, by email first, by phone next. If your event is next week, take a ready-made tool.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Six steps, from your spreadsheet to the app',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You tell me how many you are, what you organise and which tools you use. I answer by email: an off-the-shelf tool, an add-on or an app, with a price range.',
      },
      {
        label: 'Your rules',
        title: 'Written down',
        description:
          'Who can sign up for what, in what order, with which equipment, and who decides. I give you the list of rules and screens, and the committee approves it before the first line of code.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'The schedule and sign-ups first, memberships or equipment later: the committee chooses, and the price is set before we start.',
      },
      {
        label: 'Build',
        title: 'The app, shown at every step',
        description:
          'I build the tool step by step, with your real outings, and show you each step. You try it on your own phones, not on a slideshow.',
      },
      {
        label: 'Pilot group',
        title: 'One team first, then the others',
        description:
          'A few volunteers use it for real outings while the others keep their habits. Whatever is missing or gets in the way is fixed before it opens to everyone.',
      },
      {
        label: 'Opening',
        title: 'All the volunteers on the app',
        description:
          'The member list is carried over, and the committee receives a written report: how to create an outing, give someone access, hand over to the next committee.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'Who can build a mobile app for the volunteers of our nonprofit: outing schedule, sign-ups and memberships?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, builds mobile apps for the volunteers of nonprofits, remotely, anywhere in France: outing schedule, one-tap sign-up, waiting list, reminders, memberships and a screen for the committee. A mobile app costs from €3,500, and €5,000 to €15,000 with a full back office; an add-on connected to software you already have costs €2,500 to €7,000. The first opinion is free, within 48 hours, by email, and it says first whether an off-the-shelf tool is enough. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'What is the best app to organise the volunteers of a nonprofit?',
        answer:
          'Start with an off-the-shelf tool. According to the websites of these French tools, read on 28 December 2026, benevol.app is free and handles shifts, sign-ups from the phone, the waiting list and reminders; BenevolOps combines schedule and memberships, free up to 10 members, then €120 per year including VAT up to 50 and €240 up to 300; Qoezion, geared towards events, shows €200 per year excluding VAT for 100 volunteers, and a quote for its Pro plan. A custom app makes sense when your rules fit into none of them: conditions that combine, pairs, equipment booked with the outing, several branches.',
      },
      {
        question: 'How much does a mobile app cost for a nonprofit?',
        answer:
          'With me, from €3,500 for a mobile app with clearly defined features, and €5,000 to €15,000 with a full back office for the committee. Afterwards, if you want it, maintenance costs €100 to €300 per month. An off-the-shelf subscription often costs a few hundred euros a year, sometimes nothing: compare the two over several years before you decide. The first opinion is free and the price is written in a quote by options, which you can present to the committee or at the general meeting.',
      },
      {
        question: 'Can we keep HelloAsso or AssoConnect for memberships?',
        answer:
          'Yes, and it is often the right choice: the money keeps going through your tool. HelloAsso offers an API that is free for nonprofits (documentation read on 28 December 2026): with your nonprofit’s access, the app can read memberships and payments, and be told when a new one comes in. At AssoConnect, the pricing page read the same day keeps the API for the Expert plan, on quote. Without an API, we use an export of the member list, imported into the app.',
      },
      {
        question: 'A web app, or an app on the App Store and Google Play?',
        answer:
          'Often, a web app is enough. It opens in the browser, installs on the home screen of the phone like an app, goes through no store and costs less. An app published on the App Store and Google Play makes sense when you need notifications, use without a network (at sea, in the mountains) or the camera for scanning. I tell you which of the two you need in the first opinion.',
      },
      {
        question: 'Does a nonprofit pay the Apple and Google fees?',
        answer:
          'Only if the app is published in their stores. According to their official pages, read on 28 December 2026, the Apple developer program costs 99 US dollars per year (price varies by region) and Google Play registration costs 25 US dollars, once. Apple lets an officially recognised nonprofit request a waiver of its fee, under conditions: among others, selling neither paid apps nor digital content. Apple decides. The accounts are created in the name of the nonprofit.',
      },
      {
        question: 'Do we have to give up our WhatsApp group?',
        answer:
          'No. Keep it to chat, share photos and suggest ideas. Only the sign-ups move out, because an answer lost between two messages means someone has to count again. The link to each outing is pasted into the group, and volunteers sign up from there. For those who are not comfortable with their phone, the person in charge can sign them up.',
      },
      {
        question: 'What happens when the committee changes?',
        answer:
          'Nothing leaves with the old committee. The code is in a repository in the name of the nonprofit, so are the accounts, and access rights pass from one person to another from the committee’s screen. The written report explains how. And if the new committee prefers another tool or another developer, it exports its lists and has everything it needs.',
      },
      {
        question: 'Where is our members’ data kept?',
        answer:
          'On a server in France or in Europe, chosen with you. The app only asks for what is useful: for an outing, a name, a way to reach the person and, if needed, their level. Each volunteer sees what concerns them, and only the people chosen by the committee see the full list. The data stays with the nonprofit and can be exported whenever you like.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'The email address of a nonprofit, off-the-shelf or custom, online booking, mobile apps, the limits of no-code: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about your nonprofit',
    description:
      'Your outings, how many volunteers you have, and what the committee copies by hand. Free first opinion within 48 hours, by email, then a quote by options if a custom build makes sense: nothing is built before you agree on a price.',
    button: 'Describe our nonprofit',
  },
  mobileContactBar: {
    text: 'An app for your volunteers?',
    buttonLabel: 'Describe our need',
  },
}
