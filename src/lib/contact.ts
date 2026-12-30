/** What an enquiry can be about. Service pages link to /contact?need=<value>. */
export interface Need {
  value: string;
  label: string;
}

export const SOLUTION_NEEDS: readonly Need[] = [
  { value: 'solutions-data-engineering', label: 'Data engineering' },
  { value: 'solutions-business-systems', label: 'ERP, CRM or custom software' },
  { value: 'solutions-analytics-ai', label: 'Analytics and AI' },
  { value: 'solutions-operational-intelligence', label: 'Operational intelligence' },
  { value: 'solutions-platform-operations', label: 'Platform, MLOps or LLMOps' },
  { value: 'solutions-strategy', label: 'Strategy, audit or roadmap' },
];

export const OTHER_NEEDS: readonly Need[] = [
  { value: 'udant', label: 'Udant access' },
  { value: 'research', label: 'Research' },
  { value: 'other', label: 'Something else' },
];

export const NEEDS: readonly Need[] = [...SOLUTION_NEEDS, ...OTHER_NEEDS];

/** The query string is untrusted: only a listed value ever selects an option. */
export const pickNeed = (param: string | null, allowed: readonly string[]): string | null =>
  param !== null && allowed.includes(param) ? param : null;
