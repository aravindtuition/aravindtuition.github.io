# Aravind Tuition Center — Official Public Website

Official customer-facing public website for **Aravind Tuition Center**, designed with a clean **Google Material 3** tonal aesthetic matching the **ATC Portal** mobile app.

**Live Website:** [https://aravindtuition.github.io](https://aravindtuition.github.io)  
**Repository:** [https://github.com/aravindtuition/aravindtuition.github.io](https://github.com/aravindtuition/aravindtuition.github.io)

## Features
- **Courses Offered:** CBSE & State Board (Classes 9th–12th — Bio, Maths & Commerce), JEE & NEET training (mock tests & exam strategy), All-India Government Job Exams, and Coding & AI (Python & Fundamentals of AI).
- Material 3 tonal surfaces matching the **Obsidian / Graphite + Pastel Lavender, Sage, Butter & Blush** Dark palette and **Alabaster / Deep Violet** Light palette.
- Built-in **Light / Dark / System** theme switcher.
- Interactive **ATC Portal** mobile app preview (Alerts, Marks, Fees, Notes tabs).
- Responsive layout across desktop, tablet, and mobile with sticky navigation and collapsible drawer menu.
- Smooth FAQ accordion and dedicated configuration file (`src/config/site.ts`) for optional public phone/email/location details.

## Local Development
```bash
npm install
npm run dev
```

Build & type-check:
```bash
npm run typecheck
npm run build
```

## GitHub Pages Deployment
Automatically deployed to [https://aravindtuition.github.io](https://aravindtuition.github.io) via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main` (requires **Settings → Pages → Source: GitHub Actions**). No secrets are required — this is a pure static public website.
