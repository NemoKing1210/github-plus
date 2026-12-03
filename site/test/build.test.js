import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SUPPORTED_LOCALES } from '../../src/i18n/meta.js';
import { README_SECTIONS } from '../lib/sections.js';

const siteRoot = fileURLToPath(new URL('..', import.meta.url));
const repoRoot = fileURLToPath(new URL('../..', import.meta.url));
const out = join(siteRoot, '_site');

const decodeEntities = (value) =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

const read = (path) => readFileSync(path, 'utf8');
const localeJson = (code) =>
  JSON.parse(read(join(siteRoot, 'src', 'locales', `${code}.json`)));

before(() => {
  execSync('npm run build', { cwd: siteRoot, stdio: 'pipe' });
});

test('build produces a landing page per locale', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    const copy = localeJson(code);
    assert.match(html, new RegExp(`<html lang="${code}"`));
    assert.ok(html.includes('https://raw.githubusercontent.com/NemoKing1210/github-plus/main/github-plus.user.js'), code);
    assert.ok(decodeEntities(html).includes(copy.landing.hero.title), `${code}: hero title`);
    for (const card of Object.values(copy.landing.features.cards)) {
      assert.ok(html.includes(`/github-plus/${code}/docs/#${card.anchor}`), `${code}: ${card.anchor}`);
    }
  }
});

test('the hero shows the real product and the install action first', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    assert.ok(html.includes('class="hero__shot"'), `${code}: shot`);
    assert.ok(/class="hero__shot"[\s\S]*file-browser\.png/.test(html), `${code}: file listing`);
    assert.ok(/class="button button--primary" href="https:\/\/raw\.githubusercontent\.com\/NemoKing1210\/github-plus\/main\/github-plus\.user\.js"/.test(html), `${code}: install button`);
    assert.ok(!html.includes('class="hero__note"'), `${code}: no eyebrow above the headline`);
  }
});

test('the feature grid links every card to its section', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    const copy = localeJson(code);
    assert.ok(html.includes('class="features"'), `${code}: grid`);
    assert.equal((html.match(/class="feature__icon"/g) || []).length, 13, `${code}: thirteen cards`);
    for (const [key, card] of Object.entries(copy.landing.features.cards)) {
      assert.ok(decodeEntities(html).includes(`class="feature__title">${card.title}`), `${code}: ${key} title`);
      assert.ok(html.includes(`href="/github-plus/${code}/docs/#${card.anchor}"`), `${code}: ${key} link`);
    }
    assert.ok(html.includes('class="feature feature--lead"'), `${code}: gallery leads`);
  }
});

test('the screenshot gallery is a lightbox of the ten captures', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    const copy = localeJson(code);
    assert.equal((html.match(/class="shot__frame"/g) || []).length, 10, `${code}: ten shots`);
    assert.ok(html.includes('class="shot__caption"'), `${code}: caption over the image`);
    assert.ok(html.includes('data-lightbox-caption='), `${code}: captioned lightbox`);
    assert.ok(html.includes('data-lightbox-close'), `${code}: lightbox close`);
    assert.ok(
      html.includes(`data-lightbox-close aria-label="${copy.landing.shots.close}"`),
      `${code}: labeled close button`,
    );
    const captions = Object.entries(copy.landing.shots)
      .filter(([key]) => key.endsWith('Caption'))
      .map(([, value]) => value);
    for (const caption of captions) {
      assert.ok(decodeEntities(html).includes(caption), `${code}: ${caption}`);
    }
  }
});

test('install steps, managers table and raw URL are on every landing page', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    const copy = localeJson(code);
    assert.ok(html.includes('class="steps"'), `${code}: steps`);
    assert.equal((html.match(/class="steps__num"/g) || []).length, 3, `${code}: three steps`);
    for (const manager of ['Tampermonkey', 'Violentmonkey', 'ScriptCat']) {
      assert.ok(html.includes(`<th scope="row">${manager}`), `${code}: ${manager} row`);
    }
    assert.ok(html.includes(`<th scope="col">${copy.landing.install.managerColumn}`), `${code}: manager column`);
    assert.ok(html.includes('id="raw-url"'), `${code}: raw url field`);
    assert.ok(html.includes('data-copy-target="raw-url"'), `${code}: copy button`);
    assert.ok(html.includes(copy.landing.install.autoUpdate), `${code}: update note`);
  }
});

test('every inline glyph carries the sized icon class', () => {
  // The SVG macro emits 16px only through `.icon`; a bare <svg class="icon">
  // without a size rule falls back to its intrinsic 24px Heroicons viewBox and
  // can stretch inside a flex row (the download arrow once filled the button).
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    const icons = html.match(/<svg class="icon"/g) || [];
    assert.ok(icons.length >= 20, `${code}: icon glyphs rendered`);
    assert.ok(!/<svg class="icon[^"]*"[^>]*style=/i.test(html), `${code}: no inline size overrides`);
    assert.ok(!/viewBox="0 0 17 17"/.test(html), `${code}: no glyph from the old hand-drawn set`);
    assert.ok(!/<svg [^>]*viewBox="0 0 24 24"[^>]*stroke-width="2"/.test(html), `${code}: every glyph uses the Heroicons 1.5 stroke`);
  }
});

test('the site glyphs come from Heroicons', () => {
  const macro = read(join(siteRoot, 'src', '_includes', 'partials', 'icons.njk'));
  assert.match(macro, /viewBox="0 0 24 24"/, 'Heroicons 24px grid');
  assert.match(macro, /stroke-width="1.5"/, 'Heroicons outline stroke');
  // Spot-check a few path bodies copied from the package so a rename of a key
  // cannot silently swap in a glyph from another set.
  for (const path of [
    'M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3', // arrow-right
    'm4.5 12.75 6 6 9-13.5', // check
    'M6 18 18 6M6 6l12 12', // x-mark
    'm21 21-5.197-5.197', // magnifying-glass
    'M21.752 15.002', // moon
  ]) {
    assert.ok(macro.includes(path), `Heroicons path present: ${path}`);
  }
});

test('the feature cards underline only their Learn more label', () => {
  const css = read(join(siteRoot, 'src', 'assets', 'styles.css'));
  assert.match(css, /\.feature__link \.feature__more \{/i, 'the label has its own underline rule');
  assert.ok(
    !/\.feature:hover[^\{]*\{/i.test(css.match(/\.feature:hover[^\{]*\{[^}]*\}/)?.[0] ?? '') ||
      !/text-decoration/i.test(css.match(/\.feature:hover[^\{]*\{[^}]*\}/)?.[0] ?? ''),
    'the card hover does not add an underline',
  );
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    assert.equal((html.match(/class="feature__more"/g) || []).length, 13, `${code}: label wrapped`);
    assert.ok(!html.includes('feature__link">' + localeJson(code).landing.features.learnMore), `${code}: label is its own span`);
  }
});

test('the other Plus scripts render as a directory of rows', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    const copy = localeJson(code);
    assert.equal((html.match(/class="family__row"/g) || []).length, 5, `${code}: five scripts`);
    for (const [slug, script] of Object.entries(copy.landing.family.scripts)) {
      assert.ok(html.includes(`href="https://github.com/NemoKing1210/${slug}"`), `${code}: ${slug} repo`);
      assert.ok(html.includes(`class="family__name">${script.name}`), `${code}: ${slug} name`);
      assert.ok(decodeEntities(html).includes(script.desc), `${code}: ${slug} description`);
      assert.ok(
        html.includes(`aria-label="${copy.landing.family.install} ${script.name}"`),
        `${code}: ${slug} labeled install`,
      );
    }
  }
});

test('the changelog page mirrors CHANGELOG.md in every locale', () => {
  const changelog = read(join(repoRoot, 'CHANGELOG.md'));
  const versions = [...changelog.matchAll(/^##\s+\[?([^\]]+)\]?\s*-\s*(\d{4}-\d{2}-\d{2})$/gm)];
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'changelog', 'index.html'));
    const copy = localeJson(code);
    assert.match(html, new RegExp(`<html lang="${code}"`));
    assert.ok(html.includes('class="container changelog-page"'), `${code}: page wrapper`);
    assert.ok(html.includes(copy.changelog.title), `${code}: title`);
    assert.ok(html.includes(copy.changelog.hint), `${code}: hint`);
    for (const [, version] of versions) {
      assert.ok(html.includes(`v${version}`), `${code}: v${version}`);
    }
    assert.ok(html.includes('release--latest'), `${code}: latest card`);
    assert.ok(
      html.includes('href="https://github.com/NemoKing1210/github-plus/blob/main/CHANGELOG.md"'),
      `${code}: changelog target`,
    );
  }
});

test('the header shows the userscript version on every page', () => {
  const version = JSON.parse(read(join(repoRoot, 'package.json'))).version;
  for (const code of SUPPORTED_LOCALES) {
    for (const file of [`${code}/index.html`, `${code}/docs/index.html`, `${code}/changelog/index.html`]) {
      const html = read(join(out, file));
      assert.ok(html.includes('class="wordmark__version"'), `${file}: version chip`);
      assert.ok(html.includes(`v${version}`), `${file}: version ${version}`);
    }
  }
  const notFound = read(join(out, '404.html'));
  assert.ok(notFound.includes(`v${version}`), '404: version');
});

test('the header collapses into a menu button on small screens', () => {
  for (const code of SUPPORTED_LOCALES) {
    for (const file of [`${code}/index.html`, `${code}/docs/index.html`, `${code}/changelog/index.html`]) {
      const html = read(join(out, file));
      const copy = localeJson(code);
      assert.ok(html.includes('data-site-menu'), `${file}: toggle`);
      assert.ok(html.includes('aria-controls="site-nav"'), `${file}: toggle controls the nav`);
      assert.ok(html.includes('aria-expanded="false"'), `${file}: starts closed`);
      assert.ok(html.includes(`aria-label="${copy.ui.menu}"`), `${file}: labeled toggle`);
    }
  }
  const js = read(join(siteRoot, 'src', 'assets', 'site.js'));
  assert.ok(js.includes('data-site-menu'), 'script wires the toggle');
  assert.ok(js.includes('Escape'), 'script closes on Escape');
  assert.ok(/\.site-nav\.is-open\s*\{\s*display:\s*flex/.test(read(join(siteRoot, 'src', 'assets', 'styles.css'))), 'CSS has an open state');
});

test('the theme picker opens a dropdown of auto, light and dark on every page', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    const copy = localeJson(code);
    assert.ok(html.includes('class="theme-picker"'), `${code}: picker`);
    assert.ok(html.includes('role="menuitemradio"'), `${code}: menu items`);
    for (const value of ['auto', 'light', 'dark']) {
      assert.ok(html.includes(`data-theme-option value="${value}"`), `${code}: ${value} option`);
    }
    for (const label of [copy.ui.themeAuto, copy.ui.themeLight, copy.ui.themeDark]) {
      assert.ok(html.includes(`<span>${label}</span>`), `${code}: ${label}`);
    }
    assert.ok(!html.includes('<select data-theme-select'), `${code}: no native select`);
  }
  const base = read(join(siteRoot, 'src', '_includes', 'layouts', 'base.njk'));
  assert.ok(base.includes('localStorage.getItem'), 'the head script restores the theme before paint');
  const js = read(join(siteRoot, 'src', 'assets', 'site.js'));
  assert.ok(js.includes('data-theme-option'), 'the script wires the dropdown options');
  assert.ok(/theme-picker[\s\S]*open = false/.test(js) || js.includes('picker.open = false'), 'the script closes the menu');
});

test('root page redirects by browser language', () => {
  const html = read(join(out, 'index.html'));
  assert.ok(html.includes('location.replace'));
  assert.ok(html.includes('"zh-cn":"zh-CN"'));
  assert.ok(html.includes('<noscript>') || html.includes('./en/'));
  assert.ok(html.includes('hreflang="x-default"'));
});

test('404 links to every language and is not indexed', () => {
  const html = read(join(out, '404.html'));
  for (const code of SUPPORTED_LOCALES) {
    assert.ok(html.includes(`/github-plus/${code}/`), code);
  }
  assert.match(html, /^<!doctype html>/i, '404 is a full document');
  assert.match(html, /<html lang="en"/, '404 declares its language');
  assert.ok(/assets\/styles\.css\?v=[a-f0-9]{8}/.test(html), '404 loads the stylesheet');
  assert.ok(html.includes('class="site-header"'), '404 renders the site header');
  assert.ok(html.includes('class="site-footer"'), '404 renders the site footer');
  assert.ok(html.includes('<meta name="robots" content="noindex">'), '404 is not indexed');
});

test('static assets and the ten screenshots are present', () => {
  for (const file of ['styles.css', 'tokens.css', 'site.js', 'favicon.svg']) {
    assert.ok(existsSync(join(out, 'assets', file)), file);
  }
  for (const file of [
    'file-browser.png',
    'image-gallery.png',
    'translation.png',
    'command-palette.png',
    'quick-preview.png',
    'context-menu.png',
    'commit-badges.png',
    'issue-avatars.png',
    'similar-repositories.png',
    'settings-panel.png',
  ]) {
    assert.ok(existsSync(join(out, 'assets', 'screenshots', file)), file);
  }
});

test('build produces a full docs page per locale', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'docs', 'index.html'));
    assert.match(html, new RegExp(`<html lang="${code}"`));
    for (const section of README_SECTIONS) {
      assert.ok(html.includes(`id="${section.id}"`), `${code}: ${section.id}`);
      assert.ok(html.includes(`href="#${section.id}"`), `${code}: toc ${section.id}`);
    }
    assert.ok(!html.includes('raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots'), code);
    const markdown = read(join(repoRoot, code === 'en' ? 'README.md' : `README.${code}.md`));
    const firstH2 = /^## (.+)$/m.exec(markdown)?.[1];
    assert.ok(firstH2, code);
    assert.ok(decodeEntities(html).includes(firstH2), `${code}: ${firstH2}`);
    assert.ok(html.includes('/github-plus/assets/screenshots/'), `${code}: local screenshots`);
  }
});

test('docs search, progress and collapse are wired', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'docs', 'index.html'));
    const copy = localeJson(code);
    assert.ok(html.includes('data-docs-toc'), `${code}: data-docs-toc`);
    assert.ok(html.includes('data-docs-progress'), `${code}: progress`);
    assert.ok(html.includes('data-docs-filter'), `${code}: search field`);
    assert.ok(html.includes(`placeholder="${copy.ui.search}"`), `${code}: search placeholder`);
    assert.ok(html.includes('aria-controls="docs-toc-list"'), `${code}: collapsible`);
    assert.ok(html.includes('data-docs-filter-clear'), `${code}: clear button`);
    assert.ok(html.includes(`aria-label="${copy.ui.clearSearch}"`), `${code}: clear label`);
    assert.ok(html.includes(`data-search-count="${copy.ui.searchCount}"`), `${code}: result count template`);
  }
});

test('pages carry canonical, hreflang and social metadata', () => {
  const pages = [];
  for (const code of SUPPORTED_LOCALES) {
    pages.push([`${code}/index.html`, `https://nemoking1210.github.io/github-plus/${code}/`]);
    pages.push([`${code}/docs/index.html`, `https://nemoking1210.github.io/github-plus/${code}/docs/`]);
    pages.push([`${code}/changelog/index.html`, `https://nemoking1210.github.io/github-plus/${code}/changelog/`]);
  }
  for (const [file, url] of pages) {
    const html = read(join(out, file));
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`), file);
    assert.equal((html.match(/rel="alternate"/g) || []).length, 11, file);
    assert.ok(html.includes(`<meta property="og:url" content="${url}">`), file);
    assert.ok(html.includes('assets/screenshots/file-browser.png'), file);
    assert.ok(/assets\/styles\.css\?v=[a-f0-9]{8}/.test(html), file);
  }
});

test('sitemap and robots point at all localized pages', () => {
  const sitemap = read(join(out, 'sitemap.xml'));
  assert.equal((sitemap.match(/<loc>/g) || []).length, 30);
  assert.ok(sitemap.includes('https://nemoking1210.github.io/github-plus/ja/docs/'));
  const robots = read(join(out, 'robots.txt'));
  assert.ok(robots.includes('Sitemap: https://nemoking1210.github.io/github-plus/sitemap.xml'));
});

test('docs images keep the README alt text', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'docs', 'index.html'));
    const markdown = read(join(repoRoot, code === 'en' ? 'README.md' : `README.${code}.md`));
    const alt = /!\[([^\]]+)\]\([^)]*docs\/screenshots\/settings-panel\.png\)/.exec(markdown)?.[1];
    assert.ok(alt, `${code}: README alt text`);
    assert.ok(
      html.includes(`alt="${alt.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"`),
      `${code}: docs image alt`,
    );
  }
});
