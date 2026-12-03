import test from 'node:test';
import assert from 'node:assert/strict';
import {
  RAIL_COMPACT, RAIL_DEFAULT, RAIL_FULL_WIDTH, RAIL_GAP, RAIL_MAX, RAIL_MIN,
  clampRailWidth, railCompact, railMode, railShift, railWidth,
} from '../src/features/settings/rail.js';

test('clampRailWidth keeps the wanted width inside its bounds', () => {
  assert.equal(clampRailWidth(200, 1800), RAIL_MIN);
  // 1800 - 720 - 16 = 1064 leaves the full range; 1400 - 736 = 664 caps it.
  assert.equal(clampRailWidth(900, 1800), 900);
  assert.equal(clampRailWidth(900, 1400), 664);
  assert.equal(clampRailWidth(500, 1400), 500);
  assert.equal(clampRailWidth(RAIL_MAX, 2400), RAIL_MAX);
});

test('clampRailWidth falls back to the default for junk', () => {
  for (const junk of [null, undefined, '', 'abc', {}, [], NaN, Infinity]) {
    assert.equal(clampRailWidth(junk, 1800), RAIL_DEFAULT, String(junk));
  }
});

test('clampRailWidth leaves room for the page and the gap', () => {
  // 1200 - 720 - 16 = 464, so a wider request is clamped to 464.
  assert.equal(clampRailWidth(700, 1200), 464);
});

test('railMode switches to the sheet exactly below the full-width breakpoint', () => {
  assert.equal(railMode(RAIL_FULL_WIDTH), 'dock');
  assert.equal(railMode(RAIL_FULL_WIDTH - 1), 'sheet');
});

test('railWidth is the viewport in sheet mode, the clamp in dock mode', () => {
  assert.equal(railWidth(500, 2400), 500);
  // The shipped default opens at its full width when the window has room.
  assert.equal(railWidth(RAIL_DEFAULT, 2400), RAIL_DEFAULT);
  // 1200 - 720 - 16 = 464 is the room the page leaves at this viewport.
  assert.equal(railWidth(500, 1200), 464);
  assert.equal(railWidth(500, 900), 900);
});

test('railShift is the width plus the gap in dock mode and zero in sheet mode', () => {
  assert.equal(railShift(480, 1200), 480 + RAIL_GAP);
  assert.equal(railShift(480, 700), 0);
});

test('railCompact is true below the compact threshold only', () => {
  assert.equal(railCompact(RAIL_COMPACT), false);
  assert.equal(railCompact(RAIL_COMPACT - 1), true);
  assert.equal(railCompact(RAIL_MIN), true);
  assert.equal(railCompact(RAIL_MAX), false);
});

test('the dock keeps a usable page width at every viewport above the breakpoint', () => {
  for (let viewport = RAIL_FULL_WIDTH; viewport <= 2400; viewport += 10) {
    for (const wanted of [RAIL_MIN, RAIL_DEFAULT, RAIL_MAX]) {
      const width = clampRailWidth(wanted, viewport);
      assert.ok(width >= RAIL_MIN, `${wanted}@${viewport} fell under the minimum`);
      assert.ok(width <= RAIL_MAX, `${wanted}@${viewport} exceeded the maximum`);
      assert.ok(width + RAIL_GAP <= viewport, `${wanted}@${viewport} left no page room`);
    }
  }
});

test('a junk viewport falls back to a wide window', () => {
  assert.equal(clampRailWidth(RAIL_DEFAULT, 0), RAIL_DEFAULT);
  assert.equal(clampRailWidth(RAIL_DEFAULT, -10), RAIL_DEFAULT);
  assert.equal(clampRailWidth(RAIL_DEFAULT, undefined), RAIL_DEFAULT);
  assert.equal(railMode(0), 'dock');
  assert.equal(railShift(RAIL_DEFAULT, 0), RAIL_DEFAULT + RAIL_GAP);
});
