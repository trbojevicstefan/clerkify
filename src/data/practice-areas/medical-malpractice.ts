import type { PracticePage } from './types';

export const medicalMalpractice: PracticePage = {
  slug: 'medical-malpractice',
  name: 'Medical malpractice',
  shortName: 'Medical malpractice',
  feeModel: 'hourly',
  hook: 'The firm where a two-day test found 26.5 unbilled hours.',
  meta: {
    title: 'AI clerks for medical malpractice defense | Clerkify',
    description:
      'Two days of a malpractice defense firm’s email held 26.5 billable hours nobody had recorded. Clerkify builds that Time Clerk into Smokeball and Outlook.',
  },
  hero: {
    eyebrow: 'For medical malpractice firms',
    h1: { before: 'Two days of one malpractice defense firm’s email. ', highlight: '26.5 hours nobody had billed.' },
    lead: 'Campbell Huber, PLLC defends malpractice cases in Texas and works out of Outlook. The Time Clerk read two days of its real email, proposed 94 entries, and posted nothing to Smokeball until an attorney approved it.',
    secondaryCta: { label: 'See what your inbox is hiding', targetId: 'calculator' },
  },
  heroFile: {
    tab: 'Medical malpractice',
    title: 'Invoices mailbox · this week',
    rows: [
      { item: 'Expert witness invoice', status: 'Matched by cause no. · stamped', state: 'done' },
      { item: 'Court reporter invoice', status: 'Matched · filed', state: 'done' },
      { item: 'Record retrieval invoice', status: 'No match · needs a person', state: 'waiting' },
      { item: 'Email to expert re disclosure', status: '0.3 · for approval', state: 'approval' },
      { item: 'Records production', status: 'Filed to the matter', state: 'done' },
    ],
    note: 'the invoice never showed our file number',
  },
  leaks: {
    heading: 'The work happens in Outlook. The time entry happens later, if at all.',
    items: [
      {
        heading: 'Time rebuilt from the sent folder',
        body: 'The claims professional, the expert and co-counsel all get answered from Outlook during the day. At six the day is rebuilt from the sent folder, and whatever does not look like work is left out.',
      },
      {
        heading: 'Expert correspondence and expert invoices',
        body: 'Retention letters, disclosures, reports and the expert’s own invoices arrive in the same inbox. Each invoice has to be matched to a cause number and filed before anyone can pay it.',
      },
      {
        heading: 'The chart, one visit at a time',
        body: 'Records arrive in volume from every provider in the case. Finding the date of one visit means going back into the chart, again.',
      },
      {
        heading: 'Every entry typed twice',
        body: 'Even time that was written down still has to be typed into the billing system. At Campbell Huber the clerk has put more than 2,000 entries into Smokeball that nobody typed: 20 to 30 hours a month of data entry.',
      },
    ],
  },
  redline: {
    heading: 'Five chores leave the desk. The experts, the depositions and the trial do not.',
    title: 'YOUR WEEK IN MEDICAL MALPRACTICE · AS AMENDED',
    clauses: [
      { del: 'Rebuild the day’s time from the sent folder at six.', ins: 'Approve the entries waiting for you.' },
      { del: 'Match expert invoices to cause numbers by hand.', ins: 'Clear the few the clerk could not match.' },
      { del: 'Stamp, rename and file every invoice and record.', ins: 'Find it filed to the matter.' },
      { del: 'Dig through the chart for the date of one visit.', ins: 'Read the record summary on the matter.' },
      { del: 'Type every entry into Smokeball.', ins: 'Let approved entries post themselves.' },
      { keep: 'Work with the experts.' },
      { keep: 'Take and defend the depositions.' },
      { keep: 'Decide how the case is tried.' },
    ],
  },
  clerks: {
    heading: 'Four clerks for a defense file. Three run at Campbell Huber today.',
    lead: 'Each works in Smokeball and Outlook, and none of them has a view on the standard of care.',
    items: [
      {
        clerk: 'time',
        heading: 'Sent mail to coded entries',
        arrives: 'Sent email, calendar events and documents, only from the mailboxes on your allow-list.',
        does: 'Picks the matter, writes one task per entry in the timekeeper’s style, sets the tenths and adds the UTBMS task and activity codes your carrier or health system client requires.',
        youApprove: 'Every entry, in a review portal with a login per attorney. Approve, edit or drop; approved entries post to Smokeball once.',
        runningAt: [{ firm: 'campbell-huber', for: 'time capture' }],
        vignette: {
          sentAt: 'Tue 6:12 pm',
          emailLine: 'Reviewed the expert’s revised disclosure; two changes to the opinions section, redline attached.',
          highlight: ['Reviewed the expert’s revised disclosure', 'redline attached'],
          matter: 'Hargrove v. Mercy Regional',
          narrative: 'Review revised expert disclosure and prepare redline of opinions section.',
          tenths: '0.4',
          codes: 'L340 · A104',
        },
      },
      {
        clerk: 'billing',
        heading: 'Expert and vendor invoices, matched',
        arrives: 'Invoices from experts, court reporters, record retrieval services and other vendors, in the invoices mailbox.',
        does: 'Reads the vendor, amount, cause number and parties from the PDF, matches the invoice to the matter, stamps your file number on it and files it.',
        youApprove: 'Only the invoices it could not match. They wait in an exception queue.',
        runningAt: [{ firm: 'campbell-huber', for: 'vendor invoice intake' }],
        vignette: {
          vendorLines: [
            { label: 'Vendor', value: 'Expert witness services' },
            { label: 'Amount', value: '$4,200.00' },
            { label: 'Cause No.', value: '2026-CV-0412' },
          ],
          stampText: 'File no. 26-118',
          exceptionChip: 'No match · needs a person',
        },
      },
      {
        clerk: 'records',
        heading: 'Summaries from the chart you already have',
        arrives: 'Medical records already filed to the matter.',
        does: 'Drafts a summary and treatment timeline from them and files it to the matter.',
        youApprove: 'The summary. It says what the chart records, never whether the care met the standard.',
        runningAt: [{ firm: 'dimmich-litigation', for: 'medical record summaries' }],
        vignette: {
          stackNote: 'In the matter',
          stackLabel: 'Medical records · 940 pages',
          resultLabel: 'Summary · 3 pages · for review',
          bars: ['Treatment timeline', 'Providers', 'Open questions'],
        },
      },
      {
        clerk: 'file',
        heading: 'Disclosures and productions to the right matter',
        arrives: 'Disclosures, reports, records productions and correspondence from experts, the court and the other side.',
        does: 'Works out the matter, names each document the way your firm does and files it.',
        youApprove: 'Anything it is unsure of. It is held in a short queue for a person.',
        runningAt: [
          { firm: 'campbell-huber', for: 'invoice filing' },
          { firm: 'vanhook-law', for: 'email and attachment filing' },
        ],
        vignette: {
          source: 'Incoming',
          subject: 'Plaintiff’s expert disclosure',
          folderTab: 'Hargrove v. Mercy Regional',
          fileName: 'Plaintiff_expert_disclosure.pdf',
          olderFile: 'Expert_retention_letter.pdf',
          path: 'Expert disclosures / 2026-12-01',
        },
      },
    ],
  },
  proof: {
    heading: 'Exactly this practice: Campbell Huber, PLLC.',
    firmSlugs: ['campbell-huber'],
    intro:
      'Campbell Huber, PLLC is a malpractice defense litigation firm in Addison, Texas, on Smokeball, Outlook and Slack. These are its own numbers: a two-day dry run on real email, and the entries the clerk has posted since.',
    exhibits: ['dryRun', 'postedEntries'],
    quote: 'none',
  },
  feeNote: {
    heading: 'If you bring the case instead of defending it',
    body: 'Plaintiff malpractice work is contingency, often under a statutory fee cap, so this page is not a pitch for billable hours. The records, the expert correspondence and the vendor invoices still have to be chased, filed and matched, and those are the hours the clerks hand back to your staff.',
  },
  calculator: {
    mode: 'hourly',
    heading: 'Put your own numbers to the same test.',
    lead: 'The default is Clio’s average rate for medical malpractice. Change it to the rate your carrier or health system client pays.',
    rate: 266,
    rateFor: 'medical malpractice',
    note: 'Default rate: Clio average lawyer rate for medical malpractice, October 2026.',
  },
  software: {
    heading: 'Campbell Huber runs it on Smokeball, Outlook and Slack.',
    sentence:
      'The clerk lives in the mailbox and the practice management system you already use; at Campbell Huber, attorneys review entries in a portal with their own login, and approved entries post to Smokeball. On Clio, Filevine, Litify or another system, the call tells you whether we connect through the API or the clerk works the screen.',
    slugs: ['smokeball', 'outlook', 'microsoft-365', 'slack', 'clio', 'filevine', 'litify'],
    alsoMentioned: [],
  },
  control: {
    heading: 'The invoice a carrier pushes back on.',
    body: 'Each entry is written when the work happens, from the message or document it came from, with that source attached and the codes set. When a client or a carrier questions a line, you can show the email behind it. The clerk does not decide what is billable, and it does not promise what a bill reviewer will accept.',
  },
  faq: [
    {
      question: 'Our clients require UTBMS codes. Can it code entries?',
      objection: 'Objection: our carriers reject anything not coded to their guidelines.',
      answer:
        'Yes. The clerk adds the task and activity codes your firm uses, such as L340 Expert Discovery with A104 Review/analyze, and writes one task per entry, so nothing arrives block-billed. The code is on the entry when you approve it, and you can change it. Where a client has its own rules, we build them into the clerk from the guidelines you hold.',
    },
    {
      question: 'What did the 29 flagged entries mean?',
      objection: 'Objection: 29 flagged out of 94 means it got almost a third wrong.',
      answer:
        'It means the clerk asked instead of guessing. In the dry run at Campbell Huber, 29 of the 94 proposed entries were marked for an attorney to look at because the clerk was not sure. A flag is not a mistake that reached a bill. It is a question put to the person who knows the answer.',
    },
    {
      question: 'Can it match expert invoices that do not carry our file number?',
      objection: 'Objection: expert invoices never carry our file number.',
      answer:
        'That is the case it was built for. At Campbell Huber the clerk reads the vendor, amount, cause number and parties from the PDF, matches the invoice to the matter, stamps the firm’s file number on it and files it. Anything it cannot match goes to an exception queue for a person.',
    },
    {
      question: 'Where do the medical records go?',
      objection: 'Objection: these records are protected health information. They do not leave our systems.',
      answer:
        'They do not have to. The clerk runs on infrastructure your firm controls, reads only the matters on its allow-list and does not train a model on what it reads. Every read is logged. We make no HIPAA certification claim; we provide the documentation your own review needs.',
    },
  ],
  closing: {
    h2: 'Thirty minutes. Two workflows mapped. A straight answer.',
    line: 'We ask how time, expert invoices and records move through your firm today, then tell you whether a dry run on your own mailbox is worth doing. If it is not, we say that too.',
  },
};
