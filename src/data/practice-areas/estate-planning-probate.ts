import type { PracticePage } from './types';

export const estatePlanningProbate: PracticePage = {
  slug: 'estate-planning-probate',
  name: 'Estate planning and probate',
  shortName: 'Estate planning and probate',
  feeModel: 'hourly',
  hook: 'Questionnaire in, matter and first drafts staged for review.',
  meta: {
    title: 'Estate Planning Intake and Probate Automation | Clerkify',
    description:
      'Use intake questionnaires to populate matters and stage drafts from firm templates, with support for probate dates and time capture during administration.',
  },
  hero: {
    eyebrow: 'For estate planning and probate firms',
    h1: { before: 'The family fills in the questionnaire once. ', highlight: 'You review the drafts.' },
    lead: 'The Intake Clerk reads the questionnaire, fills the matter and assembles first drafts from your own templates, so every name and asset is typed once. On administration matters, the clerks catch the court dates in your inbox and the small billable tasks that never reach a timesheet.',
    secondaryCta: { label: 'See what your inbox is hiding', targetId: 'calculator' },
  },
  heroFile: {
    tab: 'Estate planning',
    title: 'Hale family · intake to drafts',
    rows: [
      { item: 'Intake questionnaire', status: 'Read · matter filled', state: 'done' },
      { item: 'Revocable trust', status: 'First draft staged', state: 'approval' },
      { item: 'Pour-over wills', status: 'First drafts staged', state: 'approval' },
      { item: 'Powers of attorney', status: 'First drafts staged', state: 'approval' },
      { item: 'Deed to fund the trust', status: 'Waiting on title', state: 'waiting' },
    ],
    note: 'names typed once, spelled once',
  },
  leaks: {
    heading: 'Names, assets and beneficiaries, typed three times.',
    items: [
      {
        heading: 'The questionnaire, retyped',
        body: 'The family’s answers come back as a filled PDF or a scan. Someone types them into the matter, then again into each document.',
      },
      {
        heading: 'A flat fee that pays for typing',
        body: 'On a flat-fee plan, every hour of data entry comes out of your fee. A misspelled name typed three times has three chances to survive to the signing.',
      },
      {
        heading: 'Court notices in the mail',
        body: 'In administration, hearing notices, inventory and accounting dates and creditor claims arrive by mail and email. Each one has to be read and put on the matter and the calendar.',
      },
      {
        heading: 'Administration time left off the invoice',
        body: 'The call to the bank about the decedent’s account, the email to a beneficiary, the review of a brokerage statement. On an hourly administration, those small tasks are real work and the easiest to leave unrecorded.',
      },
    ],
  },
  redline: {
    heading: 'What leaves the drafting desk, and what never will.',
    title: 'YOUR WEEK IN ESTATE PLANNING AND PROBATE · AS AMENDED',
    clauses: [
      {
        del: 'Retype the intake questionnaire into the matter and the documents.',
        ins: 'Review the matter and the first drafts the clerk staged.',
      },
      { del: 'Enter the same names, assets and beneficiaries three times.', ins: 'Enter nothing twice.' },
      {
        del: 'Watch the mail for court notices and inventory dates.',
        ins: 'Confirm the dates the clerk put on the calendar.',
      },
      { del: 'Let the small administration tasks go unbilled.', ins: 'Approve the time the clerk found.' },
      { del: 'File every statement, deed and certificate by hand.', ins: 'Find it in the matter.' },
      { keep: 'Design the plan.' },
      { keep: 'Counsel the family.' },
      { keep: 'Supervise the signing.' },
    ],
  },
  clerks: {
    heading: 'Four clerks for plans and administrations.',
    lead: 'Each works only from your own templates, and none of them designs a plan or advises a family.',
    items: [
      {
        clerk: 'intake',
        heading: 'Questionnaire to matter and first drafts',
        arrives: 'The completed intake questionnaire, by email or upload.',
        does: 'Reads the client, family members, fiduciaries, assets and beneficiaries, fills the matter and assembles first drafts from your own templates.',
        youApprove: 'The matter and every draft. Nothing goes to the family until you have read it.',
        runningAt: [{ firm: 'vanhook-law', for: 'first drafts from the firm’s own estate documents' }],
        vignette: {
          sourceLabel: 'Intake questionnaire',
          fields: [
            { label: 'Clients', value: 'E. and R. Hale' },
            { label: 'Children', value: 'Three, all adults' },
            { label: 'Successor trustee', value: 'N. Hale' },
            { label: 'Assets', value: 'Home, brokerage, two IRAs' },
            { label: 'Plan', value: 'Revocable trust' },
          ],
          resultChip: 'First drafts · staged for review',
        },
      },
      {
        clerk: 'time',
        heading: 'Administration time, captured',
        arrives: 'Your sent email, calls on the calendar and documents worked on in administration matters.',
        does: 'Drafts an entry for each task with the matter, the tenths and a narrative tied to its source, and posts approved entries to Clio or Smokeball.',
        youApprove: 'Each entry. Flat-fee planning matters can be left out entirely.',
        runningAt: [{ firm: 'vanhook-law', for: 'time capture to Clio' }],
        vignette: {
          sentAt: 'Wed 11:05 am',
          emailLine: 'Called the bank about the decedent’s checking account; they need the letters before releasing the balance.',
          highlight: 'Called the bank about the decedent’s checking account',
          matter: 'Estate of W. Hale',
          narrative: 'Telephone conference with bank re release of decedent’s checking account.',
          tenths: '0.2',
        },
      },
      {
        clerk: 'docket',
        heading: 'Court dates staged',
        arrives: 'Court notices, orders and correspondence in your administration matters.',
        does: 'Reads the dates set for hearings, inventories and accountings and stages them on the matter and the calendar.',
        youApprove: 'Each date. The clerk reads dates from the documents; it does not calculate statutory deadlines.',
        runningAt: [{ firm: 'vanhook-law', for: 'hearing dates from email' }],
        vignette: {
          noticeTitle: 'Order setting hearing',
          noticeText: 'Hearing on the final accounting is set for March 3 at 10:00 am.',
          highlight: 'March 3 at 10:00 am',
          tile: { month: 'Mar', day: '3', time: '10:00 am', label: 'Final accounting' },
          matter: 'Estate of W. Hale',
          place: false,
        },
      },
      {
        clerk: 'file',
        heading: 'Statements, deeds and certificates filed',
        arrives: 'Bank and brokerage statements, deeds, death certificates and beneficiary forms.',
        does: 'Files each one to the right matter under your naming and queues anything unclear.',
        youApprove: 'A document it cannot tie to an estate or a plan. It waits for a person.',
        runningAt: [{ firm: 'vanhook-law', for: 'email and attachment filing' }],
        vignette: {
          source: 'From the brokerage',
          subject: 'Quarterly statement',
          folderTab: 'Estate of W. Hale',
          fileName: 'Brokerage_statement_Q3.pdf',
          olderFile: 'Death_certificate_certified.pdf',
          path: 'Assets / Brokerage',
        },
      },
    ],
  },
  proof: {
    heading: 'Running at a firm that does estate planning on Clio.',
    firmSlugs: ['vanhook-law'],
    intro:
      'VanHook Law Office practices real estate, estate planning, litigation and business law in Indiana and Kentucky, on Clio. Its clerks file email and attachments to the right Clio matter, produce first drafts from the firm’s own estate documents and capture time to Clio. Before anything was built, discovery found time already earned and never billed.',
    exhibits: ['vanhookFinding'],
    quote: 'none',
  },
  feeNote: {
    heading: 'If your plans are flat fee',
    body: 'Then the Time Clerk stays on the administration side, and on planning matters the gain is hours returned: the questionnaire typed once, the first drafts assembled, the signing file ready. The calculator below counts hourly administration work.',
  },
  calculator: {
    mode: 'hourly',
    heading: 'What your administration matters are not billing.',
    lead: 'For hourly probate and trust administration. The default rate is Clio’s average for wills and estates; put in your own.',
    rate: 391,
    rateFor: 'wills and estates',
    note: 'Default rate: Clio average lawyer rate for wills and estates, October 2026.',
  },
  software: {
    heading: 'Built into Clio at VanHook Law Office.',
    sentence:
      'At VanHook Law Office the clerk works in Clio and Outlook. If you draft in a separate document assembly system, tell us on the call and we will say plainly whether the clerk connects to it or fills the matter it reads from.',
    slugs: ['clio', 'smokeball', 'lawmatics', 'mycase', 'outlook', 'microsoft-365'],
    alsoMentioned: [],
  },
  control: {
    heading: 'A wrong name or an old clause in a signed document.',
    body: 'Drafts come only from your own templates and the matter’s own data, never from language the clerk found somewhere else. Every draft waits for an attorney to read it, and nothing goes to the family until you send it. The clerk does not choose provisions, suggest a plan or decide what a client needs.',
  },
  faq: [
    {
      question: 'Does it draft wills and trusts?',
      objection: 'Objection: I am not letting software write a will.',
      answer:
        'It writes nothing you have not written before. It fills your own templates with the names, fiduciaries and assets from the questionnaire, the way your paralegal assembles a first draft today. The plan, the provisions and every word that is signed stay yours, and every draft waits for you to read it.',
    },
    {
      question: 'Our plans are flat fee. What is there to capture?',
      objection: 'Objection: our plans are flat fee, there is nothing to bill.',
      answer:
        'On planning matters, nothing; there the clerk takes the retyping off your staff. On hourly administration matters it finds the calls, emails and reviews that never reached a timesheet. At VanHook Law Office, discovery found $2,500 of time already earned and never billed.',
    },
    {
      question: 'Will it track probate deadlines?',
      objection: 'Objection: probate deadlines come from the statute and the court, not from a computer.',
      answer:
        'Agreed, and the clerk does not compute them. It reads the dates in notices, orders and letters as they arrive and stages them on the matter and the calendar for a person to confirm. Deadlines that run from the statute or the local rules stay with your own docketing.',
    },
    {
      question: 'Can it read our questionnaire as it is?',
      objection: 'Objection: our questionnaire is a PDF the client fills in and scans back.',
      answer:
        'A filled PDF, a web form or a scan: the clerk reads the answers into the matter fields and marks anything it cannot read for a person instead of guessing. You keep the questionnaire your clients already know.',
    },
  ],
  closing: {
    h2: 'Thirty minutes. Two workflows mapped. A straight answer.',
    line: 'We ask how a plan moves from questionnaire to signing and how an administration moves from opening to closing, then tell you where a clerk would start. If it is not worth doing, we say that too.',
  },
};
