# Technology Stack

- Runtime / OS used during onboarding: Windows; Node.js v24.18.0; npm 11.16.0.
- App: Vanilla TypeScript + Vite 8; npm package uses ESM.
- TypeScript package range: ^5.9.3; strict mode plus noUncheckedIndexedAccess and exactOptionalPropertyTypes.
- Styling: Tailwind CSS 4.3 via @tailwindcss/vite; CLI installed for build-time stylesheet compilation check.
- Fonts: Noto Sans Thai and JetBrains Mono loaded via Google Fonts CSS import.
- Tests: Vitest 5 with jsdom for unit tests; Playwright 1 with Chromium for E2E.
- Lint: ESLint 10 + typescript-eslint.
- No application backend or database in MVP.
- Lockfile: package-lock.json; use npm.