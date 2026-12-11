import type { PracticePage } from './types';

export const personalInjury: PracticePage = {
  slug: 'personal-injury',
  name: 'Personal injury',
  shortName: 'Personal injury',
  feeModel: 'contingency',
  hook: 'Records chased, summarized and filed while you work the case.',
  meta: {
    title: 'Records Workflows for Personal Injury Firms | Clerkify',
    description:
      'Track provider requests, file records and bills to the right case, and prepare medical record summaries for review at a contingency practice.',
  },
  hero: {
    eyebrow: 'For personal injury firms',
    h1: { before: 'Cases stall on paper. ', highlight: 'The clerk chases it.' },
    lead: 'The Records Clerk logs every request to every provider, drafts the follow-ups for your approval and files what comes back to the case. Your case managers start from a summary instead of page one of six hundred, and the file is ready for the demand sooner.',
    secondaryCta: { label: 'See what your week would give back', targetId: 'calculator' },
  },
  heroFile: {
    tab: 'Personal injury',
    title: 'Request log · Alvarez v. Dunmore Freight',
    rows: [
      { item: 'Emergency department records', status: 'Received · filed', state: 'done' },
      { item: 'Orthopedic clinic records', status: 'Follow-up drafted', state: 'approval' },
      { item: 'Physical therapy bills', status: 'Logged to the case', state: 'done' },
      { item: 'Imaging center records', status: 'Late · second follow-up', state: 'waiting' },
      { item: 'Summary and timeline', status: 'Drafted for review', state: 'approval' },
    ],
    note: 'every request, every follow-up, one log',
  },
  leaks: {
    heading: 'You are paid when the case resolves. It waits on records.',
    items: [
      {
        heading: 'The provider who has not sent the records',
        body: 'Every provider gets a request, then a follow-up, then a call, and the log lives in a spreadsheet or in one case manager’s head. When that case manager is out, nobody knows which requests are late.',
      },
      {
        heading: 'Six hundred pages to find a dozen dates',
        body: 'Records arrive by fax, portal download and email, hundreds of pages at a time. Someone has to read all of it to build the chronology and the treatment timeline before you can look at what the case is worth.',
      },
      {
        heading: 'Bills that trickle in',
        body: 'Medical bills and lien letters arrive one at a time, months apart. The running total of medical expenses is only current if each one is logged the day it comes in.',
      },
      {
        heading: 'The call that starts “Any update?”',
        body: 'Clients call when they have not heard anything, and the answer is somewhere in the file. Finding it takes longer than the call.',
      },
    ],
  },
  redline: {
    heading: 'Five jobs leave the case manager’s desk. The case stays with you.',
    title: 'YOUR WEEK IN PERSONAL INJURY · AS AMENDED',
    clauses: [
      {
        del: 'Call the provider about the records. Again.',
        ins: 'Read the request log: what was asked, what came back, what is late.',
      },
      {
        del: 'Page through 600 pages to build the chronology.',
        ins: 'Review the summary and timeline the clerk drafted.',
      },
      {
        del: 'Rename and file every fax, upload and email attachment.',
        ins: 'Find it already filed to the case.',
      },
      { del: 'Log each medical bill as it trickles in.', ins: 'Check the bills the clerk logged to the matter.' },
      {
        del: 'Remember which files nobody has touched in sixty days.',
        ins: 'Open the stalled-file list on Monday.',
      },
      { keep: 'Value the case.' },
      { keep: 'Negotiate with the adjuster.' },
      { keep: 'Try it if they will not pay.' },
    ],
  },
  clerks: {
    heading: 'Four clerks between sign-up and the demand.',
    lead: 'None of them values a case, writes a demand or talks to an adjuster.',
    items: [
      {
        clerk: 'records',
        heading: 'Requests logged, chased and summarized',
        arrives: 'Records and bills from each provider, by fax, portal download or email, against the requests on the case.',
        does: 'Logs every request and what came back, drafts the follow-up when a provider is late, files the records to the case and drafts a summary and treatment timeline from them.',
        youApprove: 'Each follow-up before it goes to a provider, and the summary before anyone relies on it.',
        runningAt: [{ firm: 'dimmich-litigation', for: 'medical record summaries' }],
        vignette: {
          stackNote: 'In the case',
          stackLabel: 'Records and bills · 612 pages',
          resultLabel: 'Summary · 2 pages · for review',
          bars: ['Treatment timeline', 'Providers', 'Bills logged'],
        },
      },
      {
        clerk: 'file',
        heading: 'Every fax and upload filed to the case',
        arrives: 'Faxes, client uploads, insurer letters and attachments, all day long.',
        does: 'Works out which case each one belongs to, names it the way your office names files and files it. Medical bills and lien letters are logged to the case as they arrive.',
        youApprove: 'A page it cannot match to a client. It waits in a short queue for a case manager.',
        runningAt: [{ firm: 'vanhook-law', for: 'email and attachment filing' }],
        vignette: {
          source: 'Fax inbox',
          subject: 'Records, orthopedic clinic',
          folderTab: 'Alvarez v. Dunmore Freight',
          fileName: 'Fax_orthopedic_clinic.pdf',
          olderFile: 'Letter_of_representation.pdf',
          path: 'Medical records / Orthopedic clinic',
        },
      },
      {
        clerk: 'intake',
        heading: 'Sign-up to open case',
        arrives: 'The signed intake: client, incident, insurers and the providers seen so far.',
        does: 'Opens the case, fills the fields and stages the letters of representation and the first records requests from your own templates.',
        youApprove: 'Each letter and request before it is sent.',
        runningAt: [{ firm: 'spencer-law', for: 'matter intake, in real estate' }],
        vignette: {
          sourceLabel: 'Signed intake form',
          fields: [
            { label: 'Client', value: 'R. Alvarez' },
            { label: 'Incident', value: 'Oct 3, 2026 · rear-end collision' },
            { label: 'Insurer', value: 'Adverse carrier, claim 44-1187' },
            { label: 'Providers', value: 'ER, orthopedic clinic, PT' },
            { label: 'Referred by', value: 'Former client' },
          ],
          resultChip: 'Letters of representation · staged for approval',
        },
      },
      {
        clerk: 'docket',
        heading: 'Stalled files and the dates you set',
        arrives: 'Activity on every open case, and the dates your attorneys entered on each matter.',
        does: 'Lists the files with no activity in sixty days every Monday, drafts a status update for each of those clients, and reminds on the dates already on the matter, including the limitation date your attorney entered.',
        youApprove: 'Every status update before a person sends it. The clerk does not calculate a limitation date; it reminds on the one you set.',
        runningAt: [{ firm: 'dimmich-litigation', for: 'deadline reminders' }],
        vignette: {
          noticeTitle: 'Stalled files · Monday',
          noticeText: 'Alvarez v. Dunmore Freight: no activity in 61 days. Last entry: request to the imaging center.',
          highlight: 'no activity in 61 days',
          tile: { month: 'Dec', day: '7', time: 'Mon', label: 'Status update to client' },
          matter: 'Alvarez v. Dunmore Freight',
          place: false,
          chip: 'Draft for approval',
          doneLabel: 'Approved',
        },
      },
    ],
  },
  proof: {
    heading: 'The same records, from the other side of the case.',
    firmSlugs: ['dimmich-litigation'],
    intro:
      'Dimmich Litigation is a railroad defense and FELA firm in Indianapolis, not a plaintiff’s firm. Its clerk produces medical record summaries from records already stored in Smokeball, replacing a paid outside summary service that cost several hundred dollars a month. They are the same records you request.',
    exhibits: [],
    quote: 'dimmich',
  },
  calculator: {
    mode: 'capacity',
    staffRate: 162,
    heading: 'Your fee is contingent. Your staff’s hours are not.',
    lead: 'Put in your new cases a month and the minutes each one spends on requests, follow-ups, filing and bill logging. The result is time handed back to your team, not money billed.',
    rate: 324,
    rateFor: 'personal injury',
    note: 'Default value of an hour of staff time: Clio average non-lawyer rate for personal injury, October 2026.',
    example: {
      matters: 15,
      minutesPerMatter: 180,
      label: '15 new cases a month, three hours each of records requests, follow-ups, filing and bill logging over the life of the case.',
    },
  },
  software: {
    heading: 'Your case management system stays.',
    sentence:
      'Plaintiff firms run CasePeer, Filevine, Neos, Litify, SmartAdvocate or a generalist system, some with Lawmatics for intake. Where the system has an API we connect it, which for some of these means applying through the vendor; where it does not, the clerk works the screen the way your case manager does.',
    slugs: ['casepeer', 'filevine', 'neos', 'litify', 'smartadvocate', 'lawmatics', 'smokeball', 'clio'],
    alsoMentioned: [],
  },
  control: {
    heading: 'The file nobody touched for sixty days.',
    body: 'The fear in a contingency practice is a case that quietly stops moving and a client who feels ignored. Every Monday the clerk lists the files with no activity and drafts a status update for each client from what is in the file, and a person reads it and sends it. The clerk never writes to a client, a provider or an adjuster on its own.',
  },
  faq: [
    {
      question: 'We work on contingency. Is this for us?',
      objection: 'Objection: we work on contingency, there is no time to bill.',
      answer:
        'It is, with a different first clerk. The gain is hours returned: requests, follow-ups, filing and summaries that stop landing on case managers. Time records still matter in a few places, such as a client who changes counsel or a fee a court must approve, and the clerk can keep them from the same record of work.',
    },
    {
      question: 'Does the clerk write the demand?',
      objection: 'Objection: software should not be writing my demand letters.',
      answer:
        'It does not. The demand, the valuation and the negotiation are legal work and stay with you. The clerk gets the file ready: records in, bills logged, a summary and treatment timeline drafted for your review. What goes into the demand is yours.',
    },
    {
      question: 'Who sends the records requests and follow-ups?',
      objection: 'Objection: nothing goes to a provider without someone in my office checking it.',
      answer:
        'Nothing does. The clerk drafts each request and follow-up from your templates and the request log, and a person approves it before it is sent. Providers keep dealing with your office, as they do now. What changes is that the log of what was asked, what came back and what is late is always current.',
    },
    {
      question: 'Can we rely on the summaries?',
      objection: 'Objection: a summary I cannot trust is worse than no summary.',
      answer:
        'Treat it as a draft, the way you treat a paralegal’s. It is built only from records already in the case and waits in the case for review. At Dimmich Litigation, summaries made this way replaced a paid outside summary service. The clerk offers no medical opinion and no view of what the records are worth.',
    },
  ],
  closing: {
    h2: 'Thirty minutes. Two workflows mapped. A straight answer.',
    line: 'We ask how a case moves from sign-up to the settlement statement, where the records work piles up and who chases it, then tell you where a clerk would start. If it is not worth doing, we say that too.',
  },
};
