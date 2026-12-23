import { successStoryVideos, videoSitemapNamespace } from '../data/success-story-videos.mjs';

const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const urls = successStoryVideos.map(({ url, videos }) => `  <url>
    <loc>${escapeXml(url)}</loc>
${videos.map((video) => `    <video:video>
      <video:thumbnail_loc>${escapeXml(video.thumbnailUrl)}</video:thumbnail_loc>
      <video:title>${escapeXml(video.name)}</video:title>
      <video:description>${escapeXml(video.description)}</video:description>
      <video:content_loc>${escapeXml(video.contentUrl)}</video:content_loc>
      <video:duration>${video.durationSeconds}</video:duration>
      <video:publication_date>${video.uploadDate}</video:publication_date>
    </video:video>`).join('\n')}
  </url>`).join('\n');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="${videoSitemapNamespace}">
${urls}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
