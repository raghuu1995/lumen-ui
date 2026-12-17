import { BlotterTrade, CargoView } from './models';

export const BLOTTER_TRADES: BlotterTrade[] = [
  { id: 'T-26-031', counterparty: 'Meridian LNG Supply', side: 'Buy', quantityMmbtu: 1_500_000, priceUsdPerMmbtu: 6.18 },
  { id: 'T-26-032', counterparty: 'Hoshino Gas', side: 'Sell', quantityMmbtu: 1_200_000, priceUsdPerMmbtu: 9.7 },
  { id: 'T-26-033', counterparty: 'Atlas Energy', side: 'Buy', quantityMmbtu: 800_000, priceUsdPerMmbtu: 6.25 },
  { id: 'T-26-034', counterparty: 'Northwind Trading', side: 'Sell', quantityMmbtu: 512_500, priceUsdPerMmbtu: 9.55 },
  { id: 'T-26-035', counterparty: 'Hoshino Gas', side: 'Sell', quantityMmbtu: 300_000, priceUsdPerMmbtu: 9.62 },
];

export const CARGO_MET_26_031: CargoView = {
  id: 'MET-26-031',
  vessel: { name: 'Meridian Spirit', imo: '9876543' },
  loadedAt: '2026-02-19T00:00:00Z',
  arrivedAt: '2026-03-11T00:00:00Z',
  events: [
    { type: 'Loaded', at: '2026-02-19T00:00:00Z' },
    { type: 'Delayed', at: '2026-03-09T14:00:00Z' },
    { type: 'Discharged', at: '2026-03-11T14:00:00Z' },
    { type: 'Invoiced', at: '2026-03-12T09:00:00Z' },
  ],
};
