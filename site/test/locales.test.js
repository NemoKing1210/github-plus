import test from 'node:test';
import assert from 'node:assert/strict';
import { LOCALE_NATIVE_NAMES, SUPPORTED_LOCALES } from '../../src/i18n/meta.js';
import { README_SECTIONS } from '../lib/sections.js';
import { assertLocaleParity, collectKeys, loadLocales } from '../lib/validate.js';
import { normalizeBasePath } from '../lib/config.js';

const localesDir = new URL('../src/locales/', import.meta.url);

test('all ten supported locales have a locale file', () => {
  const locales = loadLocales(localesDir);
  assert.deepEqual(Object.keys(locales).sort(), [...SUPPORTED_LOCALES].sort());
});

test('every locale has exactly the English key set', () => {
  assertLocaleParity(loadLocales(localesDir));
});

test('locale names come from the userscript metadata', () => {
  const locales = loadLocales(localesDir);
  for (const code of SUPPORTED_LOCALES) {
    assert.equal(locales[code].meta.name, LOCALE_NATIVE_NAMES[code]);
  }
});

test('feature cards point at canonical documentation anchors', () => {
  const locales = loadLocales(localesDir);
  const ids = new Set(README_SECTIONS.map((section) => section.id));
  for (const [code, value] of Object.entries(locales)) {
    for (const [key, card] of Object.entries(value.landing.features.cards)) {
      assert.ok(ids.has(card.anchor), `${code}: ${key} → ${card.anchor}`);
    }
  }
});

test('parity reports a missing nested key', () => {
  const broken = { en: { a: { b: 'x' } }, ru: { a: {} } };
  assert.throws(() => assertLocaleParity(broken), /ru.*a\.b/);
  assert.deepEqual(collectKeys({ a: { b: 1 }, c: 2 }).sort(), ['a.b', 'c']);
});

test('base path normalization', () => {
  assert.equal(normalizeBasePath('github-plus'), '/github-plus/');
  assert.equal(normalizeBasePath('/github-plus/'), '/github-plus/');
  assert.equal(normalizeBasePath('/'), '/');
});
