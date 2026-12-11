import type { PracticePage } from './types';

export const insuranceDefense: PracticePage = {
  slug: 'insurance-defense',
  name: 'Insurance defense',
  shortName: 'Insurance defense',
  feeModel: 'hourly',
  hook: 'Coded, guideline-ready entries written as the work happens.',
  meta: {
    title: 'Time Entry Automation for Insurance Defense | Clerkify',
    description:
      'Prepare one task per time entry with UTBMS task and activity codes, based on the source email or document, for attorney approval before pre-bill review.',
  },
  hero: {
    eyebrow: 'For insurance defense firms',
    h1: { before: 'One task per entry. Coded. ', highlight: 'Written the day the work happens.' },
    lead: 'Bill reviewers cut entries for block billing, vague narratives and missing codes. The Time Clerk drafts each entry from the email or document behind it, with the UTBMS task and activity code, and you approve it before it reaches the pre-bill.',
    secondaryCta: { label: 'See what your inbox is hiding', targetId: 'calculator' },
  },
  heroFile: {
    tab: 'Insurance defense',
    title: 'Pre-bill · Delgado v. Tri-County Transit',
    rows: [
      { item: 'Review plaintiff’s supplemental production', status: '0.6 · L320 A104', state: 'done' },
      { item: 'Draft responses to interrogatories', status: '1.4 · L310 A103', state: 'done' },
      { item: 'Attend deposition of plaintiff', status: '3.5 · L330 A109', state: 'done' },
      { item: 'Internal conference re status', status: 'Likely questioned', state: 'waiting' },
      { item: 'Status report to adjuster', status: 'Due Friday · on the list', state: 'staged' },
    ],
    note: 'one task per line, coded on the day',
  },
  leaks: {
    heading: 'Profit is what survives the carrier’s bill review.',
    items: [
      {
        heading: 'Narratives written from memory',
        body: 'Entries written at the end of the day are written in a hurry, and a hurried narrative is a vague one. Vague narratives are exactly what guidelines reject.',
      },
      {
        heading: 'Block billing, split after the cut',
        body: 'Three tasks in one entry is how a long day gets recorded. Guidelines commonly prohibit it, and splitting it afterwards means guessing what each task took.',
      },
      {
        heading: 'A code on every line',
        body: 'Every entry needs a task code and an activity code: L310 with A103, L330 with A107. Looking them up line by line is time no carrier pays for.',
      },
      {
        heading: 'Status reports to the adjuster',
        body: 'Each carrier wants its reports on its own schedule. Which report is due to which adjuster lives on a list someone keeps by hand.',
      },
    ],
  },
  redline: {
    heading: 'What comes off the defense desk, clause by clause.',
    title: 'YOUR WEEK IN INSURANCE DEFENSE · AS AMENDED',
    clauses: [
      {
        del: 'Write narratives at the end of the day from memory.',
        ins: 'Approve narratives written when the work happened.',
      },
      {
        del: 'Split block-billed entries after the bill reviewer cuts them.',
        ins: 'Start with one task per entry.',
      },
      { del: 'Look up task and activity codes for every line.', ins: 'Check the codes the clerk assigned.' },
      { del: 'Remember which status report is due to which adjuster.', ins: 'See the list each Monday.' },
      { del: 'Summarize the medical records by hand.', ins: 'Review the summary.' },
      { keep: 'Evaluate exposure.' },
      { keep: 'Advise the carrier and the insured.' },
      { keep: 'Defend the case.' },
    ],
  },
  clerks: {
    heading: 'Four clerks for work billed under guidelines.',
    lead: 'None of them evaluates exposure or reports to a carrier on its own.',
    items: [
      {
        clerk: 'time',
        heading: 'Guideline-ready entries',
        arrives: 'Sent email, calendar events and documents, from the mailboxes on your allow-list.',
        does: 'Splits the work into one task per entry, writes a specific narrative in the timekeeper’s style, sets the tenths and adds the task and activity codes.',
        youApprove: 'Every entry, codes included. Approved entries post to your practice management system once.',
        runningAt: [{ firm: 'campbell-huber', for: 'time capture' }],
        vignette: {
          sentAt: 'Mon 3:25 pm',
          emailLine: 'Reviewed plaintiff’s supplemental production and sent the adjuster a two-line summary.',
          highlight: ['Reviewed plaintiff’s supplemental production', 'sent the adjuster a two-line summary'],
          matter: 'Delgado v. Tri-County Transit',
          narrative: 'Review plaintiff’s supplemental document production.',
          tenths: '0.6',
          codes: 'L320 · A104',
        },
      },
      {
        clerk: 'billing',
        heading: 'The pre-bill, checked before the reviewer sees it',
        arrives: 'The month’s approved entries for each carrier.',
        does: 'Flags entries a reviewer is likely to question, such as a vague narrative, a task that reads as clerical or an internal conference, and reports weekly on time still unreviewed.',
        youApprove: 'What to change. The clerk flags; it does not rewrite an approved entry or adjust its time.',
        runningAt: [{ firm: 'vanhook-law', for: 'the weekly report of unreviewed time' }],
        vignette: {
          invoiceLabel: 'Pre-bill line',
          invoiceNo: 'Delgado · line 14',
          vendorLines: [
            { label: 'Entry', value: 'Internal conference re status' },
            { label: 'Time', value: '0.3' },
            { label: 'Code', value: 'L120 · A105' },
          ],
          stampText: 'Likely questioned',
          doneLabel: 'Flagged for the attorney',
          exceptionLabel: 'Before the pre-bill',
          exceptionChip: 'Edit, keep or drop · your call',
          alt: 'Illustration: a pre-bill line (an internal conference, 0.3, L120 and A105) is read and flagged as likely to be questioned. The attorney decides whether to edit, keep or drop it.',
        },
      },
      {
        clerk: 'docket',
        heading: 'Status reports on one list',
        arrives: 'The reporting schedule each carrier set for each file, and the dates already on your matters.',
        does: 'Keeps a list of which report is due to which adjuster, next to the hearing and discovery dates on each file, and puts it in front of you every Monday.',
        youApprove: 'The dates as staged. Writing the report, and deciding what the carrier hears, stay with you.',
        runningAt: [{ firm: 'dimmich-litigation', for: 'deadline reminders' }],
        vignette: {
          noticeTitle: 'Reporting schedule',
          noticeText: 'Delgado v. Tri-County Transit: status report due to the adjuster on Friday, December 11.',
          highlight: 'Friday, December 11',
          tile: { month: 'Dec', day: '11', time: 'Fri', label: 'Status report to adjuster' },
          matter: 'Delgado v. Tri-County Transit',
          place: false,
          chip: 'On Monday’s list',
        },
      },
      {
        clerk: 'records',
        heading: 'Medical records summarized',
        arrives: 'Medical records already in the claim file.',
        does: 'Drafts a summary and treatment timeline and files it to the matter.',
        youApprove: 'The summary, before anyone relies on it. It offers no medical opinion.',
        runningAt: [{ firm: 'dimmich-litigation', for: 'medical record summaries' }],
        vignette: {
          stackNote: 'In the claim file',
          stackLabel: 'Medical records · 480 pages',
          resultLabel: 'Summary · 2 pages · for review',
          bars: ['Treatment timeline', 'Providers', 'Open questions'],
        },
      },
    ],
  },
  authority: {
    heading: 'What billing guidelines ask for.',
    body: 'Billing guidelines commonly require tenth-of-an-hour increments and prohibit block billing. The FDIC’s Outside Counsel Deskbook is a public example: it requires 0.1-hour increments and says block billing “is strictly prohibited.” The clerk writes to that standard by default, one task per entry, in tenths, on the day of the work. It cannot promise what any reviewer will accept.',
    sources: [
      {
        label: 'FDIC, Outside Counsel Deskbook (revised April 2026), section 8.2',
        url: 'https://www.fdic.gov/doing-business-fdic/outside-counsel-deskbook.pdf',
      },
      { label: 'UTBMS code sets, LEDES Oversight Committee', url: 'https://utbms.com/' },
    ],
  },
  proof: {
    heading: 'Two defense firms, both on Smokeball.',
    firmSlugs: ['dimmich-litigation', 'campbell-huber'],
    intro:
      'Dimmich Litigation is a railroad defense and FELA firm in Indianapolis; activity codes are among the Smokeball scopes approved for its build, and its clerk summarizes medical records already in the matter. Campbell Huber, PLLC is a malpractice defense litigation firm in Texas whose practice includes personal injury defense and insurance coverage, and two days of its real email produced these figures.',
    exhibits: ['dryRun'],
    quote: 'dimmich',
  },
  calculator: {
    mode: 'hourly',
    heading: 'At negotiated rates, the lost tenths add up.',
    lead: 'The default is Clio’s average for insurance work, which does not separate defense from other insurance matters. Put in your panel rate.',
    rate: 225,
    rateFor: 'insurance matters',
    note: 'Default rate: Clio average lawyer rate for insurance matters, October 2026, which does not separate defense work.',
  },
  software: {
    heading: 'Where the entry is made, before the e-billing portal.',
    sentence:
      'The clerk works in Smokeball, Clio, Centerbase, Litify, Filevine or the system where your entries are made, and in Outlook. Entries carry codes from the 1997 ABA UTBMS sets, the names carrier e-billing expects, so the codes are already on each line when the invoice goes out as a LEDES file.',
    slugs: ['smokeball', 'clio', 'centerbase', 'litify', 'filevine', 'outlook'],
    alsoMentioned: [],
  },
  control: {
    heading: 'An entry cut at bill review.',
    body: 'The clerk writes each entry the way guidelines ask: one task, a specific narrative, tenths and codes, written the day the work happened with the source attached. It does not promise fewer write-downs, does not divide a block of time into tenths it cannot see, and never sends anything to a carrier or an e-billing portal on its own. The timekeeper approves every line.',
  },
  faq: [
    {
      question: 'Will this reduce our write-downs?',
      objection: 'Objection: unless it cuts our write-downs, it is not worth it.',
      answer:
        'We do not promise a number. What the clerk changes is the entry itself: one task, a specific narrative, the tenths and the codes, written when the work happened instead of at month end. Whether a given entry survives a given reviewer depends on the carrier. A dry run on your own mail shows you the entries before you decide.',
    },
    {
      question: 'Does it know our carriers’ guidelines?',
      objection: 'Objection: every carrier has its own guidelines, and you have not read ours.',
      answer:
        'Not until you give them to us. Each carrier’s rules are built into the clerk from the copy your firm holds: increments, codes, what counts as clerical, what needs approval first. The clerk then flags entries that break them before the pre-bill.',
    },
    {
      question: 'Which codes does it use?',
      objection: 'Objection: codes assigned by software will be wrong.',
      answer:
        'The 1997 ABA UTBMS litigation and activity codes, the names e-billing systems expect: L120 Analysis/Strategy, L310 Written Discovery, L330 Depositions, paired with A104 Review/analyze or A107 Communicate (other outside counsel). The clerk proposes the pair; you see it before you approve the entry and can change it.',
    },
    {
      question: 'Is time the clerk finds fair to bill a carrier?',
      objection: 'Objection: carriers will see software in our bills and refuse to pay.',
      answer:
        'The clerk never bills for its own work. It proposes entries only for work an attorney actually did, with the source attached, and the attorney approves each one. Time the clerk saves you is not billed. Time you worked and forgot to record is.',
    },
  ],
  closing: {
    h2: 'Thirty minutes. Two workflows mapped. A straight answer.',
    line: 'We ask how entries are written, coded and reviewed before a bill goes to a carrier, then tell you whether a dry run on your own mailbox is worth doing. If it is not, we say that too.',
  },
};
