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
import { integrationWorkflows } from '../data/integration-workflows';

const url = (path: string) => new URL(path, site.url).href;
const link = (label: string, path: string) => `[${label}](${url(path)})`;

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
    `- Each clerk does one administrative job. A person at the firm approves writes. See ${link('how approval works', routes.security)}.`,
    `- The clerk runs on infrastructure the firm controls. See ${link('the hosting and model data policy', routes.security)}.`,
    '- Clerkify does not give legal advice, draft briefs, predict outcomes or send anything to a client or a court on its own.',
    `- Commercial model: a fixed price per phase, agreed before the build starts. See ${link('how an engagement works', routes.howItWorks)}.`,
    '',
    '## The six clerks',
    '',
    ...clerks.map((c) => `- ${c.name}: ${c.job}`),
    '',
    '## Results that may be quoted (the firms’ own numbers)',
    '',
    `- Campbell Huber, PLLC, Texas: a two-day sent-email dry run surfaced 26.5 hours of previously unrecorded billable time. See ${link('the dry-run exhibit', routes.caseCampbellHuber)}.`,
    `- Campbell Huber later reported more than 2,000 entries recorded in Smokeball in production, separately from the dry run. See ${link('the production exhibit', routes.caseCampbellHuber)}.`,
    `- At VanHook Law Office, discovery identified $2,500 of earned, unbilled time before the build. See ${link('the VanHook discovery exhibit', routes.caseVanHookLaw)}.`,
    `- Published production case studies: ${link('see the client results', routes.results)} (${productionFirms.map((f) => f.name).join(', ')}).`,
    '',
    '## Pages',
    '',
    `- [Billable time capture](${url(routes.billableTime)}): how the Time Clerk finds unbilled work in sent mail, calendar and documents.`,
    `- [AI automations for law firms](${url(routes.whatWeAutomate)}): the six clerks in full.`,
    `- [See how it works](${url(routes.demo)}): an interactive desktop demo with invented data.`,
    `- [How an engagement works](${url(routes.howItWorks)}): call, blueprint, build, handover.`,
    `- [AI infrastructure and attorney approval](${url(routes.security)}): the approval gate, allow-lists, where data lives, what we do not claim.`,
    `- [Integrations](${url(routes.integrations)}): the software the clerk works in, and how each connects.`,
    `- ${link('Smokeball', routes.smokeball)}: time capture, intake and approved writes in documented client workflows.`,
    `- ${link('Clio Manage', routes.clio)}: approved document filing and time entry in a documented client workflow.`,
    `- [MyCase AI agent demo](${url(routes.mycase)}): an illustrative time-entry workflow with fictional data, and the MyCase Open API prerequisites.`,
    ...integrationWorkflows.map(({ product, path, job }) =>
      `- ${link(product, path)}: illustrative ${job.toLowerCase()} example using fictional data. Vendor access and firm permissions require confirmation.`),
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
    `- ${link('Insights RSS feed', '/insights/rss.xml')}: publication feed with canonical article permalinks.`,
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
