/** K Research publications, newest first. Real work only; never padded. */
export interface Paper {
  title: string;
  venue: string;
  /** YYYY-MM */
  date: string;
  href: string;
  /** Short reference shown under the title. */
  ref: string;
  doi?: string;
}

export const papers: Paper[] = [
  {
    title:
      'When Routing Doesn’t Move the Loss: Genre-Associated Routing Specialisation in a 125M-Parameter Hybrid Language Model',
    ref: 'openreview.net/forum?id=uZuaQlxfwG',
    venue: 'TMLR',
    date: '2026-09',
    href: 'https://openreview.net/forum?id=uZuaQlxfwG',
  },
  {
    title:
      'Usable Information Theory: A Framework for Meaning, Utility, and Intelligence in Bounded Agents',
    ref: 'doi 10.5281/zenodo.21063048',
    venue: 'Preprint · Zenodo',
    date: '2026-06',
    href: 'https://zenodo.org/records/21063048',
    doi: '10.5281/zenodo.21063048',
  },
  {
    title:
      'Aham: A Metacognitive Architecture for Latent-Steered Theory-of-Mind in Large Language Models',
    ref: 'doi 10.5281/zenodo.18154827',
    venue: 'Preprint · Zenodo',
    date: '2026-01',
    href: 'https://zenodo.org/records/18154827',
    doi: '10.5281/zenodo.18154827',
  },
];

/** "2026-09" → "Sep 2026" */
export const paperMonth = (paper: Paper): string =>
  new Date(`${paper.date}-01T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
