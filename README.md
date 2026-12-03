# Vyron Mino — Portfolio Website

Production-ready Next.js 15 (App Router, TypeScript) portfolio for **Vyron Mino**, Security Engineer & Full-Stack Developer.

## Features

- **Next.js App Router + Strict TypeScript**: Typed portfolio data model in `src/data/portfolio.ts` with static generation (`generateStaticParams`) for individual project brief pages at `/projects/[slug]`.
- **Theme System**: Automatic `prefers-color-scheme` support paired with an interactive `Auto / Light / Dark` theme switcher and a zero-flash inline bootstrap script.
- **Responsive Accessible Navigation**: Sticky header with active-section tracking via `IntersectionObserver`, mobile drawer menu, keyboard focus rings, and a skip-to-content link.
- **Interactive Project Filtering**: Category filtering (`All`, `Security & Intelligence`, `Systems & Infrastructure`) with live result counts and dedicated project pages.
- **Direct Contact API (`/api/contact`)**: Validated contact form with honeypot spam protection and optional Resend integration.
- **SEO & Production Hardening**: Dynamic `opengraph-image.tsx`, `icon.tsx`, `sitemap.ts`, `robots.ts`, `Person` JSON-LD structured data, `/api/health` readiness endpoint, and HTTP security headers in `next.config.ts`.

## Project Structure

```text
src/
  app/
    api/
      contact/route.ts      # Contact form API handler
      health/route.ts       # Readiness probe endpoint
    projects/[slug]/page.tsx # Statically generated project pages
    error.tsx               # Route error boundary
    globals.css             # Design tokens and responsive layout styles
    icon.tsx                # Generated PNG favicon
    layout.tsx              # Root layout, Google fonts, metadata, theme script
    not-found.tsx           # Custom 404 page
    opengraph-image.tsx     # Dynamic Open Graph preview image
    page.tsx                # Landing page
    robots.ts               # robots.txt route
    sitemap.ts              # sitemap.xml route
  components/
    ConnectSection.tsx      # Connect CTA band + collapsible contact form
    ProjectsSection.tsx     # Filterable featured projects grid
    SiteFooter.tsx          # Footer with dynamic year and external links
    SiteHeader.tsx          # Sticky header, mobile menu, active section observer
    ThemeToggle.tsx         # Auto / Light / Dark theme toggle
  data/
    portfolio.ts            # Typed portfolio content and project catalog
```

## Getting Started

1. Install Node.js 20 LTS or newer.
2. Copy the environment template and configure optional variables:

   ```bash
   cp .env.example .env.local
   ```

3. Install dependencies and start the development server:

   ```bash
   npm install
   npm run dev
   ```

4. Run production verification checks:

   ```bash
   npm run typecheck
   npm run lint
   npm run build
   npm run start
   ```

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for Open Graph, `sitemap.xml`, and `robots.txt` |
| `RESEND_API_KEY` | Optional | Enables live email delivery in `/api/contact` via Resend |
| `CONTACT_TO_EMAIL` | Optional | Destination inbox for contact form submissions |
| `CONTACT_FROM_EMAIL` | Optional | Sender address used by `/api/contact` |
