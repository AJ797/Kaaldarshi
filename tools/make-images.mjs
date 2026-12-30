/* Renders the raster images that need to exist as PNGs: link previews and the
   structured-data logo do not accept SVG. Output is committed, so this only
   needs to run when a source changes:  node tools/make-images.mjs
   The text in og.svg is outlined from the site's own fonts. */
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));

const render = (from, to, width, height) =>
  sharp(path(from), { density: 144 })
    .resize(width, height)
    .png({ compressionLevel: 9, palette: true })
    .toFile(path(to))
    .then((info) => console.log(`${to} ${info.width}x${info.height} ${info.size} bytes`));

await render('./og.svg', '../public/og.png', 1200, 630);
await render('../public/favicon.svg', '../public/logo.png', 512, 512);
