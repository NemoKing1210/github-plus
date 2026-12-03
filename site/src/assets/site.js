const THEME_KEY = 'gp-site-theme';

document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-copy-target]');
  if (!button) return;
  const input = document.getElementById(button.dataset.copyTarget);
  if (!input) return;
  const label = button.querySelector('span') || button;
  try {
    await navigator.clipboard.writeText(input.value);
    const original = label.textContent;
    label.textContent = button.dataset.copied || original;
    setTimeout(() => { label.textContent = original; }, 2000);
  } catch {
    input.select();
  }
});

function initLightbox() {
  const box = document.querySelector('[data-lightbox]');
  if (!box) return;
  const image = box.querySelector('[data-lightbox-image]');
  const text = box.querySelector('[data-lightbox-text]');
  const close = box.querySelector('[data-lightbox-close]');
  let opener = null;

  const shut = () => {
    if (box.hidden) return;
    box.hidden = true;
    document.body.classList.remove('lightbox-open');
    image.removeAttribute('src');
    opener?.focus();
    opener = null;
  };

  const show = (link) => {
    opener = link;
    image.src = link.dataset.lightboxSrc;
    const img = link.querySelector('img');
    if (img) image.alt = img.alt;
    text.textContent = link.dataset.lightboxCaption || '';
    box.hidden = false;
    document.body.classList.add('lightbox-open');
    close.focus();
  };

  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-lightbox-src]');
    if (link) {
      event.preventDefault();
      show(link);
      return;
    }
    if (event.target.closest('[data-lightbox-close]') || event.target === box) shut();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') shut();
  });
}

function initDocsToc() {
  const toc = document.querySelector('[data-docs-toc]');
  if (!toc) return;
  const links = [...toc.querySelectorAll('[data-docs-section]')];
  const toggle = toc.querySelector('[data-docs-toc-toggle]');
  const progress = toc.querySelector('[data-docs-progress]');
  const filter = toc.querySelector('[data-docs-filter]');
  const empty = toc.querySelector('[data-docs-empty]');
  const groups = [...toc.querySelectorAll('[data-docs-group]')];
  const sections = links
    .map((link) => ({ link, heading: document.getElementById(link.dataset.docsSection) }))
    .filter((entry) => entry.heading);

  const narrow = window.matchMedia('(max-width: 900px)');

  const collapse = (collapsed) => {
    toc.classList.toggle('is-collapsed', collapsed);
    if (toggle) toggle.setAttribute('aria-expanded', String(!collapsed));
  };

  if (toggle) {
    toggle.addEventListener('click', () => {
      collapse(!toc.classList.contains('is-collapsed'));
    });
    collapse(narrow.matches);
    narrow.addEventListener('change', (event) => collapse(event.matches));
  }

  if (filter) {
    const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const clear = toc.querySelector('[data-docs-filter-clear]');
    const count = toc.querySelector('[data-docs-count]');
    const total = groups.length;

    const refresh = () => {
      const query = normalize(filter.value.trim());
      let visible = 0;
      for (const group of groups) {
        const text = normalize(group.textContent);
        const show = !query || text.includes(query);
        group.hidden = !show;
        if (show) visible += 1;
      }
      // An empty query shows every section, so the "no matching" line is
      // only meaningful once there is something to match.
      if (empty) empty.hidden = !query || visible > 0;
      if (clear) clear.hidden = !filter.value;
      if (count) {
        count.hidden = !query || visible === 0;
        count.textContent = toc.dataset.searchCount
          ? toc.dataset.searchCount.replace('{n}', String(visible)).replace('{total}', String(total))
          : '';
      }
      if (query) collapse(false);
    };

    filter.addEventListener('input', refresh);

    // The "/" hint is a desktop affordance; a touch queue has no keyboard.
    if (window.matchMedia('(pointer: coarse)').matches) {
      toc.querySelector('.docs-search__key')?.remove();
    }

    if (clear) {
      clear.addEventListener('click', () => {
        filter.value = '';
        refresh();
        filter.focus();
      });
    }

    filter.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && filter.value) {
        event.stopPropagation();
        filter.value = '';
        refresh();
      }
    });

    // "/" focuses the field from anywhere outside an editable control,
    // matching GitHub's own search shortcut.
    document.addEventListener('keydown', (event) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
      const tag = event.target instanceof Element ? event.target.tagName : '';
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || event.target.isContentEditable) return;
      event.preventDefault();
      filter.focus();
      filter.scrollIntoView({ block: 'nearest' });
    });
  }

  let frame = 0;
  let activeLink = null;

  const update = () => {
    frame = 0;
    const offset = 96;
    let index = 0;
    for (let i = 0; i < sections.length; i += 1) {
      if (sections[i].heading.getBoundingClientRect().top - offset <= 0) index = i;
      else break;
    }
    const active = sections[index]?.link ?? null;
    if (active !== activeLink) {
      activeLink?.classList.remove('is-active');
      active?.classList.add('is-active');
      activeLink = active;
    }

    if (progress) {
      const root = document.documentElement;
      const scrollable = root.scrollHeight - root.clientHeight;
      progress.style.width = `${scrollable > 0 ? Math.min(100, (root.scrollTop / scrollable) * 100) : 0}%`;
    }
  };

  if (links.length) {
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
  }
}

/** Small screens fold the nav into a menu button; this opens and closes it. */
function initSiteMenu() {
  const toggle = document.querySelector('[data-site-menu]');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? toggle.dataset.labelClose : toggle.dataset.labelOpen);
    nav.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (toggle.getAttribute('aria-expanded') !== 'true') return;
    if (!event.target.closest('.site-header')) setOpen(false);
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}

/** The theme picker writes a preference the head script reads before paint. */
function initThemeSwitch() {
  const picker = document.querySelector('.theme-picker');
  if (!picker) return;
  const summary = picker.querySelector('summary');
  const options = Array.from(picker.querySelectorAll('[data-theme-option]'));
  if (!summary || !options.length) return;

  const stored = () => {
    try { return localStorage.getItem(THEME_KEY) || 'auto'; } catch { return 'auto'; }
  };

  const mark = (value) => {
    for (const option of options) {
      option.setAttribute('aria-checked', String(option.value === value));
    }
  };

  const apply = (value) => {
    mark(value);
    if (value === 'auto') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = value;
  };

  mark(stored());

  picker.addEventListener('click', (event) => {
    const option = event.target.closest('[data-theme-option]');
    if (!option) return;
    const value = option.value;
    try {
      if (value === 'auto') localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, value);
    } catch {
      // A blocked store still applies the theme for this page.
    }
    apply(value);
    picker.open = false;
    summary.focus();
  });

  document.addEventListener('click', (event) => {
    if (picker.open && !event.target.closest('.theme-picker')) picker.open = false;
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      summary.focus();
    }
  });
}

/** Release dates are marked up for machines; show them in the reader's format. */
function initReleaseDates() {
  const format = new Intl.DateTimeFormat(document.documentElement.lang, {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
    year: 'numeric',
  });
  for (const time of document.querySelectorAll('time[data-date]')) {
    try {
      time.textContent = format.format(new Date(`${time.dataset.date}T12:00:00Z`));
    } catch {
      // Keep the ISO date when the locale or date is unknown.
    }
  }
}

function init() {
  initLightbox();
  initDocsToc();
  initSiteMenu();
  initThemeSwitch();
  initReleaseDates();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
