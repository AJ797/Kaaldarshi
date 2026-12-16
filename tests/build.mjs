/* Builds dist/ for the tests with the production origin, so a canonical or
   sitemap URL on the wrong host fails instead of passing by coincidence. */
import { spawnSync } from 'node:child_process';

const { status } = spawnSync('npx astro build', {
  shell: true,
  stdio: 'inherit',
  env: { ...process.env, SITE_URL: 'https://kaaldarshi.systems' },
});
process.exit(status ?? 1);
