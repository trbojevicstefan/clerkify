/**
 * The 12 practice-area landers, in the order of CONTENT.md section 12.
 * Card-level data (name, hook, fee group, rate, href) also lives in site.ts
 * `practiceAreas`; the check at the bottom keeps the two in step.
 */
import { practiceAreas } from '../site';
import { faqs } from '../faq';
import type { FaqEntry, PracticePage, PracticeSlug, SectionId } from './types';
import { realEstateLaw } from './real-estate-law';
import { personalInjury } from './personal-injury';
import { medicalMalpractice } from './medical-malpractice';
import { familyLaw } from './family-law';
import { estatePlanningProbate } from './estate-planning-probate';
import { immigration } from './immigration';
import { criminalDefense } from './criminal-defense';
import { employmentLaw } from './employment-law';
import { businessLaw } from './business-law';
import { insuranceDefense } from './insurance-defense';
import { civilLitigation } from './civil-litigation';
import { privacyDataProtection } from './privacy-data-protection';

export type * from './types';

export const practicePages: PracticePage[] = [
  realEstateLaw,
  personalInjury,
  medicalMalpractice,
  familyLaw,
  estatePlanningProbate,
  immigration,
  criminalDefense,
  employmentLaw,
  businessLaw,
  insuranceDefense,
  civilLitigation,
  privacyDataProtection,
];

export function practicePage(slug: string): PracticePage {
  const found = practicePages.find((p) => p.slug === slug);
  if (!found) throw new Error(`Unknown practice page: ${slug}`);
  return found;
}

/** Section order when a page sets no `sectionOrder`. `one-day` renders only when `dayInMail` is set. */
export const defaultSectionOrder: SectionId[] = [
  'where-the-week-goes',
  'your-week',
  'one-day',
  'clerks',
  'proof',
  'calculator',
  'software',
  'control',
  'questions',
];

export function sectionOrder(page: PracticePage): SectionId[] {
  return page.sectionOrder ?? defaultSectionOrder;
}

/** Section eyebrows: the same on every page, so the H2s carry the practice-specific words. */
export const sectionEyebrows: Record<SectionId, string> = {
  'where-the-week-goes': 'Where the week goes',
  'one-day': 'One day of sent mail',
  'your-week': 'Your week, as amended',
  clerks: 'What the clerks do here',
  proof: 'In production',
  calculator: 'Your numbers',
  software: 'Your software',
  control: 'Control',
  questions: 'Questions',
};

/** Ends the clerks section lead on every page (render after `clerks.lead`). */
export const clerksLeadTail = 'Each clerk is built to order. Where one of our client firms already runs it, we say so.';

/** The bank's cost answer, appended last to every practice FAQ (verbatim from CONTENT.md section 13). */
const costBank = faqs(['cost'])[0]!;
export const costFaq: FaqEntry = {
  question: costBank.q,
  objection: 'Objection: you have not said what any of this costs.',
  answer: costBank.a,
};

/** Practice FAQ plus the cost item, in display order. */
export function faqItems(page: PracticePage): FaqEntry[] {
  return [...page.faq, costFaq];
}

/** Calculator card title (the only question allowed in a heading). */
export function calculatorTitle(page: PracticePage): string {
  return page.calculator.mode === 'capacity' ? 'What would your week give back?' : 'What is your inbox hiding?';
}

/** H2 of the FAQ section (DESIGN-V2 section 6.9). */
export const faqHeading = 'Asked and answered.';

/** RedlineWeek margin comment bracketing clauses 6 to 8 (PRACTICE-NOTES.md). */
export const redlineComment = 'No changes proposed. This is the practice of law. It stays with you.';

/** Closes every `authority` block (CONTENT.md section 16). */
export const recordsDisclaimer =
  'This describes how we build. It is not legal or ethics advice. Check the rules and opinions in your jurisdiction.';

/**
 * The full source line for <Calculator sourceNote>. The page's own `note` names the rate;
 * hourly mode adds the collected-share source, capacity mode says the other inputs are examples.
 */
export function calculatorSourceNote(page: PracticePage): string {
  return page.calculator.mode === 'hourly'
    ? `${page.calculator.note} Default billed-and-collected share: Clio 2026 benchmarks, 90% of billable work invoiced and 92% of invoices collected.`
    : `${page.calculator.note} Matters and minutes are example values.`;
}

// Keep this file and site.ts in step: a mismatch fails the build instead of shipping two hooks.
for (const area of practiceAreas) {
  const page = practicePages.find((p) => p.slug === (area.slug as PracticeSlug));
  const problems: string[] = [];
  if (!page) problems.push('missing page');
  else {
    if (page.name !== area.name) problems.push('name');
    if (page.feeModel !== area.feeGroup) problems.push('fee model');
    if (page.hook !== area.hook) problems.push('hook');
    if (page.calculator.rate !== area.rate) problems.push('rate');
    if (page.calculator.mode !== area.calculator) problems.push('calculator mode');
  }
  if (problems.length) throw new Error(`practice-areas/${area.slug} differs from site.ts: ${problems.join(', ')}`);
}
