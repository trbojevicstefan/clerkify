/**
 * Objection phrasings for AskedAndAnswered (DESIGN-V2 6.9). A question is
 * rephrased only where its answer (verbatim from CONTENT.md section 13) still
 * reads as the response to it; every other item keeps its question as written.
 * Keys are FAQ bank ids (src/data/faq.ts).
 */
export const objections: Record<string, string> = {
  'where-data-lives': 'Our client data cannot leave the firm.',
  'is-it-padding': 'Time “found by AI” sounds like padding.',
  'gets-it-wrong': 'The clerk will get things wrong.',
};

/** Adds the objection phrasing (when there is one) to FAQ bank items. */
export function withObjections<T extends { id: string; q: string; a: string }>(
  items: readonly T[],
): (T & { objection?: string })[] {
  return items.map((item) => (objections[item.id] ? { ...item, objection: objections[item.id] } : { ...item }));
}
