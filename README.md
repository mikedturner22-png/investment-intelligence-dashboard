# Investment Intelligence Dashboard

A live-ready Next.js dashboard for:
- ETFs
- Crypto
- Index funds
- Interest rates

It is designed to work on:
- PC through any browser
- Android through mobile web immediately after deployment
- Android app packaging later through PWA or Capacitor

## What is included
- Responsive dark dashboard UI
- Auto-refresh every 60 seconds
- Manual refresh button
- API routes for live data
- Demo fallback data when providers are not configured

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Environment variables

Set any of these in `.env.local`:

```bash
TWELVE_DATA_API_KEY=
FMP_API_KEY=
COINGECKO_API_KEY=
FRED_API_KEY=
APP_API_TOKEN=
```

## Current live provider wiring
- ETFs: Twelve Data if `TWELVE_DATA_API_KEY` is set, otherwise fallback demo data
- Crypto: CoinGecko public market endpoint with fallback demo data
- Index funds: demo data placeholder route ready for provider upgrade
- Rates: FRED Fed Funds when `FRED_API_KEY` is set, otherwise fallback demo data

## API routes
- `GET /api/markets/etfs`
- `GET /api/markets/crypto`
- `GET /api/markets/index-funds`
- `GET /api/markets/interest-rates`
- `GET /api/news/all`

## Deploy for PC and Android browser
Deploy to Vercel:
1. Push this project to GitHub
2. Import into Vercel
3. Add environment variables in Vercel
4. Deploy

Once deployed, the site works on:
- PC browser
- Android browser

## PWA support included
This project now includes:
1. Web app manifest
2. Service worker registration
3. Android-installable icons
4. Standalone display mode for home-screen launch

To test install on Android:
1. Deploy the app over HTTPS
2. Open it in Chrome on Android
3. Use "Add to Home screen" or the install prompt

## Best Android path
1. Deploy this PWA first
2. Test the home-screen install on Android
3. Wrap with Capacitor if you want a Play Store route

## Notes
- This starter avoids shadcn setup complexity so it is faster to run
- Housing was intentionally removed
- For production, add auth, caching, and provider rate-limit handling
