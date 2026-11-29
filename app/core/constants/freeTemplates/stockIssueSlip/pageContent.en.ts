import type { DibodevFreeTemplatePageContent } from '~/core/types/DibodevFreeTemplatePage'
import {
  FINANCIAL_PENALTY_BAN_SOURCE,
  LOAN_FOR_USE_BORROWER_SOURCE,
  STOCK_ISSUE_SLIP_TEMPLATE_DOCX_PATH,
  STOCK_ISSUE_SLIP_TEMPLATE_PDF_PATH,
  STOCK_ISSUE_SLIP_TEMPLATE_UPDATED_AT,
  STOCK_ISSUE_SLIP_TEMPLATE_XLSX_PATH,
  WAGE_DEDUCTION_SOURCE,
} from '~/core/constants/freeTemplates/stockIssueSlip/pageShared'
import {
  ANNUAL_INVENTORY_SOURCE,
  DOCUMENT_RETENTION_SOURCE,
} from '~/core/constants/tools/inventoryManagementSoftware/pageShared'

export const STOCK_ISSUE_SLIP_TEMPLATE_CONTENT_EN: DibodevFreeTemplatePageContent = {
  meta: {
    title: 'Stock issue slip: free French template (PDF, Word, Excel)',
    description:
      'Stock issue slip and equipment sign-out slip with return: free French template in PDF, Word and Excel, with an issue log and remaining stock calculated.',
    inLanguage: 'en',
    schemaAbout: 'French stock issue slip and equipment sign-out slip template',
  },
  breadcrumbLabel: 'Stock issue slip',
  shareImage: {
    titleLines: ['Stock issue slip', 'free French template'],
    highlight: 'Stock issue slip',
    subtitle: 'Stock issue slip and equipment sign-out slip, in PDF, Word and Excel, remaining stock calculated',
    badge: 'Free, no sign-up',
    icon: 'clipboard',
    alt: 'Free French stock issue slip template: stock issue slip and equipment sign-out slip with return in PDF, Word and Excel, downloaded without sign-up on dibodev.fr',
  },
  hero: {
    titleBefore: '',
    titleHighlight: 'Stock issue slip',
    titleAfter: ': free French template, PDF, Word and Excel (stock and equipment)',
    reassurances: ['Stock issue + equipment sign-out', 'Excel with remaining stock calculated', 'No sign-up, no email'],
    aboutTitle: 'About the template',
    description:
      'Two slips, written in French for businesses in France, for two situations. The stock issue slip (bon de sortie de stock) records what leaves the storeroom for good: screws for a job site, gloves for the workshop, parts for a vehicle. It says who asked, what the storekeeper actually handed over, and who approved. The equipment sign-out slip (bon de sortie de matériel) records what must come back: a hammer drill, a laser level, a laptop, a set of keys, with the condition on the way out and on the way back. The Excel file keeps the issue log and recalculates the stock with every line.',
    authorIntro: 'Template prepared by',
    authorBio:
      'a business software developer near Rennes, France. I built StockPME from scratch, an inventory management software still used by small businesses, and I reread the French Commercial Code, Civil Code and Labour Code so that nothing on this slip is written without a source.',
    updatedAt: STOCK_ISSUE_SLIP_TEMPLATE_UPDATED_AT,
  },
  downloads: {
    eyebrow: 'Free download',
    lead: 'For storekeepers, workshop managers, site managers, small business owners and associations that lend equipment in France. Three files in French, no form to fill in: the PDF prints, the Excel file keeps the log and the stock, the Word file can be edited freely.',
    files: [
      {
        label: 'Download the PDF template',
        href: STOCK_ISSUE_SLIP_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, in French',
      },
      {
        label: 'Download the Excel version',
        href: STOCK_ISSUE_SLIP_TEMPLATE_XLSX_PATH,
        format: 'Excel, 4 sheets, remaining stock calculated, in French',
      },
      {
        label: 'Download the Word version',
        href: STOCK_ISSUE_SLIP_TEMPLATE_DOCX_PATH,
        format: 'Word, 2 pages, editable, in French',
      },
    ],
    footnote:
      'Free to use and adapt to your storeroom and your organisation. It is not legal advice, and it does not replace your accountant’s advice.',
  },
  contents: {
    anchorId: 'contents',
    eyebrow: 'What the template contains',
    title: 'A stock issue slip, an equipment sign-out slip and a stock that updates itself',
    intro:
      'The PDF and the Word file hold two A4 pages: the stock issue slip, then the equipment sign-out slip with return. The Excel file adds what paper cannot do: a log of every issue, a stock status that goes down on its own, and the list of equipment still out.',
    documents: [
      {
        title: 'Stock issue slip',
        format: 'Page 1 of the PDF and the Word file, “Bon de sortie” sheet of the Excel file',
        items: [
          'Company, slip number, date, time, storeroom or depot',
          'The request: requester, department or team, destination in 7 boxes (job site, workshop or production, vehicle, internal department, other depot, scrap or breakage, other), job or order number, date needed, reason',
          '17 item lines (15 in the Excel file): reference, description, unit, quantity requested, quantity issued, location, batch or serial number',
          'Full issue, partial issue with the date for the remainder, or item replaced by another; unused quantities returned to the storeroom, date entered in the stock',
          'Three sign-offs: the requester who received, the storekeeper who handed over, the manager who approved',
          'In the Excel file, you type a slip number: the lines come from the log, the remainder and the “sortie partielle” (partial issue) note show up, and the slip prints on one page',
        ],
      },
      {
        title: 'Equipment sign-out slip, with return',
        format: 'Page 2 of the PDF and the Word file, “Matériel sorti” sheet of the Excel file',
        items: [
          'Slip number, date and time out, expected return date, actual return date and time',
          'Who takes it: name, department or company, employee, temp or subcontractor, volunteer or member, phone, place of use, intended use',
          '10 equipment lines: description, serial or asset number, quantity, accessories handed over, condition on the way out, photo numbers, quantity returned, condition on return',
          'Six condition codes: new, good, normal wear, damaged, out of order, missing',
          'On the way out, existing defects and what goes with it (manual, instructions, protective gear); on return, “everything is back” or the damage found and what happens next (repair, replacement, scrap)',
          'Four signatures, two on the way out and two on return; in the Excel file, 40 lines with a calculated status (out, late, returned, returned with an issue) and the days late',
        ],
      },
      {
        title: 'Issue log and stock status',
        format: '“Journal des sorties” and “État du stock” sheets, in the Excel file only',
        items: [
          'Log, one line per item issued (80 lines): slip number, date, requester, destination, reference, quantities requested and issued, remainder, batch, approved by',
          'The reference is picked from a list, and the description, unit and location fill in from the stock status',
          'One warning per line: unknown reference, quantity issued missing, issue higher than the request, not enough stock, remainder still to serve',
          'Stock status, one line per reference (40 lines): opening stock, receipts since, issues added up from the log, remaining stock, alert threshold',
          'Calculated status: in stock, to reorder below the threshold, out of stock, negative stock to recount',
          'At the top, the number of slips, of lines with a remainder, of references to reorder and of stock-outs',
        ],
      },
    ],
  },
  howToFill: {
    anchorId: 'how-to-fill',
    eyebrow: 'How to fill it in',
    title: 'Fill in the stock issue slip in four steps',
    intro:
      'On paper, the slip follows the item: it starts with the requester, goes through the storekeeper and ends in the binder. In the Excel file, only the white and yellow cells are typed in; the example lines are there to be deleted.',
    steps: [
      {
        label: 'Step 1',
        title: 'The requester writes what they need',
        description:
          'Their name, team, the destination and the job, then one line per item with the quantity requested. If they do not know the reference, the description is enough: the storekeeper completes it. The manager signs before the issue if that is your rule.',
      },
      {
        label: 'Step 2',
        title: 'The storekeeper writes what is actually handed over',
        description:
          'This is the column that matters: the quantity issued, written when the item leaves the shelf, with the location and the batch if there is one. If there is not enough stock, they tick “partielle” (partial) and write the date for the remainder. Both sign, and the empty lines are crossed out.',
      },
      {
        label: 'Step 3',
        title: 'In the evening, the log',
        description:
          'Copy each line of the slip into the log of the Excel file, with the slip number. The stock status goes down by that much, and the reference turns to “à commander” (to reorder) as soon as it reaches its threshold. Write the entry date on the paper slip: a slip without that date is not in the stock yet.',
      },
      {
        label: 'Step 4',
        title: 'For equipment, two passes',
        description:
          'On the way out, write the condition of each device and its accessories, photograph the defects already there, and both sign. On return, take the same slip again: quantity returned, condition, and what is missing. In the Excel file, the “rendu le” (returned on) date moves the line from “sorti” (out) to “rendu” (returned).',
      },
    ],
  },
  rules: {
    anchorId: 'rules',
    eyebrow: 'What the French rules say, and what they do not',
    title: 'An internal document in France, with five benchmarks around it',
    intro:
      'I found no French text that requires a stock issue slip or sets what it must state: it is an internal document, organised as you see fit. Five rules still surround it. They are benchmarks read on Légifrance and Service-Public, not legal advice.',
    facts: [
      {
        contextLabel: 'French Commercial Code, art. L123-12',
        title: 'Stock is counted once a year, the slip explains the time in between',
        text: 'Every trader records in chronological order the movements affecting the assets of the business and checks by inventory, at least once every twelve months, the existence and value of its assets and liabilities, stock included. The law does not say how to follow stock between two counts. Numbered and dated issue slips are what lets you understand why the shelf and the file disagree.',
        sourceName: ANNUAL_INVENTORY_SOURCE.name,
        sourceUrl: ANNUAL_INVENTORY_SOURCE.url,
      },
      {
        contextLabel: '10 years for supporting documents',
        title: 'How long to keep the slips',
        text: 'Entreprendre.Service-Public.fr lists purchase orders, delivery notes, goods receipts and invoices among the supporting documents to keep for 10 years from the end of the financial year. The internal issue slip is not named in that list. My advice: file it with the documents of the year it explains, a job’s consumption or a stock count difference, and ask your accountant whether to keep it as long.',
        sourceName: DOCUMENT_RETENTION_SOURCE.name,
        sourceUrl: DOCUMENT_RETENTION_SOURCE.url,
      },
      {
        contextLabel: 'Equipment on loan, French Civil Code, art. 1880 and 1884',
        title: 'The borrower takes care of it, no more',
        text: 'When equipment is lent free of charge, the lender remains its owner (art. 1877). The borrower must take reasonable care of it and keep it safe, but if it deteriorates solely through the use it was borrowed for, without any fault on their part, they are not liable. Hence the two condition columns on the slip: they separate normal wear from damage.',
        sourceName: LOAN_FOR_USE_BORROWER_SOURCE.name,
        sourceUrl: LOAN_FOR_USE_BORROWER_SOURCE.url,
      },
      {
        contextLabel: 'Employee, French Labour Code, art. L1331-2',
        title: 'No fine for a damaged tool',
        text: 'Fines and other financial penalties are forbidden, and any clause to the contrary is deemed unwritten. A sentence such as “any equipment not returned will be charged to the employee” therefore has no place on an issue slip. The template has none: it proves the handover and the condition, nothing more.',
        sourceName: FINANCIAL_PENALTY_BAN_SOURCE.name,
        sourceUrl: FINANCIAL_PENALTY_BAN_SOURCE.url,
      },
      {
        contextLabel: 'Employee, French Labour Code, art. L3251-1 and L3251-2',
        title: 'Deductions from wages are restricted',
        text: 'An employer may not deduct from wages what an employee would owe for supplies, whatever their nature. The Code provides an exception for the tools and instruments needed for the work and for materials in the employee’s care and use, but it must be handled with caution. Before any deduction for a tool that was not returned, ask a lawyer; the signed slip is first of all a way to know where the equipment is.',
        sourceName: WAGE_DEDUCTION_SOURCE.name,
        sourceUrl: WAGE_DEDUCTION_SOURCE.url,
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Stock issue slip: your questions',
    questions: [
      {
        question: 'Is the stock issue slip template really free?',
        answer:
          'Yes. The three files download without sign-up or email address, and you can edit, print and reuse them as much as you want. The only trade-off: a “template by Dibodev” line in the footer, which you may remove.',
      },
      {
        question: 'What is a stock issue slip for?',
        answer:
          'It keeps a record of what leaves the storeroom, the depot or the stockroom: what, how many, for whom, for which job, with whose approval. In French it is called bon de sortie, bon de sortie magasin or fiche de sortie. Without it, the stock in the file and the stock on the shelf drift apart a little every day, and nobody knows where the last box went. This page is about goods and equipment, not about a person’s exit permit.',
      },
      {
        question: 'Is a stock issue slip mandatory in France?',
        answer:
          'I found no text that requires it or sets its form: it is an internal document. What the French Commercial Code does require is an inventory at least once every twelve months (art. L123-12). The issue slip is the simplest way to reach that inventory without a bad surprise.',
      },
      {
        question: 'Issue slip, delivery note, inventory sheet: what is the difference?',
        answer:
          'The issue slip stays with you: it follows an item from the storeroom to a job site, a workshop or a colleague. The delivery note (bon de livraison) leaves with the goods, and it is the one the customer signs on receipt. The inventory sheet (fiche d’inventaire) records no movement: on a given day, it compares what is on the shelf with what the file says. All three exist as free templates on this site, and they complement each other.',
      },
      {
        question: 'Who signs the stock issue slip?',
        answer:
          'In the template, three people: the requester, who acknowledges receiving the quantities issued; the storekeeper, who handed them over; the manager, who approved. In a small team, two signatures are often enough, and the owner acts as the third. What matters is that the person handing over and the person receiving are not the same.',
      },
      {
        question: 'What is the difference between quantity requested and quantity issued?',
        answer:
          'The first is what the requester wanted, the second what the storekeeper actually handed over. They differ as soon as there is not enough stock or a pack size forces rounding. The quantity issued is the one that lowers the stock; the gap between the two is the remainder, which the Excel file calculates and flags until it is served.',
      },
      {
        question: 'What should I write when equipment comes back damaged?',
        answer:
          'On the equipment sign-out slip, the condition on return (A for damaged, HS for out of order, M for missing), one sentence describing the damage, and what happens next: repair, replacement or scrap. Compare with the condition written on the way out and with the photos: wear caused by the intended use is not damage. If the borrower is an employee, write no amount charged to them on the slip: the French Labour Code forbids financial penalties (art. L1331-2).',
      },
      {
        question: 'How does the Excel version work?',
        answer:
          'Four sheets. “État du stock”: you list your references with their opening stock and alert threshold. “Journal des sorties”: one line per item issued, and the remaining stock is recalculated. “Bon de sortie”: you type a slip number and the page to print fills in from the log. “Matériel sorti” follows what must come back and counts the days late. Goods received are typed by hand in the stock status; to check them, use the goods receipt in the inventory sheet template.',
      },
      {
        question: 'And when the issues pile up?',
        answer:
          'A pad of slips and an Excel file are enough as long as one person runs the storeroom. Once several people serve at the same time, the stock is split between a depot and vans, or the log is filled in two days late, the file no longer keeps up. Inventory management software records the issue when it happens, often by scanning a barcode. The test on the tool page tells you which one to look at.',
      },
    ],
  },
  excelLimits: {
    title: 'When Excel is no longer enough?',
    description:
      'When slips pile up before being typed in, two people open the file at the same time and the stock in the van is written nowhere, a tool that records each issue on the spot gives you hours back. Describe your storeroom and what leaves it to me: I reply within 24 hours, and if off-the-shelf software is enough, I tell you so.',
    button: 'Discuss my project',
    toolPageLinkLabel: 'Compare inventory management software',
  },
}
