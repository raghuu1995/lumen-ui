import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { BlotterTrade, Counterparty, TradeDraft } from '../models';

@Injectable({ providedIn: 'root' })
export class TradeApi {
  private readonly http = inject(HttpClient);

  searchCounterparties(term: string): Observable<Counterparty[]> {
    return this.http.get<Counterparty[]>('/api/counterparties', { params: { q: term } });
  }

  capture(draft: TradeDraft): Observable<BlotterTrade> {
    return this.http.post<BlotterTrade>('/api/trades', draft);
  }
}
