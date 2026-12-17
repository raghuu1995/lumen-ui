import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Subject } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { CapturedTrade, PriceQuote } from './dup.models';

const DRAFT = { counterparty: 'Hoshino Gas', volumeMmbtu: 1_200_000, priceUsdPerMmbtu: 9.7 };

@Component({
  selector: 'app-blotter-dup',
  imports: [DecimalPipe],
  template: `
    <h2>Blotter</h2>
    <p class="price">HH: {{ price()?.priceUsdPerMmbtu ?? '–' }} <small>{{ price()?.at }}</small></p>
    <button type="button" class="capture" (click)="capture()">Capture</button>
    <button type="button" class="refresh" (click)="refresh()">Refresh price</button>
    <table>
      <tbody>
        @for (t of rows(); track $index) {
          <tr><td>{{ t.id }}</td><td>{{ t.counterparty }}</td><td class="num">{{ t.volumeMmbtu | number }}</td></tr>
        }
      </tbody>
    </table>
  `,
})
export class BlotterDupComponent {
  private readonly http = inject(HttpClient);

  readonly rows = signal<CapturedTrade[]>([]);
  readonly price = signal<PriceQuote | null>(null);
  readonly pending = signal(false);

  private readonly captureClicks = new Subject<void>();
  private readonly refreshClicks = new Subject<void>();

  constructor() {
    this.captureClicks
      .pipe(mergeMap(() => this.http.post<CapturedTrade>('/api/trades', DRAFT)))
      .subscribe((t) => {
        this.pending.set(false);
        this.rows.update((r) => [...r, t]);
      });

    this.refreshClicks
      .pipe(mergeMap(() => this.http.get<PriceQuote>('/api/prices')))
      .subscribe((p) => this.price.set(p));
  }

  capture(): void {
    this.pending.set(true);
    this.captureClicks.next();
  }

  refresh(): void {
    this.refreshClicks.next();
  }
}
