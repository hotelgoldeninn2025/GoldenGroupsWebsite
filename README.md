# Golden Groups website

Next.js 14 (App Router) + TypeScript. Plain CSS in `app/globals.css`.

## Run
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Edit content
- Everything (hotels, phones, WhatsApp, email, FAQ, amenities) is in `lib/data.ts`.
- Search for `REPLACE` to find placeholders.

## Add photos (no code needed)
Drop images into these folders. Names sort 1, 2, 3 ... 10.

| Folder | What it shows |
| --- | --- |
| `public/images/hero/` | Hero background slideshow |
| `public/images/golden-inn-1/` (2, 3) | Each hotel card + gallery. Folder name = `slug` in data.ts |
| `public/images/offers/` | Small square offer cards (section hides if empty) |
| `public/images/reviews/` | Moving strip of review screenshots (section hides if empty) |
| `public/images/about/` | Optional photo in the About arch |

If you rename a hotel's `slug` in `lib/data.ts`, rename its photo folder to match.

## Your own logo (optional)
Save it as `public/images/logo.png` and set `logo: "/images/logo.png"` in `lib/data.ts`.

## Before launch
- Replace every `REPLACE` in `lib/data.ts` (phones, WhatsApp, emails, addresses, map links, domain).
- WhatsApp numbers: digits only, country code first (e.g. `919876543210`).

## Deploy
Push to GitHub, import the repo on Vercel, click Deploy.
