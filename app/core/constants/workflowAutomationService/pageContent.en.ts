import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

/** English content. Facts read on 28 December 2026: the pricing, help and licence pages of n8n, Make and Zapier, and the GDPR text on cnil.fr (see `WORKFLOW_AUTOMATION_SERVICE_OFFICIAL_SOURCES`); the prices come from the software integration, custom business software and maintenance pages of the site. */
export const WORKFLOW_AUTOMATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can set up n8n or Make for my business, at what price?',
    description:
      'Léo Guillaume (Dibodev) installs n8n and takes over n8n, Make or Zapier workflows that break, €2,500 to €7,000. Free first opinion within 48 hours.',
    serviceName:
      'Setup, takeover and monitoring of n8n, Make or Zapier automations for small businesses, or rewriting them as code',
  },
  breadcrumbLabel: 'n8n and Make automation',
  shareImage: {
    titleLines: ['Automating with n8n or Make?', 'I build it to last'],
    highlight: 'I build it to last',
    subtitle: 'Setup, takeover, alerts: the accounts and the workflows in your name',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can set up n8n or Make automations for my small business? Léo Guillaume sets them up, takes them over and monitors them, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'n8n and Make automations ',
    titleHighlight1: 'for your business',
    titlePart2: '',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I set up n8n automations for small businesses, and I take over n8n, Make or Zapier workflows that break or cost too much.\n\nFree first opinion within 48 h, by email. An automation connected to your software costs €2,500 to €7,000, with a quote by options and the timeline written next to the price.',
    ctaText: 'Describe our automation',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'The accounts and the workflows in your name',
      'An alert when something fails',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'An n8n workflow, or code when it takes code',
    intro:
      'The price depends on how many tools have to be connected, on the rules, and on what happens when a step fails. The first opinion is free and tells you which route I would choose. Then you receive a quote by options. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You tell me what is done by hand, with which software, and how many times a month. If a workflow already exists, a few screenshots are enough. Within 48 hours, I tell you by email whether to keep it, repair it or write it another way. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Automation connected to your software',
        price: '€2,500 to €7,000 excl. VAT',
        description:
          'An n8n workflow installed on your server, or a small Python program when the subject is sensitive. It is tried on test data, it warns you when it fails, and it is paid once.',
        isHighlighted: false,
        link: { label: 'The offer to connect two software tools', to: '/en/connect-two-software-tools' },
      },
      {
        title: 'Custom tool',
        price: '€5,000 to €15,000 excl. VAT',
        description:
          'When the automation needs screens, a history and access rights per person, it is no longer a workflow, it is an app. This is the price of most tools for small businesses.',
        isHighlighted: false,
        link: { label: 'Replace a no-code tool with an app', to: '/en/replace-airtable-bubble-custom-app' },
      },
      {
        title: 'Maintenance and monitoring',
        price: '€100 to €300 per month excl. VAT',
        description:
          'I receive the alerts, fix what breaks, and take care of the updates and the backups. It is not compulsory: without me, the alerts come to you and the written report says what to do.',
        isHighlighted: false,
        link: { label: 'The maintenance offer', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'The subscription to n8n, Make or Zapier, or the rental of your server, is paid on top, directly to the provider, on an account in your name.',
      'What raises the price: several tools to connect, many special cases, poorly documented software, money or customer data that has to be checked.',
      'These are guide prices, not a quote: the price of your automation is written in the quote by options. Remote work, anywhere in France.',
      'Prices exclude VAT (20% in France).',
    ],
    ctaLabel: 'Describe our automation',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write our specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What you end up with',
    title: 'An automation that holds, and warns you when it fails',
    intro:
      'Building a workflow that runs on day one is fairly quick. The real work is making sure it still runs a year later.',
    items: [
      {
        title: 'An alert for every failure',
        description:
          'In n8n, the alert is set workflow by workflow: if nobody set it up, nobody is warned. I set it up everywhere, to an address that someone actually reads.',
      },
      {
        title: 'A check on what did not go through',
        description:
          'The worst case is the workflow that no longer runs at all, without any error. For the important ones, a regular check compares both sides: as many orders received as invoices created.',
      },
      {
        title: 'The accounts in your name',
        description:
          'The subscription, the server and the access keys to your software are created in your name. You own the workspace, and I am only a guest in it. You can remove my access whenever you like.',
      },
      {
        title: 'Your workflows backed up outside the tool',
        description:
          'A copy of the workflows sits in a repository in your name, with the date of every change. If a change breaks something, we go back to the previous version.',
      },
      {
        title: 'Code when the subject is sensitive',
        description:
          'Whatever handles payments or becomes vital to the business, I write in Python: tested, monitored, with a history of every change. I prefer a tool that lasts to an automation that falls over after a few months.',
      },
      {
        title: 'A report in plain language',
        description:
          'What each workflow does, when it starts, which software it touches, what to do when an alert arrives. Another developer can take it from there.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Tool or code',
    title: 'What n8n and Make do well, and what breaks',
    intro:
      'A small business where someone copies the same information every day, or that already has workflows nobody dares to touch any more.',
    items: [
      {
        title: 'A simple chain between two or three tools',
        description:
          'A form that fills a spreadsheet and sends an email, a new contact added to your newsletter list, an export every evening. This is where these tools are good. I then install n8n on your own server: I have done it several times, in several companies.',
      },
      {
        title: 'A workflow built by someone who has left',
        description:
          'An intern, a former employee or a contractor built it, and it keeps breaking. I take over n8n, Make or Zapier workflows: inventory, accounts put back in your name, repairs, alerts. We only rebuild what is worth it.',
      },
      {
        title: 'One of the connected tools has changed',
        description:
          'A vendor changes its connection (its API), an authorisation expires, a spreadsheet column is renamed, and the chain stops. Make deactivates a scenario after several errors in a row, and at the very first one when it starts in real time (page read on 28 December 2026).',
      },
      {
        title: 'The bill grows with the volume',
        description:
          'Zapier counts one task per successful action, Make one credit per module action, n8n one execution for the whole workflow (pages read on 28 December 2026). The more steps there are, the wider the gap. Sometimes, removing useless steps is enough.',
      },
      {
        title: 'The workflow has become vital',
        description:
          'If your invoices, payments or orders stop with it, it needs tests, a version history and monitoring. That is the time to write it as code, one workflow at a time, starting with the riskiest.',
      },
      {
        title: 'An email or a document has to be read',
        description:
          'A fixed rule does not understand free text. When something has to be read, sorted or drafted, it is a job for AI, written as code, with a person who approves.',
        link: { label: 'The AI automation offer', to: '/en/ai-automation-small-business' },
      },
      {
        title: 'You want an AI agent or a chatbot',
        description:
          'That is a different project. My AI agents are written in Python, with their own rules and their own limits.',
        link: { label: 'The AI agent and chatbot offer', to: '/en/ai-agent-chatbot-small-business' },
      },
      {
        title: 'You do not need me: you can do it yourself',
        description:
          'Two well-known tools, a single action, nothing serious if it fails. Make’s free plan gives 1,000 credits per month and two active scenarios, Zapier’s 100 tasks per month (pages read on 28 December 2026). Start there.',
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
    title: 'Five steps, from the manual task to a monitored workflow',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You describe the task or show me the workflow. I answer by email: do it yourself, use n8n or write it as code, with a price range.',
      },
      {
        label: 'Inventory',
        title: 'What runs, and in whose name',
        description:
          'The software, the accounts, the access keys, the existing workflows, and the personal data that goes through them. We decide what stays, what stops and what has to be rebuilt.',
      },
      {
        label: 'Quote by options',
        title: 'Every workflow has its price',
        description:
          'The one that wastes the most of your time, the ones that can wait: you choose. The price and the timeline are written down before we start.',
      },
      {
        label: 'Build',
        title: 'Tried on test data',
        description:
          'The workflow first runs on examples, including cases that are meant to fail. It moves to your real data once the results are right and the alerts do arrive.',
      },
      {
        label: 'Launch',
        title: 'Monitoring and report',
        description:
          'We compare the first days with what you used to do by hand. Then you receive the written report, and you decide whether you want the maintenance.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question: 'Who can set up automations with n8n or Make for my small business, and how much does it cost?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, does it remotely, anywhere in France. He installs n8n on your server when the chain is simple, takes over n8n, Make or Zapier workflows that break or cost too much, and writes as code (Python) whatever becomes vital to the business or handles payments. An automation connected to your software costs €2,500 to €7,000, a custom tool with its own screens €5,000 to €15,000, and maintenance €100 to €300 per month if you want it. The first opinion is free, within 48 hours, by email. Prices exclude VAT (20% in France).',
      },
      {
        question: 'How much do the n8n, Make and Zapier subscriptions cost?',
        answer:
          'According to their pricing pages, read on 28 December 2026. n8n hosted by its vendor: €20 per month for 2,500 executions, €50 for 10,000, billed annually. Make: free up to 1,000 credits per month, then the Core plan, shown at 11 dollars per month for 10,000 credits. Zapier: free up to 100 tasks per month, then the Professional plan from 19.99 dollars per month for 750 tasks, billed annually. These numbers cannot be compared directly, because each one counts in its own way.',
      },
      {
        question: 'Why does the same automation not cost the same from one tool to another?',
        answer:
          'Because they do not count the same thing. Take a workflow with one trigger and four actions, run 1,000 times a month. For n8n, that is 1,000 executions. For Zapier, 4,000 tasks, because the trigger is not counted: you then need the 5,000-task tier, at 89 dollars per month billed annually. For Make, about 5,000 credits if every step uses one. This is my own calculation, based on the rules read on 28 December 2026. Before you switch tools, count your steps.',
      },
      {
        question: 'Is n8n really free if you install it on your own server?',
        answer:
          'The Community edition, yes. Its documentation presents it as free, with almost the complete feature set; what is missing includes sharing workflows between colleagues and version control. Its licence allows you to use it for the internal needs of your business, but not to provide it to others for money (pages read on 28 December 2026). That is why I install it on your side, in your name. You still pay for the server, and someone has to take care of the updates and the backups.',
      },
      {
        question: 'Is it better to host n8n yourself or to use the cloud version?',
        answer:
          'On your own server, you choose where the data is and the number of executions is not billed, but the machine has to be looked after. In the cloud, the vendor takes care of everything, and you pay according to volume. I prefer your server when customer data goes through the workflow or when it runs often. If nobody wants to look after a server, neither you nor a maintenance contract, the cloud version is the sensible choice.',
      },
      {
        question: 'What happens when a workflow breaks?',
        answer:
          'It all depends on what was planned. n8n can send an email or a message at each failure, provided it has been set for each workflow. Make deactivates a scenario after a certain number of errors in a row, and also stops it when the credits run out, unless you buy more (pages read on 28 December 2026). So I add an alert read by a real person, a check on the important workflows, and a way to replay what did not go through without creating duplicates.',
      },
      {
        question: 'Where does our customers’ data go, and is it compatible with the GDPR?',
        answer:
          'It goes through the tool, then through each connected piece of software. The cloud version of n8n keeps it in Frankfurt, Germany. Make offers a data centre in the European Union or in the United States: the choice is made when the organization is created and cannot be changed afterwards. Zapier hosts it in the United States, with no Europe-only option, and says it is certified under the EU-US Data Privacy Framework (pages read on 28 December 2026). The GDPR requires a contract with each provider that processes data for you (article 28). For my part, I pass as little data as possible and I write its route in the report.',
      },
      {
        question: 'When should an automation be written as code instead of using n8n or Make?',
        answer:
          'When it becomes critical for the business, when it handles payments, or when the tool reaches its limits: too many steps, too many special cases, a workflow nobody understands any more. I then write it in Python, with tests, a version history and monitoring. For a short chain with little at stake, n8n is enough, and I tell you so.',
      },
      {
        question: 'Who owns the accounts and the workflows?',
        answer:
          'You do. The accounts are opened in your name and with your email address, I work as a guest, and the workflows are copied into a repository in your name. Check this with any provider: at Make, for example, an organization has only one owner, and only that person can pass on the role (page read on 28 December 2026). If your former provider is still the owner, ask for the transfer before the contract ends.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'The limits of no-code, AI in a small business, off-the-shelf or custom software: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Tell me about the task or the workflow',
    description:
      'What is done by hand, the software involved, and what breaks if there is already a workflow. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe our automation',
  },
  mobileContactBar: {
    text: 'An automation to build or repair?',
    buttonLabel: 'Describe our need',
  },
}
