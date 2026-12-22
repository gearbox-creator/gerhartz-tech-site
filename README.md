# Gerhartz Technologies Website

Static, zero-bloat website for **Gerhartz Technologies** (`https://gerhartztechnologies.com`), built with Vite, React, TypeScript, and Tailwind CSS for Cloudflare Pages.

## Local Development

```bash
npm install
npm run dev
```

## Production Build (Cloudflare Pages)

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- Includes `public/_headers` (security headers + asset caching) and `public/_redirects` (SPA fallback).

## Adding Photography, Video, or Field Work Media

1. Drop optimized images (`.webp`, `.jpg`, or `.png`) into `public/media/`.
2. Add entries to `PORTFOLIO_ITEMS` in `src/data/portfolio.ts` referencing `/media/your-file.webp` and/or optional privacy-enhanced YouTube (`youtube-nocookie.com/embed/...`) or Vimeo (`player.vimeo.com/video/...`) URLs.
3. Rebuild and deploy. Until entries are added, the gallery displays the architectural discipline showcase plates with zero broken images.
