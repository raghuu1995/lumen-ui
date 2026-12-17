import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ApplyResult, BlotterTrade, IncomingTrade } from '../models';
import { TradeStore } from './trade-store';

@Component({
  selector: 'app-blotter',
  imports: [DecimalPipe],
  template: `
    <h2>Blotter</h2>
    <button type="button" (click)="loadDay17()">Load Day 17 trades</button>
    @if (result(); as r) {
      <p>Accepted {{ r.accepted.length }} · amended {{ r.amended.length }} · rejected {{ r.rejected.length }}</p>
      @for (x of r.rejected; track x.ref) { <p class="error">{{ x.ref }}: {{ x.reason }}</p> }
    }
    <table>
      <thead><tr><th>ID</th><th>Broker fill</th><th>Counterparty</th><th>Side</th><th class="num">Volume (MMBtu)</th><th class="num">USD/MMBtu</th><th>v</th></tr></thead>
      <tbody>
        @for (t of store.trades(); track t.id) {
          <tr><td>{{ t.id }}</td><td>{{ t.brokerFillId }}</td><td>{{ t.counterparty }}</td><td>{{ t.side }}</td>
            <td class="num">{{ t.volumeMmbtu | number }}</td><td class="num">{{ t.priceUsdPerMmbtu | number: '1.2-2' }}</td><td>{{ t.version }}</td></tr>
        }
      </tbody>
    </table>
  `,
  styles: `th, td { padding: .3rem .7rem; border-bottom: 1px solid #ddd; text-align: left } .num { text-align: right } .error { color: #b00020 }`,
})
export class BlotterComponent {
  private readonly http = inject(HttpClient);
  readonly store = inject(TradeStore);
  readonly result = signal<ApplyResult | null>(null);

  loadDay17(): void {
    this.http
      .get<{ existing: BlotterTrade[]; incoming: IncomingTrade[] }>('data/day17-new-trades.json')
      .subscribe((d) => {
        this.store.load(d.existing);
        this.result.set(this.store.applyIncoming(d.incoming));
      });
  }
}
