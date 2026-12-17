import { Injectable, signal } from '@angular/core';
import { ApplyResult, BlotterTrade, IncomingTrade } from '../models';

/**
 * T17-Ex3 · Mega case · the blotter's trades.
 *   STEP 3  accept new trades (version 1)
 *   STEP 4  reject a duplicate: same brokerFillId as a trade already on the blotter, and not an amendment.
 *           Reason must say "Duplicate" and name the broker fill, e.g. "Duplicate of T-26-036 (broker fill F-960)"
 *   STEP 5  an amendment (`amends` set) replaces that trade in place: same id, version + 1, no new row
 * (Day 18 adds the same duplicate check on the server; the client check alone is not enough.)
 */
@Injectable({ providedIn: 'root' })
export class TradeStore {
  readonly trades = signal<BlotterTrade[]>([]);

  load(existing: BlotterTrade[]): void {
    this.trades.set(existing);
  }

  applyIncoming(incoming: IncomingTrade[]): ApplyResult {
    const result: ApplyResult = { accepted: [], amended: [], rejected: [] };
    for (const t of incoming) {
      // TODO STEPS 3-5: this adds everything as a new trade
      const { ref, amends, ...trade } = t;
      this.trades.update((list) => [...list, { ...trade, version: 1 }]);
      result.accepted.push(ref);
    }
    return result;
  }
}
