export interface Counterparty {
  id: string;
  name: string;
}

export interface PricingLeg {
  indexName: string;
  premiumUsdPerMmbtu: number;
}

export interface TradeDraft {
  counterparty: string;
  volumeMmbtu: number;
  laycanStart: string;
  laycanEnd: string;
  pricingLegs: PricingLeg[];
}

export interface BlotterTrade {
  id: string;
  brokerFillId: string;
  counterparty: string;
  side: 'Buy' | 'Sell';
  volumeMmbtu: number;
  priceUsdPerMmbtu: number;
  version: number;
}

/** A trade arriving from the venue feed. `amends` is set when it changes an existing trade. */
export interface IncomingTrade extends Omit<BlotterTrade, 'version'> {
  ref: string;
  amends?: string;
}

export interface ApplyResult {
  accepted: string[];
  amended: string[];
  rejected: { ref: string; reason: string }[];
}
