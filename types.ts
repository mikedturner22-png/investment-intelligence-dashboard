export type AssetCategory = "etfs" | "crypto" | "index-funds" | "interest-rates";
export type Sentiment = "Bullish" | "Neutral" | "Bearish";

export type InvestmentItem = {
  symbol: string;
  name: string;
  price: number;
  changePct: number;
  risk: "Low" | "Medium" | "High";
  sentiment: Sentiment;
  thesis: string;
  source: string;
  url: string;
  yield?: string;
  aum?: string;
  sector?: string;
  marketCap?: string;
  region?: string;
};

export type RateItem = {
  region: string;
  benchmark: string;
  currentRate: string;
  changeNote: string;
  mortgageNote: string;
  sentiment: Sentiment;
  source: string;
  url: string;
};

export type NewsItem = {
  title: string;
  source: string;
  time: string;
  url: string;
  impact: "High" | "Medium" | "Low";
};
