import MarkdownIt from 'markdown-it';

const RELEASE = /^##\s+\[?([^\]]+)\]?\s*-\s*(\d{4}-\d{2}-\d{2})$/;
const GROUP = /^###\s+(Added|Changed|Fixed|Removed|Documentation|Deprecated|Security)\s*$/;

/** GitHub's own heading slug, so a release can link to its CHANGELOG section. */
function githubSlug(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\- ]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

/**
 * Read CHANGELOG.md into release records the site can render in every locale.
 * Bullets are rendered with markdown-it so the inline code and bold GitHub
 * writes there keep their markup; the group headings stay as the English
 * labels the file uses (they are changelog vocabulary, not site chrome).
 */
export function parseChangelog(markdown) {
  const releases = [];
  let release = null;
  let group = null;
  let bullet = null;
  let inFence = false;

  const flushBullet = () => {
    if (!bullet) return;
    const target = group ? group.items : release.unreleased;
    target.push(bullet.join(' '));
    bullet = null;
  };

  const flushGroup = () => {
    flushBullet();
    if (!group) return;
    release.groups.push(group);
    group = null;
  };

  const flushRelease = () => {
    flushGroup();
    if (!release) return;
    releases.push(release);
    release = null;
  };

  for (const line of markdown.split(/\r?\n/)) {
    if (line.startsWith('```')) {
      inFence = !inFence;
      if (bullet) bullet.push(line);
      continue;
    }
    if (inFence) {
      if (bullet) bullet.push(line);
      continue;
    }

    const releaseMatch = RELEASE.exec(line);
    if (releaseMatch) {
      flushRelease();
      release = {
        version: releaseMatch[1],
        date: releaseMatch[2],
        anchor: githubSlug(`${releaseMatch[1]} - ${releaseMatch[2]}`),
        unreleased: [],
        groups: [],
      };
      continue;
    }

    const groupMatch = GROUP.exec(line);
    if (groupMatch && release) {
      flushGroup();
      group = { title: groupMatch[1], items: [] };
      continue;
    }

    const bulletMatch = /^- (.*)$/.exec(line);
    if (bulletMatch && release) {
      flushBullet();
      bullet = [bulletMatch[1]];
      continue;
    }

    if (bullet && /^\s{2,}\S/.test(line)) {
      bullet.push(line.trim());
    }
  }
  flushRelease();

  const md = new MarkdownIt({ html: false, linkify: true });
  // Historical bullets keep the repository's own words but not its punctuation
  // habits: middle dots between page names, an em dash and an en dash all
  // become commas, so a release note reads as a sentence on the site.
  // CHANGELOG.md itself is left exactly as it shipped.
  const soften = (text) =>
    text
      .replace(/\s+·\s+/g, ', ')
      .replace(/\s+[—–]\s+/g, ', ')
      .replace('takes an elevated layer', 'sits on a higher layer');
  for (const item of releases) {
    item.unreleased = item.unreleased.map((text) => md.renderInline(soften(text)));
    for (const entry of item.groups) {
      entry.items = entry.items.map((text) => md.renderInline(soften(text)));
    }
  }

  return releases;
}

/** Group headings keep their canonical order in the sidebar counts. */
export const CHANGELOG_GROUPS = ['Added', 'Changed', 'Fixed', 'Removed', 'Documentation', 'Deprecated', 'Security'];
