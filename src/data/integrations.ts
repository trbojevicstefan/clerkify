/**
 * "How the clerk connects": practice management systems in the logo manifest,
 * with an honest connection status (used on /integrations/).
 *
 * Source: docs/research/industry-facts.md section 4.1 (internal). A status of
 * "api" is given ONLY where that file rates the product's API HIGH confidence;
 * every other product says "ask" ("Tell us what you run; we confirm on the
 * call"). "screen" is for systems with no API that the clerk already works
 * through the screen in production (CONTENT.md section 4: VanHook Law Office's
 * county land record portals). `access` repeats the vendor's own access
 * condition (gated by plan or by request) so no reader takes "API" to mean
 * "already approved for your firm".
 *
 * Product names: the manifest `name` via software.ts, except Clio, where the
 * product the clerk connects to is Clio Manage (research file, HIGH).
 */
import { software } from './software';

export type ConnectStatus = 'api' | 'screen' | 'ask';

export interface ConnectRow {
  slug: string;
  product: string;
  /** Who the vendor builds it for (research file, "For whom"). */
  forWhom: string;
  status: ConnectStatus;
  /** Access condition or production note, one short line. */
  access?: string;
  /** In production with one of our client firms. */
  production?: boolean;
}

export const statusLabels: Record<ConnectStatus, string> = {
  api: 'Connects through its public API',
  screen: 'Worked through the screen, behind the same approval gate',
  ask: 'Tell us what you run; we confirm on the call',
};

const name = (slug: string) => software[slug]?.name ?? slug;

export const connectRows: ConnectRow[] = [
  {
    slug: 'smokeball',
    product: name('smokeball'),
    forWhom: 'Solo, small and growing firms',
    status: 'api',
    access: 'In production at three of our client firms. Smokeball grants API access through the firm’s account manager.',
    production: true,
  },
  {
    slug: 'clio',
    product: 'Clio Manage',
    forWhom: 'Small and mid-size firms',
    status: 'api',
    access: 'In production at one of our client firms. Clio publishes its API openly; the firm authorizes the connection.',
    production: true,
  },
  {
    slug: 'mycase',
    product: name('mycase'),
    forWhom: 'Small and mid-size firms',
    status: 'api',
    access: 'API on MyCase’s Advanced tier; credentials on request.',
  },
  {
    slug: 'practicepanther',
    product: name('practicepanther'),
    forWhom: 'Solo to large firms',
    status: 'api',
    access: 'Access on request from PracticePanther.',
  },
  {
    slug: 'actionstep',
    product: name('actionstep'),
    forWhom: 'Mid-size firms',
    status: 'api',
    access: 'Access subject to Actionstep’s eligibility review. New commercial integration applications are currently paused.',
  },
  {
    slug: 'lawmatics',
    product: name('lawmatics'),
    forWhom: 'Intake, marketing, time and billing (a legal CRM)',
    status: 'api',
    access: 'Lawmatics support enables the developer settings.',
  },
  {
    slug: 'docketwise',
    product: name('docketwise'),
    forWhom: 'Immigration firms',
    status: 'api',
    access: 'Access through the firm’s DocketWise customer success manager.',
  },
  {
    slug: 'casepeer',
    product: name('casepeer'),
    forWhom: 'Personal injury firms',
    status: 'api',
    access: 'On the Advanced plan: a read-only data sync API and a limited partner API.',
  },
  {
    slug: 'timesolv',
    product: name('timesolv'),
    forWhom: 'Time and billing',
    status: 'api',
    access: 'Developer account from TimeSolv.',
  },
  { slug: 'filevine', product: name('filevine'), forWhom: 'Solo to large firms, many practice areas', status: 'api', access: 'API Gateway access and service account permissions must be confirmed.' },
  { slug: 'leap', product: name('leap'), forWhom: 'Small firms', status: 'ask' },
  { slug: 'cosmolex', product: name('cosmolex'), forWhom: 'Solo to mid-size firms, with trust and business accounting', status: 'ask' },
  { slug: 'rocket-matter', product: name('rocket-matter'), forWhom: 'Firms of all sizes', status: 'ask' },
  { slug: 'caret-legal', product: name('caret-legal'), forWhom: 'Smaller and larger firms', status: 'ask' },
  { slug: 'litify', product: name('litify'), forWhom: 'High-volume personal injury, insurance defense, immigration', status: 'ask' },
  { slug: 'neos', product: name('neos'), forWhom: 'Personal injury firms', status: 'ask' },
  { slug: 'tabs3', product: name('tabs3'), forWhom: 'Billing and accounting', status: 'ask' },
  { slug: 'centerbase', product: name('centerbase'), forWhom: 'Mid-size firms, insurance defense billing', status: 'ask' },
  { slug: 'bill4time', product: name('bill4time'), forWhom: 'Time and billing', status: 'ask' },
  { slug: 'smartadvocate', product: name('smartadvocate'), forWhom: 'Personal injury, workers’ comp, mass torts', status: 'ask' },
];

/** Systems with no API that the clerk works through the screen today. */
export const screenRows: ConnectRow[] = [
  {
    slug: 'county-portals',
    product: 'County land record portals',
    forWhom: 'Title and land record searches for a real estate practice',
    status: 'screen',
    access: 'At VanHook Law Office: searches run the way the attorney runs them, results filed to the matter for review.',
  },
];

/** The table on /integrations/: one group per status, API first. */
export const connectGroups: { status: ConnectStatus; rows: ConnectRow[] }[] = [
  { status: 'api', rows: connectRows.filter((r) => r.status === 'api') },
  { status: 'ask', rows: connectRows.filter((r) => r.status === 'ask') },
  { status: 'screen', rows: screenRows },
];
