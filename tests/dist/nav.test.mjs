import test from 'node:test';
import assert from 'node:assert/strict';
import { PILLARS, SERVICES } from '../fixtures/solutions.mjs';
import { attr, pages, text } from './helpers.mjs';

const between = (html, open, close) => {
  const start = html.search(open);
  return start < 0 ? '' : html.slice(start, html.indexOf(close, start));
};

const MENU = ['/industries/logistics', '/udant', '/k-research', '/insights', '/about', '/contact'];

for (const { path, html } of pages()) {
  test(`${path} header reaches the whole site`, () => {
    const header = between(html, /<header[^>]*class="site-head"/, '</header>');
    for (const href of [...MENU, '/solutions', ...PILLARS.map((p) => p.path), ...SERVICES.map((s) => s.path)]) {
      assert.ok(header.includes(`href="${href}"`), `header has no link to ${href}`);
    }
  });

  test(`${path} header puts Solutions, Udant, Research, Insights, About, Contact in order`, () => {
    const header = between(html, /<header[^>]*class="site-head"/, '</header>');
    const at = ['/solutions', '/udant', '/k-research', '/insights', '/about', '/contact'].map((href) =>
      header.indexOf(`href="${href}"`),
    );
    assert.ok(at.every((i, n) => i >= 0 && (n === 0 || i > at[n - 1])), `order was ${at.join(', ')}`);
  });

  test(`${path} menus are buttons with a link to fall back on`, () => {
    for (const [button, panel] of [
      ['nav-solutions-btn', 'solutions-panel'],
      ['nav-menu-btn', 'mobile-menu'],
    ]) {
      const tag = new RegExp(`<button[^>]*class="[^"]*${button}[^"]*"[^>]*>`);
      assert.equal(attr(html, tag, 'aria-controls'), panel);
      assert.equal(attr(html, tag, 'aria-expanded'), 'false');
      assert.match(html, new RegExp(`<div[^>]*id="${panel}"[^>]*\\shidden`));
    }
    assert.equal(attr(html, /<a[^>]*class="[^"]*nav-solutions-link[^"]*"[^>]*>/, 'href'), '/solutions');
    assert.equal(attr(html, /<a[^>]*class="[^"]*nav-menu-link[^"]*"[^>]*>/, 'href'), '#site-footer-nav');
  });

  test(`${path} footer lists the main pages`, () => {
    const footer = between(html, /<nav[^>]*id="site-footer-nav"/, '</nav>');
    for (const href of [...PILLARS.map((p) => p.path), ...MENU, '/privacy']) {
      assert.ok(footer.includes(`href="${href}"`), `footer has no link to ${href}`);
    }
  });

  test(`${path} carries the brand copyright and accurate OPC legal name where required`, () => {
    const copy = text(html);
    assert.ok(copy.includes('© Kaaldarshi Systems'));
    assert.doesNotMatch(copy, /Kaaldarshi Pvt Ltd/);
    assert.equal(copy.includes('Kaaldarshi (OPC) Private Limited'), path === '/' || path === '/privacy');
  });
}
