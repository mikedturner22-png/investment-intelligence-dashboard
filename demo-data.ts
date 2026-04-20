import { AssetCategory, InvestmentItem, NewsItem, RateItem } from "@/lib/types";

export const demoEtfs: InvestmentItem[] = [
  { symbol: "VEQT", name: "Vanguard All-Equity ETF Portfolio", price: 41.82, changePct: 0.64, risk: "Medium", sentiment: "Bullish", thesis: "Simple all-equity Canadian core ETF.", source: "Demo seed", url: "https://www.vanguard.ca/", yield: "1.8%", aum: "$5B+", sector: "All-Equity", region: "Canada" },
  { symbol: "VDY", name: "Vanguard FTSE Canadian High Dividend Yield Index ETF", price: 48.16, changePct: 0.38, risk: "Medium", sentiment: "Bullish", thesis: "Canadian dividend focus with value tilt.", source: "Demo seed", url: "https://www.vanguard.ca/", yield: "4.5%", aum: "$3B+", sector: "Dividend", region: "Canada" },
  { symbol: "VFV", name: "Vanguard S&P 500 Index ETF", price: 134.72, changePct: 0.81, risk: "Low", sentiment: "Bullish", thesis: "Canadian-listed S&P 500 access.", source: "Demo seed", url: "https://www.vanguard.ca/", yield: "1.2%", aum: "$12B+", sector: "S&P 500", region: "Canada" },
  { symbol: "XIU", name: "iShares S&P/TSX 60 Index ETF", price: 36.91, changePct: 0.29, risk: "Low", sentiment: "Neutral", thesis: "Canadian large-cap exposure.", source: "Demo seed", url: "https://www.blackrock.com/ca", yield: "3.0%", aum: "$13B+", sector: "TSX 60", region: "Canada" },
  { symbol: "VOO", name: "Vanguard S&P 500 ETF", price: 484.66, changePct: 0.84, risk: "Low", sentiment: "Bullish", thesis: "Broad US large-cap core ETF.", source: "Demo seed", url: "https://investor.vanguard.com/", yield: "1.3%", aum: "$450B+", sector: "S&P 500", region: "US" }
];

export const demoCrypto: InvestmentItem[] = [
  { symbol: "BTC", name: "Bitcoin", price: 84250, changePct: 2.12, risk: "High", sentiment: "Bullish", thesis: "Institutional reserve asset narrative.", source: "Demo seed", url: "https://www.coingecko.com/", marketCap: "$1.67T", sector: "Store of Value" },
  { symbol: "ETH", name: "Ethereum", price: 3984, changePct: -0.54, risk: "High", sentiment: "Neutral", thesis: "Core smart-contract platform.", source: "Demo seed", url: "https://www.coingecko.com/", marketCap: "$478B", sector: "Smart Contracts" },
  { symbol: "SOL", name: "Solana", price: 188.4, changePct: 3.45, risk: "High", sentiment: "Bullish", thesis: "High-throughput chain with strong retail activity.", source: "Demo seed", url: "https://www.coingecko.com/", marketCap: "$84B", sector: "Layer 1" }
];

export const demoIndexFunds: InvestmentItem[] = [
  { symbol: "VFIAX", name: "Vanguard 500 Index Fund Admiral Shares", price: 486.33, changePct: 0.81, risk: "Low", sentiment: "Bullish", thesis: "Low-fee S&P 500 fund.", source: "Demo seed", url: "https://investor.vanguard.com/", yield: "1.3%", sector: "S&P 500", region: "US" },
  { symbol: "FXAIX", name: "Fidelity 500 Index Fund", price: 202.94, changePct: 0.82, risk: "Low", sentiment: "Bullish", thesis: "Low-cost US large-cap index fund.", source: "Demo seed", url: "https://www.fidelity.com/", yield: "1.2%", sector: "S&P 500", region: "US" },
  { symbol: "FSKAX", name: "Fidelity Total Market Index Fund", price: 156.22, changePct: 0.44, risk: "Low", sentiment: "Neutral", thesis: "Broad US total market exposure.", source: "Demo seed", url: "https://www.fidelity.com/", yield: "1.1%", sector: "Total Market", region: "US" }
];

export const demoRates: RateItem[] = [
  { region: "Canada", benchmark: "Bank of Canada Policy Rate", currentRate: "4.50%", changeNote: "Watch next decision", mortgageNote: "Important for variable rates", sentiment: "Neutral", source: "Demo seed", url: "https://www.bankofcanada.ca/" },
  { region: "Canada", benchmark: "5-Year Fixed Mortgage Lens", currentRate: "4.89%", changeNote: "Bond-yield sensitive", mortgageNote: "Affects affordability", sentiment: "Neutral", source: "Demo seed", url: "#" },
  { region: "US", benchmark: "Federal Funds Rate", currentRate: "5.25% - 5.50%", changeNote: "Macro signal for risk assets", mortgageNote: "Shapes global capital flows", sentiment: "Neutral", source: "Demo seed", url: "https://www.federalreserve.gov/" }
];

export const demoNews: Record<AssetCategory, NewsItem[]> = {
  etfs: [
    { title: "Broad market ETFs continue to dominate flows", source: "Demo desk", time: "2h ago", url: "#", impact: "Medium" },
    { title: "Dividend ETFs attract defensive buyers", source: "Demo desk", time: "5h ago", url: "#", impact: "Low" }
  ],
  crypto: [
    { title: "Bitcoin market share rises as traders de-risk", source: "Demo desk", time: "1h ago", url: "#", impact: "High" },
    { title: "Layer-1 activity remains strong", source: "Demo desk", time: "4h ago", url: "#", impact: "Medium" }
  ],
  "index-funds": [
    { title: "Passive contributions stay steady", source: "Demo desk", time: "2h ago", url: "#", impact: "Medium" },
    { title: "Total market funds gain market share", source: "Demo desk", time: "8h ago", url: "#", impact: "Low" }
  ],
  "interest-rates": [
    { title: "Rate expectations continue to shape mortgages and bonds", source: "Demo desk", time: "1h ago", url: "#", impact: "High" },
    { title: "Fixed vs variable spreads remain in focus", source: "Demo desk", time: "6h ago", url: "#", impact: "Medium" }
  ]
};
