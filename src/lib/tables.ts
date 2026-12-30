/* Markdown has no way to mark a row's header or to name a table, so both are
   added to the rendered HTML. The wrapper scrolls on small screens, and can be
   reached and scrolled with the keyboard. */

const label = (headingHtml: string) =>
  headingHtml.replace(/<[^>]+>/g, '').replace(/"/g, '&quot;').replace(/\s+/g, ' ').trim();

/** Wraps each table in a region named after the heading above it. */
export function accessibleTables(html: string): string {
  let heading = '';
  return html.replace(
    /<h[23][^>]*>([\s\S]*?)<\/h[23]>|<table[\s\S]*?<\/table>/g,
    (block: string, headingHtml?: string) => {
      if (headingHtml !== undefined) {
        heading = label(headingHtml);
        return block;
      }
      const table = block
        .replace(/<th(?=[\s>])/g, '<th scope="col"')
        .replace(/(<tr[^>]*>\s*)<td([^>]*)>([\s\S]*?)<\/td>/g, '$1<th scope="row"$2>$3</th>');
      const name = heading ? `Table: ${heading}` : 'Table';
      return `<section class="table-scroll" tabindex="0" aria-label="${name}">${table}</section>`;
    }
  );
}
