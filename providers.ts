import { demoCrypto, demoEtfs, demoIndexFunds, demoRates } from "@/lib/demo-data";
import { InvestmentItem, RateItem } from "@/lib/types";

async function tryFetchJson(url: string, init?: RequestInit) {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function getEtfs(): Promise<InvestmentItem[]> {
  const apiKey = process.env.TWELVE_DATA_API_KEY;
  const symbols = ["VEQT.TO", "VDY.TO", "VFV.TO", "XIU.TO", "VOO"];

  if (!apiKey) return demoEtfs;

  try {
    const joined = symbols.join(",");
    const data = await tryFetchJson(`https://api.twelvedata.com/quote?symbol=${encodeURIComponent(joined)}&apikey=${apiKey}`);
    const normalized = Object.values(data)
      .filter((item: any) => item && item.symbol)
      .map((item: any, i) => ({
        ...demoEtfs[i % demoEtfs.length],
        symbol: String(item.symbol).replace(".TO", ""),
        name: item.name || demoEtfs[i % demoEtfs.length].name,
        price: Number(item.close || item.price || demoEtfs[i % demoEtfs.length].price),
        changePct: Number(item.percent_change || demoEtfs[i % demoEtfs.length].changePct),
        source: "Twelve Data"
      }));
    return normalized.length ? normalized : demoEtfs;
  } catch {
    return demoEtfs;
  }
}

export async function getCrypto(): Promise<InvestmentItem[]> {
  try {
    const ids = "bitcoin,ethereum,solana";
    const data = await tryFetchJson(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&price_change_percentage=24h`);
    const mapped = data.map((item: any) => {
      const base = demoCrypto.find((x) => x.symbol.toLowerCase() === String(item.symbol).toLowerCase()) ?? demoCrypto[0];
      return {
        ...base,
        symbol: String(item.symbol).toUpperCase(),
        name: item.name,
        price: Number(item.current_price),
        changePct: Number(item.price_change_percentage_24h ?? base.changePct),
        marketCap: item.market_cap ? `$${Number(item.market_cap).toLocaleString()}` : base.marketCap,
        source: "CoinGecko",
        url: `https://www.coingecko.com/en/coins/${item.id}`
      } satisfies InvestmentItem;
    });
    return mapped.length ? mapped : demoCrypto;
  } catch {
    return demoCrypto;
  }
}

export async function getIndexFunds(): Promise<InvestmentItem[]> {
  return demoIndexFunds;
}

export async function getRates(): Promise<RateItem[]> {
  const fredKey = process.env.FRED_API_KEY;
  if (!fredKey) return demoRates;

  try {
    const fred = await tryFetchJson(`https://api.stlouisfed.org/fred/series/observations?series_id=FEDFUNDS&api_key=${fredKey}&file_type=json&sort_order=desc&limit=1`);
    const latest = fred?.observations?.[0]?.value;
    return demoRates.map((x) =>
      x.benchmark === "Federal Funds Rate"
        ? { ...x, currentRate: `${latest}%`, source: "FRED" }
        : x
    );
  } catch {
    return demoRates;
  }
}
