/** Reads the Solutions collections in menu order. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Pillar = CollectionEntry<'pillars'>;
export type Service = CollectionEntry<'services'>;

export const pillarPath = (pillar: { id: string }) => `/solutions/${pillar.id}`;
export const servicePath = (service: Service) =>
  `/solutions/${service.data.pillar.id}/${service.id}`;

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) =>
  a.data.order - b.data.order;

export const getPillars = async (): Promise<Pillar[]> =>
  (await getCollection('pillars')).sort(byOrder);

export const getServices = async (pillarId?: string): Promise<Service[]> =>
  (await getCollection('services'))
    .filter((service) => !pillarId || service.data.pillar.id === pillarId)
    .sort(byOrder);

/* Astro warns on every lookup in an empty collection, and this one stays empty
   until an engagement has finished, so look for files first. */
const hasCaseStudies = Object.keys(import.meta.glob('/src/content/case-studies/*.md')).length > 0;

export const getCaseStudies = async (serviceId: string) =>
  hasCaseStudies
    ? (await getCollection('caseStudies')).filter((study) =>
        study.data.services.some(({ id }) => id === serviceId)
      )
    : [];

/** Every pillar with its services: the shape menus and the hub need. */
export const getSolutions = async () => {
  const [pillars, services] = await Promise.all([getPillars(), getServices()]);
  return pillars.map((pillar) => ({
    pillar,
    services: services.filter((service) => service.data.pillar.id === pillar.id),
  }));
};
