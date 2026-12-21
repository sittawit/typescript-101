# Suggested Commands (Windows)

Run from D:\Development\projects\typescript-101 (or project root):

- Install dependencies: npm install
- Start dev server: npm run dev
- Type-check: npm run type-check
- Lint: npm run lint
- Tailwind compile check: npm run lint:tailwind
- Unit tests: npm test
- Unit tests in watch mode: npm run test:watch
- E2E tests: npm run test:e2e
- Install Playwright Chromium once per machine: npx playwright install chromium
- Production build (runs Tailwind prebuild check): npm run build
- Preview production build: npm run preview

Windows shell uses Command Prompt/PowerShell. Use dir, type, and where rather than assuming Unix ls, cat, or which.