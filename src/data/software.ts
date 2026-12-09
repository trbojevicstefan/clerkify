/**
 * Software brands, built from public/logos/manifest.json.
 * Tile rules (CONTENT.md section 15):
 * - "logo": the lockup on a white tile.
 * - "icon": icon-only brands (Outlook, SharePoint, OneDrive, Teams, Gmail, Slack): icon + product name in text.
 * - "captioned": Microsoft 365 uses the Microsoft logo with the text label "Microsoft 365".
 * - "text": no usable light-background file (white-only files, Bill4Time, Westlaw) or a missing file.
 * Names are exactly the manifest `name`.
 */
import { manifestAvailable, manifestEntry, resolveLogo, type LogoAsset } from './logos';

export type TileKind = 'logo' | 'icon' | 'captioned' | 'text';

export interface Software {
  slug: string;
  name: string;
  homepage: string | null;
  kind: TileKind;
  /** The file to render (lockup or icon). Null for text tiles. */
  logo: LogoAsset | null;
  /** Text shown beside the icon or under the captioned logo. */
  label?: string;
  /** Hard cap on rendered width in CSS px (low-resolution files). */
  maxWidth?: number;
  /** Optical size correction for files with built-in padding. */
  optical?: number;
}

/** Fallback names, used only if the manifest is missing or lacks an entry. */
const fallbackNames: Record<string, string> = {
  smokeball: 'Smokeball',
  clio: 'Clio',
  'microsoft-365': 'Microsoft 365',
  outlook: 'Microsoft Outlook',
  sharepoint: 'Microsoft SharePoint',
  onedrive: 'Microsoft OneDrive',
  slack: 'Slack',
  mycase: 'MyCase',
  practicepanther: 'PracticePanther',
  filevine: 'Filevine',
  leap: 'LEAP Legal Software',
  cosmolex: 'CosmoLex',
  'rocket-matter': 'Rocket Matter',
  'caret-legal': 'CARET Legal',
  actionstep: 'Actionstep',
  lawmatics: 'Lawmatics',
  docketwise: 'DocketWise',
  litify: 'Litify',
  neos: 'Neos',
  casepeer: 'CasePeer',
  tabs3: 'Tabs3',
  centerbase: 'Centerbase',
  timesolv: 'TimeSolv',
  bill4time: 'Bill4Time',
  smartadvocate: 'SmartAdvocate',
  'google-workspace': 'Google Workspace',
  gmail: 'Gmail',
  quickbooks: 'Intuit QuickBooks',
  docusign: 'Docusign',
  netdocuments: 'NetDocuments',
  imanage: 'iManage',
  westlaw: 'Thomson Reuters Westlaw',
  lexisnexis: 'LexisNexis',
  ramp: 'Ramp',
  'microsoft-teams': 'Microsoft Teams',
  zoom: 'Zoom',
  dropbox: 'Dropbox',
};

/** Files that must not be used: name as text instead (CONTENT.md section 15). */
const textOnly = new Set(['bill4time', 'westlaw']);
const iconBrands = new Set(['slack', 'outlook', 'sharepoint', 'onedrive', 'microsoft-teams', 'gmail']);
const captions: Record<string, string> = { 'microsoft-365': 'Microsoft 365' };
const widthCaps: Record<string, number> = { 'rocket-matter': 150 };
/** Files with a lot of empty space around the lockup render a little larger. */
const optical: Record<string, number> = { imanage: 1.75, centerbase: 1.05 };

function build(slug: string): Software {
  const entry = manifestEntry(slug);
  const name = entry?.name ?? fallbackNames[slug] ?? slug;
  const homepage = entry?.homepage ?? null;
  const base = { slug, name, homepage, maxWidth: widthCaps[slug], optical: optical[slug] };

  if (!entry || textOnly.has(slug) || entry.onLight === false) {
    return { ...base, kind: 'text', logo: null };
  }
  if (iconBrands.has(slug)) {
    const icon = resolveLogo(slug, 'icon') ?? resolveLogo(slug, 'file');
    return icon ? { ...base, kind: 'icon', logo: icon, label: name } : { ...base, kind: 'text', logo: null };
  }
  const logo = resolveLogo(slug, 'file');
  if (!logo) return { ...base, kind: 'text', logo: null };
  const caption = captions[slug];
  if (caption) return { ...base, kind: 'captioned', logo, label: caption };
  return { ...base, kind: 'logo', logo };
}

/** All known software, keyed by slug. */
export const software: Record<string, Software> = Object.fromEntries(
  Object.keys(fallbackNames).map((slug) => [slug, build(slug)]),
);

/** Items for the given slugs. With a manifest present, only brands it lists are returned. */
export function softwareBySlug(slugs: readonly string[]): Software[] {
  return slugs
    .filter((s) => !manifestAvailable || manifestEntry(s))
    .map((s) => software[s] ?? build(s));
}

/** In production with our client firms. */
export const productionSlugs = [
  'smokeball',
  'clio',
  'microsoft-365',
  'outlook',
  'sharepoint',
  'onedrive',
  'slack',
] as const;

/** We also build for (practice management first, then the surrounding stack). */
export const alsoSlugs = [
  'mycase',
  'practicepanther',
  'filevine',
  'leap',
  'cosmolex',
  'rocket-matter',
  'caret-legal',
  'actionstep',
  'lawmatics',
  'docketwise',
  'litify',
  'neos',
  'casepeer',
  'tabs3',
  'centerbase',
  'timesolv',
  'bill4time',
  'smartadvocate',
  'google-workspace',
  'gmail',
  'quickbooks',
  'docusign',
  'netdocuments',
  'imanage',
  'ramp',
  'microsoft-teams',
  'zoom',
  'dropbox',
] as const;

/**
 * Research tools and court and land records: the subscriptions a firm already holds.
 * The clerk runs the search a person would run and files what it finds; the reading
 * stays with the attorney (see /integrations/).
 */
export const researchSlugs = [
  'westlaw',
  'cocounsel',
  'practical-law',
  'lexisnexis',
  'lexis-protege',
  'bloomberg-law',
  'vlex-fastcase',
  'pacer',
  'courtlistener',
  'trellis',
  'county-records',
] as const;

/** The short selection for the home page. */
export const homeAlsoSlugs = [
  'mycase',
  'practicepanther',
  'filevine',
  'leap',
  'rocket-matter',
  'caret-legal',
  'actionstep',
  'centerbase',
  'docketwise',
  'google-workspace',
  'quickbooks',
  'docusign',
  'netdocuments',
  'imanage',
] as const;

export interface SoftwareGroup {
  title: string;
  items: Software[];
}

export const groupTitles = {
  production: 'In production with our client firms',
  also: 'We also build for',
  research: 'Research, dockets and records',
} as const;

/** The research group (for /integrations/). */
export const researchGroup: SoftwareGroup = { title: groupTitles.research, items: softwareBySlug(researchSlugs) };

/** Both groups, complete (for /integrations/). */
export const softwareGroups: SoftwareGroup[] = [
  { title: groupTitles.production, items: softwareBySlug(productionSlugs) },
  { title: groupTitles.also, items: softwareBySlug(alsoSlugs) },
];

/** Short version (for the home page). */
export const homeSoftwareGroups: SoftwareGroup[] = [
  { title: groupTitles.production, items: softwareBySlug(productionSlugs) },
  { title: groupTitles.also, items: softwareBySlug(homeAlsoSlugs) },
];
