import { Observable } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { Counterparty } from '../models';

/**
 * T17-Ex1 · STEPS 5-7 · Counterparty typeahead.
 * Turn a stream of search terms into a stream of results:
 *   STEP 5  wait for 300 ms of quiet (debounceTime) and skip repeats (distinctUntilChanged)
 *   STEP 6  cancel the previous request when a new term arrives (switchMap, not mergeMap)
 *   STEP 7  retry a failed request twice, then emit [] instead of erroring (retry + catchError)
 */
export function counterpartySearch(
  terms: Observable<string>,
  search: (term: string) => Observable<Counterparty[]>,
): Observable<Counterparty[]> {
  return terms.pipe(mergeMap((term) => search(term))); // TODO STEPS 5-7
}
