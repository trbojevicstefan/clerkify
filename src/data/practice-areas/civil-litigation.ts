import type { PracticePage } from './types';

export const civilLitigation: PracticePage = {
  slug: 'civil-litigation',
  name: 'Civil litigation',
  shortName: 'Civil litigation',
  feeModel: 'hourly',
  hook: 'Sent mail turned into time entries, matter by matter.',
  meta: {
    title: 'AI clerks for civil litigation firms | Clerkify',
    description:
      'Clerkify reads a litigator’s sent mail, drafts one coded time entry per task on the right matter, and posts it to Smokeball or Clio once you approve it.',
  },
  hero: {
    eyebrow: 'For civil litigation firms',
    h1: { before: 'Your sent folder is a timesheet. ', highlight: 'The clerk reads it.' },
    lead: 'A litigator’s day goes out as email: to opposing counsel, the client, the expert, the court reporter. The Time Clerk turns that mail into one entry per task on the right matter, and posts it to Smokeball or Clio once you approve it.',
    secondaryCta: { label: 'See what your inbox is hiding', targetId: 'calculator' },
  },
  heroFile: {
    tab: 'Civil litigation',
    title: 'Approval queue · Wed 8:15 am',
    rows: [
      { item: 'Brandt v. Halvorsen Supply', status: '0.1 · L330 A107', state: 'approval' },
      { item: 'Okafor v. Lakeshore Builders', status: '0.8 · L310 A103', state: 'approval' },
      { item: 'Okafor v. Lakeshore Builders', status: '0.1 · internal · held', state: 'waiting' },
      { item: 'Pell Industries v. Ruiz', status: '0.2 · L160 A106', state: 'approval' },
      { item: 'Brandt v. Halvorsen Supply', status: '0.6 · L350 A104', state: 'approval' },
    ],
    note: 'yesterday’s sent mail, matter by matter',
  },
  leaks: {
    heading: 'Many matters, one inbox, time rebuilt on Friday.',
    items: [
      {
        heading: 'The week rebuilt on Friday',
        body: 'By Friday, Tuesday is a list of subject lines. The entries that come out of it are shorter and vaguer than the work was.',
      },
      {
        heading: 'Productions and correspondence, filed by hand',
        body: 'Discovery responses, productions, deposition notices and letters arrive across a dozen matters. Each one has to be saved to the right matter before anyone can find it again.',
      },
      {
        heading: 'Deadlines inside orders',
        body: 'Scheduling orders, amended orders and notices carry the dates the case runs on. Finding them means reading every order the day it arrives.',
      },
      {
        heading: 'Vendor invoices with no file number',
        body: 'Court reporters, process servers and e-discovery vendors invoice by caption or cause number. Matching each invoice to a matter is a monthly chore nobody bills for.',
      },
    ],
  },
  dayInMail: {
    heading: 'One litigator’s Tuesday, as the clerk reads it.',
    lead: 'Six sent messages from one day became seven proposed entries on three matters. One message held two tasks, so it became two entries, and an internal note was held for the attorney to bill or drop.',
    rows: [
      {
        time: '7:48 am',
        source: 'Reply to opposing counsel about deposition dates',
        matter: 'Brandt v. Halvorsen Supply',
        narrative: 'Correspond with opposing counsel re dates for deposition of plant manager.',
        hours: '0.1',
        code: 'L330 · A107',
      },
      {
        time: '9:30 am',
        source: 'Email to client, draft interrogatory responses attached',
        matter: 'Okafor v. Lakeshore Builders',
        narrative: 'Revise responses to defendant’s first set of interrogatories.',
        hours: '0.8',
        code: 'L310 · A103',
      },
      {
        time: '9:30 am',
        source: 'Same message, second task',
        matter: 'Okafor v. Lakeshore Builders',
        narrative: 'Email to client transmitting draft interrogatory responses for review.',
        hours: '0.1',
        code: 'L310 · A106',
      },
      {
        time: '12:15 pm',
        source: 'Note to paralegal about the document production',
        matter: 'Okafor v. Lakeshore Builders',
        narrative: 'Instruct paralegal re assembly of document production.',
        hours: '0.1',
        code: 'L320 · A105',
        flag: 'Internal. Held for you to bill or drop.',
      },
      {
        time: '2:40 pm',
        source: 'Reply to client about mediation',
        matter: 'Pell Industries v. Ruiz',
        narrative: 'Email to client re mediation statement and settlement authority.',
        hours: '0.2',
        code: 'L160 · A106',
      },
      {
        time: '5:05 pm',
        source: 'Comments to co-counsel on the motion to compel',
        matter: 'Brandt v. Halvorsen Supply',
        narrative: 'Review defendant’s motion to compel production of maintenance records.',
        hours: '0.6',
        code: 'L350 · A104',
      },
      {
        time: '9:12 pm',
        source: 'Sent from a phone to the damages expert',
        matter: 'Pell Industries v. Ruiz',
        narrative: 'Correspond with damages expert re documents needed for report.',
        hours: '0.2',
        code: 'L130 · A108',
      },
    ],
    caption: 'Illustration. Names and matters are invented; the mechanism is the one running in production.',
  },
  redline: {
    heading: 'The litigation week, minus the typing.',
    title: 'YOUR WEEK IN CIVIL LITIGATION · AS AMENDED',
    clauses: [
      { del: 'Rebuild the week from the sent folder on Friday.', ins: 'Approve entries each morning.' },
      { del: 'File productions and correspondence by hand.', ins: 'Find them in the matter.' },
      { del: 'Dig deadlines out of orders and emails.', ins: 'Confirm the dates the clerk staged.' },
      { del: 'Match vendor and court reporter invoices to matters.', ins: 'Clear the short exception list.' },
      { del: 'Type entries into the billing system.', ins: 'Let approved entries post.' },
      { keep: 'Plan the case.' },
      { keep: 'Take the depositions.' },
      { keep: 'Argue the motion.' },
    ],
  },
  clerks: {
    heading: 'Four clerks across a litigation docket.',
    lead: 'None of them decides what is filed, served or argued.',
    items: [
      {
        clerk: 'time',
        heading: 'Sent mail to entries, matter by matter',
        arrives: 'Each timekeeper’s sent mail, calendar and document activity, from the mailboxes on your allow-list.',
        does: 'Matches each piece of work to its matter, writes one task per entry in your style, sets the tenths and the codes, and holds anything it is unsure of for you.',
        youApprove: 'Every entry, each morning. Approved entries post once; a source ID ties each one to its message.',
        runningAt: [{ firm: 'campbell-huber', for: 'time capture' }, { firm: 'vanhook-law', for: 'time capture' }],
        vignette: {
          sentAt: 'Tue 9:30 am',
          emailLine: 'Revised the interrogatory responses; draft attached for your review before we serve.',
          highlight: 'Revised the interrogatory responses',
          matter: 'Okafor v. Lakeshore Builders',
          narrative: 'Revise responses to defendant’s first set of interrogatories.',
          tenths: '0.8',
          codes: 'L310 · A103',
        },
      },
      {
        clerk: 'file',
        heading: 'Productions and correspondence filed',
        arrives: 'Productions, discovery responses, deposition notices and letters from the other side.',
        does: 'Files each to the right matter under your naming and queues anything unclear for a person.',
        youApprove: 'Whatever it could not tie to a matter, from a short queue.',
        runningAt: [
          { firm: 'vanhook-law', for: 'email and attachment filing' },
          { firm: 'campbell-huber', for: 'invoice filing' },
        ],
        vignette: {
          source: 'From opposing counsel',
          subject: 'Defendant’s production, volume 3',
          folderTab: 'Brandt v. Halvorsen Supply',
          fileName: 'Def_production_vol3.pdf',
          olderFile: 'Def_production_vol2.pdf',
          path: 'Discovery / Defendant productions / Vol. 3',
        },
      },
      {
        clerk: 'docket',
        heading: 'Dates out of orders',
        arrives: 'Scheduling orders, amended orders, notices and emails that set or move a date.',
        does: 'Reads the dates and stages them on the matter and the calendar, with reminders across every open matter.',
        youApprove: 'Every date. The clerk reads dates the court and the parties set; it does not compute deadlines under the rules.',
        runningAt: [
          { firm: 'vanhook-law', for: 'hearing dates from email' },
          { firm: 'dimmich-litigation', for: 'deadline reminders' },
        ],
        vignette: {
          noticeTitle: 'Amended scheduling order',
          noticeText: 'Expert disclosures are due April 2; the discovery cutoff moves to May 28.',
          highlight: 'May 28',
          tile: { month: 'May', day: '28', time: 'Cutoff', label: 'Discovery closes' },
          matter: 'Brandt v. Halvorsen Supply',
          place: false,
        },
      },
      {
        clerk: 'billing',
        heading: 'Vendor invoices matched',
        arrives: 'Court reporter, process server and other vendor invoices in your invoices mailbox.',
        does: 'Reads the vendor, amount, cause number and parties, matches the invoice to the matter, stamps your file number on it and files it.',
        youApprove: 'The short list it could not match.',
        runningAt: [{ firm: 'campbell-huber', for: 'vendor invoice intake' }],
        vignette: {
          vendorLines: [
            { label: 'Vendor', value: 'Court reporting service' },
            { label: 'Amount', value: '$1,140.50' },
            { label: 'Caption', value: 'Brandt v. Halvorsen Supply' },
          ],
          stampText: 'File no. 26-0188',
          exceptionChip: 'No match · needs a person',
        },
      },
    ],
  },
  proof: {
    heading: 'A litigation firm’s own numbers.',
    firmSlugs: ['campbell-huber'],
    intro:
      'Campbell Huber, PLLC is a malpractice defense litigation firm in Addison, Texas, on Smokeball and Outlook. Its practice is narrower than general civil litigation, but the work runs through email the same way, and these are its figures.',
    exhibits: ['dryRun', 'postedEntries'],
    quote: 'none',
  },
  calculator: {
    mode: 'hourly',
    heading: 'Put your own sent folder into numbers.',
    lead: 'Timekeepers, your rate and the minutes a day of email work that never reach a timesheet. The default rate is Clio’s average for civil litigation.',
    rate: 368,
    rateFor: 'civil litigation',
    note: 'Default rate: Clio average lawyer rate for civil litigation, October 2026.',
  },
  software: {
    heading: 'In production on Smokeball, Clio and Outlook.',
    sentence:
      'Campbell Huber runs the clerk on Smokeball, Outlook and Slack; VanHook Law Office runs it on Clio. On MyCase, PracticePanther or another system, the call tells you whether we connect through the API or the clerk works the screen behind the same approval gate.',
    slugs: ['smokeball', 'clio', 'outlook', 'microsoft-365', 'slack', 'mycase', 'practicepanther'],
    alsoMentioned: [],
  },
  control: {
    heading: 'The right work on the wrong client’s bill.',
    body: 'With dozens of matters and overlapping parties, the costly error is an entry on the wrong matter. The clerk matches each message from the parties, the subject and the thread, and when it is not sure it asks instead of guessing: in the Campbell Huber dry run it flagged 29 of 94 entries for an attorney. A source ID ties each entry to one message, so nothing posts twice.',
  },
  faq: [
    {
      question: 'What about work that is not in email?',
      objection: 'Objection: much of my day is drafting and calls, not email.',
      answer:
        'The clerk reads calendar events and document activity as well as sent mail, where your firm allows it. A call on the calendar or forty minutes in a brief leaves a trail the same way an email does. Work that leaves no trail at all, such as thinking a case through in the car, is yours to enter.',
    },
    {
      question: 'Will it block-bill a long day?',
      objection: 'Objection: our clients’ guidelines prohibit block billing.',
      answer:
        'It writes one task per entry. A reply that covers a deposition date and a document request becomes two entries, each with its own tenths and code, and you see both before either posts. The clerk proposes the split from the message; you confirm the time.',
    },
    {
      question: 'Does it read privileged email?',
      objection: 'Objection: our email is privileged. It does not leave the firm.',
      answer:
        'It does not leave infrastructure your firm controls. The clerk reads only the mailboxes and matters on your allow-list, does not train a model on what it reads, and logs every read. The approval gates, the audit trail and the handover are set out in full on our security page.',
    },
  ],
  closing: {
    h2: 'Thirty minutes. Two workflows mapped. A straight answer.',
    line: 'We ask how time is recorded across your matters today, then tell you whether a dry run on your own sent mail is worth doing. If it is not, we say that too.',
  },
};
