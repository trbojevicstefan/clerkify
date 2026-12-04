import type { PracticePage } from './types';

export const employmentLaw: PracticePage = {
  slug: 'employment-law',
  name: 'Employment law',
  shortName: 'Employment law',
  feeModel: 'hourly',
  hook: 'Time records a fee petition can stand on.',
  meta: {
    title: 'AI clerks for employment law firms | Clerkify',
    description:
      'Clerkify drafts each time entry from the day’s email, documents and calendar for same-day approval, so the record exists before the fee petition is due.',
  },
  hero: {
    eyebrow: 'For employment law firms',
    h1: { before: 'Time records ', highlight: 'a fee petition can stand on.' },
    lead: 'Whether you bill a carrier by the tenth or petition for fees at the end of a case, the time has to be recorded when the work happens. The Time Clerk drafts each entry from that day’s email, document or calendar event, and the timekeeper approves it before it becomes a record.',
    secondaryCta: { label: 'See what your inbox is hiding', targetId: 'calculator' },
  },
  heroFile: {
    tab: 'Employment law',
    title: 'Time record · Dale v. Corbin Logistics',
    rows: [
      { item: 'Mar 4 · Draft agency charge', status: '1.2 · approved Mar 4', state: 'done' },
      { item: 'Mar 11 · Call with client', status: '0.3 · approved Mar 11', state: 'done' },
      { item: 'May 20 · Review personnel file', status: '2.1 · approved May 21', state: 'done' },
      { item: 'Jun 2 · Draft interrogatory responses', status: '1.6 · for approval', state: 'approval' },
    ],
    note: 'approved the day the work happened',
  },
  leaks: {
    heading: 'Six months of time, rebuilt the week the petition is due.',
    items: [
      {
        heading: 'The petition built from memory',
        body: 'On a fee-shifting claim the time matters most at the end, when the motion for fees is due. A petition rebuilt from months of sent mail is slow to produce and hard to defend.',
      },
      {
        heading: 'Personnel files, pay data, email exports',
        body: 'Employment files are document-heavy. Personnel records, payroll data and email collections arrive in volume and have to be sorted, named and filed before anyone reads them.',
      },
      {
        heading: 'Agency and court dates',
        body: 'Charge, right-to-sue, scheduling order and mediation dates come from the agency, the court and the other side. Carrying them in your head is how one gets missed.',
      },
      {
        heading: 'Ten-minute calls and emails',
        body: 'An employee calls about a write-up; an HR manager emails about a termination. Each is real work, and each is short enough to forget by the end of the day.',
      },
    ],
  },
  redline: {
    heading: 'Defense or plaintiff, the same five chores come off your desk.',
    title: 'YOUR WEEK IN EMPLOYMENT LAW · AS AMENDED',
    clauses: [
      {
        del: 'Reconstruct six months of time for the fee petition.',
        ins: 'Hand over records made when the work happened.',
      },
      {
        del: 'Sort the personnel file, the pay data and the email export by hand.',
        ins: 'Find them filed and indexed.',
      },
      { del: 'Carry agency and court dates in your head.', ins: 'Confirm the dates on the calendar.' },
      { del: 'Lose the ten-minute client calls and emails.', ins: 'Approve them as entries.' },
      { del: 'Type entries into the billing system at month end.', ins: 'Let approved entries post.' },
      { keep: 'Assess the claim.' },
      { keep: 'Take the depositions.' },
      { keep: 'Negotiate it or try it.' },
    ],
  },
  clerks: {
    heading: 'Three clerks for a document-heavy practice.',
    lead: 'The Time Clerk comes first on both sides: defense firms to bill, plaintiff firms to prove the fee.',
    items: [
      {
        clerk: 'time',
        heading: 'Entries made the day the work happens',
        arrives: 'Sent email, calendar events and documents worked on, from the mailboxes on your allow-list.',
        does: 'Picks the matter, writes one task per entry with the date and the tenths, and attaches the source. Task and activity codes are added where a carrier requires them.',
        youApprove: 'Each entry, that day or that week. Approved entries post to Smokeball or Clio and stay tied to their source.',
        runningAt: [{ firm: 'campbell-huber', for: 'time capture' }, { firm: 'vanhook-law', for: 'time capture' }],
        vignette: {
          sentAt: 'Thu 5:40 pm',
          emailLine: 'Went through the personnel file production; the write-up history starts in 2023, notes attached.',
          highlight: 'Went through the personnel file production',
          matter: 'Dale v. Corbin Logistics',
          narrative: 'Review defendant’s production of plaintiff’s personnel file.',
          tenths: '1.2',
          codes: 'L320 · A104',
        },
      },
      {
        clerk: 'file',
        heading: 'Personnel files and pay data, filed',
        arrives: 'Productions, personnel files, payroll exports and email collections from the client and the other side.',
        does: 'Files each to the matter under your naming and keeps an index of what arrived, from whom and when.',
        youApprove: 'A production it cannot place. Reading the documents stays with you.',
        runningAt: [{ firm: 'vanhook-law', for: 'email and attachment filing' }],
        vignette: {
          source: 'From opposing counsel',
          subject: 'Production, payroll records',
          folderTab: 'Dale v. Corbin Logistics',
          fileName: 'Payroll_export_2024-2026.xlsx',
          fileType: 'XLSX',
          olderFile: 'Personnel_file_production.pdf',
          path: 'Productions / Defendant / Payroll',
        },
      },
      {
        clerk: 'docket',
        heading: 'Agency and court dates staged',
        arrives: 'Agency correspondence, court notices and scheduling orders.',
        does: 'Reads the dates they set and stages them on the matter and the calendar, with reminders across your caseload.',
        youApprove: 'Every date. The clerk does not calculate filing windows; those stay with the attorney at intake.',
        runningAt: [
          { firm: 'vanhook-law', for: 'hearing dates from email' },
          { firm: 'dimmich-litigation', for: 'deadline reminders' },
        ],
        vignette: {
          noticeTitle: 'Scheduling order',
          noticeText: 'Discovery closes June 30; dispositive motions are due July 31.',
          highlight: 'June 30',
          tile: { month: 'Jun', day: '30', time: 'Deadline', label: 'Discovery closes' },
          matter: 'Dale v. Corbin Logistics',
          place: false,
        },
      },
    ],
  },
  authority: {
    heading: 'What a fee award looks at.',
    body: 'A fee award starts from the hours reasonably expended multiplied by a reasonable rate, and where the documentation of hours is inadequate the court may reduce the award (Hensley v. Eckerhart, 461 U.S. 424 (1983)). The Second Circuit requires fee applications to be supported by contemporaneous records showing, for each attorney, “the date, the hours expended, and the nature of the work done” (New York State Ass’n for Retarded Children v. Carey, 711 F.2d 1136 (2d Cir. 1983)). The Time Clerk is built for that kind of record: each entry is proposed the day the work happens, with its date, tenths and source, and approved by the timekeeper.',
    sources: [
      { label: 'Hensley v. Eckerhart, 461 U.S. 424 (1983)', url: 'https://www.law.cornell.edu/supremecourt/text/461/424' },
      {
        label: 'Scott v. City of New York (2d Cir. 2010), applying Carey',
        url: 'https://ww3.ca2.uscourts.gov/decisions/OPN/09-3943_op.pdf',
      },
    ],
  },
  proof: {
    heading: 'Tested on two days of a defense firm’s real email.',
    firmSlugs: ['campbell-huber'],
    intro:
      'Campbell Huber, PLLC is a malpractice defense litigation firm in Texas, not an employment practice. Its attorneys work out of Outlook, the work leaves the same trail in sent mail, and two days of that mail produced these figures.',
    exhibits: ['dryRun'],
    quote: 'none',
  },
  calculator: {
    mode: 'hourly',
    heading: 'Put a number on the time that never got recorded.',
    lead: 'For defense firms, read the result as unbilled time. For plaintiff firms on a fee-shifting claim, read it as hours your petition could not show.',
    rate: 388,
    rateFor: 'employment and labor',
    note: 'Default rate: Clio average lawyer rate for employment and labor, October 2026.',
  },
  software: {
    heading: 'Inside Smokeball, Clio or the system you run.',
    sentence:
      'The clerk is built into the practice management system you run, Smokeball, Clio, MyCase, PracticePanther or another, and into Outlook or Google Workspace. Defense and plaintiff matters can sit in the same system with different rules for codes and narratives.',
    slugs: ['smokeball', 'clio', 'mycase', 'practicepanther', 'outlook', 'google-workspace'],
    alsoMentioned: [],
  },
  control: {
    heading: 'A record that looks rebuilt.',
    body: 'Each entry carries the source it came from, and the audit trail records who approved it and when, so a contemporaneous entry can be shown to be one. The clerk never estimates, rounds up or pads time, and nothing posts until the timekeeper approves it. It does not decide what goes into a fee petition; that is the attorney’s judgment.',
  },
  faq: [
    {
      question: 'We are plaintiff side, on contingency. Why capture time?',
      objection: 'Objection: we are plaintiff side. Nobody pays us by the hour.',
      answer:
        'There is no one to bill, but on a fee-shifting claim the award starts from the hours you can document. The Time Clerk drafts entries from your email, documents and calendar as the work happens, and you approve them the same day or week. When the petition is due, the records already exist.',
    },
    {
      question: 'Can it code entries for our carrier clients?',
      objection: 'Objection: our EPLI carriers reject anything not coded to their guidelines.',
      answer:
        'It writes one task per entry and adds the task and activity codes your firm uses, such as L310 Written Discovery with A103 Draft/revise. You check the code when you approve the entry. Carrier-specific rules are built in from the guidelines your firm holds.',
    },
    {
      question: 'Will it track charge-filing deadlines?',
      objection: 'Objection: filing windows are where malpractice claims come from. I do not trust software with them.',
      answer:
        'Nor should you, and the clerk does not compute them. It reads the dates in agency letters, court notices and orders as they arrive and stages them on the matter and the calendar for a person to confirm. Filing windows at intake stay with the attorney.',
    },
  ],
  closing: {
    h2: 'Thirty minutes. Two workflows mapped. A straight answer.',
    line: 'We ask how time is recorded on your defense and plaintiff matters and how a fee petition gets assembled today, then tell you where a clerk would start. If it is not worth doing, we say that too.',
  },
};
