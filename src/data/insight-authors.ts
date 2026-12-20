import { site } from './site';

export const insightAuthors = {
  stefan: {
    name: 'Stefan',
    role: 'Head of AI Automation',
    caption: 'Stefan builds AI workflows at Clerkify around the systems law firms already use and the decisions attorneys need to review.',
    description: 'Meet Stefan, head of AI automation at Clerkify, and explore Clerkify guides on integrations, infrastructure, and human review.',
    bio: 'Stefan designs AI automation at Clerkify. His focus is how agents fit into the systems a law firm already uses, from choosing the right integration to defining what a person reviews before anything is written.',
    image: '/images/insights/authors/stefan.webp',
    linkedin: 'https://www.linkedin.com/in/stefan-trbojevic/',
    recommended: ['api-or-screen', 'runs-on-your-infrastructure', 'what-approval-first-means'],
  },
  igor: {
    name: 'Igor',
    role: 'Key Account Manager',
    caption: 'Igor helps law firms scope automation at Clerkify, choose a first workflow, and define what a pilot should prove.',
    description: 'Meet Igor, key account manager at Clerkify, and explore Clerkify guides on scoping law firm workflows and evaluating an automation pilot.',
    bio: 'Igor works with clients at Clerkify to turn operational problems into a clear scope for automation. He focuses on the first workflow to tackle, the people who will review it, and what a useful pilot should prove.',
    image: '/images/insights/authors/igor.png',
    linkedin: 'https://www.linkedin.com/in/igor-balno%C5%BEan/',
    recommended: ['how-an-engagement-works', 'what-a-dry-run-shows', 'questions-to-ask-an-ai-vendor'],
  },
  jovan: {
    name: 'Jovan',
    role: 'GTM Engineer',
    caption: 'Jovan connects AI automation with the day-to-day work of running a law firm, from identifying repeatable tasks to measuring results.',
    description: 'Meet Jovan, GTM engineer at Clerkify, and explore Clerkify guides on identifying repeatable work and improving law firm operations.',
    bio: 'Jovan works on go-to-market and automation at Clerkify. His focus is how firms identify repeatable work, prioritize improvements, and measure the impact of a new workflow.',
    image: '/images/insights/authors/jovan.webp',
    linkedin: 'https://www.linkedin.com/in/jovan-miljevic/',
    recommended: ['six-admin-jobs', 'read-your-sent-folder', 'the-friday-timesheet'],
  },
} as const;

export type InsightAuthorId = keyof typeof insightAuthors;

export function insightAuthorPath(id: InsightAuthorId) {
  return `/insights/author/${id}/`;
}

export function insightPerson(id: InsightAuthorId) {
  const author = insightAuthors[id];
  const url = new URL(insightAuthorPath(id), site.url).href;
  return {
    '@type': 'Person',
    '@id': `${url}#person`,
    name: author.name,
    jobTitle: author.role,
    description: author.bio,
    url,
    image: new URL(author.image, site.url).href,
    sameAs: [author.linkedin],
  };
}
