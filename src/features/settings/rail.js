/**
 * Geometry of the docked settings rail, kept free of the DOM so the clamp
 * rules can be unit-tested. The rail docks to the right edge and the page is
 * shifted aside by its width plus a fixed gap; below `RAIL_FULL_WIDTH` there
 * is no room for both, so the rail takes the whole viewport instead.
 */

/** Narrowest rail the handle drags to. */
export const RAIL_MIN = 360;
/** Width the rail opens with until a drag remembers another one. */
export const RAIL_DEFAULT = 720;
/** Widest rail the handle drags to; the page room can still clamp it lower. */
export const RAIL_MAX = 960;
/** Free strip kept between the page content and the rail's left edge. */
export const RAIL_GAP = 16;
/** Room the page must keep before the rail pins the sheet layout. */
export const RAIL_PAGE_MIN = 720;
/** Below this viewport the rail is a full-width sheet and the page is not shifted. */
export const RAIL_FULL_WIDTH = 1100;
/** Below this rail width the nav collapses to an icon column. */
export const RAIL_COMPACT = 520;

/** `'dock'` or `'sheet'` for a viewport width. */
export function railMode(viewport) {
  return viewportWidth(viewport) >= RAIL_FULL_WIDTH ? 'dock' : 'sheet';
}

function viewportWidth(viewport) {
  const value = Number(viewport);
  return Number.isFinite(value) && value > 0 ? value : 1920;
}

/** A stored or dragged width: only numbers and numeric strings count. */
function wantedWidth(wanted) {
  if (typeof wanted === 'number' && Number.isFinite(wanted)) return wanted;
  if (typeof wanted === 'string' && wanted.trim() !== '' && Number.isFinite(Number(wanted))) {
    return Number(wanted);
  }
  return RAIL_DEFAULT;
}

/** The wanted width, clamped into the rail bounds and the room the page keeps. */
export function clampRailWidth(wanted, viewport) {
  const width = viewportWidth(viewport);
  const ceiling = Math.max(RAIL_MIN, Math.min(RAIL_MAX, width - RAIL_PAGE_MIN - RAIL_GAP));
  return Math.round(Math.min(ceiling, Math.max(RAIL_MIN, wantedWidth(wanted))));
}

/** The rail's effective width for a viewport: the viewport in sheet mode. */
export function railWidth(wanted, viewport) {
  return railMode(viewport) === 'sheet' ? viewportWidth(viewport) : clampRailWidth(wanted, viewport);
}

/** How far the page is pushed aside: the width plus the gap, or nothing in sheet mode. */
export function railShift(width, viewport) {
  if (railMode(viewport) === 'sheet') return 0;
  return Math.min(wantedWidth(width) + RAIL_GAP, viewportWidth(viewport));
}

/** True when the rail is narrow enough for the nav to collapse to icons. */
export function railCompact(width) {
  return Number(width) < RAIL_COMPACT;
}
