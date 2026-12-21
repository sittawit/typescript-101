# TypeScript 101 — Project Instructions

## Project purpose
Thai-first TypeScript learning website and local VS Code practical labs for learners who already know HTML, CSS, and basic JavaScript. Target duration: 12 weeks.

## Approved product scope
- Learning website: curriculum, modules, lessons, examples, exercises, quizzes, learning path, and project briefs.
- Practical labs are completed locally in VS Code; no browser code execution in the MVP.
- The approved curriculum has 12 sequential weeks, four mini-projects plus one capstone, with CSS foundations taught before Tailwind.
- MVP excludes accounts, authentication, cloud progress sync, online submission/grading, browser playground, and backend services.
- Do not add excluded features without explicit approval.

## Architecture and stack
- Vanilla TypeScript + Vite; do not introduce React/Vue/Angular in the foundational course.
- Tailwind CSS 4 via the official Vite plugin.
- Markdown is the planned authoring format for learning content; content and presentation must remain separated.
- Vitest for unit tests; Playwright for browser-level E2E tests.
- npm and Git.
- TypeScript strict mode is required.
- Use Noto Sans Thai as the primary Thai UI font.
- Keep shared visual values in src/styles/theme.css; global base rules in src/styles/base.css.
- Keep source assets under public/ or src/; never use dist/ as a source directory.
- Do not introduce a backend, database, or secrets into the frontend without a concrete approved requirement.

## Content and teaching conventions
- Main instructional language: Thai. Keep standard English technical terms alongside Thai explanations.
- Teach HTML/CSS foundations in Weeks 1–3, then build on the learner's basic JavaScript knowledge; Tailwind is introduced only after normal CSS and Design System foundations.
- Every lesson should include objectives, prerequisites, concept explanation, syntax/examples, guided practice, common mistakes, exercises, challenge, quiz, and summary.
- Examples must explain both correct usage and common TypeScript errors.
- Practical work is performed in VS Code on the learner's machine.

## Quality and safety
- Do not execute arbitrary learner code inside the main learning website.
- Prefer small, justified modules and components; avoid speculative abstractions.
- Mobile-first responsive UI and accessible semantic HTML.
- Use design tokens instead of scattered literal UI colors.
- Do not claim visual/browser verification unless it was actually performed.
- Do not publish, deploy, or commit unless explicitly requested.

## User trust and violation ledger
- Current Violation Counter: 6 confirmed incidents as of 2026-12-21.
- Incident #1 (2026-12-19): Claimed Design System code-block examples were fixed/verified although CSS Variables and HTML + Tailwind examples remained unaddressed.
- Incidents #2–#3: Acknowledged by the user; detailed descriptions are unavailable. Do not invent them.
- Incident #4 (2026-12-21): User asked for drafting new article content only; assistant changed project-level article content / treated drafting as permission to publish without asking.
- Incident #5 (2026-12-21): Reported TypeScript-101 router edits as applied although the Serena edit and shell fallback both failed; no source changes from that attempt were applied.
- Before each project task, consult this ledger and relevant Serena project memory. Preserve the counter and known incident topics; never claim historical details not available.
- For any action beyond explicit scope, especially publication, deployment, or commit, obtain separate approval.

- Incident #6 (2026-12-21): User asked to add CSS foundations to the existing TypeScript-101 curriculum; I incorrectly created a separate curriculum-v2 folder instead of integrating into the existing learner-facing site. The separate folder was later removed and its Week 01 lessons integrated into src/content/lessons/.
