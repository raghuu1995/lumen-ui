// JS-P8 · Expected vs actual boil-off for cargo MET-26-031 (puzzle P8). Plain JavaScript (ES modules).
// Run your own checks with:  npx vitest run practice/javascript/boiloff

/**
 * STEP 1 · Expected boil-off in MMBtu: loaded volume × daily rate (in percent) × voyage days.
 * expectedBoilOff(4_410_000, 0.15, 16) → 105,840
 * @param {number} loadedMmbtu @param {number} ratePctPerDay @param {number} days @returns {number}
 */
export function expectedBoilOff(loadedMmbtu, ratePctPerDay, days) {
  return 0; // TODO STEP 1
}

/**
 * STEP 2 · Variance between actual and expected: { variance, pct } where pct is a percentage rounded to 2 decimals.
 * variance(105_840, 118_000) → { variance: 12_160, pct: 11.49 }
 * @param {number} expected @param {number} actual @returns {{variance: number, pct: number}}
 */
export function variance(expected, actual) {
  return { variance: 0, pct: 0 }; // TODO STEP 2
}

/**
 * STEP 3 · Format a volume for the blotter: formatMmbtu(105840) → "105,840 MMBtu" (en-US grouping, no decimals).
 * @param {number} value @returns {string}
 */
export function formatMmbtu(value) {
  return String(value); // TODO STEP 3
}

/**
 * STEP 4 · "OK" when the actual loss is within tolerancePct (default 5) of expected, otherwise "INVESTIGATE".
 * @param {number} expected @param {number} actual @param {number} [tolerancePct] @returns {'OK' | 'INVESTIGATE'}
 */
export function flagCargo(expected, actual, tolerancePct = 5) {
  return 'OK'; // TODO STEP 4
}

/**
 * STEP 5 · All functions above throw a TypeError for anything that is not a finite number >= 0
 * (strings such as "118000" included: no silent coercion). Add a small helper and use it everywhere.
 */
