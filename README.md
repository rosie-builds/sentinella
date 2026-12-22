# Sentinella

A fictional Italian private security company: close protection, licensed armed teams and armored mobility across Milan, Rome, Florence and Lake Como. This repository holds the full source of the marketing site.

**Live site:** https://sentinella-security.vercel.app

## What is in it

- Cinematic hero with a parallax armored SUV and operator, trust figures and a scroll cue.
- Six service cards (close protection, armed teams, armored transport, residential and estate, events, risk consulting).
- Fleet selector: four armored platforms with protection level, weight, capacity, glazing, mobility and communications.
- Armament, equipment and training section written as an institutional capability statement, with no weapon specifications, procurement or handling detail.
- Team profiles, coverage across four cities with deployment windows, and a compliance and licensing grid.
- Contact form with client-side validation and a confirmation state. It sends nothing: this is a demonstration build and the company is fictional.
- Motion: scroll reveals, hero parallax, animated counters, card hover, marquee strip, scroll progress. All of it is disabled under `prefers-reduced-motion`, and the mobile layout is handled down to 360px.

## Tech

React 18 + Vite 5, plain CSS (no UI framework), no backend. Content lives in `src/data.js`.

```
npm install
npm run dev
npm run build
```

## Identity

Gunmetal and smoke (`#0A0B0C`, `#111417`) with a warm bronze accent (`#C08C5A`) and off-white text (`#F3F0EA`). Instrument Serif for display type, Inter for everything else. The tone is quiet and institutional rather than tactical.

All imagery is AI-generated for this build and lives in `public/images`.

## Screenshots

Desktop:

| Hero | Services |
| --- | --- |
| ![Hero](screenshots/desktop-hero.png) | ![Services](screenshots/desktop-services.png) |

| Fleet | Armament and equipment |
| --- | --- |
| ![Fleet](screenshots/desktop-fleet.png) | ![Capability](screenshots/desktop-capability.png) |

| Team | Contact |
| --- | --- |
| ![Team](screenshots/desktop-team.png) | ![Contact](screenshots/desktop-contact.png) |

Mobile:

| Hero | Services | Contact |
| --- | --- | --- |
| ![Mobile hero](screenshots/mobile-hero.png) | ![Mobile services](screenshots/mobile-services.png) | ![Mobile contact](screenshots/mobile-contact.png) |

## Note

Sentinella Sicurezza S.r.l. does not exist. The site was built as a design demonstration: names, figures, certifications and the contact form are illustrative.
