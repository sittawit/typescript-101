# Technology Stack

- Runtime / OS used during onboarding: Windows; Node.js v24.18.0; npm 11.16.0.
- App: Vanilla TypeScript + Vite 8; npm package uses ESM.
- TypeScript package range: ^5.9.3; strict mode plus noUncheckedIndexedAccess and exactOptionalPropertyTypes.
- Styling: Tailwind CSS 4.3 via @tailwindcss/vite; CLI installed for build-time stylesheet compilation check.
- Fonts: self-hosted variable WOFF2 assets via Fontsource packages; Noto Sans Thai variable (Thai, Latin, Latin-ext) for UI and fallback, JetBrains Mono variable (Latin, Latin-ext) for code. CSS declarations live in src/styles/fonts.css; OFL licenses are included in public/fonts. No runtime external font service.
- Tests: Vitest 5 with jsdom for unit tests; Playwright 1 with Chromium for E2E.
- Lint: ESLint 10 + typescript-eslint.
- No application backend or database in MVP.
- Lockfile: package-lock.json; use npm.