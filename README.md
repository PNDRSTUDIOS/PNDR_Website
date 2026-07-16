# Perpendicular — Website

The marketing site for Perpendicular, a creative technology lab. Built with
Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## What's inside

```
src/
  app/
    layout.tsx       Global layout, fonts, SEO metadata
    page.tsx          Homepage — assembles all sections
    globals.css        Design tokens (colors, fonts) and base styles
    sitemap.ts          Auto-generated sitemap.xml
    robots.ts            Auto-generated robots.txt
  components/
    Navbar.tsx           Sticky nav with mobile menu
    Footer.tsx            Site footer
    sections/
      Hero.tsx              "Building Businesses Through Technology"
      About.tsx              Company description
      Services.tsx            The four service pillars, animated cards
      Process.tsx              How an engagement works (4 steps)
      Contact.tsx               Contact form
    ui/
      PerpendicularMark.tsx     The cross-mark logo symbol (reused everywhere)
      GlowField.tsx              Animated background blobs
  lib/
    motion.ts            Shared Framer Motion animation presets
    utils.ts               Small className helper
public/
  images/
    logo-full.jpeg     Full logo lockup, as uploaded
    mark.svg              Standalone cross-mark icon
    og-cover.jpg            Social-sharing preview image
```

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Building for production

```bash
npm run build
npm start
```

## The contact form

The form currently simulates a submission (so you can see the full UI
and "Message sent" state) but doesn't actually send anywhere yet. See the
deployment guide provided alongside this project for the easiest way to
wire it up — no backend code required.

## Editing content

Almost everything you'd want to change — headlines, body copy, service
descriptions, the steps in the process section — is plain text near the
top of each file in `src/components/sections/`. You don't need to touch
any styling to update wording.

## Brand colors

Defined once in `src/app/globals.css` under `:root`:

- Background: `#07070b`
- Violet accent: `#7c5cfc`
- Coral accent: `#ff6b5b`
- Ink (primary text): `#f5f5f7`
- Muted text: `#9a9aa5`
