# AP Creative Portfolio — Deployment & Screenshot Guide

## 1. Edit Contact Details & Social Media
Open `src/config/site.ts`:
- `email`: already set to `apcreative1503@gmail.com`
- `whatsappNumber`: already set to `62895402332564` (`0895-4023-3256-4`)
- `socials`: add your Instagram / LinkedIn / GitHub / TikTok URLs. Empty URLs are hidden automatically in production and appear as soon as you fill them.
- `formEndpoint`: optional real form endpoint (e.g. Formspree or Cloudflare Worker URL). When empty, the brief form opens a pre-filled WhatsApp inquiry or copies to clipboard.

Original brand logo untouched: `public/brand/ap-creative-original.jpg` (transparent cutouts: `ap-logo-full.png`, `ap-monogram.png`).

Also update `public/sitemap.xml` with your final production domain URL before launch.

## 2. Update Real Project Screenshots
All screenshots in `public/screenshots/` are captured from the 9 live websites using Playwright and optimized to WebP with `sharp`.

```bash
# Refresh all 9 websites
npm run screenshots

# Refresh a single project
node scripts/capture-screenshots.mjs --slug=senapati

# Refresh missing screenshots without overwriting manual replacements
node scripts/capture-screenshots.mjs --keep-existing
```

To replace a screenshot manually, save your WebP files in `public/screenshots/` using:
- `<slug>-desktop-1440.webp` (1440×900)
- `<slug>-desktop-800.webp` (800×500)
- `<slug>-mobile-640.webp` (640×1385)
- `<slug>-mobile-390.webp` (390×844)

## 3. Deploy to Cloudflare Pages
1. Build command: `npm run build`
2. Output directory: `dist`
3. Root directory: `/` (project root)
4. Push to GitHub and connect the repo in Cloudflare Pages, or run `npx wrangler pages deploy dist`.

## 4. Deploy to Vercel
1. Framework preset: `Vite`
2. Build command: `npm run build`
3. Output directory: `dist`
4. Push to GitHub and import the project in Vercel, or run `npx vercel --prod`.
