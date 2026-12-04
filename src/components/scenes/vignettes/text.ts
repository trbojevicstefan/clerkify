/**
 * Small text helpers for the vignettes (build time only).
 */

export interface Segment {
  text: string;
  /** Index of the highlighted phrase, or -1 for plain text. */
  hl: number;
}

/**
 * Splits `text` around the given phrases (first occurrence of each, in order of
 * appearance) so they can be wrapped in a highlighter mark. Phrases that do not
 * occur in the text are ignored.
 */
export function highlightSegments(text: string, phrases: readonly string[]): Segment[] {
  const hits = phrases
    .map((p, i) => ({ i, p, at: p ? text.indexOf(p) : -1 }))
    .filter((h) => h.at >= 0)
    .sort((a, b) => a.at - b.at);
  const out: Segment[] = [];
  let pos = 0;
  for (const h of hits) {
    if (h.at < pos) continue; // overlapping phrase: skip
    if (h.at > pos) out.push({ text: text.slice(pos, h.at), hl: -1 });
    out.push({ text: h.p, hl: h.i });
    pos = h.at + h.p.length;
  }
  if (pos < text.length) out.push({ text: text.slice(pos), hl: -1 });
  return out;
}

/**
 * Splits a source template with {0}, {1} ... placeholders into plain text and
 * the indexes of the values to put in their place.
 */
export function templateSegments(template: string): (string | number)[] {
  return template.split(/(\{\d+\})/).filter(Boolean).map((part) => {
    const m = part.match(/^\{(\d+)\}$/);
    return m ? Number(m[1]) : part;
  });
}

/** "Medical records · 612 pages" → ["Medical records", "612 pages"] */
export function splitLabel(label: string): [string, string] {
  const at = label.indexOf(' · ');
  return at === -1 ? [label, ''] : [label.slice(0, at), label.slice(at + 3)];
}
