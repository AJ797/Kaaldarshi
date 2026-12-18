/** Article dates: ISO for machines, long form for people. */
export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);

export const longDate = (date: Date): string =>
  date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
