import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Facts read on 28 December 2026: Meta developer documentation and terms, public prices of Metricool, Hootsuite and Brandwatch (see `RESELLER_SOCIAL_MONITORING_SERVICE_OFFICIAL_SOURCES`); the prices come from the price monitoring, software integration and maintenance offers of the site.
export const RESELLER_SOCIAL_MONITORING_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Who can check that our resellers post about our brands?',
    description:
      'Léo Guillaume (Dibodev) builds the tool that checks your resellers’ Instagram and Facebook posts weekly, €5,000 to €15,000. Free first opinion within 48 h.',
    serviceName: 'Development of custom tools that track what a brand’s resellers post on Instagram and Facebook',
  },
  breadcrumbLabel: 'Reseller social media monitoring',
  shareImage: {
    titleLines: ['Do your resellers post about you?', 'A check every week'],
    highlight: 'A check every week',
    subtitle: 'Instagram and Facebook, reseller by reseller, with an Excel export',
    badge: 'Free first opinion within 48 h',
    alt: 'Who can check every week that your resellers post about your brands on Instagram and Facebook? Léo Guillaume builds the tool, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Who can check that our resellers post about our brands ',
    titleHighlight1: 'on Instagram and Facebook',
    titlePart2: '?',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, France. I build the tool that records every week what your resellers post about your brands, through Meta’s official access, and shows who has posted nothing. I work remotely, anywhere in France.\n\nFree first opinion within 48 h, by email. A simple weekly check starts at €2,500; a custom tool costs €5,000 to €15,000, with a quote by options.',
    ctaText: 'Describe my reseller network',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Meta’s official access, nothing else',
      'Nothing is built without your agreement',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on your list of resellers',
    intro:
      'I cannot price this work without seeing your list: everything depends on the number of brands and countries, the networks to follow and what you want to read at the end. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me your list of resellers and the names of your brands. Within 48 hours, I tell you by email what can be read the official way, what cannot, and whether off-the-shelf software would be enough. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Simple weekly check',
        price: 'From €2,500',
        description:
          'This is my starting price for an automation. For example: one brand, a short list of Instagram accounts, and an Excel file filled in every week, with no dashboard.',
        isHighlighted: false,
      },
      {
        title: 'Custom monitoring tool',
        price: '€5,000 to €15,000',
        description:
          'This is my guide price for most custom business tools. Results by reseller, brand and country, history, web dashboard, Excel export and summary email. The price is set in the quote before we start.',
        isHighlighted: false,
        link: { label: 'Market prices of custom software', to: '/en/custom-software-price-barometer' },
      },
      {
        title: 'Maintenance afterwards',
        price: '€100 to €300 per month',
        description:
          'Hosting, backups, updates and fixes. Meta changes its access rules and your resellers change accounts: maintenance covers that too. The tool stays yours, with or without maintenance.',
        isHighlighted: false,
        link: { label: 'All Dibodev public prices', to: '/en/pricing' },
      },
    ],
    notes: [
      'Reading Facebook Pages you do not manage depends on Meta’s approval. The quote makes it a separate option, which I do not start until Meta has given its approval.',
      'These are guide prices, not a quote: the price of your tool is written in the quote by options, after seeing your list.',
      'Prices net, VAT not applicable (art. 293 B of the French tax code). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Describe my reseller network',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Write my specification first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'What the tool does',
    title: 'What you read every week, without opening a single page',
    intro: 'The same check as by hand, but done for every reseller, and always in the same way.',
    items: [
      {
        title: 'The posts that name your brands',
        description:
          'The tool reads the text of each post and looks for what you have chosen: the name of your account, a hashtag, a brand or a product range, with its variants.',
      },
      {
        title: 'The number, the date and the link',
        description:
          'For each reseller, how many posts during the week, on which dates, and a link to each one so you can see it in one click.',
      },
      {
        title: 'The resellers who posted nothing',
        description:
          'This is often the most useful list. The tool separates those who said nothing about your brands from those whose account could not be read: the two are never mixed up.',
      },
      {
        title: 'A web dashboard',
        description:
          'By reseller, brand, country and period. The history builds up week after week, and you see who posts more and who stops.',
      },
      {
        title: 'The Excel export and the summary email',
        description:
          'Every week, a short email reaches the people you have chosen. Everything exports to Excel, to prepare a meeting or complete an existing file.',
      },
      {
        title: 'The code and the access in your name',
        description:
          'The application registered with Meta belongs to your company, and the code sits in a repository in your name. You can change developer whenever you like, me included.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A brand, a manufacturer or a distributor that sells through dozens of resellers and wants to know which ones talk about its products.',
    items: [
      {
        title: 'Someone opens the pages one by one every week',
        description:
          'A person in marketing goes round the Instagram and Facebook accounts, notes what they see in a spreadsheet, and starts again the next week. When they are away, nobody does it.',
      },
      {
        title: 'Dozens of resellers, several brands',
        description:
          'By hand, you check the biggest ones and forget the rest. The tool follows the whole list, and each post is filed under the right brand.',
      },
      {
        title: 'You supply images and want to know if they are used',
        description:
          'You send photos, texts and a hashtag for each launch. The results show which resellers posted with that hashtag, and on what date.',
      },
      {
        title: 'Your sales team prepares its meetings',
        description:
          'Before visiting a reseller, the sales rep opens its record and reads what it has posted about your brands in recent months. The conversation starts from facts.',
      },
      {
        title: 'You also track prices at these resellers',
        description:
          'It is often the same list and the same team. Both tools can share the list of resellers and the dashboard.',
        link: { label: 'The offer to track prices at your resellers', to: '/en/competitor-price-tracking' },
      },
      {
        title: 'Your resellers do not have your images at hand',
        description:
          'If they post little, it is sometimes because they are looking for your images in old emails. A portal gives them the right ones, always up to date.',
        link: { label: 'The offer for a reseller portal', to: '/en/reseller-portal-development' },
      },
      {
        title: 'Not for: following a few accounts or listening to the whole web',
        description:
          'To compare the figures of a few accounts, Metricool is often enough: 5 competitor profiles in the free plan, up to 100 in the Starter plan, from €16 per month excluding VAT, billed yearly. To know what is said about your brand in general, Hootsuite includes social listening from its Standard plan, at $99 per user per month before taxes, billed yearly; Brandwatch offers it on request, with no public price. Prices read on their websites on 28 December 2026. If one of them meets your need, I tell you in the first opinion.',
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
    title: 'Six steps, from your list to the weekly summary',
    intro: 'You can stop after each step. Nothing is built before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You send me the list of resellers, with their accounts if you have them, and your brands. I answer by email: what can be read, what cannot, a price range.',
      },
      {
        label: 'Rules of the check',
        title: 'What counts as a mention',
        description:
          'Brand names, hashtags, common misspellings, words to leave out: we write the list together. It decides whether a post is counted.',
      },
      {
        label: 'Quote by options',
        title: 'Every line has its price',
        description:
          'Instagram, Facebook, dashboard, weekly email, other countries: you choose, and the price is set before we start.',
      },
      {
        label: 'Meta access',
        title: 'The approvals, in your name',
        description:
          'I prepare the application and the file Meta asks for, and your company submits it. Meta alone decides on its answer and its timing. So we start with what is already open.',
      },
      {
        label: 'Build',
        title: 'The tool, compared with your manual check',
        description:
          'I build the tool step by step. For a few weeks, we compare its results with those of the person who used to go round the pages, and we fix the differences.',
      },
      {
        label: 'Launch',
        title: 'The summary goes out on its own',
        description:
          'The weekly email reaches the right people. You receive a written report: how to add a reseller or a keyword, and what to look at when an account is no longer read.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'Who can check every week that our resellers are really talking about our brands on Instagram and Facebook?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, France, builds the tool that does this check, remotely, anywhere in France. Every week, the tool uses Meta’s official access to collect your resellers’ posts that name your brands, with their number, date and link, and the list of those who posted nothing. You read it all in a web dashboard, with an Excel export and a summary email. A simple check starts at €2,500, a custom tool costs €5,000 to €15,000 in most cases, and maintenance €100 to €300 per month. On Instagram, the accounts must be professional ones; on Facebook, Meta’s approval is needed. The first opinion is free, within 48 hours, by email. Prices net, VAT not applicable (art. 293 B of the French tax code).',
      },
      {
        question: 'How can we find out which resellers never post about our products?',
        answer:
          'You have to read the whole list, every week, and keep the history: that is what the tool does. It shows the resellers with no post about your brands for a week, a month or a quarter. It files separately those whose account cannot be read, so that no reseller is blamed by mistake. One limit to know: the tool reads text. A photo of your product posted without naming you is not counted.',
      },
      {
        question: 'Does Meta allow us to collect our resellers’ posts?',
        answer:
          'Yes through the official access, no with a robot that browses the pages. Meta’s terms forbid collecting data by automated means without its prior permission, and both Facebook and Instagram repeat it in their robots.txt file. So I only use the access Meta provides. For Instagram, the Business Discovery feature gives the posts of other professional accounts. For Facebook, the Page Public Content Access feature gives the posts of Pages you do not manage, after Meta has reviewed the application and verified your business. Meta pages read on 28 December 2026.',
      },
      {
        question: 'What can the tool not see?',
        answer:
          'Personal or private Instagram accounts, and professional accounts with an age limit: the official access does not give them. Nor stories: they are not among the posts this access returns. On Facebook, the access covers Pages, not personal profiles. In the first opinion, I look with you at which resellers are in this situation. Those still have to be checked by hand, and the dashboard says so clearly. Rules read in Meta’s documentation on 28 December 2026.',
      },
      {
        question: 'What if Meta refuses access to the Facebook Pages?',
        answer:
          'I cannot promise its answer. Two routes remain. The simplest: ask resellers to tag your brand in their posts. Meta’s access lets a brand read the posts in which its own Instagram professional account is tagged, and those in which its Facebook Page is; for Facebook, the same approval may be required. The other route: a reseller gives access to its own account, which takes its agreement and, here too, a review of the application by Meta. Meanwhile, the tool runs on Instagram and the Facebook part stays an option of the quote, not started.',
      },
      {
        question: 'Do we need a custom tool or social media monitoring software?',
        answer:
          'Off-the-shelf software suits you if you want to compare the figures of a few accounts, or listen to what is said about your brand in general. Metricool, Hootsuite and Brandwatch do this, and I quote their prices higher up on this page. A custom tool makes sense when the question starts from your list: all your resellers, your brands, your countries, and above all those who posted nothing, with an export in the format of your file. In the first opinion, I tell you which of the two suits you, even if the answer is "take a subscription".',
      },
      {
        question: 'How much does it cost, and can it be connected to software we already have?',
        answer:
          'A simple check starts at €2,500, and a complete tool costs €5,000 to €15,000 in most cases. If you already have a reseller portal or sales software, the check can be added to it: an add-on connected to existing software costs €2,500 to €7,000, paid once. Maintenance then costs €100 to €300 per month. The timeline is written in the quote, next to the price, not counting Meta’s response time, which does not depend on me.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro:
      'Off-the-shelf or custom software, the price of a business tool, when to leave Excel, the limits of no-code: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Send me your list of resellers',
    description:
      'How many there are, which brands you follow, and how you check today. Free first opinion within 48 hours, by email, then a quote by options: nothing is built before you agree on a price.',
    button: 'Describe my reseller network',
  },
  mobileContactBar: {
    text: 'Resellers to follow on Instagram?',
    buttonLabel: 'Describe my network',
  },
}
