# IPO GMP Tracker – India

A web app that lists **Grey Market Premium (GMP)** for upcoming and open IPOs in India, sorted by **profit potential** (higher first), with **auto-refresh every 5 minutes** so you get updated values for buying decisions.

## Features

- **GMP details**: Price band, GMP (₹), GMP %, expected listing price, profit %
- **Recommendations**: List is sorted by profit % (higher profit on top)
- **Auto-refresh**: Data refreshes every 5 minutes; countdown shown in the header
- **Issue size, dates**: Open/close and listing dates, issue size, status (open / upcoming)
- **Free hosting**: Deploy to Vercel or Netlify with no cost

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Deploy for free

### Option 1: Vercel (recommended)

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project** → import your repo.
3. **Build**: leave default (Vite detects automatically). **Output directory**: `dist`.
4. (Optional) To use **live IPO & GMP data** instead of sample data:
   - Get an API key from [ipoalerts.in](https://ipoalerts.in) (GMP data is a paid addon).
   - In Vercel: **Project → Settings → Environment Variables** → add `IPOALERTS_API_KEY` with your key.
5. Deploy. Your app will be at `https://your-project.vercel.app`.

### Option 2: Netlify

1. Push this repo to GitHub.
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git** → choose repo.
3. **Build command**: `npm run build`. **Publish directory**: `dist`.
4. Deploy. For live data you can add a Netlify Function that proxies ipoalerts (see [Netlify Functions](https://docs.netlify.com/functions/overview/)).

### Option 3: GitHub Pages (static only)

1. In `vite.config.ts` set `base: '/your-repo-name/'`.
2. Build: `npm run build`.
3. Use the [gh-pages](https://www.npmjs.com/package/gh-pages) package or GitHub Actions to push `dist` to the `gh-pages` branch. The app will use **sample GMP data** only (no serverless API on GitHub Pages).

## Data source

- **Without API key**: The app uses built-in **sample GMP data** so you can run and deploy it immediately.
- **With API key** (Vercel): Set `IPOALERTS_API_KEY` in Vercel; the serverless function at `/api/ipos` will fetch open + upcoming IPOs from [ipoalerts.in](https://ipoalerts.in). GMP is included only if your ipoalerts plan has the GMP addon.

## Disclaimer

GMP is indicative and from unofficial sources. Do not rely on it alone for investment decisions. Always verify with official exchanges (NSE/BSE) and your broker.

## License

MIT
# gmp_alert
