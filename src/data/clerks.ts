/**
 * The six clerks (CONTENT.md section 6). `job` + `does` feed the ClerkCard;
 * `summary` is the full paragraph for longer pages. `runningAt` uses firm ids
 * so names always come from firms.ts.
 */
import type { FirmId } from './firms';

export interface Clerk {
  id: 'time' | 'file' | 'intake' | 'docket' | 'billing' | 'records';
  index: string;
  name: string;
  /** Anchor on /what-we-automate/ */
  anchor: string;
  /** One sentence: the job. */
  job: string;
  /** Three short lines: what it does. */
  does: [string, string, string];
  /** The full paragraph from CONTENT.md section 6. */
  summary: string;
  runningAt: FirmId[];
}

export const clerks: Clerk[] = [
  {
    id: 'time',
    index: '01',
    name: 'Time Clerk',
    anchor: 'time-clerk',
    job: 'Finds the billable work in sent email, calendar and documents that never reached a timesheet.',
    does: [
      'Picks the matter, writes the narrative in the timekeeper’s own style, sets the tenths.',
      'Adds the activity or task code the firm uses, UTBMS where clients require it.',
      'The timekeeper approves, edits or drops. Approved entries post to Smokeball or Clio.',
    ],
    summary:
      'Finds the billable work in sent email, calendar and documents that never reached a timesheet. Picks the matter, writes the narrative in the timekeeper’s own style, sets the tenths, adds the activity or task code the firm uses (UTBMS where clients require it). The timekeeper approves, edits or drops. Approved entries post to Smokeball or Clio.',
    runningAt: ['campbell-huber', 'vanhook-law'],
  },
  {
    id: 'file',
    index: '02',
    name: 'File Clerk',
    anchor: 'file-clerk',
    job: 'Reads incoming email and attachments and works out which matter they belong to.',
    does: [
      'Names each file the way the firm names files.',
      'Files it to the right matter.',
      'Queues anything unclear for a person.',
    ],
    summary:
      'Reads incoming email and attachments, works out which matter they belong to, names and files them the way the firm files, and queues anything unclear for a person.',
    runningAt: ['vanhook-law', 'campbell-huber'],
  },
  {
    id: 'intake',
    index: '03',
    name: 'Intake Clerk',
    anchor: 'intake-clerk',
    job: 'Turns a new engagement into an open matter.',
    does: [
      'Reads the email or contract and extracts parties, dates and amounts.',
      'Opens the matter in the practice management system and fills the fields.',
      'Stages the first letter for approval.',
    ],
    summary:
      'Turns a new engagement into an open matter: reads the email or contract, extracts parties, dates and amounts, opens the matter in the practice management system, fills the fields, and stages the first letter for approval.',
    runningAt: ['spencer-law'],
  },
  {
    id: 'docket',
    index: '04',
    name: 'Docket Clerk',
    anchor: 'docket-clerk',
    job: 'Watches email and notices for hearing dates and deadlines.',
    does: [
      'Puts each date on the matter and the calendar for confirmation.',
      'Sends reminders across the whole book of matters.',
      'Stages dates for a person to confirm. It does not compute deadlines under court rules on its own.',
    ],
    summary:
      'Watches email and notices for hearing dates and deadlines, puts them on the matter and the calendar for confirmation, and sends reminders across the whole book of matters. It stages dates for a person to confirm; it does not compute deadlines under court rules on its own.',
    runningAt: ['vanhook-law', 'dimmich-litigation', 'spencer-law'],
  },
  {
    id: 'billing',
    index: '05',
    name: 'Billing Clerk',
    anchor: 'billing-clerk',
    job: 'Handles the invoices on the way in and on the way out.',
    does: [
      'Reads vendor and expert invoices, matches them to the matter, stamps the file number and files them.',
      'Builds the invoice from approved time and sends it with the attorney’s note.',
      'Reports weekly on time still unreviewed.',
    ],
    summary:
      'On the way in: reads vendor and expert invoices, matches them to the matter, stamps the file number and files them, with an exception queue. On the way out: builds the invoice in the practice management system from approved time and sends it with the attorney’s note; reports weekly on time still unreviewed.',
    runningAt: ['campbell-huber', 'vanhook-law'],
  },
  {
    id: 'records',
    index: '06',
    name: 'Records Clerk',
    anchor: 'records-clerk',
    job: 'Handles the records work that has no API.',
    does: [
      'Summarizes medical records already in the matter.',
      'Runs county land record and title searches on the portal, the way a person runs them.',
      'Puts the results in the matter for review.',
    ],
    summary:
      'Handles the records work with no API: medical record summaries from records already in the matter, county land record and title searches run on the portal the way a person runs them. Results land in the matter for review.',
    runningAt: ['dimmich-litigation', 'vanhook-law'],
  },
];

export function clerk(id: Clerk['id']): Clerk {
  const found = clerks.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown clerk: ${id}`);
  return found;
}
