import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Outside facts read on 29 November 2026: "Défiguration de site Internet, que faire ?" on cybermalveillance.gouv.fr, "Notifier une violation de données personnelles" on cnil.fr, "FAQ My site was hacked" on wordpress.org (last updated 26 July 2026).
export const HACKED_WORDPRESS_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'My WordPress site was hacked: who can clean it up?',
    description:
      'Who can clean up your hacked WordPress site? Léo Guillaume, freelance developer: copy, clean-up, passwords, updates. Free first opinion within 48 hours.',
    serviceName: 'Clean-up and securing of hacked WordPress sites',
  },
  breadcrumbLabel: 'Hacked WordPress site clean-up',
  shareImage: {
    titleLines: ['Hacked WordPress site?', 'I clean it up'],
    highlight: 'I clean it up',
    subtitle: 'Copy, clean-up, passwords, updates, written report',
    badge: 'Free first opinion within 48 h',
    alt: 'Hacked WordPress site? I clean it up and secure it remotely, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Hacked WordPress site? ',
    titleHighlight1: 'I clean it up',
    titlePart2: ' and make it safe again',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I clean hacked WordPress sites remotely, anywhere in France. I make a full copy of the site off the server, I look for the accounts, extensions and files that were added, I clean up, I change the passwords and the secret keys, I update everything, and I write down what I found and what I did. It starts with a free first opinion within 48 hours, by email; the clean-up is quoted after the diagnosis, and updating WordPress and PHP costs €190 to €390.',
    ctaText: 'Send the link to my site',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'A copy of the site before anything',
      'Written report of what was found',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The clean-up is priced after the diagnosis',
    intro:
      'I cannot give the price of a clean-up without knowing what was affected: a page slipped in quietly is not the same work as a backdoor in twenty files. The first opinion is free. The clean-up and securing are covered by a quote by options, after the diagnosis. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your site. Within 48 hours, I tell you by email what I can see from the outside: the signs of a hack, the WordPress and PHP versions, what is urgent. The online check on this site answers right away. No commitment.',
        isHighlighted: true,
        link: { label: 'Check my site right now', to: '/en/tools/wordpress-hacked-check' },
      },
      {
        title: 'WordPress and PHP update',
        price: '€190 to €390 excl. VAT',
        priceIncludingTax: '€228 to €468 incl. VAT',
        description:
          'WordPress, the theme, the extensions and the PHP version: €190 for a brochure site, €390 for a shop or a heavy site. Off-server backup, test on a copy and written report included.',
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Brochure website to rebuild',
        price: 'From €1,500 excl. VAT',
        description:
          'When the site is too old to be saved at a reasonable price, I rebuild it and keep your texts, your photos, your domain name and the addresses of your pages.',
        isHighlighted: false,
      },
      {
        title: 'Follow-up and maintenance',
        price: '€100 to €300 per month excl. VAT',
        description:
          'After the clean-up, if you wish: updates done every month and the site watched, so that the door stays shut. The price depends on what there is to look after.',
        isHighlighted: false,
      },
    ],
    notes: [
      'Clean-up and securing: on quote, after the diagnosis, because the price depends on what was affected.',
      'These are guide prices, not a quote: the price of your job is written in the quote by options, before any change.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Send the link to my site',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Check my site for free first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every clean-up',
    title: 'What stays the same, whatever the hack',
    intro:
      'With a hacked site, the urge is to wipe everything and start again. That is the best way to lose the traces and leave the door open. Hence these precautions.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description:
          'The first opinion and the diagnosis only read what is in place. The clean-up starts once you have said yes to a price.',
      },
      {
        title: 'A full copy before anything',
        description:
          'Files and database copied off the server, in the state they are in. Even hacked, this copy makes it possible to find what was changed.',
      },
      {
        title: 'Passwords and secret keys changed',
        description:
          'WordPress, FTP, database, hosting account, then the secret keys of the wp-config.php file, which log everyone out, the intruder included.',
      },
      {
        title: 'Everything is updated',
        description:
          'WordPress, the theme, the extensions and the PHP version. Extensions no longer in use are deleted: deactivated, they can still be attacked.',
      },
      {
        title: 'The access stays yours',
        description:
          'Hosting, domain name, admin area: everything stays in your name, and you receive the new passwords. You can change provider whenever you want, me included.',
      },
      {
        title: 'Written report',
        description:
          'What I found, what I removed, what I changed and what to keep an eye on, in plain language. You can pass it on to your host if they ask for it.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business, a self-employed professional or an association whose WordPress site does things nobody asked it to do.',
    items: [
      {
        title: 'Your site redirects to another site',
        description:
          'Everything looks normal when you visit it, but a customer coming from Google on a phone lands somewhere else. It is a usual form of hack, and it hides well.',
      },
      {
        title: 'Pages you did not write show up in Google',
        description:
          'In November 2026, I took over a WordPress site where a casino page was showing up in Google, on a PHP version that no longer receives fixes: backup, securing with a written report, then a rebuild of the site.',
      },
      {
        title: 'Your host suspended the site, or Google shows a warning',
        description:
          'A message from the host about spam being sent, a red “deceptive site” screen in the browser: the hack has often been there for a while. The site should only come back online once it is cleaned, the passwords changed and the updates done.',
      },
      {
        title: 'You have a doubt, without proof',
        description:
          'An account you do not recognise, an unknown extension, a critical error that appeared by itself. Start with the free check on this site, then send me the link.',
        link: { label: 'Check whether your WordPress site is hacked', to: '/en/tools/wordpress-hacked-check' },
      },
      {
        title: 'Your site runs on Joomla',
        description:
          'The method is the same: copy, search for what was added, clean-up, passwords, updates, written report. I work with both.',
        link: { label: 'The Joomla offer and its prices', to: '/en/joomla-website-update' },
      },
      {
        title: 'Not for: a site that is neither WordPress nor Joomla',
        description:
          'A PrestaShop or Shopify shop, a Wix site, a tool I do not work with: I tell you so in the first opinion, rather than learning at your expense on a hacked site.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: an emergency to handle within the hour',
        description:
          'I am not on call and I do not work on site. If the site puts your visitors at risk, ask your host right away to put it in maintenance mode; I answer within 48 hours, by email first.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: an investigation or a complaint',
        description:
          'I clean and secure; I do not do forensic work for a court. For France, the page “Défiguration de site Internet, que faire ?” of the official site cybermalveillance.gouv.fr (read on 29 November 2026) advises keeping the evidence and filing a complaint with the police, the gendarmerie or the public prosecutor. If you plan to do so, tell me before the clean-up.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it goes',
    title: 'Four steps, from your message to a clean site',
    intro: 'You can stop after each step. Nothing is changed before you agree on a price.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You send me the link. I look at what can be seen from the outside and I answer by email: the signs of a hack, the versions, what is urgent, where to start.',
      },
      {
        label: 'Copy and diagnosis',
        title: 'A copy off the server, then a look from the inside',
        description:
          'With your access, I copy the files and the database. Then I look for what has no business being there: added accounts, extensions and files, redirections. You receive a quote by options.',
      },
      {
        label: 'Clean-up',
        title: 'Remove, change, check',
        description:
          'I remove what was added, I delete the unknown accounts, I change the passwords and the secret keys, then I check that nothing comes back.',
      },
      {
        label: 'Securing',
        title: 'Updates, then the written report',
        description:
          'WordPress, the theme, the extensions and PHP are updated, the unused extensions deleted. You receive a written report of what was found and done.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write',
    questions: [
      {
        question: 'My WordPress site was hacked, who can clean it up?',
        answer:
          'Léo Guillaume (Dibodev), a freelance developer near Rennes, cleans hacked WordPress sites remotely, anywhere in France. I make a full copy of the site off the server, I look for the accounts, extensions and files that were added, I clean up, I change the passwords and the secret keys, I update WordPress, the theme, the extensions and PHP, and I give you a written report. The first opinion is free, within 48 hours, by email.',
      },
      {
        question: 'How much does it cost to clean a hacked WordPress site?',
        answer:
          'The first opinion is free. The clean-up and securing are quoted after the diagnosis, because the price depends on what was affected. To give you an idea, here are the prices shown on this site: updating WordPress, the theme, the extensions and PHP costs €190 for a brochure site and €390 for a shop or a heavy site; a rebuilt brochure website starts at €1,500; follow-up costs €100 to €300 per month. Your price is written in a quote by options, before any change.',
      },
      {
        question: 'Hacked WordPress site: what should I do first?',
        answer:
          'Write down what you see and at what time, tell your host, and make a copy of the site in the state it is in before cleaning: that is the order given by the official WordPress documentation (“FAQ My site was hacked”, updated on 26 July 2026, read on 29 November 2026). It then asks you to change every access (admin area, FTP, hosting panel, database) and to replace the secret keys of the wp-config.php file, which logs out every open session. Do not delete anything by hand before you have that copy. If you cannot do it yourself, send me the link.',
      },
      {
        question: 'My WordPress site redirects to another site: is it hacked?',
        answer:
          'Very probably, if you did not set up that redirection yourself. It often affects only some visitors, for example those coming from Google on a phone, which is why you do not see it. It usually hides in the .htaccess file, in an extension or in a script added to your pages. The free WordPress hack checker on this site spots the ones visible in the code of the home page; the others are found from the inside.',
      },
      {
        question: 'Should I restore a backup or rebuild everything?',
        answer:
          'Restoring is enough only if the backup dates from before the intrusion and if the door is closed right after: passwords, secret keys, updates. Otherwise the site gets hacked again the same way. Rebuilding the site only makes sense when it is too old to be saved at a reasonable price: abandoned theme, extensions without fixes, a PHP version that is no longer maintained. In that case, the quote shows both options with their price, and you choose.',
      },
      {
        question: 'Can I be sure the site is clean after the clean-up?',
        answer:
          'Nobody can promise it one hundred per cent, and I would rather tell you. What I do to get close: I go through the accounts, the extensions and the files that were added or changed, I change every access, then I check again after the updates. The WordPress documentation also advises changing the passwords a second time, once the site is clean. The written report says what was checked and what to watch afterwards.',
      },
      {
        question: 'Should I file a complaint or tell the data protection authority after a hack?',
        answer:
          'In France, for the complaint, the page “Défiguration de site Internet, que faire ?” of cybermalveillance.gouv.fr (read on 29 November 2026) advises keeping the evidence and filing a complaint with the police, the gendarmerie or the public prosecutor. For the CNIL, the French data protection authority, its page “Notifier une violation de données personnelles” (read the same day) says that if the incident is a risk to people’s privacy, it must be notified to the CNIL as soon as possible, within 72 hours if possible, that the people must also be informed when the risk is high, and that a written record of the incident must be kept in every case. This concerns you if the site stores accounts, orders or form entries. I am not a lawyer: my report gives you the facts to decide.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, and only remotely. I am in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, then by phone. I do not work on site: to clean a site, everything is done with the access to the hosting and to the admin area.',
      },
      {
        question: 'How do I keep my site from being hacked again?',
        answer:
          'Three habits do most of the work: WordPress, theme and extension updates done every month, a backup kept off the server, and a unique password for each access. Also delete the extensions and themes you no longer use. You can do it yourself with the report, or hand it to me: follow-up costs €100 to €300 per month, depending on what there is to look after.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before deciding',
    intro:
      'The checks to do yourself, restoring a backup, the UpdraftCentral keys, abandoned PHP versions: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Send me the link to your site',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options, and nothing is changed before you agree on a price.',
    button: 'Send the link to my site',
  },
  mobileContactBar: {
    text: 'A hacked WordPress site?',
    buttonLabel: 'Send the link to my site',
  },
}
