import test from 'node:test';
import assert from 'node:assert/strict';

const disk = new Map();
globalThis.localStorage = {
  getItem: (key) => (disk.has(key) ? disk.get(key) : null),
  setItem: (key, value) => disk.set(key, String(value)),
  removeItem: (key) => disk.delete(key),
};

const { PREF_RAIL_KEY } = await import('../src/core/constants.js');
const { readNumberPref, writeNumberPref } = await import('../src/core/prefs.js');

test('a written number comes back as a number', () => {
  assert.equal(writeNumberPref(PREF_RAIL_KEY, 520), true);
  assert.equal(readNumberPref(PREF_RAIL_KEY, 480), 520);
  disk.delete(PREF_RAIL_KEY);
});

test('a missing or junk value falls back', () => {
  assert.equal(readNumberPref(PREF_RAIL_KEY, 480), 480);
  disk.set(PREF_RAIL_KEY, 'abc');
  assert.equal(readNumberPref(PREF_RAIL_KEY, 480), 480);
  disk.set(PREF_RAIL_KEY, '{"a":1}');
  assert.equal(readNumberPref(PREF_RAIL_KEY, 480), 480);
  disk.set(PREF_RAIL_KEY, '');
  assert.equal(readNumberPref(PREF_RAIL_KEY, 480), 480);
  disk.delete(PREF_RAIL_KEY);
});

test('a numeric string is accepted', () => {
  disk.set(PREF_RAIL_KEY, '612');
  assert.equal(readNumberPref(PREF_RAIL_KEY, 480), 612);
  disk.delete(PREF_RAIL_KEY);
});

test('a throwing storage never breaks the caller', () => {
  globalThis.localStorage = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); },
  };
  assert.equal(writeNumberPref(PREF_RAIL_KEY, 500), false);
  assert.equal(readNumberPref(PREF_RAIL_KEY, 480), 480);
  globalThis.localStorage = {
    getItem: (key) => (disk.has(key) ? disk.get(key) : null),
    setItem: (key, value) => disk.set(key, String(value)),
  };
});
