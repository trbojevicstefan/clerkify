import type { PracticePage } from './types';

export const immigration: PracticePage = {
  slug: 'immigration',
  name: 'Immigration',
  shortName: 'Immigration',
  feeModel: 'flat',
  hook: 'Client documents into the right case, checklist kept current.',
  meta: {
    title: 'AI clerks for immigration practices | Clerkify',
    description:
      'Clerkify files every document a client sends to the right case, keeps the checklist for each case type current and stages notice dates for you to confirm.',
  },
  hero: {
    eyebrow: 'For immigration firms',
    h1: { before: 'Clients send documents one phone photo at a time. ', highlight: 'Each one lands in the right case.' },
    lead: 'The File Clerk matches every upload and attachment to the client and the case, files it and updates the checklist for that case type. It drafts the “we still need” email for your approval and stages the response date on each notice for a person to confirm.',
    secondaryCta: { label: 'See what your week would give back', targetId: 'calculator' },
  },
  heroFile: {
    tab: 'Immigration',
    title: 'Document checklist · Reyes',
    rows: [
      { item: 'Passport, biographic page', status: 'Filed', state: 'done' },
      { item: 'Birth certificate', status: 'Filed', state: 'done' },
      { item: 'Marriage certificate', status: 'Missing · reminder drafted', state: 'approval' },
      { item: 'Tax transcripts', status: 'Filed', state: 'done' },
      { item: 'Request for evidence', status: 'Response date staged', state: 'staged' },
    ],
    note: 'sent as a phone photo at 11 pm',
  },
  leaks: {
    heading: 'The fee is flat. The documents are not.',
    items: [
      {
        heading: 'Documents by phone photo',
        body: 'Passports, birth certificates, tax transcripts and pay stubs arrive by email and phone photo, one or two at a time. Each has to be matched to the right client and the right case before anyone can use it.',
      },
      {
        heading: 'The checklist kept by hand',
        body: 'Every case type has its own list of required documents. Keeping each client’s list current means opening the case every time something arrives.',
      },
      {
        heading: 'The same “we still need” email',
        body: 'A case waits on the one or two documents that have not come in. The reminder gets written again, client by client, week after week.',
      },
      {
        heading: 'Notices with response dates',
        body: 'Receipt notices and requests for evidence arrive with dates that matter. Each one has to be read, dated and put on the calendar the day it comes in.',
      },
    ],
  },
  redline: {
    heading: 'What the case desk hands over, and what it keeps.',
    title: 'YOUR WEEK IN IMMIGRATION · AS AMENDED',
    clauses: [
      { del: 'Match every phone photo and PDF to the right client.', ins: 'Open the case and find it filed.' },
      { del: 'Keep each checklist current by hand.', ins: 'See what is in and what is missing, case by case.' },
      { del: 'Write the “we still need” email again.', ins: 'Approve the reminder the clerk drafted.' },
      { del: 'Read every notice for its response date.', ins: 'Confirm the date the clerk staged.' },
      { del: 'Answer “any update?” from memory.', ins: 'Approve the status note.' },
      { keep: 'Choose the strategy for the case.' },
      { keep: 'Prepare the client for the interview.' },
      { keep: 'Sign the filing.' },
    ],
  },
  clerks: {
    heading: 'Three clerks for a high-volume, flat-fee practice.',
    lead: 'None of them prepares forms, screens eligibility or touches a government system.',
    items: [
      {
        clerk: 'file',
        heading: 'Every document to the right case',
        arrives: 'Email attachments and phone photos from clients, petitioners and employers.',
        does: 'Matches each document to the client and the case, names it the way your office names files, files it and ticks it off the checklist for that case type. When a client asks for an update, it drafts a status note from what is in the case.',
        youApprove: 'Any document it cannot match with certainty, and every reminder and status note before it goes to a client.',
        runningAt: [
          { firm: 'vanhook-law', for: 'email and attachment filing' },
          { firm: 'campbell-huber', for: 'filing with an exception queue' },
        ],
        vignette: {
          source: 'From the client',
          subject: 'Marriage certificate (phone photo)',
          folderTab: 'Reyes · Family petition',
          fileName: 'Reyes_marriage_certificate.jpg',
          fileType: 'JPG',
          olderFile: 'Reyes_passport_bio_page.pdf',
          path: 'Civil documents / Marriage certificate',
        },
      },
      {
        clerk: 'intake',
        heading: 'Consultation to open case',
        arrives: 'The signed engagement and the intake form for a new case.',
        does: 'Opens the case, fills the client fields, attaches the checklist for the case type and stages the first letter listing what to send.',
        youApprove: 'The case as opened, and the first letter before it goes out.',
        runningAt: [{ firm: 'spencer-law', for: 'matter intake, in real estate' }],
        vignette: {
          sourceLabel: 'Intake form',
          fields: [
            { label: 'Client', value: 'L. Reyes' },
            { label: 'Case type', value: 'Family petition' },
            { label: 'Petitioner', value: 'Spouse' },
            { label: 'Preferred language', value: 'Spanish' },
            { label: 'Checklist', value: '14 documents' },
          ],
          resultChip: 'Checklist attached · first letter staged',
        },
      },
      {
        clerk: 'docket',
        heading: 'Notice dates staged',
        arrives: 'Receipt notices, requests for evidence and other notices as they are scanned or emailed in.',
        does: 'Files the notice to the case and stages the response date it gives on the case and the calendar.',
        youApprove: 'Every date. The clerk takes the date from the notice; it calculates nothing.',
        runningAt: [{ firm: 'vanhook-law', for: 'dates read from email' }],
        vignette: {
          noticeTitle: 'Request for evidence',
          noticeText: 'Response due: May 12, 2027. Evidence requested: proof of joint residence.',
          highlight: 'May 12, 2027',
          tile: { month: 'May', day: '12', time: 'Due', label: 'RFE response' },
          matter: 'Reyes · Family petition',
          place: false,
        },
      },
    ],
  },
  proof: {
    heading: 'No immigration firm runs this yet. The filing problem is the same.',
    firmSlugs: ['vanhook-law', 'campbell-huber'],
    intro:
      'Our four production firms are in litigation, real estate and estate planning. The filing problem is the same one: VanHook Law Office has email and attachments filed to the right Clio matter, and Campbell Huber, PLLC has invoices read, matched to a matter and filed, with an exception queue for anything that cannot be matched.',
    exhibits: [],
    quote: 'none',
  },
  calculator: {
    mode: 'capacity',
    staffRate: 258,
    heading: 'Count the hours a flat fee does not pay for.',
    lead: 'Put in your new cases a month and the minutes each one spends on matching documents, updating checklists, reminders and notices. On a flat fee, that time is the margin on every case.',
    rate: 377,
    rateFor: 'immigration',
    note: 'Default value of an hour of staff time: Clio average non-lawyer rate for immigration, October 2026.',
    example: {
      matters: 30,
      minutesPerMatter: 60,
      label: '30 new cases a month, an hour each of document matching, checklist updates, reminders and notice dates.',
    },
  },
  software: {
    heading: 'Alongside the case management system you run.',
    sentence:
      'If you run the case itself in DocketWise, INSZoom or a generalist system such as Clio, the clerk works alongside it and does not replace it. Where your system has an API we connect it, which for some means a request through the vendor; where it does not, the clerk works the screen behind the same approval gate.',
    slugs: ['docketwise', 'clio', 'mycase', 'smokeball', 'outlook', 'gmail'],
    alsoMentioned: ['INSZoom'],
  },
  control: {
    heading: 'Two clients with the same surname.',
    body: 'In a high-volume practice the costly mistake is a document in the wrong client’s case. The clerk matches on the sender, the case and the document itself, not on the name alone, and when a match is not certain it stops and asks a person instead of filing. It does not prepare forms, judge whether a document is sufficient, or send anything to a client or an agency without your approval.',
  },
  faq: [
    {
      question: 'We charge flat fees. Where is the gain?',
      objection: 'Objection: we charge flat fees, so there are no billable hours to find.',
      answer:
        'Right, and the clerk does not look for any. The gain is the hours your staff gets back on every case: documents matched and filed, checklists current, reminders drafted, notice dates staged. On a flat fee those hours are your margin, or room for more cases with the same team.',
    },
    {
      question: 'Does it prepare the forms?',
      objection: 'Objection: form preparation is where the real time goes, and you do not do it.',
      answer:
        'We do not, on purpose. Forms, eligibility and strategy are legal work and stay with you. The clerk handles the documents around them: collected, filed, checked against the list and ready when your team sits down to prepare the filing.',
    },
    {
      question: 'Does it check case status online?',
      objection: 'Objection: what we need is case status, not another inbox tool.',
      answer:
        'The clerk does not log in to government systems. It reads the notices that reach your office, files them and stages the dates they give. When a client asks for an update, it drafts a status note from what is in the case, and a person approves and sends it.',
    },
  ],
  closing: {
    h2: 'Thirty minutes. Two workflows mapped. A straight answer.',
    line: 'We ask how documents reach you, how each case type’s checklist is kept and where notices land, then tell you where a clerk would start. If it is not worth doing, we say that too.',
  },
};
