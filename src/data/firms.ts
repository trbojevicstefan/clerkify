/**
 * The four firms running Clerkify builds in production, plus the one firm
 * that may appear only in the neutral "Law firms we work with" strip.
 * Public facts only (CONTENT.md sections 4 and 15). Never type a firm name
 * in a page: use these objects so names stay correct everywhere.
 */
import { resolveLogo, type LogoAsset } from './logos';
import { routes } from './site';

export type FirmId = 'spencer-law' | 'dimmich-litigation' | 'campbell-huber' | 'vanhook-law' | 'zimmer-rens';

export interface Firm {
  id: FirmId;
  /** Display name, exactly as the firm should appear. */
  name: string;
  /** Shorter form for running text and "Running at" lines. */
  shortName: string;
  /** Firm website. Null when it cannot be verified (never link a guess). */
  url: string | null;
  location: string;
  practice: string;
  /** Software slugs (see software.ts). */
  stack: string[];
  /** Three short "what was built" lines for the FirmCard. */
  built: string[];
  /** The result line under the hairline. */
  result: string;
  /** True when the result line is a direct quote (rendered in quotation marks). */
  resultIsQuote: boolean;
  /** Case page, if one exists. */
  casePath: string | null;
  /** Logo on white. Null means a text-only tile (name set in the serif). */
  logo: LogoAsset | null;
  /** Optical size correction for logos with built-in padding. */
  logoOptical: number;
  /** Max rendered logo height in a FirmCard (44 by default; stacked marks need more). */
  logoMaxHeight?: number;
  /** False for firms that may appear only in the neutral strip. */
  inProduction: boolean;
}

export const firms: Record<FirmId, Firm> = {
  'spencer-law': {
    id: 'spencer-law',
    name: 'Spencer Law',
    shortName: 'Spencer Law',
    url: 'https://www.cspencer-law.com/',
    location: 'Chicago area, IL',
    practice: 'Residential real estate closings',
    stack: ['smokeball', 'microsoft-365', 'outlook', 'sharepoint', 'onedrive'],
    built: [
      'Intake and key dates pulled from the realtor’s email into Smokeball',
      'Seller and buyer closings tracked per matter',
      'Letters from the firm’s own templates, held for approval',
    ],
    result: '42 years of closings, one clerk instead of a folder tree.',
    resultIsQuote: false,
    casePath: routes.caseSpencerLaw,
    logo: resolveLogo('spencer-law'),
    logoOptical: 1,
    inProduction: true,
  },
  'dimmich-litigation': {
    id: 'dimmich-litigation',
    name: 'Dimmich Litigation',
    shortName: 'Dimmich Litigation',
    url: 'https://dimmichlaw.com/',
    location: 'Indianapolis, IN',
    practice: 'Railroad defense and FELA',
    stack: ['smokeball', 'microsoft-365', 'outlook'],
    built: [
      'One assistant with memory across matters and correspondence',
      'Medical record summaries from records already in Smokeball',
      'Case context on the phone, not only at the desk',
    ],
    result: 'Almost feels like cheating.',
    resultIsQuote: true,
    casePath: routes.caseDimmichLitigation,
    logo: resolveLogo('dimmich-litigation'),
    logoOptical: 1.12,
    inProduction: true,
  },
  'campbell-huber': {
    id: 'campbell-huber',
    name: 'Campbell Huber, PLLC',
    shortName: 'Campbell Huber',
    url: 'https://campbellhuber.com/',
    location: 'Addison, TX',
    practice: 'Malpractice defense litigation',
    stack: ['smokeball', 'microsoft-365', 'outlook', 'slack'],
    built: [
      'Outlook to Smokeball time capture, one source ID per message',
      'The clerk picks the matter, writes the narrative, sets the tenths',
      'Review portal with a login per attorney',
    ],
    result: '26.5 billable hours surfaced in a two-day dry run.',
    resultIsQuote: false,
    casePath: routes.caseCampbellHuber,
    logo: resolveLogo('campbell-huber'),
    logoOptical: 1.15,
    logoMaxHeight: 52,
    inProduction: true,
  },
  'vanhook-law': {
    id: 'vanhook-law',
    name: 'VanHook Law Office',
    shortName: 'VanHook Law Office',
    // No link and no logo: the domain and logo found publicly belong to a different firm.
    url: null,
    location: 'Indiana and Kentucky',
    practice: 'Real estate, estate planning, litigation',
    stack: ['clio', 'microsoft-365', 'outlook'],
    built: [
      'Email and attachments filed into the right Clio matter',
      'First drafts from the firm’s own documents',
      'County title searches on portals with no API',
    ],
    result: '$2,500 of time already earned and never billed, found in discovery.',
    resultIsQuote: false,
    casePath: routes.caseVanHookLaw,
    logo: null,
    logoOptical: 1,
    inProduction: true,
  },
  'zimmer-rens': {
    id: 'zimmer-rens',
    name: 'Zimmer & Rens LLC',
    shortName: 'Zimmer & Rens',
    url: 'https://zrlawyers.com/',
    location: 'Brookfield and La Crosse, WI',
    practice: '',
    stack: [],
    built: [],
    result: '',
    resultIsQuote: false,
    casePath: null,
    logo: resolveLogo('zimmer-rens'),
    logoOptical: 1,
    inProduction: false,
  },
};

/** The four production firms, in the order of CONTENT.md section 10. */
export const productionFirms: Firm[] = [
  firms['spencer-law'],
  firms['dimmich-litigation'],
  firms['campbell-huber'],
  firms['vanhook-law'],
];

/** The neutral strip: the four plus Zimmer & Rens (logo only, no claims). */
export const workedWithFirms: Firm[] = [...productionFirms, firms['zimmer-rens']];
