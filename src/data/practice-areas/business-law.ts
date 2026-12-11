import type { PracticePage } from './types';

export const businessLaw: PracticePage = {
  slug: 'business-law',
  name: 'Business and corporate law',
  shortName: 'Business law',
  feeModel: 'hourly',
  hook: 'The ten small emails a day that never reach an invoice.',
  meta: {
    title: 'Workflow Automation for Business Law Firms | Clerkify',
    description:
      'See how Clerkify prepares time entries from short client emails, stages entity and annual report dates, and files contract versions for business law teams.',
  },
  hero: {
    eyebrow: 'For business law firms',
    h1: { before: 'Every short answer becomes an entry. ', highlight: 'You decide which ones to bill.' },
    lead: 'Owner-managed companies send questions by email all day, and each answer takes real thought. The Time Clerk drafts an entry for every one, so a write-off becomes your decision instead of something nobody recorded.',
    secondaryCta: { label: 'See what your inbox is hiding', targetId: 'calculator' },
  },
  heroFile: {
    tab: 'Business law',
    title: 'Brightwater Bakery LLC · Tuesday',
    rows: [
      { item: 'Can we end the vendor contract', status: '0.4 · bill', state: 'approval' },
      { item: 'Does the lease allow a sublet', status: '0.3 · bill', state: 'approval' },
      { item: 'Where to send the W-9', status: '0.1 · write off', state: 'done' },
      { item: 'Buyout under the operating agreement', status: '0.6 · bill', state: 'approval' },
      { item: 'Annual report', status: 'Apr 15 · staged', state: 'staged' },
    ],
    note: 'one write-off, chosen on purpose',
  },
  leaks: {
    heading: 'Outside general counsel, billed in fragments.',
    items: [
      {
        heading: 'The quick question that was not quick',
        body: 'Can we end this vendor contract, does the lease let us sublet, what does the operating agreement say about a buyout. Each answer is two paragraphs and forty minutes of reading, and the forty minutes are the part that goes unrecorded.',
      },
      {
        heading: 'Contract turns across versions',
        body: 'A contract goes back and forth with redlines from both sides. Saving each version to the right matter, and logging each turn, falls behind by the second round.',
      },
      {
        heading: 'Annual reports on a spreadsheet',
        body: 'Annual reports, registered agent renewals and other entity dates for dozens of clients live on a spreadsheet someone updates by hand. A lapsed entity turns up the day a client needs a certificate of good standing.',
      },
      {
        heading: 'The invoice built from scraps',
        body: 'At month end the invoice is assembled from the time that was recorded and a few notes on what was not. The courtesy write-off is decided by whatever nobody remembered.',
      },
    ],
  },
  redline: {
    heading: 'The write-off becomes a decision, not an accident.',
    title: 'YOUR WEEK IN BUSINESS LAW · AS AMENDED',
    clauses: [
      { del: 'Answer ten client emails a day and bill two.', ins: 'See all ten as entries and decide.' },
      {
        del: 'Track annual reports and renewals on a spreadsheet.',
        ins: 'Confirm the dates the clerk staged.',
      },
      { del: 'Save every contract version to the right folder.', ins: 'Find each version in the matter.' },
      { del: 'Build the invoice from scattered notes.', ins: 'Review the invoice built from approved time.' },
      {
        del: 'Write off time because nobody recorded it.',
        ins: 'Write off time because you chose to.',
      },
      { keep: 'Advise the client on the deal.' },
      { keep: 'Negotiate the terms.' },
      { keep: 'Draft what matters.' },
    ],
  },
  clerks: {
    heading: 'Four clerks for a general counsel practice.',
    lead: 'None of them advises a client or negotiates a term.',
    items: [
      {
        clerk: 'time',
        heading: 'Every answer drafted as an entry',
        arrives: 'Sent email, calendar events and the documents you worked on.',
        does: 'Picks the client and the matter, writes the narrative in your style, sets the tenths and attaches the message.',
        youApprove: 'Each entry: bill it, edit it or drop it. Dropped entries stay in the log, so you can see what the courtesy adds up to.',
        runningAt: [{ firm: 'campbell-huber', for: 'time capture' }, { firm: 'vanhook-law', for: 'time capture' }],
        vignette: {
          sentAt: 'Tue 4:18 pm',
          emailLine: 'Short answer: yes, the lease lets you sublet with the landlord’s written consent. Section 12.3.',
          highlight: 'the lease lets you sublet with the landlord’s written consent',
          matter: 'Brightwater Bakery LLC · General',
          narrative: 'Email to client re sublease rights under lease.',
          tenths: '0.3',
        },
      },
      {
        clerk: 'docket',
        heading: 'Entity dates, staged',
        arrives: 'The dates on your existing tracking spreadsheet, and the state notices and reminders that arrive for each entity.',
        does: 'Puts each date on the client’s matter and the calendar and sends reminders across the whole client list.',
        youApprove: 'Each date as it is staged. The clerk works from the dates you and the notices give it; it does not work out filing dates or file anything with a state.',
        runningAt: [{ firm: 'dimmich-litigation', for: 'deadline reminders' }],
        vignette: {
          noticeTitle: 'Annual report reminder',
          noticeText: 'Brightwater Bakery LLC: annual report due April 15.',
          highlight: 'April 15',
          tile: { month: 'Apr', day: '15', time: 'Due', label: 'Annual report' },
          matter: 'Brightwater Bakery LLC',
          place: false,
        },
      },
      {
        clerk: 'file',
        heading: 'Every contract version in the matter',
        arrives: 'Drafts and redlines from the client and the other side.',
        does: 'Files each version to the matter with a name that shows the date and which side it came from.',
        youApprove: 'A version it cannot tie to a deal. It waits for a person.',
        runningAt: [{ firm: 'vanhook-law', for: 'email and attachment filing' }],
        vignette: {
          source: 'From the counterparty',
          subject: 'Supply agreement, their comments',
          folderTab: 'Brightwater · Supply agreement',
          fileName: 'Supply_agreement_v4_counterparty.docx',
          fileType: 'DOCX',
          olderFile: 'Supply_agreement_v3_ours.docx',
          path: 'Contracts / Supply agreement / v4',
        },
      },
      {
        clerk: 'billing',
        heading: 'The invoice built from approved time',
        arrives: 'The month’s approved entries for each client.',
        does: 'Builds the invoice in your practice management system, drafts your cover note and reports weekly on time still unreviewed.',
        youApprove: 'The invoice and the note, before anything is sent.',
        runningAt: [{ firm: 'vanhook-law', for: 'invoices built in Clio' }],
        vignette: {
          invoiceLabel: 'Draft invoice',
          invoiceNo: 'Brightwater · Nov',
          vendorLines: [
            { label: 'Client', value: 'Brightwater Bakery LLC' },
            { label: 'Approved time', value: '6.4 hrs' },
            { label: 'Written off', value: '0.3 hrs' },
          ],
          stampText: 'Draft · for approval',
          doneLabel: 'Built from approved time',
          exceptionLabel: 'Weekly report',
          exceptionChip: 'Unreviewed · 1.1 hrs',
          alt: 'Illustration: a draft invoice is built from the month’s approved time (client, approved time, time written off) and waits for the attorney’s approval. The weekly report shows time still unreviewed.',
        },
      },
    ],
  },
  proof: {
    heading: 'One firm found the hours. The other practices business law.',
    firmSlugs: ['campbell-huber', 'vanhook-law'],
    intro:
      'Campbell Huber, PLLC is a litigation firm, not a transactional one, but its two-day dry run shows what sent mail holds. VanHook Law Office practices business law among other areas; its clerks file email to the right Clio matter and produce first drafts from the firm’s own contracts, and discovery there found time already earned and never billed.',
    exhibits: ['dryRun', 'vanhookFinding'],
    quote: 'none',
  },
  calculator: {
    mode: 'hourly',
    heading: 'What the short answers add up to.',
    lead: 'Put in your own rate and the minutes a day of email answers that never reach a timesheet. The default is Clio’s average for business formation and compliance work.',
    rate: 400,
    rateFor: 'business formation and compliance',
    note: 'Default rate: Clio average lawyer rate for business formation and compliance, October 2026.',
  },
  software: {
    heading: 'Inside Clio, Smokeball and your mailbox.',
    sentence:
      'The clerk works in your mailbox and your practice management system, Clio, Smokeball or another. If your contracts live in NetDocuments or your clients sign through Docusign, tell us on the call: if a system has an API we connect it, and if not the clerk works the screen.',
    slugs: ['clio', 'smokeball', 'microsoft-365', 'outlook', 'google-workspace', 'netdocuments', 'docusign'],
    alsoMentioned: [],
  },
  control: {
    heading: 'Nickel-and-diming a client you want to keep.',
    body: 'The clerk proposes; you decide what is billed, what is written off as a courtesy and what is never mentioned. Every entry shows the message it came from, so the decision takes seconds. What changes is that the courtesy becomes a choice you can see, not time that vanished.',
  },
  faq: [
    {
      question: 'Will this make us bill every email?',
      objection: 'Objection: if I bill every email, I lose the client.',
      answer:
        'Then do not bill every email. The clerk drafts the entry; you bill it, edit it or drop it, and write off whatever you choose. The difference is that you decide with the work in front of you, and the entries you keep are described well enough that the client does not need to ask what they were.',
    },
    {
      question: 'Our formations are flat fee. Does that matter?',
      objection: 'Objection: our formations and filings are flat fee.',
      answer:
        'Then the Time Clerk leaves those matters alone, and the gain there is the typing: entity details entered once, documents filed, dates staged. The hourly advice that follows a formation, the questions about members, contracts and hires, is where the Time Clerk does its work.',
    },
    {
      question: 'Does it draft our contracts?',
      objection: 'Objection: I have seen AI contract tools. I do not want one.',
      answer:
        'This is not one. The clerk does not negotiate or choose terms. Where a firm wants it, it produces a first draft from the firm’s own forms and the matter’s data for an attorney to read, as it does at VanHook Law Office. The deal and the language stay with you.',
    },
  ],
  closing: {
    h2: 'Thirty minutes. Two workflows mapped. A straight answer.',
    line: 'We ask how client questions reach you, how you track entity dates and how the monthly invoice gets built, then tell you where a clerk would start. If it is not worth doing, we say that too.',
  },
};
