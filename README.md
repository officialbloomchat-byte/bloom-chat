# Bloom Chat

Bloom Chat is a privacy-first dating and conversation web platform built with **React 19** and **Next.js 16** App Router API routes, styled in a deep Wine & Rose palette with custom GSAP + Lenis choreography.

## Engineering & Credits

- **Lead Architect & Developer:** Amit Sharma
- **Contributor:** Shivam Rajput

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
