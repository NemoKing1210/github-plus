import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { BLOB_BASE, RAW_BASE } from '../lib/config.js';
import { README_SECTIONS } from '../lib/sections.js';
import {
  parseDocs,
  rewriteHref,
  rewriteImage,
  stripGeneratedHeader,
} from '../lib/docs.js';
import { SUPPORTED_LOCALES } from '../../src/i18n/meta.js';

const readme = (code) => {
  const name = code === 'en' ? 'README.md' : `README.${code}.md`;
  return readFileSync(fileURLToPath(new URL(`../../${name}`, import.meta.url)), 'utf8');
};

test('relative links become GitHub blob links', () => {
  assert.equal(
    rewriteHref('docs/ARCHITECTURE.md#verifying-x-selectors', { blobBase: BLOB_BASE }),
    `${BLOB_BASE}/docs/ARCHITECTURE.md#verifying-x-selectors`,
  );
  assert.equal(rewriteHref('LICENSE', { blobBase: BLOB_BASE }), `${BLOB_BASE}/LICENSE`);
  assert.equal(rewriteHref('https://example.com', { blobBase: BLOB_BASE }), 'https://example.com');
  assert.equal(rewriteHref('#install', { blobBase: BLOB_BASE }), '#install');
  assert.equal(rewriteHref('mailto:a@b.c', { blobBase: BLOB_BASE }), 'mailto:a@b.c');
});

test('raw screenshot URLs become local asset URLs', () => {
  assert.equal(
    rewriteImage(`${RAW_BASE}/docs/screenshots/translation.png`, {
      rawBase: RAW_BASE,
      assetBase: '/github-plus/assets/',
    }),
    '/github-plus/assets/screenshots/translation.png',
  );
  assert.equal(
    rewriteImage('https://example.com/a.png', { rawBase: RAW_BASE, assetBase: '/github-plus/assets/' }),
    'https://example.com/a.png',
  );
});

test('generated README header is stripped and required', () => {
  const text = '# GitHub Plus\n\n<!-- gp:readme -->\nbadge\n<!-- /gp:readme -->\n\n## Quick install\n';
  assert.equal(stripGeneratedHeader(text).includes('<!-- gp:readme -->'), false);
  assert.throws(() => stripGeneratedHeader('# GitHub Plus\n'), /gp:readme/);
});

test('all localized READMEs parse to the same canonical heading ids', () => {
  for (const code of SUPPORTED_LOCALES) {
    const { html, toc } = parseDocs(readme(code), { locale: code, basePath: '/github-plus/' });
    assert.deepEqual(
      toc.map((section) => section.id),
      README_SECTIONS.filter((section) => section.level === 2).map((section) => section.id),
    );
    for (const section of README_SECTIONS) {
      assert.ok(html.includes(`id="${section.id}"`), `${code}: ${section.id}`);
    }
    assert.ok(!html.includes(`${RAW_BASE}/docs/screenshots`), code);
    assert.ok(html.includes('/github-plus/assets/screenshots/'), code);
  }
});

test('every README carries the generated header markers and the website line', () => {
  for (const code of SUPPORTED_LOCALES) {
    const text = readme(code);
    assert.ok(text.startsWith('<!-- gp:readme -->'), `${code}: opens with the marker`);
    assert.ok(text.includes('<!-- /gp:readme -->'), `${code}: closes the marker`);
    assert.ok(
      text.includes('https://nemoking1210.github.io/github-plus/'),
      `${code}: links the website`,
    );
  }
});

test('English heading text must match the section map', () => {
  const markdown = readme('en').replace('## License', '## Licence');
  assert.throws(() => parseDocs(markdown, { locale: 'en' }), /Licence|License/);
});

test('a removed required heading fails the build', () => {
  const markdown = readme('en').replace('### File icons', '');
  assert.throws(() => parseDocs(markdown, { locale: 'en' }), /heading|File icons/i);
});
