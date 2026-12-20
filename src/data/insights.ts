/**
 * Insights: short practical articles for law firm owners and the people who run
 * their billing. One Markdown file per article in src/content/insights/, with
 * frontmatter (title, description, date, topic, minutes). Rules for the writing are
 * the site's own (docs/CONTENT.md): exact vocabulary, no statistic that is not
 * cleared for use, every outside fact with its source, no prices, no legal advice.
 */
import { existsSync } from 'node:fs';
import type { MarkdownHeading } from 'astro';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

import { insightRevisions } from './insight-revisions.mjs';
import { isEditorialDate } from '../lib/editorial-date.mjs';

import { insightAuthors, type InsightAuthorId } from './insight-authors';

export const insightsRssPath = '/insights/rss.xml';
export const insightCoverDimensions = { width: 1600, height: 900 };

export type Topic = 'Billable time' | 'Billing rules' | 'AI and ethics' | 'How it works' | 'Practice';

export interface InsightMeta {
  title: string;
  description: string;
  /** Search and sharing overrides. The editorial title and lead stay separate. */
  seoTitle?: string;
  seoDescription?: string;
  /** Set only for a verified individual byline. */
  author?: InsightAuthorId;
  /** ISO date, e.g. 2026-12-10 */
  date: string;
  topic: Topic;
  /** Reading time in minutes. */
  minutes: number;
}

export interface Insight extends InsightMeta {
  slug: string;
  dateModified?: string;
  href: string;
  /** Cover picture, path without extension (…-800.webp and ….webp exist). */
  cover?: string;
  Content: AstroComponentFactory;
  headings: MarkdownHeading[];
}

interface MdModule {
  frontmatter: InsightMeta;
  Content: AstroComponentFactory;
  getHeadings(): MarkdownHeading[];
}

const files = import.meta.glob<MdModule>('../content/insights/*.md', { eager: true });

export const insights: Insight[] = Object.entries(files)
  .map(([file, mod]) => {
    const slug = file.split('/').pop()!.replace(/\.md$/, '');
    const cover = existsSync(`public/images/insights/${slug}.webp`) ? `/images/insights/${slug}` : undefined;
    const { date, author } = mod.frontmatter;
    if (author !== undefined && !Object.hasOwn(insightAuthors, author)) {
      throw new Error(`Unknown Insight author for ${slug}: ${author}`);
    }
    const dateModified = insightRevisions[slug];
    if (!isEditorialDate(date)) throw new Error(`Invalid publication date for Insight ${slug}: ${date}`);
    if (dateModified !== undefined && (!isEditorialDate(dateModified) || dateModified <= date
      || dateModified > new Date().toISOString().slice(0, 10))) {
      throw new Error(`Invalid revision date for Insight ${slug}: ${dateModified}`);
    }
    return { ...mod.frontmatter, slug, href: `/insights/${slug}/`, cover, dateModified, Content: mod.Content, headings: mod.getHeadings() };
  })
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));

for (const slug of Object.keys(insightRevisions)) {
  if (!insights.some((post) => post.slug === slug)) throw new Error(`Revision references unknown Insight: ${slug}`);
}

export const topics: Topic[] = ['Billable time', 'Billing rules', 'AI and ethics', 'How it works', 'Practice'];

export const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
