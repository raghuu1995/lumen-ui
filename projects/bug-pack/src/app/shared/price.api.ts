import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PriceApi {
  /** Latest Henry Hub price in USD/MMBtu (fake feed). */
  latest(): Observable<number> {
    return of(Math.round((3 + Math.random()) * 100) / 100);
  }
}
