import type { PracticePage } from './types';

export const realEstateLaw: PracticePage = {
  slug: 'real-estate-law',
  name: 'Real estate law',
  shortName: 'Real estate',
  feeModel: 'flat',
  hook: 'Contract in, matter open, key dates out.',
  meta: {
    title: 'AI clerks for real estate closing practices | Clerkify',
    description:
      'Clerkify reads the contract from the realtor’s email, opens the matter, stages the key dates letter and keeps every closing date for you to confirm.',
  },
  hero: {
    eyebrow: 'For real estate firms',
    h1: { before: 'The contract arrives once. ', highlight: 'Nobody retypes it.' },
    lead: 'The Intake Clerk reads the contract in the realtor’s email, opens the matter and stages the key dates letter for your approval. When the closing moves, the clerk stages the new date on the matter and the calendar for you to confirm.',
    secondaryCta: { label: 'See what your week would give back', targetId: 'calculator' },
  },
  heroFile: {
    tab: 'Real estate',
    title: 'Closing file · 1428 W. Elm St., Unit 3',
    rows: [
      { item: 'Contract from the realtor', status: 'Read · matter opened', state: 'done' },
      { item: 'Attorney review ends', status: 'Dec 14 · staged', state: 'staged' },
      { item: 'Financing contingency', status: 'Jan 8 · staged', state: 'staged' },
      { item: 'Title commitment', status: 'Filed', state: 'done' },
      { item: 'Payoff letter', status: 'Outstanding', state: 'waiting' },
      { item: 'Key dates letter', status: 'For your approval', state: 'approval' },
    ],
    note: 'typed once, from the contract',
  },
  leaks: {
    heading: 'The same contract, typed into the matter, the letter and the calendar.',
    items: [
      {
        heading: 'Every file starts with typing',
        body: 'Buyer, seller, property address, PIN, earnest money, both agents, the lender and the title company go into the matter, then the key dates letter, then the calendar. A typo made once travels into all three.',
      },
      {
        heading: 'A chain of dates that moves together',
        body: 'Attorney review, inspection, condo review, the financing contingency and closing all hang off the contract. When the closing date moves, someone has to find every date that moved with it, on the matter and on the calendar.',
      },
      {
        heading: 'Chasing what is still outstanding',
        body: 'The title commitment, the survey, the payoff letter, the association documents, clear to close. Knowing what each file is still waiting for means opening each file.',
      },
      {
        heading: 'One status email, four recipients',
        body: 'The client, both agents and the other attorney all ask where things stand. Each answer is written by hand from whatever is in the file that day.',
      },
    ],
  },
  redline: {
    heading: 'Five jobs come off the closing desk. Three never do.',
    title: 'YOUR WEEK IN REAL ESTATE · AS AMENDED',
    clauses: [
      {
        del: 'Retype the contract into the matter, the key dates letter and the calendar.',
        ins: 'Check the matter the clerk opened from the contract.',
      },
      { del: 'Rework every date when the closing moves.', ins: 'Confirm the new dates the clerk staged.' },
      {
        del: 'Chase the title company and the lender for what is missing.',
        ins: 'Read the list of what is still outstanding on each file.',
      },
      { del: 'Run the county search one parcel at a time.', ins: 'Review the results filed to the matter.' },
      {
        del: 'Send the same status email to the client, both agents and the other attorney.',
        ins: 'Approve the update the clerk drafted.',
      },
      { keep: 'Review title and negotiate the fixes.' },
      { keep: 'Advise the client on the contract and its contingencies.' },
      { keep: 'Close.' },
    ],
  },
  clerks: {
    heading: 'Four clerks, one closing file.',
    lead: 'Each does one job your office does by hand today, and Spencer Law started with intake.',
    items: [
      {
        clerk: 'intake',
        heading: 'Contract to open matter',
        arrives: 'The realtor’s email with the signed contract attached.',
        does: 'Reads the parties, property address, PIN, agents, attorney contacts, acceptance and closing dates, earnest money and title company. Opens the matter, fills the fields and generates the key dates letter from your own template.',
        youApprove: 'The matter as filled, and the key dates letter before it goes to anyone.',
        runningAt: [{ firm: 'spencer-law', for: 'contract intake' }],
        vignette: {
          sourceLabel: 'Purchase contract',
          sourceText: 'This agreement is made between {0} (Buyer) and {1} (Seller) for the property at {2}. Closing shall occur on {3}. Buyer shall deposit earnest money of {4}.',
          fields: [
            { label: 'Buyer', value: 'J. and A. Brennan' },
            { label: 'Seller', value: 'P. Grady' },
            { label: 'Property', value: '1428 W. Elm St., Unit 3' },
            { label: 'Closing date', value: '01/15/2027', source: 'January 15, 2027' },
            { label: 'Earnest money', value: '$10,000.00', source: '$10,000' },
          ],
          resultChip: 'Key dates letter · staged for approval',
        },
      },
      {
        clerk: 'docket',
        heading: 'The date chain, kept current',
        arrives: 'The contract, then every amendment, extension and email that moves a date.',
        does: 'Keeps attorney review, condo review, the financing contingency and closing as explicit dates on the matter and the calendar. When a document changes one, it stages the new date and lists the other dates on the file beside it.',
        youApprove: 'Each date. The clerk reads dates from the documents; what a change means under the contract is your call.',
        runningAt: [{ firm: 'spencer-law', for: 'closing dates on the matter and calendar' }],
        vignette: {
          noticeTitle: 'Amendment to contract',
          noticeText: 'The closing date is changed to January 22, 2027. All other terms remain the same.',
          highlight: 'January 22, 2027',
          tile: { month: 'Jan', day: '22', time: 'Closing', label: 'Moved from Jan 15' },
          matter: 'Brennan purchase · 1428 W. Elm St.',
          place: false,
        },
      },
      {
        clerk: 'file',
        heading: 'Title, survey and payoff, filed',
        arrives: 'The title commitment, survey, payoff letters and association documents, from the lender, the title company and the other side.',
        does: 'Files each document to the matter under your naming and keeps a running list of what each file is still waiting for.',
        youApprove: 'A document it cannot tie to a file. It waits in a short queue instead of being guessed.',
        runningAt: [{ firm: 'vanhook-law', for: 'email and attachment filing' }],
        vignette: {
          source: 'From the title company',
          subject: 'Title commitment, 1428 W. Elm St., Unit 3',
          folderTab: 'Brennan · 1428 W. Elm St.',
          fileName: 'Title_commitment_Brennan.pdf',
          olderFile: 'Purchase_contract_signed.pdf',
          path: 'Title / 2026-12-04',
        },
      },
      {
        clerk: 'records',
        heading: 'County searches on portals with no API',
        arrives: 'A parcel to search on a county land record portal.',
        does: 'Runs the search on the portal screen the way your paralegal does, taught from a recording of how your office runs it, and files the results to the matter.',
        youApprove: 'The results. Reading title and curing what is wrong stays with you.',
        runningAt: [{ firm: 'vanhook-law', for: 'county title searches' }],
        vignette: {
          stackNote: 'On the county portal',
          stackLabel: 'County land records · parcel search',
          resultLabel: 'Search results · filed for review',
          bars: ['Owner of record', 'Recorded documents', 'Open items'],
        },
      },
    ],
  },
  proof: {
    heading: 'Built at a closing practice, for closings.',
    firmSlugs: ['spencer-law', 'vanhook-law'],
    intro:
      'Spencer Law is exactly this practice: a solo residential closing practice in the Chicago area, seller and buyer side, 42 years of closings, on Smokeball. Its clerk reads the realtor’s email, opens the matter, holds the key dates letter for approval and keeps attorney review, condo review, financing contingency and closing on the calendar. VanHook Law Office, in Indiana and Kentucky, runs county title searches through portals that have no API.',
    exhibits: [],
    quote: 'spencer',
  },
  calculator: {
    mode: 'capacity',
    staffRate: 211,
    heading: 'Count files per paralegal, not hours billed.',
    lead: 'On a flat fee per closing, the gain is the typing and chasing that no longer lands on your staff. Put in your own closings a month and the minutes each one takes.',
    rate: 399,
    rateFor: 'real estate',
    note: 'Default value of an hour of staff time: Clio average non-lawyer rate for real estate, October 2026.',
    example: {
      matters: 25,
      minutesPerMatter: 90,
      label: '25 closings a month, 90 minutes each of contract entry, date changes, document chasing and status email.',
    },
  },
  software: {
    heading: 'Spencer Law runs it on Smokeball and Microsoft 365.',
    sentence:
      'The clerk lives in the practice management system and the mailbox you already have: at Spencer Law that is Smokeball, Outlook, SharePoint and OneDrive. County portals with no API are worked on the screen, the way your paralegal works them, under the same approval rules.',
    slugs: ['smokeball', 'clio', 'microsoft-365', 'outlook', 'sharepoint', 'onedrive'],
    alsoMentioned: [],
  },
  control: {
    heading: 'A missed contingency date is the one that matters.',
    body: 'Every date on the file lives on the matter and the calendar as an explicit date, not inside a letter or in someone’s memory. When a document changes a date, the clerk flags it and stages the new one, and the old date stands until you confirm. The clerk does not read the contract for you, decide whether a contingency was met or send a notice to the other side.',
  },
  faq: [
    {
      question: 'We charge a flat fee per closing. What is there to gain?',
      objection: 'Objection: we charge a flat fee per closing, there is no time to bill.',
      answer:
        'There is nothing to bill, and the clerk does not look for billable hours. The gain is files per paralegal: the contract read once, the matter opened and filled, the key dates letter staged, every date kept current. The fee per closing does not change; how many files one paralegal can carry does.',
    },
    {
      question: 'What happens when the closing date moves?',
      objection: 'Objection: our closing dates move every week. A clerk will get them wrong.',
      answer:
        'When an amendment or an email changes a date, the clerk reads the new date from that document, stages it on the matter and the calendar, and lists the other dates on the file beside it for you to check. It does not work out what the change means under the contract. Until you confirm, the old date stays.',
    },
    {
      question: 'Can it run county searches on a portal with no API?',
      objection: 'Objection: our county’s land record portal has no API.',
      answer:
        'Many do not. The Records Clerk works the portal screen the way your paralegal does, taught from a recording of how your office runs the search, and files the results to the matter for review. VanHook Law Office runs county title searches this way in Indiana and Kentucky. The clerk searches and files; the title review is yours.',
    },
    {
      question: 'Does the key dates letter go out on its own?',
      objection: 'Objection: nothing goes to the agents or the other attorney without me seeing it.',
      answer:
        'It does not. The letter is generated from your own template with the contract data and waits for your approval, like everything that leaves the firm. At Spencer Law the key dates email is held for the attorney before it goes to anyone.',
    },
  ],
  closing: {
    h2: 'Thirty minutes. Two workflows mapped. A straight answer.',
    line: 'We ask how a file moves from the realtor’s email to the post-closing package, then tell you where a clerk would start and whether it is worth doing. If it is not, we say that too.',
  },
};
