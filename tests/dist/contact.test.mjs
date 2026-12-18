import test from 'node:test';
import assert from 'node:assert/strict';
import { NEEDS } from '../../src/lib/contact.ts';
import { attr, h1, page, text, title } from './helpers.mjs';

const form = (html, name) =>
  html.match(new RegExp(`<form[^>]*name="${name}"[\\s\\S]*?</form>`))?.[0] ?? '';

test('/contact posts to Netlify Forms on this origin', () => {
  const contact = form(page('/contact').html, 'contact');
  const tag = /<form[^>]*>/;
  assert.equal(attr(contact, tag, 'method'), 'POST');
  assert.equal(attr(contact, tag, 'action'), '/thanks');
  assert.equal(attr(contact, tag, 'data-netlify'), 'true');
  assert.equal(attr(contact, tag, 'netlify-honeypot'), 'bot-field');
  assert.match(contact, /name="bot-field"/);
});

test('/contact labels every field', () => {
  const contact = form(page('/contact').html, 'contact');
  for (const name of ['name', 'email', 'company', 'need', 'message']) {
    const id = contact.match(new RegExp(`<(?:input|select|textarea)[^>]*\\sname="${name}"[^>]*>`))?.[0]
      .match(/\sid="([^"]+)"/)?.[1];
    assert.ok(id, `no ${name} field`);
    assert.match(contact, new RegExp(`<label[^>]*for="${id}"`), `${name} has no label`);
  }
});

test('/contact offers every need once', () => {
  const contact = form(page('/contact').html, 'contact');
  for (const { value } of NEEDS) {
    assert.equal(contact.split(`value="${value}"`).length - 1, 1, value);
  }
});

test('every form links the privacy page', () => {
  assert.match(form(page('/contact').html, 'contact'), /href="\/privacy"/);
  assert.match(form(page('/udant').html, 'udant-access'), /href="\/privacy"/);
});

test('contact and privacy carry their pinned headings', () => {
  assert.equal(h1(page('/contact').html), 'Contact Kaaldarshi');
  assert.equal(title(page('/contact').html), 'Contact Kaaldarshi');
  assert.equal(h1(page('/privacy').html), 'Privacy');
  assert.equal(title(page('/privacy').html), 'Privacy | Kaaldarshi');
});

test('/thanks fits both forms', () => {
  assert.doesNotMatch(text(page('/thanks').html), /Udant access|access request/i);
});
