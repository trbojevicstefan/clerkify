/**
 * /insights/rss.xml: the articles as an RSS 2.0 feed (built by hand: no dependency).
 */
import { insights } from '../../data/insights';
import { site } from '../../data/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const items = insights
    .map(
      (i) => `    <item>
      <title>${esc(i.title)}</title>
      <link>${esc(new URL(i.href, site.url).href)}</link>
      <guid isPermaLink="true">${esc(new URL(i.href, site.url).href)}</guid>
      <pubDate>${new Date(`${i.date}T12:00:00Z`).toUTCString()}</pubDate>
      <category>${esc(i.topic)}</category>
      <description>${esc(i.description)}</description>
    </item>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Clerkify Insights</title>
    <link>${site.url}/insights/</link>
    <description>Practical notes on billable time, billing rules and AI for law firms.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
