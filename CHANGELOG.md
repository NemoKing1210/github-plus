# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.36.1] - 2026-12-03

### Changed

- The README and its nine translations follow the layout of the author's other
  Plus scripts: a centered header with the project icon, the badges and the
  language switcher, Quick install first, Screenshots after Updates, and new
  **Contributing**, **Security** and **More Plus scripts** sections. The
  internal "How the gallery is built" walkthrough moved out of the READMEs;
  `docs/ARCHITECTURE.md` stays its home.

[0.36.1]: https://github.com/NemoKing1210/github-plus/compare/v0.36.0...v0.36.1

## [0.36.0] - 2026-12-03

### Changed

- The settings panel is now a full-height rail docked to the right edge. The
  page shifts aside and stays usable while settings are open; there is no
  scrim and no scroll lock. The open page's icon, title and description sit in
  a fixed band above the scrolling body.
- The rail is drag-resizable (mouse and keyboard) between 360 and 960 px,
  opens at 720 px and remembers its width across reloads. Below 1100 px of
  window width it takes the full viewport instead and the page does not shift.
- Settings key bindings (`/`, `Ctrl`/`Cmd`+`K`, `Escape`) act only while focus
  is inside the rail, so GitHub's own shortcuts keep working on the page beside
  it. Toasts raised while the rail is open appear over the visible page.

[0.36.0]: https://github.com/NemoKing1210/github-plus/compare/v0.35.0...v0.36.0

## [0.35.0] - 2026-12-03

### Added

- A project website at
  [nemoking1210.github.io/github-plus](https://nemoking1210.github.io/github-plus/),
  built with Eleventy and styled in GitHub's own Primer design language (light
  and dark, mobile and desktop). Every locale has a landing page with thirteen
  feature cards and ten screenshots in a lightbox gallery, a documentation page
  rendered from that locale's README with an instant search and a table of
  contents, and a changelog page rendered from `CHANGELOG.md` with links back
  to each release. The root redirects to the visitor's browser language.
- GitHub Pages deployment through `.github/workflows/pages.yml`, and the site's
  own build-and-test suite runs in CI next to the userscript build.
- The documentation page's table of contents has a search field with GitHub's
  own look: a leading magnifier, a clear button, a `/` shortcut that focuses it
  from anywhere on the page, a live count of matched sections and `Esc` to
  empty it. The theme choice is now a button that opens a dropdown instead of a
  native select, and every inline icon is sized explicitly so a glyph can never
  stretch its button. The landing page's lead feature card keeps the grid's
  gap, and a feature card's hover underlines only its **Learn more** label
  instead of the whole card.
- Every icon on the website now comes from Heroicons 2.2.0 (MIT), inlined at
  build time as 24px outline paths, so the landing cards, install steps,
  theme picker and documentation search share one glyph set.

### Documentation

- Every README now links the website from a **Website** badge and a line under
  the language switcher, the features section opens with a short lead
  paragraph, and the license links the attribution file by a readable name.

[0.35.0]: https://github.com/NemoKing1210/github-plus/compare/v0.34.1...v0.35.0

## [0.34.1] - 2026-11-27

### Documentation

- Added a **Screenshots** section to the README and its nine translations: ten
  captures of the userscript running on live GitHub pages (settings panel, file
  listing, image gallery, command palette, quick preview, file context menu,
  commit badges, issue-list avatars, translation and similar repositories),
  stored under `docs/screenshots/`.

[0.34.1]: https://github.com/NemoKing1210/github-plus/compare/v0.34.0...v0.34.1

## [0.34.0] - 2026-11-24

### Added

- Author avatars in the Issues and Pull Requests lists: every row now shows the
  author's 16px round avatar immediately before their login, in GitHub's own
  metadata line, on the repository lists and the account dashboards alike.
  Clicking the name still filters the list by that author, and a bot or app
  account with no avatar route keeps its plain login. The feature has its own
  **Issues** settings page.

[0.34.0]: https://github.com/NemoKing1210/github-plus/compare/v0.33.3...v0.34.0

## [0.33.3] - 2026-11-24

### Changed

- On a release page, the **Translate** action now sits in the release's own
  header — a small labelled button in the title's action group, in front of
  **Compare**, with the same 28px height and a clear gap between them — instead
  of an icon or a bar above the notes. Translating still replaces and restores
  the notes in place; a page without that action group keeps the title row as
  its host.

[0.33.3]: https://github.com/NemoKing1210/github-plus/compare/v0.33.2...v0.33.3

## [0.33.2] - 2026-11-23

### Added

- On the GitHub feed, a release card now carries the **Translate** action in its
  own header, beside the kebab menu: one icon on the card translates every
  release body in it — grouped releases included — and **Show original**
  restores all of them. The actor line, timestamp and reaction footer are left
  alone, and the card no longer gets a bar above the text.

[0.33.2]: https://github.com/NemoKing1210/github-plus/compare/v0.33.1...v0.33.2

## [0.33.1] - 2026-11-23

### Changed

- The **Similar repositories** panel now reads like one of GitHub's own sidebar
  lists — Contributors, Releases, Packages — instead of a stack of custom
  cards: borderless rows with a 20px round owner avatar, `owner/name` in the
  link colour, a description clamped to two lines, and a muted meta row with
  the language swatch, star and fork counts labelled for assistive tech, the
  match percentage and a neutral archived label. The hover is the same neutral
  fill Primer uses for its list items, and **View more** is a standard
  secondary button.
- The similar-repositories panel now shows skeleton rows while a page loads —
  in the shape of a result, so the sidebar keeps its height instead of jumping —
  and appends one placeholder row while **View more** fetches the next page.
  The loading line is announced to assistive tech instead of drawn.

### Fixed

- **View more** in the similar-repositories panel now appends the next page to
  the rows already shown instead of replacing them, is disabled while that page
  loads, and returns focus to itself. A failed deeper page keeps the rows the
  reader already has and drops the button.
- Changing **Results per page** (or the data source) now takes effect on the
  next open instead of showing the previous page size from the session cache.
- The rate-limited message no longer ends with an empty reset time when the
  provider does not report one.
- The language swatch of a similar repository used an undeclared token and
  never rendered a color; the panel now carries GitHub Linguist's palette for
  its known languages and falls back to muted text for any other.

[0.33.1]: https://github.com/NemoKing1210/github-plus/compare/v0.33.0...v0.33.1

## [0.33.0] - 2026-11-23

### Added

- A **Similar repositories** panel in the sidebar of every public repository
  page, with owner/name, description, language color, stars, forks, an archived
  label and a relative match percentage, plus **View more** paging. The data
  source is selectable: **GitHub** (the default) searches by topics and primary
  language through the API, while **SimRepo** shows a third party's prebuilt
  similarity data. Loading, no results, not in the dataset, a reached lookup
  limit and a failed request each render their own line, and a private or
  unknown-visibility repository sends no request and shows no panel.
- A **Discovery** settings page for the panel: master switch, data source,
  results per page and cache lifetime.

### Changed

- The development guide asks for Node.js 22, matching `package.json` and
  `.nvmrc`, and its manual test checklist now covers the folder tree, commit
  badges, translation and the command palette.

[0.33.0]: https://github.com/NemoKing1210/github-plus/compare/v0.32.0...v0.33.0

## [0.32.0] - 2026-11-18

### Added

- The folder context menu offers **Expand** and **Collapse** for a folder row
  of the repository listing, driving the same disclosure as the row's chevron
  and following its live state. Sidebar-tree folders, folder links in rendered
  markdown and every folder while **Expandable folders** is off keep the plain
  menu.

[0.32.0]: https://github.com/NemoKing1210/github-plus/compare/v0.31.1...v0.32.0

## [0.31.1] - 2026-11-18

### Fixed

- The folder context menu appears on a repository home page again: the
  repository path was only recognized when a segment followed the repository
  name, so the listing at `/owner/repo` resolved no folder. A collapsed
  single-child folder row now also copies its own name (`workflows`) instead of
  the whole chain GitHub prints (`.github/workflows`)

[0.31.1]: https://github.com/NemoKing1210/github-plus/compare/v0.31.0...v0.31.1

## [0.31.0] - 2026-11-18

### Added

- Folders get their own context menu: right-clicking a folder row in the
  repository listing, a folder in the sidebar file tree or a folder link in
  rendered markdown offers open, open in a new tab, copy link, copy path and
  copy name. Submodules, the repository root and links into another
  repository keep the browser's menu, and the folder tree's nested rows work
  like native rows
- **Copy name** joins both menus, so the entry's own name reaches the clipboard
  without the directory prefix
- The size column shows a loading placeholder while a file's size is being
  probed, so a row that is still loading reads differently from one whose size
  is unknown. The placeholder leaves the slot as soon as the probe answers,
  whether it found a size or not

[0.31.0]: https://github.com/NemoKing1210/github-plus/compare/v0.30.0...v0.31.0

## [0.30.0] - 2026-11-18

### Added

- Repository listings expand into a file tree: every folder row leads with a
  chevron that inserts the folder's contents underneath as ordinary GitHub
  rows, indented one step per level, and collapses them again. Nested folders
  expand the same way, the folder name keeps its own navigation, and a nested
  row is decorated by the file icons, blame-style ages, sizes, download
  buttons, quick preview (whose previous/next stays inside the folder) and the
  file context menu exactly like a native row
- Folder contents and their last commits come from the page's own same-origin
  endpoints, so private repositories work without an API token and the session
  cache serves a React re-render. An empty folder shows a note, a folder over
  1000 entries shows its first 1000 with a truncation note, a failed request
  leaves the folder collapsed with a toast, and turning the feature off leaves
  GitHub's listing byte-identical

[0.30.0]: https://github.com/NemoKing1210/github-plus/compare/v0.29.2...v0.30.0

## [0.29.2] - 2026-11-18

### Fixed

- Commit badges appear on the commit history and the repository home again:
  GitHub's current markup keeps the subject link in the latest-commit block's
  own element and the short SHA in a button control, so the selectors now
  resolve the subject and leave every short-SHA link plain

[0.29.2]: https://github.com/NemoKing1210/github-plus/compare/v0.29.1...v0.29.2

## [0.29.1] - 2026-11-18

### Fixed

- Commit badges no longer disappear when GitHub re-renders a commit subject
  with the same text: the feature checks the token is still in the page instead
  of trusting the cached text alone

[0.29.1]: https://github.com/NemoKing1210/github-plus/compare/v0.29.0...v0.29.1

## [0.29.0] - 2026-11-18

### Added

- Conventional Commit subjects show their type and scope as a two-tone token
  on the commit history, a pull request's Commits tab, the single-commit page
  and the repository home's latest-commit block. Known types get their own
  color, unknown lowercase types get a neutral one, and a red marker calls out
  a breaking change; the subject text itself is unchanged

[0.29.0]: https://github.com/NemoKing1210/github-plus/compare/v0.28.0...v0.29.0

## [0.28.0] - 2026-11-18

### Added

- The palette's Issues and Pull requests rows are levels of their own: `Tab` on
  either one opens that repository's open items right in the palette, with the
  list's name in the path, so the list is readable without typing `#` or
  leaving the page. `Backspace` or a path-segment click goes back to the
  repository

[0.28.0]: https://github.com/NemoKing1210/github-plus/compare/v0.27.3...v0.28.0

## [0.27.3] - 2026-11-18

### Changed

- The palette has a softer entrance and exit: the card drops in from the page's
  top edge and settles over 200 ms, and closing lifts it away with the scrim
  instead of only fading

[0.27.3]: https://github.com/NemoKing1210/github-plus/compare/v0.27.2...v0.27.3

## [0.27.2] - 2026-11-18

### Changed

- The palette's source switches take the full width, one per row, so their
  labels and hints stay on one or two lines instead of wrapping in three narrow
  columns

[0.27.2]: https://github.com/NemoKing1210/github-plus/compare/v0.27.1...v0.27.2

## [0.27.1] - 2026-11-18

### Changed

- The palette's scope path is easier to read: levels sit 6px apart and the `/`
  separator drops to 13px
- The palette's field keeps its flat band on focus: no ring around the row,
  only the caret in the input

[0.27.1]: https://github.com/NemoKing1210/github-plus/compare/v0.27.0...v0.27.1

## [0.27.0] - 2026-11-18

### Added

- Owner avatars on the command palette's repository rows — owned, starred,
  pinned and recent — from the API's avatar URL, with GitHub's `<login>.png`
  route as the fallback for a repository cached before the field existed and
  the row's own glyph when an avatar fails to load

[0.27.0]: https://github.com/NemoKing1210/github-plus/compare/v0.26.1...v0.27.0

## [0.26.1] - 2026-11-18

### Fixed

- Context-menu rows show the focus ring on keyboard focus instead of relying on
  the hover fill alone
- Text on an accent or danger fill uses a themed ink token
  (`--gp-on-accent` / `--gp-on-danger`), so it stays readable on the dark
  theme's light fills instead of falling under 4.5:1
- Highlighting rules are scoped to the preview pane, so `.hljs-*` classes on
  GitHub's own code views are no longer recolored
- A modal's scroll lock uses `overflow: clip`, so it stops the scroll without
  making the page root a scroll container

### Changed

- The panel's usage meter, the dirty dot and the switch knob animate with
  transforms instead of width, so they no longer relayout on every change
- Overlay and menu widths use percentages instead of `100vw`, so a classic
  scrollbar no longer pushes a fixed element past the right edge
- Sidebar group labels, palette group titles and the palette help title are
  sentence case and untracked

[0.26.1]: https://github.com/NemoKing1210/github-plus/compare/v0.26.0...v0.26.1

## [0.26.0] - 2026-11-18

### Added

- Folder levels in the palette path: `Tab` on a folder row steps into it, the
  list becomes that folder's files with paths relative to it, a folder level
  leads with its files, and `Backspace` leaves one folder at a time
- `←` and `→` walk the path levels on an empty query (into the active
  repository or folder, and one level up), leaving both keys to the caret while
  a query is typed
- `New issue`, `Compare changes` and `New repository` commands
- Case- and accent-insensitive matching (`cafe` finds `Café`) that prefers word
  starts and whole words
- The palette's entry in the userscript manager's menu follows the interface
  language

### Changed

- The GitHub search row keeps the query's prefix type — issues for `#`, code
  for `/`, repositories for `@` — and searches inside the path for every type
  but repositories
- **Refresh file tree** refreshes the scoped repository and its ref instead of
  the page's repository

### Fixed

- Clicking a path segment dropped every level instead of leaving the ones below
  the clicked segment
- Empty prefix queries could list rows of the wrong kind
- A short revalidated page no longer makes every cached page be requested again
- A rapid close and reopen could leave a stale palette overlay that swallowed
  keys
- Account rows linked to `github.com/null` when the identity came from a
  verified token and the page had no signed-in login
- The incomplete-tree note could describe the wrong repository or ref
- A forced refresh joined a running load instead of refreshing, and clearing
  the palette cache could be refilled by a load already in flight

[0.26.0]: https://github.com/NemoKing1210/github-plus/compare/v0.25.0...v0.26.0

## [0.25.0] - 2026-11-18

### Added

- A repository scope path in the palette's own input field, as in GitHub's
  palette: the field reads `owner / repo / query`, each level is a clickable
  segment, and the list always shows the level you are on
- A `Pages` group inside a scope with the repository's own pages, led by a
  `Jump to` row for the repository itself; at the root the same group lists the
  account's pages
- The palette opens scoped to the repository of the page you opened it on

### Changed

- `Tab` on a repository row now drills into that repository; `Backspace` on an
  empty query leaves one level, and `Ctrl/⌘+Backspace` or a click on a path
  segment returns to the root
- Files and issues are listed only inside a scope, behind `/` and `#`, exactly
  as GitHub's palette does; the empty browse list stays pages, repositories,
  favorites, recents and GitHub Plus commands
- The scope is part of the field instead of a separate chip, so it needs no
  close control and the results keep the full card width

### Removed

- Inline row expansion: `→`, the row chevron and the `←` collapse are gone
  along with the details module, because a scope level is a full list again
  and a row's actions stay in its context menu

[0.25.0]: https://github.com/NemoKing1210/github-plus/compare/v0.24.0...v0.25.0

## [0.24.0] - 2026-11-18

### Added

- Repository scope in the command palette: `Tab` on a repository row narrows
  files, issues and search to that repository, with a removable chip and
  `Backspace` leading back out
- Inline row expansion: `→` or a row's chevron opens its details and actions
  directly under the row, `←` collapses them, and `?` opens a key and prefix
  guide
- A Top result group above the list, chosen by query relevance alone and
  exempt from the result cap
- `Ctrl/⌘+C` copies the active row's link when no text is selected

### Changed

- The command palette's prefixes now match GitHub's own: `#` for issues and
  pull requests, `/` for files, `@` for repositories and `>` for commands
- The GitHub search row now closes every query as the last group, searching
  inside the active scope
- The palette gained a tip strip with contextual key hints, in place of its
  footer

### Removed

- The `commandPalette.showDetails` setting and the details pane it controlled;
  details now live in each row's expansion

[0.24.0]: https://github.com/NemoKing1210/github-plus/compare/v0.23.2...v0.24.0

## [0.23.2] - 2026-11-18

### Fixed

- Clicking a repository row in the palette (including a pinned favorite) now
  opens the repository instead of only closing the palette: the normalized
  repository data carried no address for the selection to navigate to

[0.23.2]: https://github.com/NemoKing1210/github-plus/compare/v0.23.1...v0.23.2

## [0.23.1] - 2026-11-18

### Changed

- The palette's details pane now sits below the results list instead of
  beside it, capped at 240px so the list keeps the card
- The palette's results list and details pane draw thin themed scrollbars:
  a rounded thumb on a transparent track, brighter on hover

[0.23.1]: https://github.com/NemoKing1210/github-plus/compare/v0.23.0...v0.23.1

## [0.23.0] - 2026-11-18

### Added

- `Ctrl/⌘ + Space` as a one-click shortcut preset for the command palette
  (recordable before, now selectable from the activation dropdown)

[0.23.0]: https://github.com/NemoKing1210/github-plus/compare/v0.22.5...v0.23.0

## [0.22.5] - 2026-11-18

### Changed

- The palette header button now carries GitHub's own filled command-palette
  Octicon in the default text color, so it matches the invisible icon buttons
  around it instead of reading as stroked third-party chrome

[0.22.5]: https://github.com/NemoKing1210/github-plus/compare/v0.22.4...v0.22.5

## [0.22.4] - 2026-11-18

### Changed

- The command palette button now mounts into GitHub's breadcrumb/search
  container (`top-nav-center`), at its start, when that container exists; the
  global-bar targets remain as the fallback

[0.22.4]: https://github.com/NemoKing1210/github-plus/compare/v0.22.3...v0.22.4

## [0.22.3] - 2026-11-18

### Changed

- The command palette button now leads GitHub's header action row, ahead of
  GitHub's own buttons, and is drawn like GitHub's invisible header buttons —
  transparent at rest, with the neutral hover fill

### Removed

- The settings gear button in the GitHub header; the panel still opens from the
  **GitHub Plus settings** row in the avatar menu, the manager's menu command
  and the palette's settings command

[0.22.3]: https://github.com/NemoKing1210/github-plus/compare/v0.22.2...v0.22.3

## [0.22.2] - 2026-11-18

### Fixed

- The settings and command palette buttons no longer disappear when GitHub
  renames its header containers: the registry falls back to the signed-in
  avatar, so the entries mount next to it instead of nowhere
- A header re-render that drops an entry is now repaired by an observer on the
  header itself, and a sync no longer re-creates buttons that are already in
  place

[0.22.2]: https://github.com/NemoKing1210/github-plus/compare/v0.22.1...v0.22.2

## [0.22.1] - 2026-11-18

### Fixed

- The **Check token** and **Remove token** buttons on the command palette's
  settings page no longer touch: the row's button group now wraps and keeps an
  8px gap between its buttons

[0.22.1]: https://github.com/NemoKing1210/github-plus/compare/v0.22.0...v0.22.1

## [0.22.0] - 2026-11-18

### Added

- Header button for the command palette, placed next to GitHub's own header
  actions and labelled with the current shortcut; the settings button now
  shares the same header registry, so both survive a header re-render and stay
  in a stable order
- Favorites in the command palette: pinned rows carry a star and a badge and
  form their own first group, on the empty list and on typed queries
- Per-row actions in the command palette: right-click a row, press `Shift+F10`
  or click its `⋯` button to open it, open it in a new tab, copy its link, path,
  clone address or issue number, and pin or unpin it
- Open issues and pull requests of the current repository in the command
  palette, marked with an issue or pull-request badge, with the author, update
  time, comment count and state in the details pane; the list is cached with
  ETags alongside the repositories and file tree
- A recorded keyboard shortcut for the command palette: pick a preset or press
  any combination on the settings page, and the header button label follows it

[0.22.0]: https://github.com/NemoKing1210/github-plus/compare/v0.21.0...v0.22.0

## [0.21.0] - 2026-11-18

### Added

- Command palette on `Ctrl/⌘+K`: repositories, starred repositories, files of
  the current repository, GitHub pages and GitHub Plus actions, with a details
  pane, pins and recents
- Optional GitHub token: private repositories, complete lists, a higher API
  limit, with cached ETag refreshes and per-account isolation
- Command palette settings page: shortcut, sources, filters, cache lifetime and
  diagnostics for the token

[0.21.0]: https://github.com/NemoKing1210/github-plus/compare/v0.20.11...v0.21.0

## [0.20.11] - 2026-11-16

### Fixed

- Console logging no longer floods a page that has no file listing: the file
  icons, file ages, file sizes and quick preview features used to print their
  "no surface on this page" info line on every retry of the bounded settle
  wait (about eighty lines in five seconds); the line is now logged once when
  that wait expires, and only again after a page with a surface has been seen

[0.20.11]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.20.11

## [0.20.10] - 2026-11-16

### Fixed

- An issue or pull request description no longer shows two Translate controls:
  GitHub nests one `.markdown-body` inside another there, and the inner copy is
  no longer decorated as a second container

### Changed

- The description's Translate action moved from a bar above the text into the
  description card's own header actions row, beside the kebab menu, and is a
  compact 28px icon button like the controls it joins

[0.20.10]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.20.10

## [0.20.9] - 2026-11-16

### Fixed

- On classic comment pages, including Discussions, the Translate action now sits
  in the same row as the comment's own kebab and reply controls instead of
  stacking above them: `.timeline-comment-actions` is a wrapper around that flex
  row, so the action is inserted into the row itself

[0.20.9]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.20.9

## [0.20.8] - 2026-11-16

### Fixed

- The Translate action for an issue or pull request title is now a bare icon
  button in the page header's own actions row, beside GitHub's copy-link
  control, instead of a labelled button inside the title heading

[0.20.8]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.20.8

## [0.20.7] - 2026-11-16

### Fixed

- In the file view the Translate action now sits in the file header's own
  Raw/copy/download/edit actions row, in its compact invisible-button style,
  instead of a bar above the markdown content; the current file view has no
  `<header>` around the filename, so the actions row itself is the hook now

[0.20.7]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.20.7

## [0.20.6] - 2026-11-16

### Fixed

- On the new issue and pull request shell the Translate action in a comment now
  joins the comment header's own action buttons row, in its compact invisible
  button style, instead of sitting in a bar above the comment text

[0.20.6]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.20.6

## [0.20.5] - 2026-11-16

### Changed

- The Translate button now carries no status text whatsoever: besides the
  removed status line, its `title` tooltip no longer names outcomes such as
  "Already in the target language" or a partial failure — only the button
  label, the progress ring and its state report the result, while failures
  still report through a toast

[0.20.5]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.20.5

## [0.20.4] - 2026-11-16

### Changed

- No status text is printed next to a Translate button anymore — no
  `Translating…`, `Translated partially` or failure line: the button's state,
  progress ring and tooltip carry the outcome, and the fallback bar holds only
  the button; failures still report through a toast

[0.20.4]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.20.4

## [0.20.3] - 2026-11-16

### Fixed

- On the new issue and pull request shell the Translate action now joins the
  description's edit block — the row with "Edited" and the edit pencil — in
  that row's compact invisible-button style, instead of sitting in a bar above
  the description

[0.20.3]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.20.3

## [0.20.2] - 2026-11-16

### Changed

- Translation progress is now a ring inside the Translate button that fills as
  blocks settle, instead of a `3 / 8` count appended to its label or the status
  bar; until the first batch lands the arc turns as a loader

[0.20.2]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.20.2

## [0.20.1] - 2026-11-16

### Fixed

- The Translate action on an issue or pull request description now sits in
  GitHub's header action row beside the edit control, in that row's muted
  button style, instead of standing in a bar above the description — including
  on the new page shell whose markup has no comment classes

[0.20.1]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.20.1

## [0.20.0] - 2026-11-16

### Added

- Translation for plain-text files shown as code, such as `LICENSE` and
  `COPYING`: the **Plain-text files** place switch adds the Translate button to
  the file view, and the translation appears under the file with the source
  line breaks kept — the code itself is never rewritten

### Fixed

- A Translate button left on the previous page now disappears after navigation
  even when the next page has nothing translatable, instead of sitting stale in
  a page header shared with the next file

[0.20.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.20.0

## [0.19.1] - 2026-11-16

### Fixed

- The Diagnostics **Copy log** button now reports what actually happened — a
  clipboard copy, the console fallback when the clipboard is unavailable, or a
  real failure — instead of claiming the settings JSON was copied
- A logged error whose `name`, `message`, `stack` or `cause` getter throws no
  longer drops the whole journal entry; the sanitizer and the global handlers
  mark the unreadable field and keep the rest

[0.19.1]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.19.1

## [0.19.0] - 2026-11-16

### Added

- Optional diagnostics logging, off by default: when enabled, GitHub Plus
  failures and traces print to the browser console with a `GP-####` code, the
  module, sanitized details, the stack and a session history exposed through
  `window.__GP_LOG__`; uncaught errors and unhandled rejections from the script
  are captured too

[0.19.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.19.0

## [0.18.6] - 2026-11-16

### Fixed

- A Translate button left in the shared file header after switching markdown
  files now translates the file currently on the page instead of the detached
  content of the previous one; the click resolves the live container under the
  same header

[0.18.6]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.18.6

## [0.18.5] - 2026-11-16

### Changed

- The translation status no longer names the source language a translation was
  detected from; a successful run clears the status and leaves only the
  Translate / Show original control

### Fixed

- Markdown opened in the quick preview now behaves like page markdown: its
  images open the custom gallery, file links support hold-to-preview and the
  file context menu, and the viewer/hold feedback paint above the preview
  overlay. `Escape` closes the viewer first, leaving the preview open for the
  next press
- The Translate action in the quick preview is offered only for a rendered
  markdown file and disappears in source mode or when the preview moves to a
  file of another kind
- Switching between markdown files on a repository page no longer stacks one
  Translate button in the shared file header for every visited file: a
  detached container is now torn down together with its control

[0.18.5]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.18.5

## [0.18.4] - 2026-11-16

### Fixed

- The Translate action no longer adds a status bar above the container when it
  sits in a page header; progress, the detected language and failures are
  reported through the button's own tooltip instead, so the header row gains
  no extra block. The fallback bar remains only where GitHub exposes no header

[0.18.4]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.18.4

## [0.18.3] - 2026-11-16

### Changed

- The Translation settings page keeps its hints, usage line and Clear cache
  button off the card borders, and the cache card shows its fill level as a
  progress bar against the size budget

[0.18.3]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.18.3

## [0.18.2] - 2026-11-16

### Changed

- The Translate action for a repository README now sits in GitHub's README
  header slot beside the Edit and Outline controls and adopts that row's
  button styling, instead of appearing in the fallback bar above the file;
  the action is restored if a header re-render drops it

[0.18.2]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.18.2

## [0.18.1] - 2026-11-16

### Fixed

- Translation sent inline markup (links, images, inline code, task-list
  checkboxes) to the provider stripped of its placeholders, so the elements
  were reattached at the end of the block instead of their position; tokens now
  survive the request
- A translated link label could rewrite the link address when the label text
  also appeared in an attribute; labels are now replaced through explicit
  markers inside the anchor's text
- Issue and PR titles and commit messages produced no translatable blocks
  because the surface container is itself the text block
- Markdown translated inside the quick preview lost all its inline markup
- The persistent cache was written but never read, so every run sent the same
  text again; cache hits are now served before any request
- A provider missing a required field (an API key, a Yandex folder id) failed
  as a network error instead of showing the configuration message
- A provider that drops most placeholders now leaves that block in its
  original language instead of piling every inline element at its end
- Automatic translation moved keyboard focus to each Translate button as it ran
- A throttled or unreachable provider could trigger one request per segment
  (up to hundreds on a long README); 401/403/429 now fail the batch immediately,
  three consecutive failed batches stop the run, and the button reports
  `done / total` progress
- Translation observers stayed attached to a replaced app shell after a soft
  navigation; the feature now watches the shell and reattaches
- The provider privacy hint now also states that an exported settings backup
  contains the API keys

[0.18.1]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.18.1

## [0.18.0] - 2026-11-15

### Added

- **Translation** — translate rendered markdown (READMEs, issues, pull
  requests, discussions, releases, wikis, comments), commit messages,
  issue/PR titles and the quick file preview into forty languages. A
  **Translate** action sits in the block's own header; translated text replaces
  the original in place or appears below it, and every inline element — links,
  images, code, task-list checkboxes — survives the round trip
- **Trigger choice** — translate on demand, or automatically for containers
  that scroll into view; **Show original** restores the exact source, and
  `reveal: hover` peeks at it while the pointer or focus is inside the
  container
- **Six providers** — free Google by default (no key), plus DeepL, Microsoft,
  Yandex, OpenAI-compatible endpoints and LibreTranslate, each with its own
  fields and hints. API keys stay in userscript storage, so a settings backup
  contains them
- **Persistent cache** — translations are reused for a configurable number of
  hours, kept under a size budget and cleared from the settings page
- **Translation settings page** — master switch, target language, trigger,
  display mode, reveal mode, per-place switches, provider credentials and cache
  controls, all behind the usual Save/Reset/Cancel

[0.18.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.18.0

## [0.17.2] - 2026-11-15

### Fixed

- Overlay shadows turned into a milky light-grey halo on dark GitHub themes:
  the elevation token pointed at `--shadow-large`, which GitHub no longer
  defines, so it always used its light-theme fallback. The toast, confirm
  dialog, viewer status and help cards, the image download button and the file
  context menu now use Primer's current floating shadows and their documented
  dark ramp

[0.17.2]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.17.2

## [0.17.1] - 2026-11-15

### Fixed

- The long-press progress ring appeared the instant the button went down, so
  even a plain click flashed it. It now waits a short beat (150 ms, shortened
  for very short hold times) and fills over the remaining time, so a quick
  click never shows it

[0.17.1]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.17.1

## [0.17.0] - 2026-11-15

### Added

- **Hold time** — `filePreview.longPressMs` sets how long a file name or a
  markdown file link must be held before the preview opens, in milliseconds
  (200–2000, 450 by default)
- **Progress circle** — `filePreview.longPressRing` draws a small transparent
  ring at the pointer whose accent arc fills over the hold time, so the gesture
  is visible without covering the file name;
  like the viewer spinner and the toast countdown, it stays animated under
  reduced motion because it carries progress information

[0.17.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.17.0

## [0.16.0] - 2026-11-15

### Added

- File links in rendered markdown (a README, an issue, a discussion or a wiki
  page) now get the same quick preview as files in a repository listing: hold
  the left mouse button on the link, or choose **Preview** in its context menu
- Right-clicking a file link in rendered markdown opens the file context menu
  instead of the browser's, with open, open in a new tab, download, copy
  contents, copy link and copy path

[0.16.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.16.0

## [0.15.1] - 2026-11-15

### Fixed

- A folder in the sidebar file tree showed two icons after it was expanded or
  collapsed: GitHub replaces its own folder glyph on that toggle, so the new
  glyph appeared next to the injected icon. A replaced native glyph is now
  hidden again as soon as it shows up

[0.15.1]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.15.1

## [0.15.0] - 2026-11-15

### Added

- Hold to preview: holding the left mouse button on a file name in a repository
  listing opens the quick preview. A quick click still opens the file, moving
  the pointer or releasing early cancels the gesture, and the click that would
  navigate to the file is swallowed once
- A **Long-press a file name** toggle (`filePreview.longPress`) in the **Quick
  file preview** card, on by default

[0.15.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.15.0

## [0.14.2] - 2026-11-15

### Fixed

- The eye button still sat against the table's right edge: GitHub's own row-cell
  rules won over the injected column's padding, so the column now sets its width
  and padding with `!important` and keeps a wider gap

[0.14.2]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.14.2

## [0.14.1] - 2026-11-15

### Fixed

- The eye column in a repository listing: folder rows now keep an empty cell so
  every row has the same column count, the button no longer sits against the
  table's right edge, and the column header no longer restarts the listing's
  debounced rescan on every pass — the surface used to rescan endlessly

[0.14.1]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.14.1

## [0.14.0] - 2026-11-15

### Added

- A quick file preview. Opening a file from the file list's eye button or from
  **Preview** in the file context menu shows it in a modal without leaving the
  page: Markdown is rendered and sanitized, source files get syntax highlighting
  and line numbers, images, video and audio play in place, and PDFs open in the
  browser's own viewer. Any other file gets an honest card with **Open on
  GitHub** and **Download** instead of a broken frame
- Sibling navigation inside the preview: the files of the current directory form
  one set, so the previous/next buttons and the arrow keys move between them,
  with the position shown in the footer
- Header actions in the preview — open on GitHub, copy contents, link or path,
  and download under the file's own name — plus a preview/source switch for
  Markdown, which keeps the Preview/Source control available in both modes
- A **Quick file preview** card on the **Files** settings page with its own
  master switch (`filePreview.enabled`) and a row button toggle
  (`filePreview.rowButton`); `preview.*` keys in all ten locales
- The preview modal is documented in `DESIGN.md` (its own component section,
  tokens and stacking), and the bundled Markdown, sanitizer and highlighter
  engines are attributed in `THIRD_PARTY_LICENSES`

### Changed

- `rawUrlFor`, `fileTarget` and `resolveFileTarget` moved to
  `src/utils/fileTarget.js`, and `formatSize` to `src/utils/size.js`, so the
  file menu, file sizes and the preview share one implementation
- Toasts now paint above every overlay, so the feedback from a preview action
  (copy, download) stays visible; the preview's copy menu takes an elevated
  layer instead of hiding behind the modal

### Fixed

- PDFs showed an empty pane on github.com: the blob kept the raw route's
  generic type and the page's policy blocks a `blob:` frame. The blob is now
  typed as a PDF, and a blocked or stalled frame falls back to a card with
  **Open on GitHub** and the raw file
- A video or audio file the browser cannot play left an empty player; it now
  falls back to the binary card
- Rendered README markdown could carry a `<style>` element and restyle the
  whole GitHub page; the sanitizer now forbids `style`, `form` and form controls

[0.14.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.14.0

## [0.13.0] - 2026-11-15

### Added

- File icons in the file tree sidebar of code pages and in the filename header
  of blob, tree and blame pages, so the colored glyphs appear everywhere GitHub
  lists a file
- The file context menu on files in the sidebar file tree and in the Blame view
  of a file; a tree row for the file already open omits **Open**, like the file
  page itself

### Fixed

- The filename header of a blob page showed no icon. GitHub moved the name out
  of the breadcrumb nav into a sibling heading, which the old selector never
  matched

[0.13.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.13.0

## [0.12.0] - 2026-11-15

### Added

- A file context menu. Right-clicking a file in a repository listing or on a
  file page replaces the browser menu with **Open**, **Open in new tab**,
  **Download**, **Copy contents**, **Copy link** and **Copy path**; folders,
  images, media and ordinary links keep the native menu. Copy contents fetches
  the file's own raw address and refuses binary files and anything over 1 MiB
  with a clear toast, and every action reports its outcome. The menu is fully
  keyboard-operable (context-menu key, arrows, `Home`/`End`, `Escape` with
  focus restored) and closes on an outside click, scroll, resize or navigation
- A **File context menu** card on the **Files** settings page with its own
  master switch (`fileMenu.enabled`), plus `fileMenu.*` keys in all ten locales
  and a reusable `ui/contextMenu.js` component
- The context menu is documented in `DESIGN.md` (its own component section,
  tokens, stacking and keyboard rules)

### Fixed

- The context menu's shadow in the dark theme. It now uses GitHub's current
  floating-overlay shadow token, which resolves per theme; the previous token
  is no longer defined by GitHub, so its light-theme fallback showed as a pale
  halo around the menu on dark pages. The token's 1px ring replaces the menu's
  own border, so the edge stays a single hairline in every theme

[0.12.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.12.0

## [0.11.0] - 2026-11-15

### Changed

- The **File icons**, **File ages** and **Files** settings pages are now one
  **Files** page. Each enhancement keeps its own master switch in a card
  header, with its toggles — and the age-scale preview — inside that card, so
  the sidebar lists five pages instead of seven. Settings, their storage and
  the features' behavior are unchanged

[0.11.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.11.0

## [0.10.0] - 2026-11-15

### Added

- File sizes and downloads in the repository file tree. Every row gains a last
  column: file rows show a muted size at the column's left edge and, on its
  right edge, a download button in GitHub's icon button style; folder rows keep
  the cell empty. The
  column is named for assistive tech and narrowed or hidden on smaller windows
  so GitHub's own columns keep their room; the blob page is left alone because
  GitHub already shows a size and a download button there. Sizes are probed
  with a HEAD request on the file's own raw address — never the GitHub API, so
  the anonymous 60-per-hour limit is untouched — only for rows near the
  viewport, cached for the session, and simply omitted when they cannot be
  read; downloading through the same-origin raw route keeps private
  repositories working
- A **Files** settings page with a master switch plus **File size** and
  **Download button** toggles, and new `tab.files` / `files.*` keys in all ten
  locales

[0.10.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.10.0

## [0.9.1] - 2026-11-15

### Fixed

- File icons and file ages no longer go missing after navigating away from a
  repository page and back. GitHub mounts the file list after the navigation
  shell, sometimes after every navigation event has fired, so the surface query
  now retries on a bounded interval and watches a swapped `<body>` (and its
  children) instead of relying on the navigation events alone

[0.9.1]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.9.1

## [0.9.0] - 2026-11-15

### Added

- Blame-style file ages: the last-commit date of every file and folder in a
  repository listing is tinted on a blame-style scale — the newest dates are
  warm (`#ffd78d` in the dark theme, attention gold in the light one) and older
  dates fade to the theme's muted grey, so a four-month-old file already reads
  as old. The date keeps GitHub's own text and relative wording; the color is
  the only addition
- A **File ages** settings page with a master switch (on by default), a folder
  toggle and a preview of the age scale, with new `tab.ages` and `ages.*` keys
  in all ten locales

[0.9.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.9.0

## [0.8.0] - 2026-11-15

### Added

- Download images from the viewer toolbar and from a floating button that
  appears over a markdown image while it is hovered. Both save the image under
  its own filename — a camo proxy address is unwrapped to the proxied file's
  name — and fall back to opening the image in a new tab when the bytes cannot
  be fetched
- A `gallery.download` setting (on by default) that hides both download
  buttons, with new `gallery.download`, `gallery.downloadDesc` and
  `viewer.download` keys in all ten locales

[0.8.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.8.0

## [0.7.1] - 2026-11-15

### Fixed

- The viewer's thumbnail strip could be squeezed — and its images cropped —
  when the open image was large. The rail now keeps its full height
  (`flex: none`) and only the image stage flexes

[0.7.1]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.7.1

## [0.7.0] - 2026-11-15

### Added

- The viewer can now zoom out below the fit-to-screen size, down to a quarter
  of it, so even a small image can be shown smaller than its own pixels. The
  percentage keeps falling below 100%, and the new stops (25%, 50% and 75% of
  fit) are reachable from the buttons, the wheel, pinch and the keyboard

[0.7.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.7.0

## [0.6.1] - 2026-11-15

### Removed

- The keyboard hint bar under the viewer's thumbnail strip. The same keys are
  listed in the `?` shortcut popover, so the footer no longer takes up space

[0.6.1]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.6.1

## [0.6.0] - 2026-11-15

### Added

- The viewer toolbar now uses a proper 16×16 SVG icon set (close, zoom,
  rotate, fit, open in a new tab, help, broken image) instead of text glyphs;
  the tools are quiet ghost buttons that light up on hover
- Zoom is shown as a real percentage relative to the image's natural pixels.
  Clicking the percentage toggles between fit-to-screen and actual size, and
  wheel, double-click and pinch zoom stay anchored on the pointer
- A keyboard-shortcut popover (`?` or the toolbar help button) and `Tab` focus
  trapping while the viewer is open
- The viewer bar shows the loaded image's pixel size, the counter is a pill
  announced by screen readers, and the thumbnail strip marks images that
  failed to load
- The viewer adapts to narrow screens: compact toolbar (shortcut help hidden),
  smaller navigation buttons, a full-width help card and a hidden keyboard hint

### Changed

- The viewer stage sits on the subtle surface so a white image keeps a visible
  edge, the zoom indicator and thumbnail rail are easier to read, and the
  failure card now has an icon and a link to open the original image
- New `viewer.help`, `viewer.size`, `viewer.actualSize`, `viewer.fit`,
  `viewer.imageTitle`, `viewer.shortcutBrowse` and `viewer.shortcutZoom` keys
  in all ten locales

[0.6.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.6.0

## [0.5.4] - 2026-11-15

### Added

- README translations in all ten UI locales — Russian, German, Spanish, French,
  Brazilian Portuguese, Simplified Chinese, Japanese, Korean and Polish — each
  with a language switcher at the top; English stays the reference and the
  version badge and status line stay in sync across every file

[0.5.4]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.5.4

## [0.5.3] - 2026-11-15

### Fixed

- File icons for most file types were cropped to their top-left corner: every
  glyph was drawn in a fixed 16×16 viewBox, while Material Icon Theme authors
  its icons on 16, 24, 32 and other grids. Each icon now renders in the
  coordinate system it was authored in, so the whole glyph scales into the
  16×16 box
- Files without a matching icon now fall back to the generic file glyph — the
  generated set was missing the `file` icon, so rendering the fallback failed

[0.5.3]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.5.3

## [0.5.2] - 2026-11-15

### Changed

- The settings panel's scroll areas now use a thin, rounded scrollbar that
  follows the theme — a translucent `var(--gp-line)` thumb that darkens on hover
  — instead of the native one; the body reserves its gutter so switching pages
  never shifts the content, and the narrow-screen page strip hides the
  scrollbar while staying scrollable

[0.5.2]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.5.2

## [0.5.1] - 2026-11-15

### Changed

- The settings panel no longer casts a drop shadow; the frosted scrim behind it
  carries the layering on its own

[0.5.1]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.5.1

## [0.5.0] - 2026-11-02

### Added

- Settings search: a field in the panel header (`/` or `Ctrl`/`Cmd`+`K`
  focuses it) that finds any setting across every page. Results are grouped by
  page with the matched text highlighted, the sidebar shows per-page match
  counts while searching, and choosing a result opens its page and spotlights
  the setting. `Escape` clears the query before it closes the panel
- Grouped sidebar navigation: pages are filed under **Preferences** and
  **More** with section labels
- Each page opens under a tinted icon well, and master switches (gallery,
  file icons) sit in their section header instead of a one-row card
- Section hints for notification behavior, toast position, viewer controls and
  file-icon matching

### Changed

- Redesigned the settings panel for easier scanning: a wider, taller dialog,
  subtle section-header surfaces, roomier rows and fields, and stronger label
  hierarchy
- `Escape` no longer closes the settings panel behind the reset confirmation

### Removed

- The unused `gallery.behavior` and `icons.behavior` locale keys

[0.5.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.5.0

## [0.4.0] - 2026-10-19

### Added

- File icons: colored, type-aware icons for files and folders wherever GitHub
  lists them — the repository tree and its subfolders, the blob header, pull
  request file headers and the diff tree, commit file lists, code search,
  gists and release assets. Matching covers languages by extension (including
  multi-part extensions such as `.d.ts` and `.spec.ts`), well-known filenames
  (`Dockerfile`, `package.json`, `README`, …) and common folder names
- A **File icons** settings page with a master switch plus folder-icon and
  well-known-filename toggles, reacting to Save through `settings:fileIcons`
- The icon set is a curated slice of Material Icon Theme (MIT) embedded in the
  bundle; `npm run icons:build` regenerates it and `THIRD_PARTY_LICENSES`
  carries the attribution

[0.4.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.4.0

## [0.3.2] - 2026-10-19

### Changed

- The settings panel header is text-only: the tinted product logo well is gone,
  so the brand block and the close button are the whole header
- Sidebar items in the settings panel no longer take a hover or active fill; the
  open page is marked only by its bold label, accent glyph and left accent pill

[0.3.2]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.3.2

## [0.3.1] - 2026-10-17

### Changed

- The settings backdrop now frosts the page behind it instead of only dimming
  it: `blur(8px) saturate(120%)` on the panel overlay, so the content behind the
  panel reads as a layer underneath rather than competing with it. Managers
  without `backdrop-filter` support keep the plain scrim

[0.3.1]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.3.1

## [0.3.0] - 2026-10-17

### Changed

- Redesigned settings panel in GitHub's own visual language: a sidebar lists
  the pages (General · Gallery · Backup · About) with an accent marker on the
  open one, so every page is one click away instead of going through a home
  list and a back link; each page opens under its own title and description.
  The panel is wider and keeps a fixed height, so switching pages no longer
  resizes it, and the product logo and an Octicons close button sit in the
  header. The panel remembers the last page used until the page reloads
- On narrow screens (<= 640px) the sidebar becomes a horizontal tab strip
- Footer note switches to **Unsaved changes** with an accent dot while the
  draft differs from the stored settings (the `panel.back` locale key is
  replaced by `panel.unsaved` in all ten locales)
- Enabled source tiles in the Gallery page are tinted with the accent color
- Closing the panel moves focus back to the element that opened it
- `Escape` now closes the panel directly (there is no home list to return to)
- The number input no longer renders taller than the select next to it

### Added

- Animations: the panel and the confirm dialog fade and rise in, the panel
  fades out on close, page content rises in with a short stagger, the sidebar
  marker slides, the switch knob springs and stretches while pressed, and
  controls ease their border and fill changes. Everything honors
  `prefers-reduced-motion`
- Arrow keys switch pages while the sidebar has focus

[0.3.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.3.0

## [0.2.1] - 2026-10-17

### Changed

- Both settings entries (header button and avatar-menu row) now use the Octicons
  `gear` glyph — 16×16, filled, `currentColor` — the same icon family and style
  as GitHub's own menu rows and header actions, instead of the outlined
  stroke icons used inside the panel; the header button no longer shows the
  gallery icon

[0.2.1]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.2.1

## [0.2.0] - 2026-10-16

### Added

- Settings entry in GitHub's user (avatar) menu: a **GitHub Plus settings** row
  placed right after GitHub's own **Settings** row, carrying the same accent dot
  as the header entry while settings differ from defaults. GitHub mounts that
  menu into Primer's overlay portal root (`#__primerPortalRoot__`) only while it
  is open, so the row is injected through an observer on that container — which
  catches the overlay however it was opened and however long its lazily loaded
  chunk took to arrive — with header clicks as a bounded-wait fallback; both
  paths are idempotent, so a re-render that drops the row puts it back. The row
  is located through the overlay's own hooks or, if they are renamed, through
  GitHub's own `Settings` item, and clicking it closes the menu with the
  `Escape` keydown GitHub's own overlay handles before opening the panel
- `isOwnUi()` now also excludes the injected avatar-menu row from page scanning
  (`.gp-user-menu-item`)

[0.2.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.2.0

## [0.1.0] - 2026-10-16

### Added

- Image viewer (`src/ui/viewer.js`): fullscreen lightbox themed through GitHub's own color tokens, fit-to-screen display, zoom (wheel, `+`/`−`, double click, pinch), drag to pan at any zoom (the offset is clamped so the image slides inside the stage but never leaves it), 90° rotation, prev/next with optional wrap-around, a centered thumbnail strip without scrollbars, neighbour preloading, an "open image in a new tab" tool, a failure card, focus restore and keyboard shortcuts (`Esc`, `←`/`→`, `Home`/`End`, `+`, `−`, `0`, `r`); labels are localizable and overridable per call
- Gallery framework (`src/gallery/`): source registry (`registerSource`), item collection with badge/emoji/small-icon filtering (badge hosts, badge-only paths such as Actions `/workflows/<file>/badge.svg`, `badge.<ext>` files, shields.io badges behind GitHub's camo proxy — decoded from the proxied URL or `data-canonical-src` — and any image at most 40 px tall), URL de-duplication and a 500-image cap, a generated cursor-only affordance built from the registry (page images keep GitHub's own look — no border, outline or overlay), and one delegated click listener instead of per-image wiring, so GitHub re-renders and client-side navigation need no rescans
- Markdown source (`src/gallery/sources/markdown.js`): clicking an image inside any rendered `.markdown-body` (repository README, blob view of a `.md` file, wiki, issue, pull request, discussion, comment) opens the viewer with the other images of that same container as the set; images linked to a repository `/blob/` page are resolved to their `/raw/` file, uploaded attachments, camo, `media.githubusercontent.com` and any other URL naming an image file are used as they are
- Full-size upgrade: the linked original is probed before being swapped in, and a source that cannot be fetched leaves the rendered image in place (no broken image)
- Settings feature: a header entry placed next to GitHub's own header actions (with an `li` host on the legacy `#user-links` header, a bounded wait for a late-rendered header and a re-mount on client-side navigation), a `GM_registerMenuCommand` fallback, and a "settings differ from defaults" dot on the entry
- Settings panel: home list plus General (interface language, toast notifications), Gallery (master switch, per-source switches from the registry, badge filtering, full-size upgrade, thumbnail strip, wrap-around, zoom ceiling), Backup (export to file or clipboard, validated JSON import) and About pages; the footer Save applies the draft, Reset asks for confirmation, Cancel/overlay click discards it, and `Escape` returns to the home list first
- Toasts (`src/ui/toast.js`): deduplicated notifications with four corner placements, auto-hide progress bars, hover-paused timers, actions and a settings-driven off switch
- Ten interface locales (`en`, `ru`, `de`, `es`, `fr`, `pt-BR`, `zh-CN`, `ja`, `ko`, `pl`) with `auto` browser-language matching
- Build and release tooling: Vite + `vite-plugin-monkey` build producing `github-plus.user.js` / `github-plus.meta.js`, byte-identity verification between `dist/` and the root artifacts, and a GitHub Actions CI gate

[0.1.0]: https://github.com/NemoKing1210/github-plus/releases/tag/v0.1.0
