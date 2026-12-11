import type { PracticePage } from './types';

export const familyLaw: PracticePage = {
  slug: 'family-law',
  name: 'Family law',
  shortName: 'Family law',
  feeModel: 'hourly',
  hook: 'The 9 pm client email, logged before you forget it.',
  meta: {
    title: 'Time Capture and Filing for Family Law Firms | Clerkify',
    description:
      'See how a clerk turns after-hours client emails into proposed time entries, files disclosure documents and flags low retainers for family law teams.',
  },
  hero: {
    eyebrow: 'For family law firms',
    h1: { before: 'The client wrote at 9\u00a0pm. You answered. ', highlight: 'The entry is waiting in the morning.' },
    lead: 'Family clients write at all hours and read every line of the bill. The Time Clerk turns each reply into an entry tied to the message it came from, so you approve it the next morning and can explain it six weeks later.',
    secondaryCta: { label: 'See what your inbox is hiding', targetId: 'calculator' },
  },
  heroFile: {
    tab: 'Family law',
    title: 'Ferris dissolution · this week',
    rows: [
      { item: 'Reply to client, Tue 9:14 pm', status: '0.3 · for approval', state: 'approval' },
      { item: 'Bank statements, 12 months', status: '9 of 12 in', state: 'waiting' },
      { item: 'Pay stubs', status: 'Filed', state: 'done' },
      { item: 'Retirement statement', status: 'Reminder drafted', state: 'approval' },
      { item: 'Temporary orders hearing', status: 'Feb 9 · staged', state: 'staged' },
      { item: 'Retainer balance', status: 'Low · you decide', state: 'waiting' },
    ],
    note: 'answered at 9:14 pm, logged by morning',
  },
  leaks: {
    heading: 'Answered at night, forgotten by morning, questioned on the invoice.',
    items: [
      {
        heading: 'The reply that took twenty minutes',
        body: 'A two-line answer to a client often comes after twenty minutes in the file: the temporary orders, the last exchange with opposing counsel, the parenting schedule. The two lines get sent, and the twenty minutes rarely get logged.',
      },
      {
        heading: 'Disclosures arriving in pieces',
        body: 'Bank statements, pay stubs, tax returns and retirement statements come in a few at a time, by email and phone photo. Knowing what is still missing means checking the folder against the list by hand.',
      },
      {
        heading: 'The retainer nobody watched',
        body: 'The retainer runs down while the work goes on, and nobody notices until the invoice shows a balance due. By then the conversation about replenishing it is a harder one.',
      },
      {
        heading: 'Hearing and mediation dates by email',
        body: 'Notices, mediation dates and continuances arrive from the court, the mediator and the other side. Each one has to reach the matter and the calendar, not only someone’s inbox.',
      },
    ],
  },
  redline: {
    heading: 'Five things come off your evenings. Three are why clients hire you.',
    title: 'YOUR WEEK IN FAMILY LAW · AS AMENDED',
    clauses: [
      { del: 'Answer the client at 9 pm and forget to log it.', ins: 'Approve the entry the next morning.' },
      {
        del: 'Chase the missing bank statements and pay stubs.',
        ins: 'See which disclosure documents are still outstanding.',
      },
      { del: 'Sort what the client sent into the right folders.', ins: 'Find every document filed to the matter.' },
      {
        del: 'Learn the retainer ran dry when the invoice goes out.',
        ins: 'Get the low-balance reminder before it does.',
      },
      { del: 'Explain a 0.3 from six weeks ago from memory.', ins: 'Point to the message the entry came from.' },
      { keep: 'Counsel the client.' },
      { keep: 'Negotiate the settlement.' },
      { keep: 'Argue the hearing.' },
    ],
  },
  clerks: {
    heading: 'Four clerks for a caseload that never stops writing.',
    lead: 'Nothing reaches a client, the court or the other side without you.',
    items: [
      {
        clerk: 'time',
        heading: 'Every reply becomes an entry',
        arrives: 'Your sent email, calendar events and the documents you worked on, including replies sent from your phone at night.',
        does: 'Picks the matter, writes a narrative a client can read, sets the tenths and attaches the message the entry came from.',
        youApprove: 'Each entry, the next morning: approve, edit or drop. A courtesy reply you choose not to bill stays off the bill.',
        runningAt: [{ firm: 'campbell-huber', for: 'time capture' }, { firm: 'vanhook-law', for: 'time capture' }],
        vignette: {
          sentAt: 'Tue 9:14 pm',
          emailLine: 'Yes, the temporary order covers the holiday schedule. Section 4, second paragraph.',
          highlight: 'the temporary order covers the holiday schedule',
          matter: 'In re Marriage of Ferris',
          narrative: 'Email to client re holiday parenting schedule under temporary order.',
          tenths: '0.3',
        },
      },
      {
        clerk: 'file',
        heading: 'Disclosure documents, sorted',
        arrives: 'Statements, pay stubs, tax returns and whatever else the client sends, in whatever order it comes.',
        does: 'Files each document to the matter under your naming and keeps your disclosure checklist current, so you can see what is still outstanding.',
        youApprove: 'A document it cannot place, and any reminder to the client about what is missing.',
        runningAt: [{ firm: 'vanhook-law', for: 'email and attachment filing' }],
        vignette: {
          source: 'From the client',
          subject: 'Bank statement, September',
          folderTab: 'In re Marriage of Ferris',
          fileName: 'Bank_statement_September.jpg',
          fileType: 'JPG',
          olderFile: 'Pay_stubs_Q3.pdf',
          path: 'Financial disclosure / Bank statements',
        },
      },
      {
        clerk: 'billing',
        heading: 'Retainer balances, before they run dry',
        arrives: 'Approved time on each matter and the retainer balance your practice management system already shows.',
        does: 'Reports weekly on time still unreviewed and reminds you when a retainer is running low.',
        youApprove: 'Whether and when to ask the client to replenish. The clerk does not move, apply or account for trust money.',
        runningAt: [{ firm: 'vanhook-law', for: 'the weekly report of unreviewed time' }],
        vignette: {
          invoiceLabel: 'Retainer',
          invoiceNo: 'Ferris',
          vendorLines: [
            { label: 'Retainer', value: '$5,000.00' },
            { label: 'Applied to date', value: '$4,310.00' },
            { label: 'Balance', value: '$690.00' },
          ],
          stampText: 'Low balance',
          doneLabel: 'Reminder to the attorney',
          exceptionLabel: 'Your decision',
          exceptionChip: 'Replenishment request · not sent',
          alt: 'Illustration: the retainer on a matter is read (retainer, applied to date, balance) and marked low balance, and the attorney gets a reminder. Asking the client to replenish waits for the attorney.',
        },
      },
      {
        clerk: 'docket',
        heading: 'Hearings and mediations on the calendar',
        arrives: 'Notices and emails from the court, the mediator and opposing counsel.',
        does: 'Reads the setting, stages it on the matter and the calendar and flags a conflict with another setting.',
        youApprove: 'Every date before it is final. The clerk does not calculate deadlines.',
        runningAt: [{ firm: 'vanhook-law', for: 'hearing dates from email' }],
        vignette: {
          noticeTitle: 'Notice of hearing',
          noticeText: 'Temporary orders hearing set for February 9 at 1:30 pm, Courtroom 2A.',
          highlight: 'February 9 at 1:30 pm',
          tile: { month: 'Feb', day: '9', time: '1:30 pm', label: 'Temporary orders hearing' },
          matter: 'In re Marriage of Ferris',
          place: 'Courtroom 2A',
        },
      },
    ],
  },
  proof: {
    heading: 'Tested at a litigation firm with the same habit of working out of email.',
    firmSlugs: ['campbell-huber'],
    intro:
      'Campbell Huber, PLLC is a malpractice defense litigation firm in Texas, not a family practice. What it shares with yours is where the work happens: in email, answered between everything else. Two days of its real email produced these figures.',
    exhibits: ['dryRun'],
    quote: 'none',
  },
  calculator: {
    mode: 'hourly',
    heading: 'Count the replies that never reached a timesheet.',
    lead: 'Put in your timekeepers, your rate and the minutes a day of client email that go unlogged. The default rate is Clio’s average for family law.',
    rate: 357,
    rateFor: 'family law',
    note: 'Default rate: Clio average lawyer rate for family law, October 2026.',
  },
  software: {
    heading: 'Inside Clio, Smokeball or the system you run.',
    sentence:
      'The clerk works in your mailbox and your practice management system. If you prepare financial statements in Family Law Software, that stays exactly as it is; the clerk handles the documents and the time around it.',
    slugs: ['clio', 'smokeball', 'mycase', 'practicepanther', 'outlook', 'microsoft-365'],
    alsoMentioned: ['Family Law Software'],
  },
  control: {
    heading: 'Every 0.3 on the bill points to the message it came from.',
    body: 'Family clients dispute bills, and the hardest disputes are about time nobody can explain. Each entry the clerk drafts carries the email, document or calendar entry it came from, so the answer to “what was this for” is the message itself. The point is accuracy, not more time: work done, recorded once, described clearly. The clerk does not decide what is billed and never sends an invoice on its own.',
  },
  faq: [
    {
      question: 'Will clients feel billed for every email?',
      objection: 'Objection: my clients already resent paying for every email.',
      answer:
        'The clerk does not decide what is billed; you do. It shows you the work that happened, written clearly, and you approve, edit or drop each entry. If you write off short courtesy replies, keep doing it. What changes is that the choice is made on purpose, with the message in front of you.',
    },
    {
      question: 'Can it tell us which disclosure documents are still missing?',
      objection: 'Objection: we spend more time chasing client documents than reviewing them.',
      answer:
        'The File Clerk files every document the client sends to the matter and keeps the checklist you use for disclosures current. You see what is in and what is outstanding, and the clerk drafts the reminder for you to approve. It does not judge whether a disclosure is complete; it shows what has arrived.',
    },
    {
      question: 'Does it touch our trust account?',
      objection: 'Objection: no software goes near our trust account.',
      answer:
        'It does not. The Billing Clerk reads the retainer balance your practice management system already shows and reminds you when it is running low. Asking the client to replenish, applying funds and every trust accounting decision stay with you and your bookkeeper.',
    },
  ],
  closing: {
    h2: 'Thirty minutes. Two workflows mapped. A straight answer.',
    line: 'We ask where your client communication happens, how disclosure documents arrive and how you watch retainers, then tell you where a clerk would start. If it is not worth doing, we say that too.',
  },
};
