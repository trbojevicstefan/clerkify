export const successStoryReleaseUrl =
  'https://github.com/trbojevicstefan/clerkify/releases/download/success-stories-media-v1/';

/** @param {string} slug */
export function hostedStoryVideo(slug) {
  return new URL(`${slug.replaceAll('/', '-')}.mp4`, successStoryReleaseUrl).href;
}
