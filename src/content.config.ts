/* Solutions, industries and insights are data. Routes, navigation, related
   links, the sitemap and structured data all read these collections, so
   adding a page is adding a file. The file name is the URL slug. */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entries = (folder: string) => glob({ pattern: '*.md', base: `./src/content/${folder}` });

/** What every search landing page needs. */
const page = {
  /** Short label for menus and breadcrumbs. */
  name: z.string(),
  /** H1, in the words people search for. */
  title: z.string(),
  seoTitle: z.string().max(60),
  description: z.string().max(155),
  /** The one search this page owns. See the keyword map. */
  primaryQuery: z.string(),
  updated: z.coerce.date().optional(),
};

const pillars = defineCollection({
  loader: entries('pillars'),
  schema: z.object({
    ...page,
    order: z.number(),
    summary: z.string().max(120),
  }),
});

const services = defineCollection({
  loader: entries('services'),
  schema: z.object({
    ...page,
    pillar: reference('pillars'),
    supportingQueries: z.array(z.string()),
    order: z.number(),
    summary: z.string().max(160),
    related: z.array(reference('services')).default([]),
    industries: z.array(reference('industries')).default([]),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

const industries = defineCollection({
  loader: entries('industries'),
  schema: z.object({
    ...page,
    summary: z.string().max(160),
    relatedServices: z.array(reference('services')),
  }),
});

const insights = defineCollection({
  loader: entries('insights'),
  schema: z.object({
    ...page,
    published: z.coerce.date(),
    relatedServices: z.array(reference('services')).default([]),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

/* Anonymised, and only with figures the client has agreed to. Empty until an
   engagement has finished; service pages show nothing until then. */
const caseStudies = defineCollection({
  loader: entries('case-studies'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    services: z.array(reference('services')),
    industry: reference('industries').optional(),
    published: z.coerce.date(),
  }),
});

export const collections = { pillars, services, industries, insights, caseStudies };
