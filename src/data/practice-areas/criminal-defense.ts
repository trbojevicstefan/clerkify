import type { PracticePage } from './types';

export const criminalDefense: PracticePage = {
  slug: 'criminal-defense',
  name: 'Criminal defense',
  shortName: 'Criminal defense',
  feeModel: 'flat',
  hook: 'Every court date on the calendar the day the notice arrives.',
  meta: {
    title: 'AI clerks for criminal defense practices | Clerkify',
    description:
      'Clerkify reads every e-filing notice and court email, stages each setting and reset on your calendar for confirmation, and files discovery to the matter.',
  },
  hero: {
    eyebrow: 'For criminal defense firms',
    h1: { before: 'Every court date on the calendar ', highlight: 'the day the notice arrives.' },
    lead: 'The Docket Clerk reads every e-filing notice and court email, stages the setting on the matter and your calendar, and flags resets and conflicts for you to confirm. On a flat fee, every hour spent digging dates out of notices is paid for out of the fee; the clerk takes those hours off your desk.',
    secondaryCta: { label: 'See what your week would give back', targetId: 'calculator' },
  },
  heroFile: {
    tab: 'Criminal defense',
    title: 'Settings · week of Dec 7',
    rows: [
      { item: 'State v. Pruitt, pretrial', status: 'Reset to Jan 12 · confirm', state: 'staged' },
      { item: 'State v. Ames, arraignment', status: 'Thu 9:00 am · confirmed', state: 'done' },
      { item: 'State v. Ortega, production 2', status: 'Filed and indexed', state: 'done' },
      { item: 'State v. Lyle, two settings', status: 'Conflict at 9:00 am', state: 'waiting' },
      { item: 'Note to the Pruitt family', status: 'Drafted for approval', state: 'approval' },
    ],
    note: 'the reset came in at 4:52 pm',
  },
  leaks: {
    heading: 'Many courts, many resets, one calendar.',
    items: [
      {
        heading: 'Dates buried in notices',
        body: 'Settings arrive in e-filing notices, court emails and the occasional letter, each court in its own format. Someone has to open every one and copy the date to the calendar.',
      },
      {
        heading: 'The reset you learn about at court',
        body: 'A continuance is entered and the notice sits unread in an inbox. You find out when you walk into the courtroom.',
      },
      {
        heading: 'Discovery in volume',
        body: 'Reports, recordings and body-camera footage arrive as productions and download links. Saving, naming and filing them to the matter takes hours before anyone watches a minute.',
      },
      {
        heading: 'The family wants to know what happens next',
        body: 'Between hearings, clients and their families call and write for news. Every answer is written from memory or from a file someone has to open first.',
      },
    ],
  },
  redline: {
    heading: 'The admin comes off a flat fee. The defense does not.',
    title: 'YOUR WEEK IN CRIMINAL DEFENSE · AS AMENDED',
    clauses: [
      {
        del: 'Dig court dates out of e-filing notices and emails.',
        ins: 'Confirm the date the clerk put on the calendar.',
      },
      {
        del: 'Find out about the reset when you get to court.',
        ins: 'See the change the morning the notice arrives.',
      },
      {
        del: 'Download, rename and file every discovery production.',
        ins: 'Find it indexed in the matter.',
      },
      { del: 'Open the new file by retyping the charging document.', ins: 'Check the matter the clerk opened.' },
      {
        del: 'Keep the family updated between hearings from memory.',
        ins: 'Approve the update the clerk drafted.',
      },
      { keep: 'Advise the client.' },
      { keep: 'Negotiate with the prosecutor.' },
      { keep: 'Try the case.' },
    ],
  },
  clerks: {
    heading: 'Three clerks for a practice that lives in court.',
    lead: 'Each reads the courts the way you do, through the notices they send, and none of them talks to a prosecutor, a court or a client on its own.',
    items: [
      {
        clerk: 'docket',
        heading: 'Every notice read the day it arrives',
        arrives: 'E-filing notices and court emails, from every court you appear in.',
        does: 'Reads the setting, stages it on the matter and the calendar, shows a reset beside the date it replaces and flags a conflict with another setting. It drafts a short note to the client or family about the new date.',
        youApprove: 'Every date, and every note before a person sends it.',
        runningAt: [
          { firm: 'vanhook-law', for: 'hearing dates from email' },
          { firm: 'spencer-law', for: 'dates on the matter and calendar' },
        ],
        vignette: {
          noticeTitle: 'Notice of reset',
          noticeText: 'State v. Pruitt: pretrial conference reset from December 8 to January 12 at 9:00 am, Courtroom 5.',
          highlight: 'January 12 at 9:00 am',
          tile: { month: 'Jan', day: '12', time: '9:00 am', label: 'Pretrial · reset' },
          matter: 'State v. Pruitt',
          place: 'Courtroom 5',
        },
      },
      {
        clerk: 'file',
        heading: 'Discovery filed and indexed',
        arrives: 'Discovery productions from the prosecution, and the letters and links that come with them.',
        does: 'Files each production to the matter under your naming and keeps an index of what arrived and when.',
        youApprove: 'A production it cannot tie to a case. Reviewing the discovery stays with you.',
        runningAt: [{ firm: 'vanhook-law', for: 'email and attachment filing' }],
        vignette: {
          source: 'From the prosecution',
          subject: 'Discovery, production 2',
          folderTab: 'State v. Pruitt',
          fileName: 'Pruitt_discovery_production_02.zip',
          fileType: 'ZIP',
          olderFile: 'Pruitt_discovery_production_01.zip',
          path: 'Discovery / Production 2',
        },
      },
      {
        clerk: 'intake',
        heading: 'New client to open matter',
        arrives: 'The engagement and the charging document for a new client.',
        does: 'Opens the matter and fills the client, case number, court and charges from the document, then stages the first setting on the calendar.',
        youApprove: 'The matter as opened, and the first date.',
        runningAt: [{ firm: 'spencer-law', for: 'matter intake, in real estate' }],
        vignette: {
          sourceLabel: 'Charging document',
          fields: [
            { label: 'Client', value: 'D. Pruitt' },
            { label: 'Case number', value: '26-CR-1043' },
            { label: 'Court', value: 'County court, Div. 3' },
            { label: 'Counts', value: 'Two' },
            { label: 'First setting', value: 'Arraignment, Dec 8' },
          ],
          resultChip: 'Matter opened · first date staged',
        },
      },
    ],
  },
  proof: {
    heading: 'Neither firm is a criminal practice. Both run the date work.',
    firmSlugs: ['vanhook-law', 'spencer-law'],
    intro:
      'VanHook Law Office has a clerk that monitors email every day for court hearing dates. Spencer Law, a real estate practice, keeps every date on a file as an explicit date on the matter and the calendar. Neither is a criminal defense practice; the work of getting a date out of a notice and onto a calendar is the same.',
    exhibits: [],
    quote: 'spencer',
  },
  calculator: {
    mode: 'capacity',
    staffRate: 163,
    heading: 'On a flat fee, admin hours come out of the fee.',
    lead: 'Put in your new matters a month and the minutes each one spends on notices, resets, discovery filing and opening the file. The figure is time handed back, not money billed.',
    rate: 219,
    rateFor: 'criminal matters',
    note: 'Default value of an hour of staff time: Clio average non-lawyer rate for criminal, October 2026.',
    example: {
      matters: 20,
      minutesPerMatter: 60,
      label: '20 new matters a month, an hour each of reading notices, entering resets, filing discovery and opening the file.',
    },
  },
  software: {
    heading: 'Built into the system that holds your calendar.',
    sentence:
      'The clerk is built into what you run, Smokeball, Clio, PracticePanther, Filevine, MyCase or another, and into your Outlook calendar. It reads court e-filing systems through the notices they send to your inbox; it does not log in to them.',
    slugs: ['smokeball', 'clio', 'practicepanther', 'filevine', 'mycase', 'outlook'],
    alsoMentioned: [],
  },
  control: {
    heading: 'A missed court date.',
    body: 'The clerk does not replace your own calendar check, and it does not compute any deadline under the rules. What it does is make sure no notice waits unread: every setting and reset is read the day it arrives, staged on the matter and the calendar, and flagged for a person to confirm. Until someone confirms it, it stays flagged.',
  },
  faq: [
    {
      question: 'We charge flat fees. What do we gain?',
      objection: 'Objection: we charge flat fees, so time saved does not make us money.',
      answer:
        'It does, just not as billable hours. On a flat fee, every hour your office spends copying dates and filing discovery is paid for out of the fee. The clerk takes those hours off your staff, which means more matters with the same people, or the same matters with fewer late nights.',
    },
    {
      question: 'How does it tell a reset from a new setting?',
      objection: 'Objection: e-filing notices are a mess. A clerk will misread them.',
      answer:
        'Some are, which is why every date waits for a person. The clerk reads the notice, finds the setting already on the matter and shows you the change side by side: old date, new date, source notice. If it cannot tell what a notice means, it flags it rather than guessing.',
    },
    {
      question: 'Does it review discovery?',
      objection: 'Objection: discovery is the case. I do not want software sorting it.',
      answer:
        'It does not review anything. It files each production to the matter, names it the way you name files and keeps an index of what arrived and when. What is in the reports and the footage is yours to judge.',
    },
  ],
  closing: {
    h2: 'Thirty minutes. Two workflows mapped. A straight answer.',
    line: 'We ask which courts you appear in, how their notices reach you and how discovery arrives, then tell you whether a clerk would give you hours back. If it would not, we say that too.',
  },
};
