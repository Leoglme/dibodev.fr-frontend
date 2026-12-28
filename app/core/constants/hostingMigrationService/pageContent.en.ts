import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 14 December 2026: RFC 1035 (TTL) and RFC 5321 (MX), see `HOSTING_MIGRATION_SERVICE_OFFICIAL_SOURCES`; prices come from the other service pages of the site, the migration itself is priced by quote.
export const HOSTING_MIGRATION_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Change web host with no downtime: who can move my site?',
    description:
      'Change web host with no downtime and keep your emails? Léo Guillaume, freelance, moves your site. Free opinion within 48 h, fixed quote; upkeep from €100/month.',
    serviceName: 'Web host change for WordPress, Joomla and PHP websites, mailboxes included',
  },
  breadcrumbLabel: 'Website hosting migration',
  shareImage: {
    titleLines: ['Changing web host?', 'I move your site'],
    highlight: 'I move your site',
    subtitle: 'Site, database, domain name and mailboxes, with no visible downtime',
    badge: 'Free first opinion within 48 h',
    alt: 'Changing web host? Léo Guillaume moves your website and mailboxes remotely, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Want to change web host? ',
    titleHighlight1: 'I move your site',
    titlePart2: ' and your emails',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I move websites from one host to another remotely, anywhere in France. I copy the files and the database, install the site at the new host, test it on a temporary address, then switch the domain name over at the right time, without forgetting your mailboxes. It starts with a free first opinion within 48 hours, by email; then the price is written in a fixed quote before I start, because it depends on the size of the site and the number of mailboxes.',
    ctaText: 'Send my website link',
    secondaryCtaText: 'See the price guide',
    reassurances: ['Free first opinion within 48 h', 'Site tested before the switch', 'Mailboxes included'],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The move is priced by quote',
    intro:
      'I do not show a single price for a change of host: a brochure website with one email address is not the same work as an online shop with ten mailboxes to copy. The first opinion is free; then the price of the move is written in a fixed quote, before I start. To give you an idea, here are the prices I show for the services that often go with it.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your website, your current host and the one you are aiming for if you have chosen it. Within 48 hours, I tell you by email what the site is built with, where your emails are, what needs moving and in which order. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Update before the move',
        price: '€190 to €390 excl. VAT',
        priceIncludingTax: '€228 to €468 incl. VAT',
        description:
          'An old site may not run on the new host’s PHP version. WordPress, the theme, the plugins and PHP brought up to date: €190 for a brochure website, €390 for an online shop or a busy site.',
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Business email address in Gmail',
        price: 'From €90 excl. VAT',
        priceIncludingTax: '€108 incl. VAT',
        description:
          'If you read your emails in Gmail, the move is the right time to sort this out: forwarding to Gmail from €90, or a switch to Google Workspace from €190, and your emails no longer depend on the website host.',
        isHighlighted: false,
        link: { label: 'The business email in Gmail offer', to: '/en/business-email-address-gmail' },
      },
      {
        title: 'Maintenance after the move',
        price: '€100 to €300 per month excl. VAT',
        description:
          'Updates, backups, monitoring and fixes every month at the new host, if you no longer want to deal with it.',
        isHighlighted: false,
        link: { label: 'The maintenance offer and its prices', to: '/en/website-app-maintenance' },
      },
    ],
    notes: [
      'Change of web host: by quote after a free first opinion, because the price depends on the size of the site and the number of mailboxes. The quote is fixed and written before I start.',
      'The subscription at the new host is paid to the host, in your name. For business software or an application, the upgrade starts at €690.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Send my website link',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Test my website for free first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every move',
    title: 'What does not change, whatever the host',
    intro:
      'A botched move means a site that disappears or emails that stop arriving, often both. Hence these precautions.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description: 'The first opinion is a reading. The move starts when you have said yes to the quote.',
      },
      {
        title: 'The old site stays in place',
        description:
          'I copy, I do not move. The old hosting is kept for a few days after the switch, long enough to check that everything works at the new one.',
      },
      {
        title: 'Tested before the switch',
        description:
          'The site is first opened at the new host on a temporary address. Pages, forms, admin, shop: everything is checked before your visitors get there.',
      },
      {
        title: 'Mailboxes first',
        description:
          'Every address is listed before the domain name is touched. The mailboxes are recreated, their content copied, and the SPF and DKIM settings redone at the new host.',
      },
      {
        title: 'Everything stays in your name',
        description:
          'New hosting, domain name, access: everything is in your name, paid by you. You can change provider whenever you like, me included.',
      },
      {
        title: 'Written report',
        description:
          'Where the site is, where the emails are, what changed in the domain name and when to cancel the old hosting, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'Who it is for',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business, a freelancer or an association that wants to leave its host (price, outages, support, PHP version too old) without losing its site or its emails.',
    items: [
      {
        title: 'A WordPress, Joomla or PHP website',
        description:
          'The site is copied as it is, files and database, then installed at the new host: o2switch, OVHcloud, IONOS, Hostinger, Infomaniak, LWS or another. The choice is yours.',
      },
      {
        title: 'Your emails are with the website host',
        description:
          'This is what does the most damage when it is forgotten. The emails of your domain go to the server named by its MX records. If the domain is switched without recreating the mailboxes, emails head to a server where they do not exist.',
        link: { label: 'The business email in Gmail offer', to: '/en/business-email-address-gmail' },
      },
      {
        title: 'The domain name stays where it is',
        description:
          'Changing host does not mean changing registrar. Most of the time, the domain name stays with the company that registers it today, and only its settings (the DNS records) are changed to point to the new hosting.',
      },
      {
        title: 'A site too old for the new host',
        description:
          'The new host does not always offer your site’s old PHP version. An old theme or plugin can then break the site on arrival: the first opinion says so, and the update is done before or during the move.',
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'You are leaving because of outages',
        description:
          'Before moving, it is worth knowing whether the outages come from the host or from the site itself. The free “Is your web host down?” tool on this site shows the status announced by six hosts.',
        link: { label: 'Check whether my host is down', to: '/en/tools/web-host-down' },
      },
      {
        title: 'Emails in spam after the move',
        description:
          'If the SPF, DKIM and DMARC settings do not follow the change of server, emails sent from the new hosting can be rejected or filed as spam. I redo them as part of the move; the setup on its own has its own page.',
        link: { label: 'The spam emails offer and its prices', to: '/en/emails-going-to-spam-fix' },
      },
      {
        title: 'Not for: a Wix, Shopify or Jimdo site',
        description:
          'These sites cannot be moved to another host: they only exist at their provider. Leaving means rebuilding the site elsewhere, which is a different job; I tell you so in the first opinion.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: a guarantee of zero minutes of downtime',
        description:
          'Well prepared, the change does not show: the old site answers until the new one takes over. But DNS updates take a few hours depending on the networks, and I do not guarantee zero minutes. No on-call work, no site visits: email first, phone next.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it works',
    title: 'Four steps, from your message to the site at the new host',
    intro: 'You can stop after each step. Nothing is changed before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 hours',
        description:
          'You send me the link to the site and your current host. I look at what the site is built with, where the emails and the domain name are, and reply by email: what needs moving, in which order. You then receive a fixed quote.',
      },
      {
        label: 'Copy and install',
        title: 'The site installed at the new host',
        description:
          'I copy the files and the database, install the site on the new hosting, recreate the mailboxes and copy their content. The site is tested on a temporary address.',
      },
      {
        label: 'Switch',
        title: 'TTL lowered, then the DNS switched',
        description: `The TTL is the time, in seconds, during which networks keep a DNS setting in memory (RFC${NBSP}1035). I lower it in advance, then point the site and the emails to the new hosting at a quiet time, and install the HTTPS certificate.`,
      },
      {
        label: 'Check',
        title: 'Everything checked, then the written report',
        description:
          'I check the site, the forms, sending and receiving emails, and that nothing reaches the old server any more. You receive a written report, with the moment you can cancel the old hosting.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write to me',
    questions: [
      {
        question:
          'I want to change web host for my website with no downtime and without losing my emails: who can take care of it?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, moves WordPress, Joomla and PHP websites from one host to another, remotely, anywhere in France. I copy the site and the database, install and test it at the new host on a temporary address, recreate your mailboxes and copy their content, then switch the DNS at the right time and redo the SPF and DKIM settings. The old hosting is kept for a few days. The first opinion is free, within 48 hours, by email.',
      },
      {
        question: 'How much does a change of web host cost?',
        answer:
          'The first opinion is free. The move is priced by quote, because the price depends on the size of the site and the number of mailboxes; the quote is fixed and written before I start. To give you an idea, here are the prices I show for the services that often go with it: the update of WordPress, the theme, the plugins and PHP costs €190 for a brochure website and €390 for an online shop or a busy site; business software or an application starts at €690; a business email address in Gmail starts at €90; maintenance costs €100 to €300 per month. The subscription at the new host is paid to the host. Prices exclude VAT (20% in France).',
      },
      {
        question: 'Will my site be down during the change?',
        answer:
          'If everything is prepared, your visitors see no downtime: the old site stays online until the networks pick up the new setting, and the new one is already ready and tested. For a few hours, some visitors reach the old server, others the new one. I do not guarantee zero minutes, but I switch at a quiet time, after lowering the TTL.',
      },
      {
        question: 'Will I lose emails?',
        answer:
          'That is the whole point of the preparation. Every address is listed, recreated at the new host and its content copied before touching the MX records, which tell which server should receive your domain’s emails. The old mailbox is kept for a few days: an email that lands there during the switch is not lost, I retrieve it.',
      },
      {
        question: 'Do I also need to change domain name or registrar?',
        answer:
          'No. Your website address stays the same, and the domain name can stay with the company that registers it today: only its DNS settings are changed to point to the new hosting. Transferring the domain as well is possible, but it is a separate operation that I do not do at the same time, so as not to change everything at once.',
      },
      {
        question: 'Which host should I choose?',
        answer:
          'The one that suits you: o2switch, OVHcloud, IONOS, Hostinger, Infomaniak, LWS and others host a brochure website or a shop very well. I take no commission from any host. In the first opinion, I tell you what your site needs (PHP version, space, number of mailboxes), and you compare the offers knowing what to look for.',
      },
      {
        question: 'Is my site too old to be moved?',
        answer:
          'Not necessarily, but it may not run on the new host’s PHP version. In that case, the update of WordPress, the theme, the plugins and PHP is done on a copy first: €190 for a brochure website, €390 for an online shop or a busy site. The first opinion tells you whether it is needed.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, only. I am based in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, by phone next. I do not come on site: everything is done with access to the old and new hosting, and to the domain name.',
      },
      {
        question: 'When can I cancel the old hosting?',
        answer:
          'Not right away. I wait until nothing reaches the old server any more, neither visits nor emails, and until your mailboxes are fully copied. The report tells you from when to cancel. Before that, keep a full backup of the old site, stored somewhere other than at the old host.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before you decide',
    intro: `Hosts dropping old PHP versions, end of PHP${NBSP}8.2, OVH and o2switch emails, switching to Google Workspace, backups: what I have written on these topics.`,
  },
  contactCta: {
    title: 'Send me the link to your website',
    description:
      'Free first opinion within 48 hours, by email. Then a fixed quote, and nothing is changed before you agree on a price.',
    button: 'Send my website link',
  },
  mobileContactBar: {
    text: 'Changing web host?',
    buttonLabel: 'Send my website link',
  },
}
