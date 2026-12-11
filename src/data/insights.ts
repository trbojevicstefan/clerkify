/**
 * Insights: short practical articles for law firm owners and the people who run
 * their billing. One Markdown file per article in src/content/insights/, with
 * frontmatter (title, description, date, topic, minutes). Rules for the writing are
 * the site's own (docs/CONTENT.md): exact vocabulary, no statistic that is not
 * cleared for use, every outside fact with its source, no prices, no legal advice.
 */
import { existsSync } from 'node:fs';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

export type Topic = 'Billable time' | 'Billing rules' | 'AI and ethics' | 'How it works' | 'Practice';

export interface InsightMeta {
  title: string;
  description: string;
  /** Search and sharing overrides. The editorial title and lead stay separate. */
  seoTitle?: string;
  seoDescription?: string;
  /** ISO date, e.g. 2026-12-10 */
  date: string;
  topic: Topic;
  /** Reading time in minutes. */
  minutes: number;
}

export interface Insight extends InsightMeta {
  slug: string;
  href: string;
  /** Cover picture, path without extension (…-800.webp and ….webp exist). */
  cover?: string;
  Content: AstroComponentFactory;
}

interface MdModule {
  frontmatter: InsightMeta;
  Content: AstroComponentFactory;
}

const files = import.meta.glob<MdModule>('../content/insights/*.md', { eager: true });

export const insights: Insight[] = Object.entries(files)
  .map(([file, mod]) => {
    const slug = file.split('/').pop()!.replace(/\.md$/, '');
    const cover = existsSync(`public/images/insights/${slug}.webp`) ? `/images/insights/${slug}` : undefined;
    return { ...mod.frontmatter, slug, href: `/insights/${slug}/`, cover, Content: mod.Content };
  })
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));

export const topics: Topic[] = ['Billable time', 'Billing rules', 'AI and ethics', 'How it works', 'Practice'];

export const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
