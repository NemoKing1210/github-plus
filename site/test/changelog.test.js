import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseChangelog, CHANGELOG_GROUPS } from '../lib/changelog.js';

const markdown = readFileSync(new URL('../../CHANGELOG.md', import.meta.url), 'utf8');
const releases = parseChangelog(markdown);

test('every released changelog section becomes a record, newest first', () => {
  const headings = (markdown.match(/^##\s+\[?[^\]]+\]?\s*-\s*\d{4}-\d{2}-\d{2}$/gm) || []).length;
  assert.equal(releases.length, headings);
  for (let index = 1; index < releases.length; index++) {
    assert.ok(releases[index - 1].date >= releases[index].date, 'sorted newest first');
  }
});

test('the newest release matches package.json', () => {
  const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
  assert.equal(releases[0].version, pkg.version);
});

test('release anchors follow GitHub heading slugs', () => {
  const slug = (text) => text.toLowerCase().replace(/[^\w\- ]/g, '').trim().replace(/\s+/g, '-');
  assert.equal(releases[0].anchor, slug(`${releases[0].version} - ${releases[0].date}`));
  for (const release of releases) {
    assert.match(release.anchor, /^[a-z0-9-]+$/);
  }
});

test('groups keep their canonical titles and inline markdown', () => {
  for (const release of releases) {
    for (const group of release.groups) {
      assert.ok(CHANGELOG_GROUPS.includes(group.title), group.title);
      assert.ok(group.items.length > 0, `${release.version} ${group.title}`);
      for (const item of group.items) {
        assert.ok(!item.includes('**') || item.includes('<strong>'), 'inline markdown rendered');
      }
    }
  }
  const documented = releases.some((release) =>
    release.groups.some((group) => group.title === 'Documentation'));
  assert.ok(documented, 'a documentation group exists');
});
