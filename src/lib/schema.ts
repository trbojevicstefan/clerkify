/**
 * JSON-LD builders for page-level structured data. Pass the result to
 * <Base jsonLd={[...]}>. Organization is added by Base on every page;
 * FAQPage comes from <Faq>; BreadcrumbList from <Breadcrumbs>.
 */
import { site } from '../data/site';

/** Service schema for offer pages (billable-time-capture, what-we-automate, practice areas...). */
export function serviceSchema({
  name,
  description,
  path,
  serviceType = 'Administrative automation for law firms',
}: {
  name: string;
  description: string;
  /** Route, e.g. "/billable-time-capture/" */
  path: string;
  serviceType?: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType,
    url: new URL(path, site.url).href,
    provider: { '@id': `${site.url}/#organization` },
    areaServed: { '@type': 'Country', name: 'United States' },
    audience: { '@type': 'BusinessAudience', audienceType: 'Law firms' },
  };
}
