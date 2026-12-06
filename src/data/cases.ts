/**
 * The four case pages (/results/<slug>/): their order (site-map order, as in
 * the footer) and helpers for the cover sheet and the previous / next links.
 * Firm facts live in firms.ts; this file only orders and relates them.
 */
import { firms, type Firm, type FirmId } from './firms';
import { clerks, type Clerk } from './clerks';
import { softwareBySlug, type Software } from './software';

export type CaseId = Exclude<FirmId, 'zimmer-rens'>;

/** Site-map order (site.ts sitemapOrder): Campbell Huber, Spencer Law, Dimmich Litigation, VanHook Law Office. */
export const caseOrder: CaseId[] = ['campbell-huber', 'spencer-law', 'dimmich-litigation', 'vanhook-law'];

export function caseFirm(id: CaseId): Firm {
  return firms[id];
}

/** Previous and next case, wrapping around. */
export function caseNeighbors(id: CaseId): { prev: Firm; next: Firm } {
  const i = caseOrder.indexOf(id);
  const n = caseOrder.length;
  return { prev: firms[caseOrder[(i - 1 + n) % n]!], next: firms[caseOrder[(i + 1) % n]!] };
}

/** The clerks running at a firm (CONTENT.md section 6, "Running at"). */
export function clerksAt(id: CaseId): Clerk[] {
  return clerks.filter((c) => c.runningAt.includes(id));
}

/** The firm's stack as software items (names and logos from the manifest). */
export function stackOf(id: CaseId): Software[] {
  return softwareBySlug(firms[id].stack);
}
