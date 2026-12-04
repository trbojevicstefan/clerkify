import type { PracticePage } from './types';

export const privacyDataProtection: PracticePage = {
  slug: 'privacy-data-protection',
  name: 'Privacy and data protection law',
  shortName: 'Privacy and data protection',
  feeModel: 'hourly',
  hook: 'For the firm that will read our security page before our homepage.',
  meta: {
    title: 'AI clerks for privacy and data protection firms | Clerkify',
    description:
      'How the clerk is built: your infrastructure, least access, a login per person, an audit trail, no training on client data. Then what it does for your firm.',
  },
  hero: {
    eyebrow: 'For privacy and data protection firms',
    h1: { before: 'Read how it is built ', highlight: 'before you read what it does.' },
    lead: 'The clerk runs on infrastructure your firm controls, sees only the mailboxes and matters on its allow-list, logs every read and every approval, and never trains a model on client data. What it does there is ordinary admin: advisory email turned into time entries, agreements and questionnaires filed, regulatory dates staged for you to confirm.',
    secondaryCta: { label: 'How approval and security work', targetId: 'control' },
  },
  sectionOrder: [
    'control',
    'where-the-week-goes',
    'your-week',
    'clerks',
    'proof',
    'calculator',
    'software',
    'questions',
  ],
  control: {
    heading: 'How it is built, in the terms of your own vendor review.',
    body: 'Client data in a tool nobody can audit is the risk this practice advises on every day. So the clerk is built to be reviewed: where it runs, what it can read, who approved what, and what we do not claim.',
    points: [
      {
        title: 'Your infrastructure',
        body: 'The clerk runs on your server, VPS or cloud tenant. At handover you hold the keys and we remove our access.',
      },
      {
        title: 'Least access',
        body: 'It reads only the mailboxes, matters and folders on an allow-list. API scopes are requested from each vendor in your firm’s name.',
      },
      {
        title: 'A login per person and an audit trail',
        body: 'Every read, every proposal and every approval is logged: what, by whom and when.',
      },
      {
        title: 'No training on client data',
        body: 'Matter data is retrieved for the task at hand. It is not used to train a model.',
      },
      {
        title: 'What we do not claim',
        body: 'No SOC 2 or ISO certificate, and no claim that the clerk makes a firm compliant with anything. We provide the documentation your own review needs.',
      },
    ],
  },
  authority: {
    heading: 'The default we build from.',
    body: 'The State Bar of California’s 2026 guidance on generative AI says: “An attorney must not deploy an agentic AI system in a manner that permits autonomous external transmission of client information, including automated communications, filings, or data transfers, without appropriate safeguards and human review.” That is the default every Clerkify build starts from: nothing leaves the firm until a person approves it.',
    sources: [
      {
        label: 'State Bar of California, Practical Guidance for the Use of Generative AI in the Practice of Law (2026 revision)',
        url: 'https://www.calbar.ca.gov/Portals/0/documents/ethics/Generative-AI-Practical-Guidance.pdf',
      },
    ],
  },
  heroFile: {
    tab: 'Privacy',
    title: 'Clerk activity log · Tuesday',
    rows: [
      { item: '09:02 · Read advisory mailbox', status: 'On the allow-list', state: 'done' },
      { item: '09:03 · Proposed entry, DPA question', status: '0.4 · for approval', state: 'approval' },
      { item: '09:41 · Approved', status: 'By AK', state: 'done' },
      { item: '10:15 · Filed DPA v3 redline', status: 'Client matter', state: 'done' },
      { item: '10:16 · HR mailbox', status: 'Not on the allow-list · not read', state: 'waiting' },
    ],
    note: 'every read logged, with a name',
  },
  leaks: {
    heading: 'Advisory work arrives in small pieces, all day.',
    items: [
      {
        heading: 'Questions answered and never logged',
        body: 'Can we use this vendor, does the notice cover the new app, what do we tell a customer who asked for their data. Each answer is a short email resting on real analysis, and the analysis is the part that goes unrecorded.',
      },
      {
        heading: 'DPAs and questionnaires in volume',
        body: 'Data processing agreements, vendor security questionnaires and assessments arrive from clients and their counterparties, each with its own version history. Which ones are open, and when each is due, is tracked in an inbox.',
      },
      {
        heading: 'Regulatory dates in a spreadsheet',
        body: 'Breach notification dates, regulator response dates and policy review cycles are kept on a spreadsheet. The spreadsheet does not read the email that moves a date.',
      },
    ],
  },
  redline: {
    heading: 'Including the clause you would have added yourself.',
    title: 'YOUR WEEK IN PRIVACY AND DATA PROTECTION · AS AMENDED',
    clauses: [
      {
        del: 'Answer advisory emails all day and log a fraction.',
        ins: 'Approve each one as an entry.',
      },
      { del: 'Track review requests in an inbox.', ins: 'See every open request and its due date.' },
      { del: 'File agreements and questionnaires by hand.', ins: 'Find each one in the client’s matter.' },
      { del: 'Keep regulatory dates in a spreadsheet.', ins: 'Confirm the dates the clerk staged.' },
      {
        del: 'Send client data to a tool you cannot audit.',
        ins: 'Run the clerk on infrastructure you control, with a log of everything it read.',
      },
      { keep: 'Interpret the regulation.' },
      { keep: 'Advise on the risk.' },
      { keep: 'Sign the opinion.' },
    ],
  },
  clerks: {
    heading: 'Three clerks, each with the least access its job needs.',
    lead: 'Each reads only its allow-list and writes nothing until a person approves it; none of them interprets a regulation.',
    items: [
      {
        clerk: 'time',
        heading: 'Advisory email to entries',
        arrives: 'Sent email, calendar events and documents, from the mailboxes on the allow-list.',
        does: 'Picks the client and the matter, writes the narrative, sets the tenths and attaches the message. Fixed-fee engagements can be left out.',
        youApprove: 'Each entry. Approved entries post to your practice management system once, with the source on record.',
        runningAt: [{ firm: 'campbell-huber', for: 'time capture' }, { firm: 'vanhook-law', for: 'time capture' }],
        vignette: {
          sentAt: 'Tue 9:03 am',
          emailLine: 'Yes, the new vendor needs a DPA before go-live; our template works with two changes.',
          highlight: 'the new vendor needs a DPA before go-live',
          matter: 'Northgate Apps · Advisory',
          narrative: 'Email to client re DPA requirement for new vendor.',
          tenths: '0.4',
        },
      },
      {
        clerk: 'file',
        heading: 'Agreements and questionnaires filed',
        arrives: 'DPAs, questionnaires, assessments and their redlines, from clients and counterparties.',
        does: 'Files each version to the client’s matter under your naming and keeps a list of open review requests with their due dates.',
        youApprove: 'Anything it cannot place, and each due date it reads.',
        runningAt: [{ firm: 'vanhook-law', for: 'email and attachment filing' }],
        vignette: {
          source: 'From the counterparty',
          subject: 'DPA, their redline',
          folderTab: 'Northgate Apps · Vendor review',
          fileName: 'DPA_v3_counterparty_redline.docx',
          fileType: 'DOCX',
          olderFile: 'DPA_v2_ours.docx',
          path: 'Agreements / DPA / v3',
        },
      },
      {
        clerk: 'docket',
        heading: 'Regulatory dates staged',
        arrives: 'Regulator correspondence, client incident emails and engagement dates.',
        does: 'Stages the dates they set on the matter and the calendar and sends reminders across your clients.',
        youApprove: 'Every date. The clerk does not calculate a notification deadline; it carries the one you set.',
        runningAt: [{ firm: 'dimmich-litigation', for: 'deadline reminders' }],
        vignette: {
          noticeTitle: 'Regulator letter',
          noticeText: 'Please respond to the attached inquiry by March 20.',
          highlight: 'March 20',
          tile: { month: 'Mar', day: '20', time: 'Due', label: 'Regulator response' },
          matter: 'Northgate Apps · Inquiry',
          place: false,
        },
      },
    ],
  },
  proof: {
    heading: 'No privacy practice runs this yet. Here is what does.',
    firmSlugs: ['campbell-huber'],
    intro:
      'No privacy or data protection practice runs Clerkify in production today, so the architecture is the first proof we offer, and the security page sets it out in full. For time capture, Campbell Huber, PLLC, a malpractice defense litigation firm in Texas, ran two days of its real email through the clerk.',
    exhibits: ['dryRun'],
    quote: 'none',
  },
  calculator: {
    mode: 'hourly',
    heading: 'Your advisory email, in hours and dollars.',
    lead: 'Clio publishes no rate for privacy work, so the default is the national average. Put in your own.',
    rate: 362,
    note: 'Default rate: Clio national average lawyer rate, October 2026, because Clio publishes no figure for privacy and data protection.',
  },
  software: {
    heading: 'Inside the tenant your mail and matters already live in.',
    sentence:
      'The clerk runs alongside Microsoft 365 or Google Workspace and your practice management system, Clio, Smokeball or another, and connects through each vendor’s API with scopes requested in your firm’s name. Where a system has no API, the clerk works the screen behind the same approval gate, and every action is logged.',
    slugs: ['microsoft-365', 'outlook', 'sharepoint', 'google-workspace', 'clio', 'smokeball'],
    alsoMentioned: [],
  },
  faq: [
    {
      question: 'Which model provider sees our data?',
      objection: 'Objection: we will not send client data to a model provider we have not reviewed.',
      answer:
        'You review it before anything runs. The clerk runs on infrastructure your firm controls; matter data is retrieved for the task at hand and is not used to train a model. Which model provider the clerk calls, and on what terms, is decided in the build and written into the documentation for your review. Your firm pays the providers directly.',
    },
    {
      question: 'Are you SOC 2 certified?',
      objection: 'Objection: we do not use vendors without a SOC 2 report.',
      answer:
        'We are not, and we do not claim to be. The clerk is a build on your own infrastructure, not a service that holds your data, so the controls that matter are yours: your tenant, your allow-list, your logs. We provide written documentation of the architecture, the access and the approval points for your own review.',
    },
    {
      question: 'Can it act without a person?',
      objection: 'Objection: software that sends things on its own is an incident waiting to happen.',
      answer:
        'Nothing is written to a matter, sent outside the firm or turned into a time entry until a person approves it. A firm can relax that later for internal workflows, one at a time. Client-facing communication always waits for an attorney.',
    },
    {
      question: 'Some of our work is fixed fee. Does that matter?',
      objection: 'Objection: our assessments and policy work are fixed fee.',
      answer:
        'Then the Time Clerk leaves those matters out, or records time on them for your own pricing without putting it on an invoice. The hourly advisory email around them is where it does its main work.',
    },
  ],
  closing: {
    h2: 'Thirty minutes. Two workflows mapped. A straight answer.',
    line: 'We ask how advisory work, reviews and dates move through your firm, answer your vendor questions, and tell you whether a clerk is worth building. If it is not, we say that too.',
  },
};
