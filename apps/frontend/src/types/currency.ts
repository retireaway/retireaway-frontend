export type CurrencyRateT = {
  readonly conversion: number;
  readonly timestamp: number;
};

export type CurrencyT = {
  readonly code: string;
  readonly country: string;
  readonly countries: readonly string[];
  readonly name: string;
  readonly rate: CurrencyRateT;
};

export type Currency = CurrencyT;
