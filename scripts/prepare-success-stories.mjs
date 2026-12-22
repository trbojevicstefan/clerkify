import { execFileSync } from 'node:child_process';
import { constants, copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import stories from '../src/data/success-stories.json' with { type: 'json' };
import { successStoryReleaseUrl } from '../src/data/success-story-host.mjs';

const input = process.argv[2];
if (!input) {
  console.error('Usage: npm run prepare:success-stories -- "/path/to/Final" or --release');
  process.exit(1);
}

const target = fileURLToPath(new URL('../public/success-story-media/', import.meta.url));
const cuts = stories.flatMap((story) => [
  story,
  ...(story.alternate ? [{ ...story.alternate, slug: `${story.slug}/${story.alternate.slug}` }] : []),
]);

const metadataFiles = ['poster.jpg', 'captions.vtt', 'chapters.txt'];
const hasMetadata = cuts.every((cut) =>
  metadataFiles.every((file) => existsSync(join(target, cut.slug, file))),
);
if (input === '--build' && hasMetadata) process.exit(0);

if (input === '--release' || input === '--build') {
  const response = await fetch(new URL('success-story-metadata.zip', successStoryReleaseUrl));
  if (!response.ok) throw new Error(`Could not fetch Success Stories metadata (HTTP ${response.status}).`);

  const staging = mkdtempSync(join(tmpdir(), 'clerkify-story-metadata-'));
  try {
    const archive = join(staging, 'metadata.zip');
    writeFileSync(archive, Buffer.from(await response.arrayBuffer()));
    for (const cut of cuts) {
      const destination = join(target, cut.slug);
      mkdirSync(destination, { recursive: true });
      for (const file of metadataFiles) {
        const data = execFileSync('unzip', ['-p', archive, `${cut.slug}/${file}`]);
        writeFileSync(join(destination, file), data);
      }
    }
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
  console.log(`Prepared hosted metadata for ${cuts.length} Success Stories videos.`);
} else {
  const source = resolve(input, 'Materijali');
  for (const cut of cuts) {
    const original = join(source, cut.sourceFolder);
    const destination = join(target, cut.slug);
    mkdirSync(destination, { recursive: true });
    for (const [sourceName, targetName] of [
      [`${cut.sourceFile}.mp4`, 'video.mp4'],
      [`${cut.sourceFile}.en.vtt`, 'captions.vtt'],
      ['cover.jpg', 'poster.jpg'],
      ['chapters.txt', 'chapters.txt'],
    ]) {
      copyFileSync(join(original, sourceName), join(destination, targetName), constants.COPYFILE_FICLONE);
    }
  }
  console.log(`Prepared ${cuts.length} videos from the local Final package.`);
}
