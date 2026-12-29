import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'

// Legal facts read on 29 November 2026: Afnic holder guide (2024 edition), article L111-1 of the intellectual property code on Légifrance, "Contrat de cession de droits d'auteur" on Entreprendre.Service-Public.
export const PROJECT_TAKEOVER_SERVICE_PAGE_EN: DibodevUpdateServicePageContent = {
  meta: {
    title: 'Take over a website or app when your developer is gone',
    description:
      'Your developer no longer answers: who can take over your website or app? Léo Guillaume, freelance developer, remotely. Free first opinion within 48 hours.',
    serviceName: 'Takeover of websites and applications written by another developer',
  },
  breadcrumbLabel: 'Website or app takeover',
  shareImage: {
    titleLines: ['Your developer no longer answers?', 'I take over your website'],
    highlight: 'I take over your website',
    subtitle: 'Access, backup, review, then a quote by options',
    badge: 'Free first opinion within 48 h',
    alt: 'Your developer no longer answers? I take over your website or application remotely, free first opinion within 48 hours',
  },
  hero: {
    titlePart1: 'Your developer no longer answers? ',
    titleHighlight1: 'I take over your website',
    titlePart2: ' or your application',
    description:
      'I am Léo Guillaume, a freelance developer near Rennes, and I work remotely anywhere in France. I take over websites and applications written by someone else: I recover the access, make a backup and review what is there, then I fix, update or rebuild, depending on what is needed. It starts with a free first opinion within 48 hours, by email; then a quote by options, and nothing is changed before you agree on a price.',
    ctaText: 'Ask for a first opinion',
    secondaryCtaText: 'See the price guide',
    reassurances: [
      'Free first opinion within 48 h',
      'Nothing changed without your agreement',
      'Access and code in your name',
    ],
  },
  offers: {
    anchorId: 'prices',
    eyebrow: 'Price guide',
    title: 'The price depends on what you need',
    intro:
      'I cannot price a takeover before seeing what there is to take over. The first opinion is free. Then you receive a quote by options and you choose. To give you an idea, here are the prices already shown on this site.',
    cards: [
      {
        title: 'First opinion',
        price: 'Free',
        description:
          'You send me the link to your website or application. Within 48 hours, I tell you by email what I can see from the outside: what it is built with, where it is hosted, what is urgent and what can wait. No commitment.',
        isHighlighted: true,
      },
      {
        title: 'Existing website to update',
        price: '€190 to €390 excl. VAT',
        priceIncludingTax: '€228 to €468 incl. VAT',
        description:
          'A WordPress or Joomla site, or a PHP version to change: off-server backup, test on a copy, update, written report. The price depends on the size of the site and on what gets in the way.',
        isHighlighted: false,
        link: { label: 'The update offer and its prices', to: '/en/php-update-website-software' },
      },
      {
        title: 'Brochure website to rebuild',
        price: 'From €1,500 excl. VAT',
        description:
          'When the site is too old to be repaired at a reasonable price, I rebuild it and keep your texts, your photos, your domain name and the addresses of your pages.',
        isHighlighted: false,
      },
      {
        title: 'Application built with an AI tool',
        price: '€900 to €1,500 excl. VAT',
        description:
          'This is the price for securing an application built with Lovable, Bolt or Cursor. A full takeover and launch in production costs €2,500 to €6,000.',
        isHighlighted: false,
        link: { label: 'The AI app takeover offer', to: '/en/take-over-lovable-bolt-app' },
      },
    ],
    notes: [
      'Custom business tool or application, to take over or to rebuild: €5,000 to €15,000 for most small and medium businesses.',
      'Maintenance afterwards, if you wish: €100 to €300 per month.',
      'These are guide prices, not a quote: the price of your takeover is written in the quote by options, before any change.',
      'Prices exclude VAT (20% in France). Remote work, anywhere in France.',
    ],
    ctaLabel: 'Ask for a first opinion',
    highlightLabel: 'Always the first step',
    toolLinkText: 'Test my website for free first',
  },
  included: {
    anchorId: 'guarantees',
    eyebrow: 'In every takeover',
    title: 'What stays the same, whatever the project',
    intro: 'Taking over someone else’s work is like walking into a house you did not build. Hence these precautions.',
    items: [
      {
        title: 'Nothing is changed before you agree',
        description:
          'The first opinion and the review only read what is in place. The work starts once you have said yes to a price.',
      },
      {
        title: 'Backup before any work',
        description: 'Files and database copied somewhere other than the server, before anything is touched.',
      },
      {
        title: 'The access and the code stay yours',
        description:
          'Domain name, hosting, admin area, code: everything is in your name. You can change developer whenever you want, me included.',
      },
      {
        title: 'Work on a copy',
        description: 'Fixes are made and checked on a copy, then put online once everything passes.',
      },
      {
        title: 'A quote by options',
        description: 'What is urgent, what can wait, what would be a bonus: each line has its price, and you choose.',
      },
      {
        title: 'Written report',
        description: 'What was done, where the access details are and what to keep an eye on, in plain language.',
      },
    ],
  },
  audiences: {
    anchorId: 'for-whom',
    eyebrow: 'For whom',
    title: 'Who it is for, and who it is not for',
    intro:
      'A small business, a self-employed professional or an association, with a website or a tool that the person who built it no longer looks after.',
    items: [
      {
        title: 'Your freelancer or your agency no longer answers',
        description:
          'Messages go unanswered, or you were told they no longer handle it. The site still runs, but nobody updates it any more.',
      },
      {
        title: 'An employee or a relative built it, and has left',
        description:
          'A former employee, an intern, a nephew. The site or the tool is used every day, and nobody knows where the access details are.',
      },
      {
        title: 'WordPress site hacked or no longer updated',
        description:
          'In November 2026, I took over a hacked WordPress site: a casino page was showing up in Google, and the site ran on a PHP version that no longer receives fixes. Backup, securing with a written report, then a rebuild of the site.',
        link: { label: 'Check whether your WordPress site is hacked', to: '/en/tools/wordpress-hacked-check' },
      },
      {
        title: 'Old Joomla site',
        description:
          'In November 2026, I took over a Joomla site whose template had been custom-made in 2015: it moved to Joomla 6 and PHP 8.3 without changing how it looks.',
        link: { label: 'The Joomla offer and its prices', to: '/en/joomla-website-update' },
      },
      {
        title: 'Application built with Lovable, Bolt or Cursor',
        description:
          'A client had built his automation tool himself with Base44, then Lovable. It crashed at every use. I rebuilt it with widely used technologies: it is stable and used every day.',
        link: { label: 'Take over an app built with AI', to: '/en/take-over-lovable-bolt-app' },
      },
      {
        title: 'Customer portal, intranet or custom-written software',
        description:
          'Someone wrote it for you, and it needs fixing or new features. I work with PHP, Nuxt and Vue.js, TypeScript and Node.js, Python and .NET. In my current contract, I spend my days in code I did not write, and three business applications I built between 2020 and 2022 are still in production.',
      },
      {
        title: 'Not for: an emergency within the hour, or on-site work',
        description:
          'I do not do repairs within the hour and I do not work on site. Everything is done remotely, by email first, then by phone.',
        isOutOfScope: true,
      },
      {
        title: 'Not for: large enterprise software',
        description:
          'I do not take over enterprise software such as SAP, or a technology I do not work with. If that is your case, I tell you so in the first opinion, rather than learning at your expense. Alongside SAP, though, I can build a web tool from the files you export from it.',
        link: { label: 'A web tool from an SAP export', to: '/en/web-tool-from-sap-export' },
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'How it goes',
    title: 'Four steps, from your message to going live',
    intro: 'You can stop after each step. Your site stays online during the whole work.',
    steps: [
      {
        label: 'First opinion',
        title: 'Free, within 48 h',
        description:
          'You send me the link. I look at what can be seen from the outside and I answer by email: what it is built with, what is urgent, where to start.',
      },
      {
        label: 'Access',
        title: 'Recover the access, in your name',
        description:
          'Domain name, hosting, admin area of the site, code. We list what you have, we recover what is missing, and everything is put in your name.',
      },
      {
        label: 'Review',
        title: 'Backup, then a look from the inside',
        description:
          'An off-server backup first. Then I read the site or the code: what is sound, what is fragile, what has to be redone.',
      },
      {
        label: 'Work',
        title: 'Quote by options, copy, going live',
        description:
          'You choose the options. I work on a copy, I put it online once everything passes, and you receive a written report.',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Before you write',
    questions: [
      {
        question: 'My developer no longer answers: what should I do first?',
        answer:
          'Do not touch anything on the site, and list what you still have: access to the domain name, to the hosting, to the admin area of the site, to the code. Look at the invoices too: they say where the domain name and the hosting are paid, and until when. Then send me the link. Within 48 hours, I tell you for free what I can see from the outside and where to start.',
      },
      {
        question: 'How do I get my domain name and my access back?',
        answer:
          'We start with the domain name, because everything depends on it. For a .fr address, Afnic, which manages that extension, writes in its holder guide (2024 edition, read on 29 November 2026) that the holder is the person registered as such in its database, and that the holder can change registrar at any time: the current registrar must give them an “auth-info” code, to pass on to the new one. If the name is in your name or in your company’s name, you can therefore move it without your former developer. If they registered it in their own name, they have to transfer it to you: Afnic lists this case among those it often sees, and its website has a “Résoudre un litige” (dispute resolution) section. For the hosting and the admin area of the site, I look with you at what is in your name and tell you who to write to. The new access is created in your name, not mine.',
      },
      {
        question: 'Can you take over a website or an application built by someone else?',
        answer:
          'Yes, it is my everyday work. In November 2026, I took over a hacked WordPress site, secured then rebuilt, and a Joomla site whose template dated from 2015, moved to Joomla 6 and PHP 8.3 without changing how it looks. I also rebuilt the automation tool a client had made with Base44, then Lovable. I work with WordPress, Joomla, PHP, Nuxt and Vue.js, TypeScript and Node.js, Python, .NET, and applications built with Lovable, Bolt or Cursor. A customer portal or an intranet written with these technologies is taken over in the same way. If your project is written with something else, I tell you so in the first opinion.',
      },
      {
        question: 'Does everything have to be rebuilt?',
        answer:
          'Rarely. Rebuilding wipes out what already works, and it costs more. I keep what is sound and I redo what is giving way. I suggest rebuilding when the repair would cost more than something new: a site that is too old, abandoned extensions, code nobody can build on. In that case, the quote shows both options, with their price, and you choose.',
      },
      {
        question: 'How much does it cost to take over a website or an application?',
        answer:
          'It depends on what you need, and I only know after looking. The first opinion is free. To give you an idea, here are the prices shown on this site: €190 to €390 to update an existing site (PHP, WordPress, Joomla), from €1,500 to rebuild a brochure website, €900 to €1,500 to secure an application built with an AI tool and €2,500 to €6,000 to take it over and launch it in production, €5,000 to €15,000 for most custom business tools. Your price is written in a quote by options, before any change.',
      },
      {
        question: 'Who owns the code of my website?',
        answer:
          'Under French law, it depends on what was written between you and the person who built it. According to article L111-1 of the French intellectual property code (read on Légifrance on 29 November 2026), the author of a work has rights over it simply by having created it, and a commission contract does not take them away on its own. According to the page “Contrat de cession de droits d’auteur” of the official site Entreprendre.Service-Public (checked on 3 May 2024), an assignment of rights must be in writing and list the rights assigned; for software created by an employee as part of their job, the economic rights go automatically to the employer. So reread the quote, the contract or the terms of your former provider, and in case of disagreement, see a lawyer: I am not one. On my side, the code I write is stored in a repository in your name, with the access.',
      },
      {
        question: 'Do you work remotely?',
        answer:
          'Yes, and only remotely. I am in Saint-Erblon, near Rennes, and I work with businesses all over France. We talk by email first, then by phone. I do not work on site: for a website or an application, everything is done with the access.',
      },
      {
        question: 'What if my site has been hacked?',
        answer:
          'Then we start there. I back up the current state, I secure the site and I write down what I found. That is what I did in November 2026 for a WordPress site where a casino page was showing up in Google: the site ran on a PHP version that no longer receives fixes. If your site runs on WordPress, the free WordPress hack checker on this site already gives you a first answer. The clean-up is quoted after the free first opinion.',
      },
      {
        question: 'And after the takeover, who looks after it?',
        answer:
          'You, another developer or me: the access and the code are in your name, and the written report says where everything is. If you want me to carry on, maintenance costs €100 to €300 per month, depending on what there is to look after.',
      },
    ],
  },
  relatedArticles: {
    title: 'To understand before deciding',
    intro:
      'Hacked site, abandoned PHP version, move to Joomla 6, application built with AI, freelancer or agency: what I have written on these subjects.',
  },
  contactCta: {
    title: 'Send me the link to your website or application',
    description:
      'Free first opinion within 48 hours, by email. Then a quote by options, and nothing is changed before you agree on a price.',
    button: 'Ask for a first opinion',
  },
  mobileContactBar: {
    text: 'A website or an app to take over?',
    buttonLabel: 'Ask for a first opinion',
  },
}
