import { routes } from './site';

interface Workflow {
  slug: 'practicepanther' | 'filevine' | 'actionstep';
  product: string;
  path: string;
  job: string;
  title: string;
  description: string;
  summary: string;
  intake: string;
  proposal: string;
  scenario: string;
  steps: { title: string; detail: string }[];
  reads: { term: string; note: string }[];
  writes: { term: string; note: string }[];
  access: string;
  sources: { href: string; label: string }[];
  related: { href: string; label: string };
}

export const integrationWorkflows: Workflow[] = [
  {
    slug: 'practicepanther',
    product: 'PracticePanther',
    path: routes.practicepanther,
    job: 'Intake automation',
    title: 'PracticePanther Intake Automation for Law Firms | Clerkify',
    description: 'See a fictional PracticePanther intake workflow that checks for duplicate contacts and prepares a proposed matter for staff review.',
    summary: 'An AI agent can prepare a contact and matter from an approved intake source, then put potential duplicates and missing fields in front of your staff.',
    intake: 'Website inquiry from Avery Example about a lease review',
    proposal: 'Review an existing contact match and a new matter proposal',
    scenario: 'A small firm receives a request for a lease review. The incoming email address matches an existing contact, while the intake form uses a different spelling of the name.',
    steps: [
      { title: 'Capture the intake details', detail: 'Read the intake form or mailbox your firm approves. Keep the original submission next to the proposed contact details and reason for the inquiry.' },
      { title: 'Surface possible duplicates', detail: 'Compare the approved contact identifiers, such as email and phone. Show the reviewer the existing record and the conflicting spelling. Hold uncertain matches in the queue.' },
      { title: 'Review the contact and matter', detail: 'Staff decide whether to reuse the contact, correct the details or stop. After approval and permission checks, the workflow can create the authorized records. Your firm handles conflicts clearance separately.' },
    ],
    reads: [
      { term: 'Intake submissions', note: 'One firm-approved form or mailbox.' },
      { term: 'Relevant contact fields', note: 'Only the identifiers approved for duplicate checks.' },
    ],
    writes: [{ term: 'Approved contact or matter', note: 'Only after staff review and verification of the API permissions and required fields.' }],
    access: 'PracticePanther asks developers to request API access and uses OAuth 2. Before implementation, confirm the account, authorized records, required fields and read or write access. Test duplicate, missing-field and retry behavior against a test account.',
    sources: [{ label: 'PracticePanther API requirements', href: 'https://support.practicepanther.com/en/articles/479897-practicepanther-api' }],
    related: { label: 'Explore more practice management workflows', href: routes.integrations },
  },
  {
    slug: 'filevine',
    product: 'Filevine',
    path: routes.filevine,
    job: 'Document routing',
    title: 'Filevine Document Workflow for Law Firms | Clerkify',
    description: 'See a fictional Filevine document workflow that matches an inbound attachment to a project and asks staff to approve filing.',
    summary: 'An AI agent can prepare an inbound attachment for a Filevine project, with the match evidence and destination visible to staff before filing.',
    intake: 'An attachment arrives with fictional project reference EX-1042',
    proposal: 'Review the attachment and confirm the destination project',
    scenario: 'A litigation team receives a PDF by email. Its subject includes a project reference, and staff need to verify the proposed destination before the document is added.',
    steps: [
      { title: 'Identify the document', detail: 'Capture the attachment and the approved source context. Display the filename, sender and project reference for the reviewer.' },
      { title: 'Propose a project match', detail: 'Look up the project using the firm’s approved references. Show why the match was selected. Missing references, conflicting matches and suspected duplicates stay in review.' },
      { title: 'File to the approved project', detail: 'After staff approval and validation of access, the workflow can add the document to the authorized project. Keep the source and resulting document reference available for review.' },
    ],
    reads: [
      { term: 'Approved document source', note: 'Selected mailboxes or intake sources and their attachments.' },
      { term: 'Filevine project references', note: 'Project identifiers the firm permits the integration to use.' },
    ],
    writes: [{ term: 'Approved documents', note: 'Add the document to the confirmed project for the approved use case.' }],
    access: 'Filevine documents API Gateway access and its document upload flow. Confirm the organization, service account permissions, project access and intended destination before implementing. Test a valid match, duplicate attachment and ambiguous match in an approved environment.',
    sources: [
      { label: 'Filevine API Gateway access', href: 'https://support.filevine.com/hc/en-us/articles/27944810461851-Authenticate-Requests-to-the-API-Gateway' },
      { label: 'Filevine document API guide', href: 'https://support.filevine.com/hc/en-us/articles/30123500193947-API-Documents-Q-A' },
    ],
    related: { label: 'Read about filing emails to matters', href: '/insights/filing-email-to-matters/' },
  },
  {
    slug: 'actionstep',
    product: 'Actionstep',
    path: routes.actionstep,
    job: 'Matter intake and custom fields',
    title: 'Actionstep Workflow Automation for Matter Intake | Clerkify',
    description: 'See a fictional Actionstep intake workflow that maps a submission to one matter type and queues custom fields for staff review.',
    summary: 'An AI agent can map an approved intake submission to the custom fields for one Actionstep matter type and prepare the proposed record for staff review.',
    intake: 'An intake form for a fictional residential purchase',
    proposal: 'Review the matter type, participants and proposed custom fields',
    scenario: 'A firm uses a residential purchase matter type with custom fields for transaction details. The intake submission contains an intended settlement date and leaves one required field empty.',
    steps: [
      { title: 'Select a matter type', detail: 'Use the one matter type agreed for the pilot and map the allowed intake fields. Keep the source response beside each proposed value.' },
      { title: 'Check types and required values', detail: 'Flag missing fields and invalid formats for a staff member. The reviewer can correct the proposal, request more information or stop it.' },
      { title: 'Submit after review', detail: 'Once the field mapping and write access are tested and approved, the workflow can create or update the authorized matter. Matter-stage changes and external communications are outside this example.' },
    ],
    reads: [
      { term: 'Approved intake submission', note: 'Fields your firm explicitly includes in the workflow.' },
      { term: 'Matter type and field definitions', note: 'The selected type, expected formats and review rules.' },
    ],
    writes: [{ term: 'Approved matter fields', note: 'Only after validation in a sandbox and authorization for the live organization.' }],
    access: 'Actionstep offers a sandbox and scopes access by resource. Its developer portal currently says new commercial integration applications are temporarily paused. Confirm eligibility directly with Actionstep before any project, then validate the custom field mapping and access for your organization.',
    sources: [
      { label: 'Actionstep API access and current application policy', href: 'https://docs.actionstep.com/' },
      { label: 'Actionstep custom data fields', href: 'https://docs.actionstep.com/tutorial-custom-data-fields/' },
    ],
    related: { label: 'See how attorney approval works', href: '/insights/what-approval-first-means/' },
  },
];
