/**
 * FAQ bank, verbatim from CONTENT.md section 13 (typographic quotes and
 * apostrophes only). Pass a list of ids to <Faq ids={[...]} />.
 */

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export const faqBank: FaqItem[] = [
  {
    id: 'switch-systems',
    q: 'Do we have to switch practice management systems?',
    a: 'No. The clerk is built into what you run today. Smokeball and Clio are in production with our client firms. For other systems, if it has an API we connect it properly. If it does not, the clerk works the screen the way your paralegal does, behind the same approval gate.',
  },
  {
    id: 'where-data-lives',
    q: 'Where does our client data live?',
    a: 'On infrastructure your firm controls: your server, your VPS or your cloud tenant. Matter data is retrieved for the task at hand and is not used to train a model. Every read, proposal and approval is logged.',
  },
  {
    id: 'without-review',
    q: 'Can the clerk file something or email a client without review?',
    a: 'No. Nothing is written to a matter, sent outside the firm or turned into a time entry until a person approves it. Your firm can relax that later for specific internal workflows. Client-facing communication always waits for an attorney.',
  },
  {
    id: 'is-it-padding',
    q: 'Is time “found by AI” really billable? Is this padding?',
    a: 'The clerk does not create time. It finds work that was done and left a record (a sent email, a document, a calendar event), drafts the entry with the source attached, and waits. You decide whether it is billable, edit the narrative, or drop it. Nothing is rounded up and nothing posts on its own.',
  },
  {
    id: 'cost',
    q: 'What does it cost?',
    a: 'Fixed price per phase, agreed before the build starts. Phase one is the single workflow that pays for itself fastest. No hourly billing, no per-seat license and no monthly retainer to us. Hosting and AI usage are paid directly to the providers, at cost. You get the figure for your firm after the first call.',
  },
  {
    id: 'how-long',
    q: 'How long until something is running?',
    a: 'Two to four weeks per phase, on your real data. Your team does not learn a new tool. The clerk lives where they already work.',
  },
  {
    id: 'other-systems',
    q: 'We use something other than Smokeball or Clio.',
    a: 'Tell us what you run. We work with the common practice management systems and with Microsoft 365 and Google Workspace. On the call we will tell you plainly whether your system can be connected through its API or has to be worked through the screen.',
  },
  {
    id: 'flat-fee-contingency',
    q: 'We bill flat fee or contingency. Is this for us?',
    a: 'Yes, with a different first clerk. There is no unbilled hour to recover, so the gain is hours returned: intake, data entry, filing and records work that stops landing on attorneys and paralegals. Where time records still matter, such as fee petitions, the Time Clerk keeps them.',
  },
  {
    id: 'tried-chatgpt',
    q: 'We tried ChatGPT or Claude and it was useless.',
    a: 'A chat window knows nothing about your matters. The clerk uses the same kind of model, connected to your practice management system, your mailbox and your own templates, with memory across matters and an approval step before anything is written.',
  },
  {
    id: 'who-is-behind',
    q: 'Who is behind Clerkify?',
    a: 'Clerkify is the legal practice of n8n Lab, a team that builds automation and AI systems for firms. Four law firms run our builds in production. You work directly with the people who build your clerk.',
  },
  {
    id: 'gets-it-wrong',
    q: 'What if the clerk gets something wrong?',
    a: 'It will sometimes, which is why nothing posts without approval. When the clerk is unsure it says so: in the two-day dry run at Campbell Huber, 29 of 94 proposed entries were flagged for an attorney to look at. Every action is logged and can be traced to its source.',
  },
  {
    id: 'replace-paralegal',
    q: 'Do you replace our paralegal?',
    // The soft closing sentence in CONTENT.md is dropped on purpose (unverifiable claim).
    a: 'No. The clerk takes the typing, matching and filing so your paralegal can do the work that needs a person.',
  },
];

export function faqs(ids: readonly string[]): FaqItem[] {
  return ids.map((id) => {
    const found = faqBank.find((f) => f.id === id);
    if (!found) throw new Error(`Unknown FAQ id: ${id}`);
    return found;
  });
}

/** The seven on the home page (CONTENT.md section 10). */
export const homeFaqIds = [
  'switch-systems',
  'where-data-lives',
  'without-review',
  'is-it-padding',
  'cost',
  'how-long',
  'other-systems',
] as const;
