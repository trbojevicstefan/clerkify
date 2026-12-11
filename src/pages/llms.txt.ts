/**
 * /llms.txt: a plain-text summary of the site for language models and the tools
 * that read on their behalf (the llms.txt convention): who we are, what we build,
 * the facts that may be quoted with their source, and where each page is.
 * Everything here is already public on the site.
 */
import { site, routes, practiceAreas, standardLines } from '../data/site';
import { clerks } from '../data/clerks';
import { productionFirms } from '../data/firms';
import { insights } from '../data/insights';

const url = (path: string) => `${site.url}${path}`;

export function GET() {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.statement} ${standardLines.footerStatement}`,
    '',
    '## What Clerkify is',
    '',
    '- Clerkify builds custom AI agents, called clerks, for law firms in the United States. They support workflow automation in software a firm already uses, including Smokeball, Clio and Microsoft 365.',
    '- Each clerk does one administrative job. A person at the firm approves every write: nothing reaches a matter, a client or an invoice until someone approves it.',
    '- The clerk runs on infrastructure the firm controls (its own server, a VPS or its cloud tenant). Matter data is not used to train a model.',
    '- Clerkify does not give legal advice, draft briefs, predict outcomes or send anything to a client or a court on its own.',
    '- Commercial model: a fixed price per phase, agreed before the build starts. No per-seat license and no monthly retainer. Prices are given on a call, not published.',
    '',
    '## The six clerks',
    '',
    ...clerks.map((c) => `- ${c.name}: ${c.job}`),
    '',
    '## Results that may be quoted (the firms’ own numbers)',
    '',
    '- Campbell Huber, PLLC (malpractice defense litigation, Texas): a two-day dry run on real sent email read 329 messages, found 135 that were billable work, proposed 94 time entries, flagged 29 for an attorney, and surfaced 26.5 hours of billable time nobody had recorded.',
    '- Campbell Huber, PLLC: more than 2,000 entries put into Smokeball by the clerk that nobody typed. Typed by hand, that is 20 to 30 hours a month.',
    '- VanHook Law Office: $2,500 of time already earned and never billed, found in discovery before anything was built.',
    `- Four law firms run Clerkify builds in production: ${productionFirms.map((f) => f.name).join(', ')}.`,
    '',
    '## Pages',
    '',
    `- [Billable time capture](${url(routes.billableTime)}): how the Time Clerk finds unbilled work in sent mail, calendar and documents.`,
    `- [AI automations for law firms](${url(routes.whatWeAutomate)}): the six clerks in full.`,
    `- [See how it works](${url(routes.demo)}): an interactive desktop demo with invented data.`,
    `- [How an engagement works](${url(routes.howItWorks)}): call, blueprint, build, handover.`,
    `- [AI infrastructure and attorney approval](${url(routes.security)}): the approval gate, allow-lists, where data lives, what we do not claim.`,
    `- [Integrations](${url(routes.integrations)}): the software the clerk works in, and how each connects.`,
    `- [MyCase AI agent demo](${url(routes.mycase)}): an illustrative time-entry workflow with fictional data, and the MyCase Open API prerequisites.`,
    `- [Results](${url(routes.results)}): the four firms and the exhibits.`,
    `- [Calculator](${url(routes.calculator)}): arithmetic on your own inputs.`,
    `- [Book a 30-minute call](${url(routes.book)})`,
    '',
    '## Practice areas',
    '',
    ...practiceAreas.map((p) => `- [${p.name}](${url(p.href)}): ${p.hook}`),
    '',
    '## Insights (articles)',
    '',
    ...insights.map((i) => `- [${i.title}](${url(i.href)}): ${i.description}`),
    '',
    '## Notes for anyone quoting this site',
    '',
    `- ${standardLines.disclaimerLegal}`,
    `- ${standardLines.disclaimerTrademarks}`,
    '- Outside figures on the site (average hourly rates, share of the day recorded as billable) come from Clio’s Legal Trends reports and are named where they are used.',
    `- Contact: ${site.email}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
