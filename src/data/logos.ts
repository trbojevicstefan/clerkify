/**
 * Reads public/logos/manifest.json at build time and resolves logo files.
 * Degrades gracefully: a missing manifest, a missing entry or a missing file
 * all resolve to `null`, and the components then show the name as text.
 */
import fs from 'node:fs';
import path from 'node:path';

export interface LogoAsset {
  /** Public URL, e.g. "/logos/software/smokeball.svg" */
  src: string;
  /** Intrinsic size (from the manifest, or read from the file) */
  width: number;
  height: number;
}

export interface ManifestEntry {
  slug: string;
  name: string;
  category?: string;
  file?: string | null;
  icon?: string | null;
  width?: number;
  height?: number;
  homepage?: string | null;
  onLight?: boolean;
  onDark?: boolean;
  notes?: string;
}

const publicDir = path.join(process.cwd(), 'public');
const manifestPath = path.join(publicDir, 'logos', 'manifest.json');

function normalize(raw: unknown): ManifestEntry[] {
  const list: unknown[] = Array.isArray(raw)
    ? raw
    : raw && typeof raw === 'object'
      ? Object.values(raw as Record<string, unknown>).flatMap((v) => (Array.isArray(v) ? v : []))
      : [];
  return list.filter(
    (e): e is ManifestEntry =>
      !!e && typeof e === 'object' && typeof (e as ManifestEntry).slug === 'string',
  );
}

function readManifest(): ManifestEntry[] {
  try {
    return normalize(JSON.parse(fs.readFileSync(manifestPath, 'utf8')));
  } catch {
    return [];
  }
}

export const manifest: ManifestEntry[] = readManifest();
export const manifestAvailable = manifest.length > 0;

export function manifestEntry(slug: string): ManifestEntry | undefined {
  return manifest.find((e) => e.slug === slug);
}

/** Relative path under public/ for a manifest file value. */
function toRel(file: string): string {
  return file.replace(/^\/+/, '').replace(/^public\//, '');
}

/** Intrinsic size read from the file itself (svg, png, webp, jpeg). */
function sizeFromFile(abs: string): { width: number; height: number } | null {
  try {
    const buf = fs.readFileSync(abs);
    const ext = path.extname(abs).toLowerCase();
    if (ext === '.svg') {
      const text = buf.toString('utf8');
      const vb = text.match(/viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
      if (vb) return { width: Number(vb[1]), height: Number(vb[2]) };
      const w = text.match(/<svg[^>]*\swidth\s*=\s*["']([\d.]+)/i);
      const h = text.match(/<svg[^>]*\sheight\s*=\s*["']([\d.]+)/i);
      if (w && h) return { width: Number(w[1]), height: Number(h[1]) };
      return null;
    }
    if (ext === '.png' && buf.length > 24) {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
    if (ext === '.webp' && buf.length > 30) {
      const chunk = buf.toString('ascii', 12, 16);
      if (chunk === 'VP8X') return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
      if (chunk === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
      if (chunk === 'VP8L') {
        const b = buf.readUInt32LE(21);
        return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
      }
      return null;
    }
    if (ext === '.jpg' || ext === '.jpeg') {
      let i = 2;
      while (i < buf.length) {
        if (buf[i] !== 0xff) return null;
        const marker = buf[i + 1] ?? 0;
        const len = buf.readUInt16BE(i + 2);
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
          return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
        }
        i += 2 + len;
      }
      return null;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Resolve a logo file to a usable asset, or null if it does not exist.
 * `which` picks the main lockup ("file") or the square mark ("icon").
 */
export function resolveLogo(slug: string, which: 'file' | 'icon' = 'file'): LogoAsset | null {
  const entry = manifestEntry(slug);
  const file = entry?.[which];
  if (!entry || !file) return null;
  const rel = toRel(file);
  const abs = path.join(publicDir, rel);
  if (!fs.existsSync(abs)) return null;
  const fromManifest =
    which === 'file' && entry.width && entry.height ? { width: entry.width, height: entry.height } : null;
  const size = fromManifest ?? sizeFromFile(abs);
  if (!size || !size.width || !size.height) return null;
  return { src: `/${rel}`, width: size.width, height: size.height };
}

/**
 * Display size for a logo so that logos of different shapes look equally
 * heavy: scale to a target area, then clamp to the max box. `optical`
 * multiplies the result for files with a lot of built-in padding.
 */
export function fitLogo(
  asset: Pick<LogoAsset, 'width' | 'height'>,
  { maxWidth, maxHeight, area, optical = 1 }: { maxWidth: number; maxHeight: number; area: number; optical?: number },
): { width: number; height: number } {
  const ratio = asset.width / asset.height;
  let w = Math.sqrt(area * ratio) * optical;
  let h = Math.sqrt(area / ratio) * optical;
  const scale = Math.min(1, maxWidth / w, maxHeight / h);
  w *= scale;
  h *= scale;
  return { width: Math.round(w), height: Math.round(h) };
}
