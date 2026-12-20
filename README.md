# Bloom Chat — Full-Stack Next.js & React Platform

Bloom Chat is a modern, privacy-first dating and conversation web platform built with a **React 19** frontend and **Next.js 16** backend API routes, styled in a deep **Wine / Maroon / Burgundy** palette.

## Architecture

- **Single-Page Main Experience (`/`):**
  - `#home` — Hero & Brand Overview
  - `#experience` — Interactive Live Match & Chat Preview
  - `#about` — About Us & Core Values
  - `#contact` — Contact Us Form & Registered Office Address
  - `#license` — License & Intellectual Property
  - `#waitlist` — Priority Early Access Signup
- **Dedicated Legal Pages:**
  - `/privacy` — Privacy Policy
  - `/terms` — Terms of Service & Usage
- **Backend (Next.js App Router API Routes):**
  - `GET /api/health` — Service health & endpoint directory
  - `GET /api/profiles` — Discovery profile feed
  - `GET | POST /api/waitlist` — Early-access waitlist signup & summary
  - `GET | POST /api/contact` — Contact inquiry submission with ticket ID generation
  - `GET /api/legal` — Structured Privacy, Terms, and License JSON API

## Customization

- **Brand, Address, Contacts & Copyright**: `src/config/site.ts`
- **Privacy Policy, Terms of Service & License Text**: `src/data/legal.ts`
- **Wine / Burgundy Theme Colors**: `src/app/globals.css`

## Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Search configuration and release checks

Public search pages are `/`, `/random-stranger-chat`, `/dating`, `/creators`,
`/privacy` and `/terms`. All have unique metadata, self-canonical URLs and social
cards. The sitemap lists only these pages. Feature copy is based on the mobile
app's random matching, Dating Cards, calling and approved creator flows. The
site continues to offer early access; it does not claim public broadcasting,
guaranteed income or guaranteed relationships.

- Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS public origin **before building**
  if it differs from the existing `https://www.bloomchat.in` default. It controls
  canonical links, social URLs, structured data and the sitemap together.
  Vercel redirects `bloomchat.in` to `www.bloomchat.in`; the previous apex
  environment value is normalized to HTTPS www to avoid canonical redirects.
- For staging outside Vercel, build with `SEO_INDEXABLE=false`. Vercel preview
  and development deployments automatically use noindex metadata, disallow
  crawling and publish an empty sitemap. For production, leave this variable
  unset (or set it to `true`). These controls are not authentication.
- Google Search Console verification remains in the root layout. After deploying
  to the canonical origin, verify ownership, submit `/sitemap.xml` and inspect
  the homepage and three feature URLs. Domain DNS verification, where required,
  must be configured with the DNS provider.
- Build with `npm run build`, start with `npm start`, then run `npm run check:seo`
  in a separate terminal. For another port use `SEO_TEST_URL`; pass the same
  `NEXT_PUBLIC_SITE_URL`, `SEO_INDEXABLE` and `VERCEL_ENV` values as the build.
  The check verifies HTTP status, server-rendered content, metadata, canonical
  URLs, internal links, JSON-LD, sitemap, robots, API headers and PNG dimensions.
- Measure mobile Core Web Vitals against the deployed site with PageSpeed
  Insights and Search Console. Local build success does not establish real-user
  performance. Monitor indexing and actual search queries before adding content.

Search terms are expressed naturally in visible page copy and headings. Google
does not use the meta keywords tag for ranking. No search position is promised.
Do not add invented reviews, app-store listings, downloads or income claims to
structured data.
