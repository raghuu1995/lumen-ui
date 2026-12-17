import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { interval } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { BlotterTrade } from '../shared/models';
import { BLOTTER_TRADES } from '../shared/fixtures';
import { MmbtuPipe } from '../shared/mmbtu.pipe';
import { PriceApi } from '../shared/price.api';
import { SelectionService } from '../shared/selection.service';

@Component({
  selector: 'app-blotter',
  imports: [MmbtuPipe],
  providers: [SelectionService],
  templateUrl: './blotter.html',
  styleUrl: './blotter.css',
})
export class BlotterComponent implements OnInit {
  private readonly selection = inject(SelectionService);
  private readonly prices = inject(PriceApi);

  readonly trades = signal<BlotterTrade[]>(BLOTTER_TRADES);
  readonly tradeCount = computed(() => this.trades().length);
  readonly lastViewed = signal<string | null>(null);
  readonly latestPrice = signal<number | null>(null);

  readonly visibleTrades = computed(() => {
    const list = this.trades();
    this.lastViewed.set(list[0]?.id ?? null);
    return list;
  });

  readonly totalQty = computed(() => this.trades().reduce((sum: any, t) => sum + t.quantityMmbtu, ''));

  ngOnInit(): void {
    interval(5000)
      .pipe(switchMap(() => this.prices.latest()))
      .subscribe((p) => this.latestPrice.set(p));
  }

  select(id: string): void {
    this.selection.selectedId.set(id);
  }

  reverse(): void {
    this.trades.update((list) => [...list].reverse());
  }
}
