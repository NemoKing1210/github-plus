import { readFileSync } from 'node:fs';
import { parseChangelog } from '../../lib/changelog.js';

const releases = parseChangelog(
  readFileSync(new URL('../../../CHANGELOG.md', import.meta.url), 'utf8'),
);

// The README's version badge and the userscript header carry the package
// version; the changelog's newest released entry matches it once a release
// section is written. The first entry is the one the landing page shows.
export default {
  releases,
  latest: releases[0] ?? null,
  unreleased: releases.filter((release) => !release.date),
};
