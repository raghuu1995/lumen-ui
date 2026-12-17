// TS-P7 · Hedge lots for cargo MET-26-031 (puzzle P7). Plain TypeScript, strict mode, no `any`.
// Run your own checks with:  npx vitest run practice/typescript/hedge

export interface Hedge {
  cargoId: string;
  lots: number;
  lotSizeMmbtu: number;
  exposureMmbtu: number;
}

export interface Fill {
  fillId: string;
  lots: number;
}

/** STEP 1 · Lots needed for a 100% hedge, rounded to the nearest whole lot (4,312,500 MMBtu / 10,000 → 431). */
export function lotsForFullHedge(exposureMmbtu: number, lotSizeMmbtu: number): number {
  return 0; // TODO STEP 1
}

/** STEP 2 · Hedge ratio as a fraction (375 lots of 10,000 vs 4,312,500 → 0.8696…), and as text "87.0%". */
export function hedgeRatio(lots: number, lotSizeMmbtu: number, exposureMmbtu: number): number {
  return 0; // TODO STEP 2
}
export function formatPct(ratio: number): string {
  return ''; // TODO STEP 2
}

/** STEP 3 · How many more lots are needed for a 100% hedge (never negative). */
export function missingLots(exposureMmbtu: number, lotSizeMmbtu: number, bookedLots: number): number {
  return 0; // TODO STEP 3
}

/** STEP 4 · Booked lots from broker fills. A fill that arrives twice (same fillId) counts once. */
export function bookedLots(fills: Fill[]): number {
  return fills.reduce((sum, f) => sum + f.lots, 0); // TODO STEP 4
}

/** STEP 5 · Validate a hedge from the API. Throw an Error naming the bad field; lots and sizes must be positive numbers. */
export function parseHedge(value: unknown): Hedge {
  return value as Hedge; // TODO STEP 5
}
