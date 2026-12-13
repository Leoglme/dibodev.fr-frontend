import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  ADVANCE_PAYMENT_QUALIFICATION_SOURCE,
  FURNISHED_TOURIST_RENTAL_REGISTRATION_SOURCE,
  SEASONAL_RENTAL_AGREEMENT_TEMPLATE_DOCX_PATH,
  SEASONAL_RENTAL_AGREEMENT_TEMPLATE_PDF_PATH,
  SEASONAL_RENTAL_AGREEMENT_TEMPLATE_UPDATED_AT,
  SEASONAL_RENTAL_AGREEMENT_TEMPLATE_XLSX_PATH,
  SEASONAL_RENTAL_RULES_SOURCE,
  SEASONAL_RENTAL_WRITTEN_CONTRACT_SOURCE,
  TOURIST_TAX_HOST_DUTIES_SOURCE,
} from '~/core/constants/freeTemplates/seasonalRentalAgreement/pageShared'
import { NBSP } from '~/core/constants/typography'

export const SEASONAL_RENTAL_AGREEMENT_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Holiday rental agreement: free French template (Word, PDF)',
    description:
      'Holiday rental agreement for a gîte or furnished tourist let in France, with the description of the premises: free French template in Word, PDF and Excel.',
    inLanguage: 'en',
    schemaAbout:
      'French seasonal rental agreement template for a gîte or furnished tourist accommodation, with the description of the premises and the check-in and check-out report',
  },
  breadcrumbLabel: 'Holiday rental agreement',
  shareImage: {
    titleLines: ['Holiday rental agreement', 'free French template'],
    highlight: 'Holiday rental agreement',
    subtitle: 'Agreement and description of the premises in Word, PDF and Excel, for a gîte or furnished let in France',
    badge: 'Free, no sign-up',
    icon: 'fileText',
    alt: 'Free French holiday rental agreement template: agreement and description of the premises in Word, PDF and Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Holiday rental agreement',
    titleAfter: `: free French template, Word, PDF and Excel (+${NBSP}description of the premises)`,
    reassurances: ['Agreement + description', 'Tourist tax and balance calculated', 'No sign-up, no email'],
    aboutTitle: 'About the template',
    description: `In France, letting a gîte, a house or a furnished flat to holidaymakers calls for a written contract (contrat de location saisonnière) with the price and a description of the premises (état descriptif). This template, in French and based on French law, is written for owners who let directly, without an agency, and want clear terms on what causes most disputes: arrhes or acompte, cancellation, security deposit and check-in report. Page 1 is the agreement, page${NBSP}2 the description with the check-in and check-out report; the Excel file calculates each stay and keeps the register of your lets.`,
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. Before writing this agreement, I read the Service-Public pages on holiday lets between individuals and on the town hall declaration, and the DGCCRF pages on seasonal lets and on deposits.',
    updatedAt: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For owners of gîtes, houses and furnished flats let to holidaymakers in France, directly or alongside a booking platform. Three files in French, no form to fill in: the Word file can be edited freely, the PDF prints, the Excel file calculates each stay.',
    files: [
      {
        label: 'Download the PDF template',
        href: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_XLSX_PATH,
        format: 'Excel, 2 sheets, stay calculated, in French',
      },
      {
        label: 'Download the Word version',
        href: SEASONAL_RENTAL_AGREEMENT_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your property and your town’s rules. It follows French law and is not legal advice: for a specific case, ask a lawyer or your local ADIL housing information office.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'An agreement, a description of the premises and, in the Excel file, the stay calculator',
    intro:
      'The PDF and the Word file hold two A4 pages, to fill in twice, one copy each: the agreement on the front, the description and the check-in report on the back. The Excel file does what paper cannot: nights, tourist tax, balance, deposit to return, and the follow-up of all your stays.',
    documents: [
      {
        title: 'Seasonal rental agreement',
        format: 'Page 1 of the PDF and the Word file',
        items: [
          'Header: owner, agreement number and date, declaration or registration number of the property, star rating if any',
          'The parties (with the owner’s status, professional or not), the property, its type, floor area, maximum number of guests and the rule on pets',
          'Arrival and departure dates and times, number of nights and key handover',
          'The price: rent, charges not included, cleaning, estimated tourist tax and total',
          'Payment: the sum paid when booking with an “arrhes” or “acompte” box, the balance, the security deposit and when it is returned',
          'The terms (cancellation on each side, force majeure, use, check-in report, insurance, cleaning, linen) and both signatures',
        ],
      },
      {
        title: 'Description of the premises and check-in report',
        format: 'Page 2 of the PDF and the Word file',
        items: [
          'Where the property is in the town: floor and access, distance to shops, centre or beach, station, parking, heating',
          'A room-by-room table: floor area, beds with their sizes, furniture and items provided',
          '18 pieces of equipment to tick, from bedding to cleaning equipment, and two free lines',
          'Check-in and check-out report: date and time, keys handed over and returned, meter readings, defects found with photo numbers',
          'Four signature boxes, owner and guest, at arrival and at departure',
        ],
      },
      {
        title: 'Stay calculator and register of stays',
        format: '“Calcul du séjour” and “Registre des séjours” sheets of the Excel file',
        items: [
          'The number of nights is calculated from the dates, with a warning above 90 nights',
          'The estimated tourist tax is calculated: town rate × nights × liable guests',
          'The total, the balance due and the deposit to return after deductions are calculated; choosing “arrhes” or “acompte” shows what happens on cancellation',
          'The register keeps one line per agreement, with the number of stays, nights let, total, amount still due and tourist tax to pay over at the top',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'Preparing a holiday rental agreement in four steps',
    intro: `The PDF is filled in by hand, the Word and Excel files on screen. Start with page${NBSP}2: a well-filled description serves for every let of the property.`,
    steps: [
      {
        label: 'Step 1',
        title: 'Describe the property once and for all',
        description:
          'Fill in the description: location, each room with its beds and furniture, the equipment ticked. Keep it up to date and send it with each agreement, or earlier to any guest who asks for it.',
      },
      {
        label: 'Step 2',
        title: 'Set the price and the booking payment',
        description:
          'Write down the rent, the charges not included, cleaning and the estimated tourist tax, which the Excel file calculates. Then tick one box only: arrhes or acompte. They do not work the same way on cancellation, and without a stated choice, a sum paid in advance counts as arrhes.',
      },
      {
        label: 'Step 3',
        title: 'Sign two copies',
        description:
          'Fill in the dates, number of guests, security deposit and when it is returned, then the terms. Both sign, and each keeps a copy: the owner and the guest.',
      },
      {
        label: 'Step 4',
        title: 'Do the check-in report together',
        description: `At arrival and again at departure, fill in the bottom of page${NBSP}2 with the guest present, read the meters and take dated photos. Then return the deposit as the agreement says, minus only the sums you can prove.`,
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What the French rules require',
    title: 'What French law says about letting a furnished holiday home',
    intro:
      'Six rules frame the letting of a furnished tourist property in France. They sum up the official pages read on the day of the update and replace neither your town’s rules nor a lawyer’s advice.',
    facts: [
      {
        contextLabel: 'French Tourism Code, L324-2',
        title: 'A written contract, with the price and a description',
        text: 'Every seasonal rental offer or contract is in writing and states the price asked and a description of the premises. The DGCCRF, the French consumer protection authority, advises guests to ask in writing for what the description leaves out, such as the kitchen inventory or public transport.',
        sourceName: SEASONAL_RENTAL_WRITTEN_CONTRACT_SOURCE.name,
        sourceUrl: SEASONAL_RENTAL_WRITTEN_CONTRACT_SOURCE.url,
      },
      {
        contextLabel: 'Description of the premises',
        title: 'What the description must say',
        text: `The owner hands it over before signing to any future guest who asks. It gives the address, the owner’s name and contact details, the location in the town, a description of the property, its furniture and equipment, the price and payment terms, charges not included and, if any, the tourist tax, the security deposit, the registration number and the owner’s status. A furnished tourist property must also hold a minimum of furniture and equipment, which the checklist on page${NBSP}2 follows.`,
        sourceName: SEASONAL_RENTAL_RULES_SOURCE.name,
        sourceUrl: SEASONAL_RENTAL_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Arrhes or acompte',
        title: 'One box that changes everything on cancellation',
        text: 'If the guest cancels, they lose arrhes, or owe the full price if they paid an acompte, unless the property is let again. If the owner cancels, they return twice the arrhes, or refund the acompte and compensate the guest’s loss. In a case of force majeure, these rules do not apply. Without a stated choice on the contract or receipt, the DGCCRF points out that sums paid in advance are arrhes.',
        sourceName: ADVANCE_PAYMENT_QUALIFICATION_SOURCE.name,
        sourceUrl: ADVANCE_PAYMENT_QUALIFICATION_SOURCE.url,
      },
      {
        contextLabel: 'Security deposit',
        title: 'Returned as agreed, minus proven costs',
        text: 'The owner may ask for a security deposit at signing and cash it. It is returned as the agreement says, minus water, heating and electricity use if the agreement provides for it, and repairs of damage caused by the guest, excluding wear and force majeure. The guest may ask for proof. A check-in and check-out report is not compulsory, but it is what allows a comparison.',
        sourceName: SEASONAL_RENTAL_RULES_SOURCE.name,
        sourceUrl: SEASONAL_RENTAL_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Town hall declaration',
        title: '90 days at most, and a number in every listing',
        text: 'A single guest cannot rent for more than 90 consecutive days in a calendar year. The property is declared at the town hall: a declaration with registration in towns that have set it up, which gives a 13-character number to show in every listing, or a simple declaration on cerfa form 14004 elsewhere. Failing to declare can lead to a civil fine of up to €5,000 in the first case and a fine of up to €450 in the second.',
        sourceName: FURNISHED_TOURIST_RENTAL_REGISTRATION_SOURCE.name,
        sourceUrl: FURNISHED_TOURIST_RENTAL_REGISTRATION_SOURCE.url,
      },
      {
        contextLabel: 'Tourist tax',
        title: 'The guest pays it, the owner collects it',
        text: 'Where the town or group of towns applies it, the guest pays the tourist tax and the owner collects it and pays it over; when a platform takes the payment, the platform does it. Under the per-night system, it is calculated per person and per night, shown separately on the invoice, and minors are exempt. Each town’s rate is on taxesejour.impots.gouv.fr.',
        sourceName: TOURIST_TAX_HOST_DUTIES_SOURCE.name,
        sourceUrl: TOURIST_TAX_HOST_DUTIES_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Holiday rental agreement: your questions',
    questions: [
      {
        question: 'Is the holiday rental agreement template really free?',
        answer:
          'Yes. The Word, PDF and Excel files download without sign-up or email address, and you can edit, print and reuse them for every let. The only trade-off: a “modèle proposé par Dibodev” line in the footer, which you can remove.',
      },
      {
        question: 'Is a written contract compulsory for a holiday let in France?',
        answer:
          'Yes. The French Tourism Code requires every seasonal rental offer or contract to be in writing and to state the price and a description of the premises. Service-Public adds that the contract is signed in two copies, one for each party. An exchange of messages does not replace it: send the agreement with the description and keep a signed copy.',
      },
      {
        question: 'What is the “état descriptif” of a furnished tourist property?',
        answer:
          'It is the document that describes the property before signing: address, location in the town, rooms, furniture and equipment, price, charges, tourist tax and security deposit if any, registration number and the owner’s status. It is not the check-in report, made at arrival and departure. Page 2 of the template holds both.',
      },
      {
        question: 'Arrhes or acompte: which to choose for a holiday let?',
        answer:
          'With arrhes, either side can withdraw: a guest who cancels loses them, an owner who cancels returns twice the amount. With an acompte, the booking is firm: a guest who cancels owes the full price unless the property is let again, and an owner who cancels refunds and compensates. Tick one box only on the agreement, because without a stated choice the sum counts as arrhes.',
      },
      {
        question: 'How much security deposit, and when to return it?',
        answer:
          'The official pages read set neither an amount nor a deadline for a furnished tourist let: the agreement sets them, and the template leaves both blank. The deposit is returned as the agreement says, minus only the use of utilities provided for in it and repairs of damage caused by the guest, with proof. A signed check-in and check-out report with dated photos avoids most disagreements.',
      },
      {
        question: 'Do I have to declare my holiday let at the town hall?',
        answer:
          'Yes, for a furnished tourist property. Depending on the town, it is a declaration with registration, made online, which gives a number to show in every listing, or a simple declaration on cerfa form 14004, sent to the mayor by registered post. Ask your town hall which applies, and declare again as soon as any declared detail changes. The template has a box for this number at the top of the agreement.',
      },
      {
        question: 'How do I calculate the tourist tax on a let?',
        answer:
          'Under the per-night system, it is the town’s rate per person and per night, multiplied by the number of nights and the number of liable guests, minors being exempt. The rate is on taxesejour.impots.gouv.fr and varies with the town and the property’s rating. The “Calcul du séjour” sheet of the Excel file does the multiplication, and the agreement shows the estimated amount.',
      },
      {
        question: 'How does the Excel version work?',
        answer:
          'Two sheets. “Calcul du séjour”: you type the dates, the price, the tax rate and the sums paid, and the nights, tax, total, balance and deposit to return are calculated. “Registre des séjours”: one line per agreement, and the top of the sheet adds up the nights let, the total, the amount still due and the tourist tax to pay over.',
      },
      {
        question: 'And when bookings multiply?',
        answer:
          'A few stays a year fit in the register. When bookings come in directly and through several platforms, calendars are copied by hand and each agreement is redone from scratch, the risk of a double booking grows. Booking software syncs the calendars, prepares the agreement and tracks payments; the test “Which software for my holiday rental or hotel?” tells you which one to choose.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When your stays are booked on several sites, each agreement is copied by hand and the balance, the deposit and the tourist tax are tracked in three files, a tool that links the calendar, the agreement and the payments saves you from oversights. Describe your let to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Compare booking software',
  },
}
