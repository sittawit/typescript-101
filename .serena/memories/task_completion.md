# Task Completion and Verification

For TypeScript, build, dependency, or architecture changes, run:
1. npm run type-check
2. npm run lint
3. npm test
4. npm run lint:tailwind when styles or Tailwind configuration/classes change
5. npm run test:e2e for route, page, navigation, or UI interaction changes (Chromium must be installed with npx playwright install chromium)
6. npm run build
7. git diff --check

- npm run build runs prebuild, which invokes the Tailwind CLI compilation check.
- For content-only Markdown edits, prefer relevant content checks and git diff --check; don't run unrelated full E2E without reason.
- Report exactly which checks were run and their outcomes. Do not claim visual/browser verification unless the Playwright/browser check was run; Playwright checks are not a substitute for manual visual review.
- Do not commit, publish, or deploy without separate explicit approval.