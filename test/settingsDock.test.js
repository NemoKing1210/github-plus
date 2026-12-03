import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  pretendToBeVisual: true,
  url: 'https://github.com/o/r',
});
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.Element = dom.window.Element;
globalThis.HTMLElement = dom.window.HTMLElement;
globalThis.Node = dom.window.Node;
globalThis.location = dom.window.location;
globalThis.MutationObserver = dom.window.MutationObserver;

const disk = new Map();
globalThis.localStorage = {
  getItem: (key) => (disk.has(key) ? disk.get(key) : null),
  setItem: (key, value) => disk.set(key, String(value)),
  removeItem: (key) => disk.delete(key),
};

const { PREF_RAIL_KEY } = await import('../src/core/constants.js');
const { registerPage, togglePanel } = await import('../src/features/settings/panel.js');
const { saveSettings } = await import('../src/core/settings.js');

registerPage({
  id: 'general',
  group: 'preferences',
  icon: 'general',
  labelKey: 'tab.general',
  descKey: 'tab.general.desc',
  render(container) {
    const row = document.createElement('div');
    row.className = 'gp-row';
    container.append(row);
  },
});
saveSettings({});

function setViewport(width) {
  Object.defineProperty(dom.window, 'innerWidth', { configurable: true, value: width });
}

function openAt(width) {
  setViewport(width);
  togglePanel(true);
}

function cssVar(name) {
  return document.documentElement.style.getPropertyValue(name);
}

test('opening docks the rail and shifts the page', () => {
  // 1800 px leaves 1064 px for the rail, so the default 720 opens unclamped.
  openAt(1800);
  const root = document.getElementById('gp-settings-panel');
  assert.ok(root.classList.contains('gp-settings-dock'));
  assert.equal(root.querySelector('.gp-page__head').hidden, false, 'the page head is visible');
  const rail = root.querySelector('.gp-panel');
  assert.equal(rail.getAttribute('role'), 'complementary');
  assert.equal(rail.hasAttribute('aria-modal'), false);
  assert.equal(root.querySelector('.gp-settings-dock__handle').getAttribute('role'), 'separator');
  assert.equal(document.documentElement.classList.contains('gp-settings-docked'), true);
  assert.equal(document.documentElement.classList.contains('gp-modal-open'), false);
  assert.equal(cssVar('--gp-rail-width'), '720px');
  assert.equal(cssVar('--gp-rail-shift'), '736px');
  assert.ok(document.querySelector('.gp-panel__content .gp-page__head'), 'page head host exists');
  assert.equal(root.querySelector('.gp-panel__body .gp-page__head'), null, 'page head is out of the scrolled body');
  assert.equal(document.querySelector('.gp-page__title').textContent, 'General');
});

test('the remembered width is used', () => {
  togglePanel(false);
  disk.set(PREF_RAIL_KEY, '850');
  // 1900 px leaves 1164 px for the rail, so the 960 px cap binds before the page clamp.
  openAt(1900);
  assert.equal(cssVar('--gp-rail-width'), '850px');
  assert.equal(cssVar('--gp-rail-shift'), '866px');
});

test('a clamped width is never written back', () => {
  togglePanel(false);
  disk.set(PREF_RAIL_KEY, '700');
  openAt(1200);
  assert.equal(cssVar('--gp-rail-width'), '464px');
  assert.equal(disk.get(PREF_RAIL_KEY), '700');
});

test('a narrow viewport makes the rail a full-width sheet with no shift', () => {
  togglePanel(false);
  openAt(900);
  assert.equal(cssVar('--gp-rail-width'), '900px');
  assert.equal(cssVar('--gp-rail-shift'), '0px');
});

test('a resize recomputes the geometry without writing storage', async () => {
  togglePanel(false);
  disk.set(PREF_RAIL_KEY, '500');
  openAt(1400);
  setViewport(1200);
  dom.window.dispatchEvent(new dom.window.Event('resize'));
  await new Promise((resolve) => setTimeout(resolve, 120));
  assert.equal(cssVar('--gp-rail-width'), '464px');
  assert.equal(disk.get(PREF_RAIL_KEY), '500');
  setViewport(900);
  dom.window.dispatchEvent(new dom.window.Event('resize'));
  await new Promise((resolve) => setTimeout(resolve, 120));
  assert.equal(cssVar('--gp-rail-width'), '900px');
  assert.equal(cssVar('--gp-rail-shift'), '0px');
});

test('the handle keyboard steps persist the wanted width', () => {
  togglePanel(false);
  disk.set(PREF_RAIL_KEY, '560');
  openAt(1400);
  const handle = document.querySelector('.gp-settings-dock__handle');
  handle.dispatchEvent(new dom.window.KeyboardEvent('keydown', {
    key: 'ArrowLeft', bubbles: true, cancelable: true,
  }));
  assert.equal(disk.get(PREF_RAIL_KEY), '576');
  handle.dispatchEvent(new dom.window.KeyboardEvent('keydown', {
    key: 'Home', bubbles: true, cancelable: true,
  }));
  assert.equal(disk.get(PREF_RAIL_KEY), '360');
  handle.dispatchEvent(new dom.window.KeyboardEvent('keydown', {
    key: 'ArrowLeft', shiftKey: true, bubbles: true, cancelable: true,
  }));
  assert.equal(disk.get(PREF_RAIL_KEY), '408');
});

test('a narrow rail collapses the nav through the compact class', () => {
  togglePanel(false);
  disk.set(PREF_RAIL_KEY, '480');
  openAt(1400);
  assert.equal(document.getElementById('gp-settings-panel').classList.contains('is-compact'), true);
  togglePanel(false);
  disk.set(PREF_RAIL_KEY, '700');
  openAt(1600);
  assert.equal(document.getElementById('gp-settings-panel').classList.contains('is-compact'), false);
});

test('a narrow sheet keeps the labelled tab strip', () => {
  togglePanel(false);
  // Sheet mode has no rail edge to drag, so the width it reports is the viewport.
  openAt(900);
  assert.equal(document.getElementById('gp-settings-panel').classList.contains('is-compact'), false);
});

test('searching hides the page head band', () => {
  togglePanel(false);
  openAt(1400);
  const input = document.getElementById('gp-settings-search');
  input.value = 'files';
  input.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
  assert.equal(document.querySelector('.gp-page__head').hidden, true);
  input.value = '';
  input.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
  assert.equal(document.querySelector('.gp-page__head').hidden, false);
});

test('panel keys act only while focus is inside the dock', () => {
  togglePanel(false);
  openAt(1400);
  const outside = document.createElement('input');
  document.body.appendChild(outside);
  outside.focus();
  const escape = new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
  outside.dispatchEvent(escape);
  assert.equal(escape.defaultPrevented, false);
  assert.equal(document.documentElement.classList.contains('gp-settings-docked'), true);
  outside.remove();

  const input = document.getElementById('gp-settings-search');
  input.focus();
  input.value = 'files';
  const first = new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
  input.dispatchEvent(first);
  assert.equal(first.defaultPrevented, true);
  assert.equal(input.value, '');
  const second = new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
  input.dispatchEvent(second);
  assert.equal(document.documentElement.classList.contains('gp-settings-docked'), false);
});

test('closing removes the dock class at once and the root after the timer', async () => {
  togglePanel(false);
  assert.equal(document.documentElement.classList.contains('gp-settings-docked'), false);
  assert.equal(cssVar('--gp-rail-shift'), '');
  await new Promise((resolve) => setTimeout(resolve, 300));
  assert.equal(document.getElementById('gp-settings-panel'), null);
});
