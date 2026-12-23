import stories from './success-stories.json' with { type: 'json' };
import { hostedStoryVideo } from './success-story-host.mjs';
import { canonicalPageUrl, SITE_ORIGIN } from '../lib/seo-policy.mjs';

export const videoSitemapPath = 'video-sitemap.xml';
export const videoSitemapNamespace = 'http://www.google.com/schemas/sitemap-video/1.1';

// These cuts were first made public in the Success Stories media release.
const uploadDate = '2026-12-22T14:18:26Z';

/** @param {{slug: string, duration: string, name: string, description: string, playerId: string}} cut */
function videoMetadata({ slug, duration, name, description, playerId }) {
  return {
    playerId,
    name,
    description,
    thumbnailUrl: `${SITE_ORIGIN}/success-story-media/${slug}/poster.jpg`,
    contentUrl: hostedStoryVideo(slug),
    uploadDate,
    durationSeconds: duration.split(':').reduce((seconds, part) => seconds * 60 + Number(part), 0),
  };
}

export const successStoryVideos = stories.map((story) => {
  const videos = [videoMetadata({
    slug: story.slug,
    duration: story.duration,
    name: story.outcome.title,
    description: story.seo.description,
    playerId: 'story-video',
  })];
  if (story.alternate) {
    videos.push(videoMetadata({
      slug: `${story.slug}/${story.alternate.slug}`,
      duration: story.alternate.duration,
      name: 'Training an AI Agent for Real Estate Intake at Spencer Law',
      description: 'In this shorter cut, Spencer Law shows how it trains Elizabeth to distinguish buyers from sellers and draft real estate closing documents.',
      playerId: 'story-video-short',
    }));
  }
  return { story, url: canonicalPageUrl(`/success-stories/${story.slug}/`), videos };
});

/**
 * @param {typeof successStoryVideos[number]['videos'][number]} video
 * @param {string} pageUrl
 */
export function videoObject(video, pageUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${pageUrl}#${video.playerId}`,
    name: video.name,
    description: video.description,
    thumbnailUrl: [video.thumbnailUrl],
    uploadDate: video.uploadDate,
    duration: `PT${Math.floor(video.durationSeconds / 60)}M${video.durationSeconds % 60}S`,
    contentUrl: video.contentUrl,
  };
}
