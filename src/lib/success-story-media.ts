import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { hostedStoryVideo } from '../data/success-story-host.mjs';

const folder = 'success-story-media';
const publicFolder = join(process.cwd(), 'public', folder);

export function getStoryMedia(slug: string) {
  function url(file: string) {
    return existsSync(join(publicFolder, slug, file)) ? `/${folder}/${slug}/${file}` : undefined;
  }

  return {
    video: url('video.mp4') ?? hostedStoryVideo(slug),
    poster: url('poster.jpg'),
    captions: url('captions.vtt'),
  };
}

interface Chapter {
  title: string;
  label: string;
  seconds: number;
}

interface Cue {
  seconds: number;
  text: string;
}

function secondsFromTimestamp(timestamp: string) {
  return timestamp.split(':').reduce((seconds, part) => seconds * 60 + Number(part), 0);
}

export function formatStoryTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
}

export function getStoryTranscript(slug: string) {
  const chaptersPath = join(publicFolder, slug, 'chapters.txt');
  const captionsPath = join(publicFolder, slug, 'captions.vtt');

  const chapters: Chapter[] = existsSync(chaptersPath)
    ? readFileSync(chaptersPath, 'utf8').split(/\r?\n/).flatMap((line) => {
        const [, label, title] = line.trim().match(/^(\d{2}:\d{2})\s+(.+)$/) ?? [];
        return label && title ? [{ label, title, seconds: secondsFromTimestamp(label) }] : [];
      })
    : [];

  const cues: Cue[] = existsSync(captionsPath)
    ? readFileSync(captionsPath, 'utf8').split(/\r?\n[ \t]*\r?\n/).flatMap((block) => {
        const lines = block.trim().split(/\r?\n/);
        const timing = lines.findIndex((line) => /^\d+(?::\d{2}){1,2}\.\d{3}\s+-->/.test(line));
        if (timing === -1) return [];
        const timestamp = lines[timing]?.split(/\s+/)[0];
        const text = lines.slice(timing + 1).join(' ').trim();
        return text && timestamp ? [{ seconds: secondsFromTimestamp(timestamp), text }] : [];
      })
    : [];

  const sections = chapters.length
    ? chapters
    : [{ title: 'Full conversation', label: '00:00', seconds: 0 }];
  const transcript = sections.map((chapter, index) => ({
    ...chapter,
    cues: cues.filter(({ seconds }) =>
      seconds >= chapter.seconds && seconds < (sections[index + 1]?.seconds ?? Infinity)),
  })).filter(({ cues: chapterCues }) => chapterCues.length);

  return { chapters, transcript };
}
