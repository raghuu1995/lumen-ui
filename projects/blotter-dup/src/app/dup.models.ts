export interface CapturedTrade {
  id: string;
  counterparty: string;
  volumeMmbtu: number;
  priceUsdPerMmbtu: number;
}

export interface PriceQuote {
  hub: string;
  priceUsdPerMmbtu: number;
  at: string;
}
