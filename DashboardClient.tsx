"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Coins,
  Filter,
  Globe,
  Landmark,
  Menu,
  Newspaper,
  RefreshCw,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { AssetCategory, InvestmentItem, NewsItem, RateItem, Sentiment } from "@/lib/types";

type LiveState<T> = { data: T; loading: boolean; error: string | null };

const navItems: { key: AssetCategory; label: string }[] = [
  { key: "etfs", label: "ETFs" },
  { key: "crypto", label: "Crypto" },
  { key: "index-funds", label: "Index Funds" },
  { key: "interest-rates", label: "Rates" },
];

function fmtMoney(v: number) {
  return v >= 1000 ? `$${v.toLocaleString()}` : `$${v.toFixed(2)}`;
}

function sentimentClass(value: Sentiment) {
  return value === "Bullish"
    ? "badge badge-bull"
    : value === "Bearish"
      ? "badge badge-bear"
      : "badge badge-neutral";
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

export default function DashboardClient() {
  const [tab, setTab] = useState<AssetCategory>("etfs");
  const [query, setQuery] = useState("");
  const [risk, setRisk] = useState("all");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");

  const [etfs, setEtfs] = useState<LiveState<InvestmentItem[]>>({ data: [], loading: true, error: null });
  const [crypto, setCrypto] = useState<LiveState<InvestmentItem[]>>({ data: [], loading: true, error: null });
  const [indexFunds, setIndexFunds] = useState<LiveState<InvestmentItem[]>>({ data: [], loading: true, error: null });
  const [rates, setRates] = useState<LiveState<RateItem[]>>({ data: [], loading: true, error: null });
  const [news, setNews] = useState<LiveState<Record<AssetCategory, NewsItem[]>>>({
    data: { etfs: [], crypto: [], "index-funds": [], "interest-rates": [] },
    loading: true,
    error: null,
  });

  const refreshAll = useCallback(async () => {
    const loaders = [
      { setter: setEtfs, path: "/api/markets/etfs" },
      { setter: setCrypto, path: "/api/markets/crypto" },
      { setter: setIndexFunds, path: "/api/markets/index-funds" },
      { setter: setRates, path: "/api/markets/interest-rates" },
    ] as const;

    loaders.forEach(({ setter }) => setter((s) => ({ ...s, loading: true, error: null })));
    setNews((s) => ({ ...s, loading: true, error: null }));

    await Promise.all(
      loaders.map(async ({ setter, path }) => {
        try {
          const data = await fetchJson<any>(path);
          setter({ data, loading: false, error: null });
        } catch {
          setter((s: any) => ({ ...s, loading: false, error: "Using fallback data." }));
        }
      })
    );

    try {
      const data = await fetchJson<Record<AssetCategory, NewsItem[]>>("/api/news/all");
      setNews({ data, loading: false, error: null });
    } catch {
      setNews((s) => ({ ...s, loading: false, error: "Using fallback data." }));
    }

    setLastUpdated(new Date().toLocaleTimeString());
  }, []);

  useEffect(() => {
    refreshAll();
    const id = setInterval(refreshAll, 60_000);
    return () => clearInterval(id);
  }, [refreshAll]);

  const activeAssets = useMemo(() => {
    const sourceMap = {
      etfs: etfs.data,
      crypto: crypto.data,
      "index-funds": indexFunds.data,
    };

    if (tab === "interest-rates") return [];

    return sourceMap[tab].filter((item) => {
      const hay = [item.symbol, item.name, item.sector, item.region].filter(Boolean).join(" ").toLowerCase();
      return hay.includes(query.toLowerCase()) && (risk === "all" || item.risk.toLowerCase() === risk);
    });
  }, [tab, query, risk, etfs.data, crypto.data, indexFunds.data]);

  const filteredRates = useMemo(
    () => rates.data.filter((r) => [r.region, r.benchmark, r.currentRate, r.mortgageNote].join(" ").toLowerCase().includes(query.toLowerCase())),
    [rates.data, query]
  );

  const overview = useMemo(() => {
    const allAssets = [...etfs.data, ...crypto.data, ...indexFunds.data];
    const positive = allAssets.filter((x) => x.changePct >= 0).length;
    const avg = allAssets.length ? allAssets.reduce((a, b) => a + b.changePct, 0) / allAssets.length : 0;
    return { tracked: allAssets.length + rates.data.length, positive, avg };
  }, [etfs.data, crypto.data, indexFunds.data, rates.data]);

  const status = tab === "etfs" ? etfs : tab === "crypto" ? crypto : tab === "index-funds" ? indexFunds : rates;

  return (
    <div className="page-shell">
      <div className="hero-grid">
        <section className="card hero-card">
          <div className="hero-top">
            <div>
              <div className="mobile-row">
                <button className="button ghost mobile-only" onClick={() => setMobileOpen(true)}>
                  <Menu size={16} /> Sections
                </button>
                <span className="pill">Android-ready</span>
              </div>
              <div className="pill"><Globe size={14} /> Multi-asset intelligence UI</div>
              <h1>Investment research dashboard</h1>
              <p>
                Live-ready dashboard for PC and Android with tabs for ETFs, crypto, index funds, and interest rates.
                Host it once and use it on desktop, mobile web, or later wrap it for Android.
              </p>
            </div>
            <div className="button-row">
              <button className="button primary" onClick={refreshAll}><RefreshCw size={16} /> Refresh Live</button>
              <button className="button ghost"><Newspaper size={16} /> Headlines</button>
            </div>
          </div>
          <div className="meta-row">
            <span>Last updated: {lastUpdated || "Loading..."}</span>
            <span>•</span>
            <span>Auto-refresh: 60s</span>
            <span>•</span>
            <span>PWA + Capacitor path</span>
          </div>
        </section>

        <aside className="card side-card">
          <h3>Professional path</h3>
          <ul className="stack-list">
            <li>PC access through hosted web app</li>
            <li>Android browser access immediately after deploy</li>
            <li>PWA install for app-like phone use</li>
            <li>Capacitor wrapper later for Play Store route</li>
          </ul>
        </aside>
      </div>

      <div className="stats-grid">
        <Stat title="Assets tracked" value={String(overview.tracked)} hint="Across securities and rates" icon={<BarChart3 size={18} />} />
        <Stat title="Positive movers" value={String(overview.positive)} hint="Current green names" icon={<TrendingUp size={18} />} />
        <Stat title="Average move" value={`${overview.avg.toFixed(2)}%`} hint="Equal-weighted view" icon={<Landmark size={18} />} />
        <Stat title="Coverage" value="4 tabs" hint="ETFs, crypto, funds, rates" icon={<Coins size={18} />} />
      </div>

      {(status.loading || status.error || news.error) && (
        <div className="notice">
          {status.loading ? <span className="pill">Refreshing live data</span> : null}
          {status.error || news.error ? <span>{status.error || news.error}</span> : <span>Fetching latest data.</span>}
        </div>
      )}

      <div className="content-grid">
        <main>
          <div className="card controls-card">
            <div className="tabs desktop-only">
              {navItems.map((item) => (
                <button key={item.key} className={`tab ${tab === item.key ? "active" : ""}`} onClick={() => setTab(item.key)}>
                  {item.key === "etfs" ? <Landmark size={16} /> : item.key === "crypto" ? <Coins size={16} /> : item.key === "index-funds" ? <BarChart3 size={16} /> : <Landmark size={16} />}
                  {item.label}
                </button>
              ))}
            </div>

            {mobileOpen && (
              <div className="mobile-drawer">
                <div className="mobile-drawer-inner">
                  {navItems.map((item) => (
                    <button key={item.key} className={`tab ${tab === item.key ? "active" : ""}`} onClick={() => { setTab(item.key); setMobileOpen(false); }}>
                      {item.label}
                    </button>
                  ))}
                  <button className="button ghost" onClick={() => setMobileOpen(false)}>Close</button>
                </div>
              </div>
            )}

            <div className="filters-row">
              <div className="search-wrap">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="search"
                  placeholder={tab === "interest-rates" ? "Search region, benchmark, rate" : "Search symbol, name, sector, region"}
                />
              </div>
              {tab !== "interest-rates" && (
                <div className="risk-wrap">
                  <span className="risk-label"><Filter size={14} /> Risk</span>
                  <select value={risk} onChange={(e) => setRisk(e.target.value)} className="select">
                    <option value="all">All</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {tab !== "interest-rates" ? (
            <>
              <AssetTable items={activeAssets} />
              <div className="cards-grid">
                {activeAssets.map((item) => (
                  <article className="card info-card" key={item.symbol}>
                    <div className="card-head">
                      <div>
                        <div className="muted small">{item.symbol}</div>
                        <h3>{item.name}</h3>
                      </div>
                      <span className={sentimentClass(item.sentiment)}>{item.sentiment}</span>
                    </div>
                    <p className="muted">{item.thesis}</p>
                    <div className="tag-row">
                      <span className="tag">Risk: {item.risk}</span>
                      {item.yield ? <span className="tag">Yield: {item.yield}</span> : null}
                      {item.aum ? <span className="tag">AUM: {item.aum}</span> : null}
                      {item.marketCap ? <span className="tag">Cap: {item.marketCap}</span> : null}
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <RatesTable items={filteredRates} />
          )}
        </main>

        <aside>
          <div className="card">
            <h3>Catalysts and headlines</h3>
            <div className="news-list">
              {(news.data[tab] || []).map((item, i) => (
                <div key={`${item.title}-${i}`} className="news-item">
                  <div className="news-head">
                    <strong>{item.title}</strong>
                    <span className="tag">{item.impact}</span>
                  </div>
                  <div className="muted small">{item.source} · {item.time}</div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Stat({ title, value, hint, icon }: { title: string; value: string; hint: string; icon: React.ReactNode }) {
  return (
    <div className="card stat-card">
      <div>
        <div className="muted small">{title}</div>
        <div className="stat-value">{value}</div>
        <div className="muted small">{hint}</div>
      </div>
      <div className="icon-box">{icon}</div>
    </div>
  );
}

function AssetTable({ items }: { items: InvestmentItem[] }) {
  return (
    <div className="card table-card">
      <h3>Market snapshot</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Symbol</th><th>Name</th><th>Price</th><th>Change</th><th>Risk</th><th>Sentiment</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.symbol}>
                <td><strong>{item.symbol}</strong></td>
                <td>{item.name}</td>
                <td>{fmtMoney(item.price)}</td>
                <td>
                  <span className={`change-pill ${item.changePct >= 0 ? "up" : "down"}`}>
                    {item.changePct >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {item.changePct >= 0 ? "+" : ""}{item.changePct.toFixed(2)}%
                  </span>
                </td>
                <td>{item.risk}</td>
                <td><span className={sentimentClass(item.sentiment)}>{item.sentiment}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RatesTable({ items }: { items: RateItem[] }) {
  return (
    <div className="card table-card">
      <h3>Interest rate monitor</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Region</th><th>Benchmark</th><th>Current rate</th><th>Change note</th><th>Mortgage impact</th><th>Sentiment</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={`${item.region}-${item.benchmark}`}>
                <td>{item.region}</td>
                <td>{item.benchmark}</td>
                <td>{item.currentRate}</td>
                <td>{item.changeNote}</td>
                <td>{item.mortgageNote}</td>
                <td><span className={sentimentClass(item.sentiment)}>{item.sentiment}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
