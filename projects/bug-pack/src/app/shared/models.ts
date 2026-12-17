export interface BlotterTrade {
  id: string;
  counterparty: string;
  side: 'Buy' | 'Sell';
  quantityMmbtu: number;
  priceUsdPerMmbtu: number;
}

export interface CargoEventView {
  type: 'Loaded' | 'Delayed' | 'Discharged' | 'Invoiced';
  at: string;
}

export interface CargoView {
  id: string;
  vessel: { name: string; imo: string };
  loadedAt: string;
  arrivedAt: string;
  events: CargoEventView[];
}
