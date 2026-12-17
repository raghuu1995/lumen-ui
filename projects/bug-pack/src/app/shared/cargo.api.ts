import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { CargoView } from './models';
import { CARGO_MET_26_031 } from './fixtures';

@Injectable({ providedIn: 'root' })
export class CargoApi {
  /** Simulates a slow API: the cargo arrives after 800 ms. */
  load(id: string): Observable<CargoView> {
    return of({ ...CARGO_MET_26_031, id }).pipe(delay(800));
  }
}
