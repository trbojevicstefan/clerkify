/**
 * Site-wide constants: identity, contact, booking, and the complete link
 * structure for the header and footer. Every route in the site map is
 * reachable from here, so page builders never touch the header or footer.
 */

import successStories from './success-stories.json';
import { SITE_ORIGIN } from '../lib/seo-policy.mjs';

export const site = {
  name: 'Clerkify',
  url: SITE_ORIGIN,
  tagline: 'AI agents for law firms',
  description:
    'Clerkify builds custom AI agents for law firms. They work in tools like Smokeball, Clio and Outlook to find missed billable work and prepare time entries for attorney approval.',
  /** The line we draw, repeated in the footer of every page. */
  statement:
    'We build AI for the business of a law practice. We do not build AI for the legal work.',
  bookingUrl: 'https://tidycal.com/n8n-lab/discovery-call',
  bookingLabel: 'Book a 30-minute call',
  email: 'team@n8nlab.io',
  parent: { name: 'n8n Lab', url: 'https://n8nlab.io' },
  ogImage: '/og.png',
  ogImageAlt:
    'Clerkify. You already did the work. We make sure it gets billed.',
  locale: 'en_US',
} as const;

/** Reassurance lines for under a primary button (CONTENT.md section 9). */
export const reassurance = {
  call: '30 minutes. No slide deck. A straight answer on whether this is worth doing.',
  control:
    'Attorney approval on every entry. Fixed price per phase. Your data stays on infrastructure you control.',
} as const;

/** Standard lines (CONTENT.md section 14). */
export const standardLines = {
  footerStatement: 'Clerkify is the legal practice of n8n Lab.',
  disclaimerLegal:
    'Clerkify is not a law firm and does not provide legal advice. Nothing on this site creates an attorney-client relationship.',
  disclaimerTrademarks:
    'Smokeball, Clio and other product names and logos are trademarks of their respective owners. Clerkify is an independent builder and is not affiliated with or endorsed by them.',
  illustration:
    'Illustration, invented names.',
  calculatorHonesty:
    'This is arithmetic on your inputs, not a promise. The real figure comes from a dry run on your own mailbox, the way we ran it at Campbell Huber.',
} as const;

export type FeeGroup = 'hourly' | 'flat' | 'contingency';
export type CalculatorMode = 'hourly' | 'capacity';

export interface PracticeArea {
  slug: string;
  name: string;
  /** One-line hook used on cards, in the header panel and in the footer. */
  hook: string;
  /** How the practice bills, in plain words (CONTENT.md section 12). */
  feeModel: string;
  /** Group on the /practice-areas/ index. */
  feeGroup: FeeGroup;
  /** Default calculator mode for this practice. */
  calculator: CalculatorMode;
  /**
   * Default rate for the calculator: Clio average lawyer rate, October 2026
   * (CONTENT.md section 16). Pass it as <Calculator rate={...}> in hourly mode
   * or <Calculator hourValue={...}> in capacity mode.
   */
  rate: number;
  /** Set only when the rate is not practice-specific: pass it as the calculator's `sourceNote`. */
  rateNote?: string;
  href: string;
}

const pa = (
  slug: string,
  name: string,
  hook: string,
  feeModel: string,
  feeGroup: FeeGroup,
  calculator: CalculatorMode,
  rate: number,
  rateNote?: string,
): PracticeArea => ({ slug, name, hook, feeModel, feeGroup, calculator, rate, rateNote, href: `/practice-areas/${slug}/` });

/** The 12 practice areas, in the order of CONTENT.md section 12. */
export const practiceAreas: PracticeArea[] = [
  pa('real-estate-law', 'Real estate law', 'Contract in, matter open, key dates out.', 'Flat fee per closing', 'flat', 'capacity', 399),
  pa('personal-injury', 'Personal injury', 'Records chased, summarized and filed while you work the case.', 'Contingency', 'contingency', 'capacity', 324),
  pa('medical-malpractice', 'Medical malpractice', 'The firm where a two-day test found 26.5 unbilled hours.', 'Hourly (defense) or contingency (plaintiff)', 'hourly', 'hourly', 266),
  pa('family-law', 'Family law', 'The 9 pm client email, logged before you forget it.', 'Hourly against a retainer', 'hourly', 'hourly', 357),
  pa('estate-planning-probate', 'Estate planning and probate', 'Questionnaire in, matter and first drafts staged for review.', 'Flat fee for plans, hourly for administration', 'hourly', 'hourly', 391),
  pa('immigration', 'Immigration', 'Client documents into the right case, checklist kept current.', 'Flat fee per case type', 'flat', 'capacity', 377),
  pa('criminal-defense', 'Criminal defense', 'Every court date on the calendar the day the notice arrives.', 'Flat fee', 'flat', 'capacity', 219),
  pa('employment-law', 'Employment law', 'Time records a fee petition can stand on.', 'Hourly (defense), contingency or hybrid (plaintiff)', 'hourly', 'hourly', 388),
  pa('business-law', 'Business and corporate law', 'The ten small emails a day that never reach an invoice.', 'Hourly, some flat fee', 'hourly', 'hourly', 400),
  pa('insurance-defense', 'Insurance defense', 'Coded, guideline-ready entries written as the work happens.', 'Hourly under carrier billing guidelines', 'hourly', 'hourly', 225),
  pa('civil-litigation', 'Civil litigation', 'Sent mail turned into time entries, matter by matter.', 'Hourly', 'hourly', 'hourly', 368),
  pa(
    'privacy-data-protection',
    'Privacy and data protection law',
    'For the firm that will read our security page before our homepage.',
    'Hourly and fixed-fee advisory',
    'hourly',
    'hourly',
    362,
    'Default rate: Clio national average lawyer rate, October 2026 (Clio publishes no figure for this practice). Default billed-and-collected share: Clio 2026 benchmarks, 90% of billable work invoiced and 92% of invoices collected.',
  ),
];

export const feeGroups: { id: FeeGroup; label: string }[] = [
  { id: 'hourly', label: 'Hourly' },
  { id: 'flat', label: 'Flat fee' },
  { id: 'contingency', label: 'Contingency' },
];

export function practiceArea(slug: string): PracticeArea {
  const found = practiceAreas.find((p) => p.slug === slug);
  if (!found) throw new Error(`Unknown practice area: ${slug}`);
  return found;
}

/** Every route in the site map (PLAN.md). Use these instead of hard-coding paths. */
export const routes = {
  home: '/',
  billableTime: '/billable-time-capture/',
  whatWeAutomate: '/what-we-automate/',
  howItWorks: '/how-it-works/',
  demo: '/see-how-it-works/',
  insights: '/insights/',
  security: '/security/',
  integrations: '/integrations/',
  smokeball: '/integrations/smokeball/',
  clio: '/integrations/clio/',
  mycase: '/integrations/mycase/',
  practicepanther: '/integrations/practicepanther/',
  filevine: '/integrations/filevine/',
  actionstep: '/integrations/actionstep/',
  results: '/results/',
  successStories: '/success-stories/',
  caseCampbellHuber: '/results/campbell-huber/',
  caseSpencerLaw: '/results/spencer-law/',
  caseDimmichLitigation: '/results/dimmich-litigation/',
  caseVanHookLaw: '/results/vanhook-law/',
  practiceAreas: '/practice-areas/',
  calculator: '/calculator/',
  about: '/about/',
  book: '/book/',
  privacy: '/privacy/',
  terms: '/terms/',
} as const;

interface NavLink {
  label: string;
  href: string;
}

interface NavGroup {
  id: string;
  label: string;
  links: [NavLink, ...NavLink[]];
}

const navGroups = {
  agents: {
    id: 'agents',
    label: 'AI Agents',
    links: [
      { label: 'All AI Automations', href: routes.whatWeAutomate },
      { label: 'Billable Time Capture', href: routes.billableTime },
      { label: 'How It Works', href: routes.howItWorks },
      { label: 'Security & AI Infrastructure', href: routes.security },
    ],
  },
  practiceAreas: {
    id: 'practice-areas',
    label: 'Practice Areas',
    links: [
      { label: 'All Practice Areas', href: routes.practiceAreas },
      { label: 'Real Estate Law', href: practiceArea('real-estate-law').href },
      { label: 'Personal Injury', href: practiceArea('personal-injury').href },
      { label: 'Insurance Defense', href: practiceArea('insurance-defense').href },
      { label: 'Business & Corporate Law', href: practiceArea('business-law').href },
    ],
  },
  integrations: {
    id: 'integrations',
    label: 'Integrations',
    links: [
      { label: 'All Integrations', href: routes.integrations },
      { label: 'Clio Manage', href: routes.clio },
      { label: 'Smokeball', href: routes.smokeball },
      { label: 'MyCase Demo', href: routes.mycase },
    ],
  },
  resources: {
    id: 'resources',
    label: 'Resources',
    links: [
      { label: 'Insights', href: routes.insights },
      { label: 'Client Results', href: routes.results },
      { label: 'Success Stories', href: routes.successStories },
      { label: 'Billable Time Calculator', href: routes.calculator },
      { label: 'See the Demo', href: routes.demo },
    ],
  },
} satisfies Record<string, NavGroup>;

/** The same order is used in the desktop navigation and mobile sheet. */
export const mainNav: (NavLink | NavGroup)[] = [
  navGroups.agents,
  navGroups.practiceAreas,
  navGroups.integrations,
  navGroups.resources,
];

export interface FooterLink {
  label: string;
  href: string;
  /** Rendered as an indented sub-item under the link before it. */
  sub?: boolean;
  external?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

/** Footer columns: Offer, Practice areas, Company, Legal (DESIGN.md section 5). */
export const footerColumns: FooterColumn[] = [
  {
    title: 'Offer',
    links: [
      { label: 'Billable time capture', href: routes.billableTime },
      { label: 'What we automate', href: routes.whatWeAutomate },
      { label: 'How it works', href: routes.howItWorks },
      { label: 'See it work (demo)', href: routes.demo },
      { label: 'Security', href: routes.security },
      { label: 'Calculator', href: routes.calculator },
      { label: 'Integrations', href: routes.integrations },
      { label: 'Smokeball', href: routes.smokeball, sub: true },
      { label: 'Clio', href: routes.clio, sub: true },
    ],
  },
  {
    title: 'Practice areas',
    links: [
      ...practiceAreas.map((p) => ({ label: p.name, href: p.href })),
      { label: 'All practice areas', href: routes.practiceAreas },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Results', href: routes.results },
      { label: 'Campbell Huber', href: routes.caseCampbellHuber, sub: true },
      { label: 'Spencer Law', href: routes.caseSpencerLaw, sub: true },
      { label: 'Dimmich Litigation', href: routes.caseDimmichLitigation, sub: true },
      { label: 'VanHook Law Office', href: routes.caseVanHookLaw, sub: true },
      { label: 'Success Stories', href: routes.successStories },
      { label: 'Insights', href: routes.insights },
      { label: 'About', href: routes.about },
      { label: 'Book a call', href: routes.book },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: routes.privacy },
      { label: 'Terms', href: routes.terms },
    ],
  },
];

/**
 * Bates numbers: every page carries a page identity in the footer
 * ("CLERKIFY-000001"), numbered in site-map order. Base.astro looks the
 * number up from the path; pass <Base bates={n}> only to override.
 */
export const sitemapOrder: string[] = [
  routes.home,
  routes.billableTime,
  routes.whatWeAutomate,
  routes.howItWorks,
  routes.security,
  routes.integrations,
  routes.smokeball,
  routes.clio,
  routes.results,
  routes.caseCampbellHuber,
  routes.caseSpencerLaw,
  routes.caseDimmichLitigation,
  routes.caseVanHookLaw,
  routes.practiceAreas,
  ...practiceAreas.map((p) => p.href),
  routes.calculator,
  routes.about,
  routes.book,
  routes.privacy,
  routes.terms,
  routes.demo,
  routes.insights,
  routes.mycase,
  routes.practicepanther,
  routes.filevine,
  routes.actionstep,
  routes.successStories,
  ...successStories.map(({ slug }) => `${routes.successStories}${slug}/`),
];

export function batesFor(pathname: string): number | undefined {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const i = sitemapOrder.indexOf(path);
  return i === -1 ? undefined : i + 1;
}
