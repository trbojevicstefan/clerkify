/**
 * The shape of one practice-area lander (/practice-areas/<slug>/).
 * One object per practice; a single page template renders every section from it.
 * Copy rules: CONTENT.md sections 3, 4, 5, 12 and 16; PRACTICE-NOTES.md.
 * Names of firms and products are never typed into running copy by the template:
 * firm cards come from `firms[id]`, logos from `softwareBySlug(slugs)`.
 */
import type { FirmId } from '../firms';

export type PracticeSlug =
  | 'real-estate-law'
  | 'personal-injury'
  | 'medical-malpractice'
  | 'family-law'
  | 'estate-planning-probate'
  | 'immigration'
  | 'criminal-defense'
  | 'employment-law'
  | 'business-law'
  | 'insurance-defense'
  | 'civil-litigation'
  | 'privacy-data-protection';

/** How the practice is paid. Drives the pitch: hourly = billable work found; flat and contingency = hours returned. */
export type FeeModel = 'hourly' | 'flat' | 'contingency';

export type ClerkId = 'time' | 'file' | 'intake' | 'docket' | 'billing' | 'records';

/** Only the four production firms may be used as proof (never Zimmer & Rens). */
export type ProofFirmId = Exclude<FirmId, 'zimmer-rens'>;

/**
 * Standard exhibits (COMPONENTS.md section 5). Letter them A, B in the order they appear on the page.
 * - dryRun: Campbell Huber two-day dry run (329 / 135 / 94 / 26.5 / 29), the DryRunFunnel scene.
 * - postedEntries: Campbell Huber, 2,000+ entries posted to Smokeball, 20 to 30 hours a month (PostedStream).
 * - vanhookFinding: VanHook Law Office, $2,500 of time already earned and never billed, found in discovery.
 */
export type ExhibitId = 'dryRun' | 'postedEntries' | 'vanhookFinding';

/** PleadingPaper quote: the Spencer Law description or the Dimmich Litigation quote (CONTENT.md section 4). */
export type QuoteId = 'spencer' | 'dimmich' | 'none';

/** Section anchors. Every page uses these ids, so a CTA can target one and the order can change. */
export type SectionId =
  | 'where-the-week-goes'
  | 'one-day'
  | 'your-week'
  | 'clerks'
  | 'proof'
  | 'calculator'
  | 'software'
  | 'control'
  | 'questions';

/** A heading with exactly one highlighted phrase: render `before`, then <Highlight>{highlight}</Highlight>, then `after`. */
export interface Highlighted {
  before: string;
  highlight: string;
  after?: string;
}

/** "Where the week goes": a short heading and two sentences. */
export interface Leak {
  heading: string;
  body: string;
}

/** RedlineWeek clause 1 to 5: deleted text, then inserted text (PRACTICE-NOTES.md, used as written). */
export interface AmendedClause {
  del: string;
  ins: string;
}

/** RedlineWeek clause 6 to 8: unchanged, the practice of law (bracketed by the standard margin comment). */
export interface KeptClause {
  keep: string;
}

export type RedlineClauses = [
  AmendedClause,
  AmendedClause,
  AmendedClause,
  AmendedClause,
  AmendedClause,
  KeptClause,
  KeptClause,
  KeptClause,
];

/**
 * Vignette content per clerk: the props of src/components/scenes/vignettes/Vignette*.astro, so a
 * page spreads them as they are. Every text is set here, never left to the component's (home page)
 * defaults. Everything in a vignette is invented and generic: no real person, no medical details.
 */
export interface TimeVignette {
  sourceLabel?: string;
  /** "Tue 7:42 pm" */
  sentAt: string;
  /** One line of a sent email. */
  emailLine: string;
  /** The billable phrase or phrases inside `emailLine`. */
  highlight: string | string[];
  matter: string;
  /** One task per entry. */
  narrative: string;
  /** "0.4" */
  tenths: string;
  /** Real 1997 ABA UTBMS pair where the practice bills under codes; omitted where it does not. */
  codes?: string;
}
export interface FileVignette {
  /** Mono label: where it came from. */
  source: string;
  subject: string;
  folderTab: string;
  /** Named the way the firm names files. */
  fileName: string;
  /** "PDF" (default), "JPG", "DOCX". */
  fileType?: string;
  /** A paper already in the folder. */
  olderFile: string;
  /** Folder path inside the matter, "Expert disclosures / 2026-12-01". */
  path: string;
}
export interface IntakeVignette {
  /** What the fields are read from. */
  sourceLabel: string;
  /** Optional document sentence with {0}, {1} ... where each field appears. */
  sourceText?: string;
  /** Five fields, in reading order. `source` is how a value reads in `sourceText`. */
  fields: { label: string; value: string; source?: string }[];
  resultChip: string;
}
export interface DocketVignette {
  noticeTitle: string;
  noticeText: string;
  /** The date inside `noticeText`, highlighted. */
  highlight: string;
  /** The calendar tile. */
  tile: { month: string; day: string; time: string; label: string };
  matter: string;
  /** Courtroom or false. */
  place: string | false;
  /** The interim state, default "Needs your confirmation". */
  chip?: string;
  doneLabel?: string;
}
export interface BillingVignette {
  invoiceLabel?: string;
  invoiceNo?: string;
  /** Three label/value lines on the document, read in order. */
  vendorLines: { label: string; value: string }[];
  stampText: string;
  doneLabel?: string;
  exceptionLabel?: string;
  exceptionChip: string;
  /** Text alternative, when the document is not a vendor invoice. */
  alt?: string;
}
export interface RecordsVignette {
  /** Mono line over the stack ("In the matter", "On the county portal"). */
  stackNote: string;
  stackLabel: string;
  resultLabel: string;
  /** Three labelled grey bars on the result sheet. */
  bars: string[];
}

/** Where a clerk already runs, and for which part of the job. Only what the proof bank supports. */
export interface RunningAt {
  firm: ProofFirmId;
  /** Short: "time capture", "county title searches". */
  for: string;
}

interface ClerkUseBase {
  heading: string;
  /** What arrives (the trigger, in the practice's own documents). */
  arrives: string;
  /** What the clerk does with it. */
  does: string;
  /** What a person approves, and the honest limit. */
  youApprove: string;
  /** Omit when no client firm runs any part of this job yet. */
  runningAt?: RunningAt[];
}

/** One clerk, rewritten for this practice. Pair it with the shared clerk data (`clerk(id)`) for the name. */
export type ClerkUse =
  | (ClerkUseBase & { clerk: 'time'; vignette: TimeVignette })
  | (ClerkUseBase & { clerk: 'file'; vignette: FileVignette })
  | (ClerkUseBase & { clerk: 'intake'; vignette: IntakeVignette })
  | (ClerkUseBase & { clerk: 'docket'; vignette: DocketVignette })
  | (ClerkUseBase & { clerk: 'billing'; vignette: BillingVignette })
  | (ClerkUseBase & { clerk: 'records'; vignette: RecordsVignette });

/** Hero figure: a sheet in a matter folder showing what the clerks did on one file. Illustration. */
export interface HeroFileRow {
  item: string;
  status: string;
  state: 'done' | 'staged' | 'approval' | 'waiting';
}
export interface HeroFile {
  /** Folder tab: the practice name. */
  tab: string;
  /** Mono header of the sheet. */
  title: string;
  rows: HeroFileRow[];
  /** MarginNote, max 9 words. */
  note: string;
}

/** Civil litigation only: one illustrative day of sent mail and the entries the clerk drafted from it. */
export interface DayInMailRow {
  /** "7:48 am" */
  time: string;
  /** What the sent message was, in a few words. */
  source: string;
  /** Invented matter name. */
  matter: string;
  /** One task per entry. */
  narrative: string;
  /** Tenths, as text: "0.4" */
  hours: string;
  /** A real 1997 ABA UTBMS pair: "L310 · A103" */
  code: string;
  /** Optional flag line, e.g. an internal email held for the attorney. */
  flag?: string;
}

export interface DayInMail {
  heading: string;
  lead: string;
  rows: DayInMailRow[];
  /** Always the illustration caption: the rows are invented. */
  caption: string;
}

export interface Proof {
  heading: string;
  /** Firm cards, in order (from `firms[id]`). */
  firmSlugs: ProofFirmId[];
  /** Honest fit: which firm, what kind of firm, and whether it is a neighboring practice. */
  intro: string;
  /** Exhibits shown in this section, in order. Empty array = none. */
  exhibits: ExhibitId[];
  quote: QuoteId;
}

/** A short sourced paragraph (court, guideline or bar guidance) cleared in CONTENT.md section 16. */
export interface Authority {
  heading: string;
  body: string;
  sources: { label: string; url: string }[];
}

interface CalculatorBase {
  /** Section H2. The template passes title="" to <Calculator> (or keeps its own title as the h3). */
  heading: string;
  lead: string;
  /** Clio average lawyer rate, October 2026 (CONTENT.md section 16). Hourly: `rate`. Capacity: `hourValue`. */
  rate: number;
  /** The Clio category the rate is for, in running text ("medical malpractice"). Omitted for the national average. */
  rateFor?: string;
  /** One sentence naming the source of the default rate. Compose the full line with `calculatorSourceNote()`. */
  note: string;
}

export interface HourlyCalculator extends CalculatorBase {
  mode: 'hourly';
}

export interface CapacityCalculator extends CalculatorBase {
  mode: 'capacity';
  /** Clio October 2026 non-lawyer average for this practice: the default value of an hour of staff time. */
  staffRate: number;
  /** Example values (the calculator labels them "Example values, change them"). `label` says what they stand for here. */
  example: { matters: number; minutesPerMatter: number; label: string };
}

export type PracticeCalculator = HourlyCalculator | CapacityCalculator;

export interface FaqEntry {
  /** Plain question (FAQPage JSON-LD and the h4). */
  question: string;
  /** The same question as an objection, starting "Objection: ". */
  objection: string;
  /** Max 80 words. */
  answer: string;
}

export interface PracticePage {
  slug: PracticeSlug;
  name: string;
  shortName: string;
  feeModel: FeeModel;
  /** One-line card text, exactly CONTENT.md section 12 (and site.ts `practiceAreas`). */
  hook: string;
  meta: {
    /** Aim for about 45–65 characters, including " | Clerkify". */
    title: string;
    /** Aim for about 120–160 characters. */
    description: string;
  };
  hero: {
    eyebrow: string;
    h1: Highlighted;
    /** Two sentences. */
    lead: string;
    secondaryCta: { label: string; targetId: SectionId };
  };
  /** The hero figure (illustration, captioned). */
  heroFile: HeroFile;
  /** "Where the week goes": 3 or 4 leaks. */
  leaks: { heading: string; items: Leak[] };
  /** RedlineWeek. `title` is the mono header, `heading` the section H2. */
  redline: { heading: string; title: string; clauses: RedlineClauses };
  /** "What the clerks do here": 3 or 4 clerks. */
  clerks: { heading: string; lead: string; items: ClerkUse[] };
  /** Optional illustrated day of sent mail (civil litigation). */
  dayInMail?: DayInMail;
  proof: Proof;
  /** Optional paragraph for the other fee model in this practice (plaintiff firms, flat-fee plans). */
  feeNote?: { heading: string; body: string };
  /** Optional sourced paragraph; always followed by `recordsDisclaimer`. */
  authority?: Authority;
  calculator: PracticeCalculator;
  software: {
    heading: string;
    sentence: string;
    /** Logo slugs present in public/logos/manifest.json. */
    slugs: string[];
    /** Practice tools named in text only (research file section 4.3, HIGH). */
    alsoMentioned: string[];
  };
  /** The one fear this practice has, what the clerk does about it and what it does not do. */
  control: {
    heading: string;
    body: string;
    /** Optional titled points (privacy: the architecture in vendor-review terms). */
    points?: { title: string; body: string }[];
  };
  /** 3 or 4 practice-specific questions. */
  faq: FaqEntry[];
  closing: { h2: string; line: string };
  /** Overrides `defaultSectionOrder` (privacy leads with control). */
  sectionOrder?: SectionId[];
}
