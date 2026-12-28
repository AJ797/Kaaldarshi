/** Structured data (JSON-LD). Every value must also be true on the visible
    page: no ratings, no reviews, nothing the copy does not say. */
import { isoDate } from './dates.ts';
import { CONTACT_EMAIL } from './site.ts';
import { absoluteUrl } from './urls.ts';
import type { Paper } from './papers.ts';

type Schema = Record<string, unknown>;

const CONTEXT = 'https://schema.org';
/* Where the work is focused so far. Not a limit, and the pages say so. */
const AREA_SERVED = ['India', 'Middle East', 'United States', 'European Union'];

const organizationRef = (site: string) => ({ '@id': absoluteUrl('/#organization', site) });

const founderId = (site: string) => absoluteUrl('/about#founder', site);

/** Escaping "<" keeps copy containing "</script>" inside the data block. */
export const serializeJsonLd = (data: object | object[]): string =>
  JSON.stringify(data).replace(/</g, '\\u003c');

export const organizationSchema = (site: string): Schema => ({
  '@context': CONTEXT,
  '@type': 'Organization',
  ...organizationRef(site),
  name: 'Kaaldarshi',
  url: absoluteUrl('/', site),
  logo: absoluteUrl('/logo.png', site),
  email: CONTACT_EMAIL,
  founder: { '@id': founderId(site) },
});

export const websiteSchema = (site: string): Schema => ({
  '@context': CONTEXT,
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website', site),
  name: 'Kaaldarshi',
  url: absoluteUrl('/', site),
  publisher: organizationRef(site),
});

export const breadcrumbSchema = (
  items: Array<{ name: string; path: string }>,
  site: string
): Schema => ({
  '@context': CONTEXT,
  '@type': 'BreadcrumbList',
  itemListElement: items.map(({ name, path }, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absoluteUrl(path, site),
  })),
});

export const serviceSchema = (
  service: { name: string; description: string; path: string; serviceType: string },
  site: string
): Schema => ({
  '@context': CONTEXT,
  '@type': 'Service',
  name: service.name,
  description: service.description,
  url: absoluteUrl(service.path, site),
  serviceType: service.serviceType,
  provider: organizationRef(site),
  areaServed: AREA_SERVED,
});

export const articleSchema = (
  article: {
    headline: string;
    description: string;
    path: string;
    published: Date;
    updated?: Date;
  },
  site: string
): Schema => ({
  '@context': CONTEXT,
  '@type': 'Article',
  headline: article.headline,
  description: article.description,
  url: absoluteUrl(article.path, site),
  image: absoluteUrl('/og.png', site),
  datePublished: isoDate(article.published),
  dateModified: isoDate(article.updated ?? article.published),
  author: organizationRef(site),
  publisher: organizationRef(site),
});

/** No author: the owner chose not to carry a byline on the papers. */
export const scholarlyArticleSchema = (paper: Paper): Schema => ({
  '@context': CONTEXT,
  '@type': 'ScholarlyArticle',
  headline: paper.title,
  url: paper.href,
  datePublished: paper.date,
  ...(paper.doi && { sameAs: `https://doi.org/${paper.doi}` }),
});

export const personSchema = (site: string): Schema => ({
  '@context': CONTEXT,
  '@type': 'Person',
  '@id': founderId(site),
  name: 'Ariet Jha',
  jobTitle: 'Founder',
  worksFor: organizationRef(site),
});
