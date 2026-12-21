# TypeScript 101

หลักสูตรเรียนรู้ TypeScript และการพัฒนาเว็บไซต์สำหรับผู้ที่มีพื้นฐาน HTML, CSS และ JavaScript อยู่แล้ว

## Learning format

- ระยะเวลาแนะนำ: 8–12 สัปดาห์
- ภาษา: ภาษาไทยเป็นหลัก พร้อมศัพท์เทคนิคภาษาอังกฤษ
- ฝึกเขียนโค้ดใน VS Code บนเครื่องของผู้เรียน
- หลักสูตร 10 Modules พร้อม Mini Projects และ Capstone
- ใช้ Vanilla TypeScript ก่อนต่อยอดไปยัง Frontend Framework

## Requirements

- Node.js 24 LTS/current supported release
- npm
- Visual Studio Code
- Git

## Getting started

```bash
npm install
npx playwright install chromium
npm run dev
```

เปิด URL ที่ Vite แสดงใน Terminal

## Quality commands

| Command | Purpose |
|---|---|
| npm run type-check | ตรวจ TypeScript |
| npm run lint | ตรวจ ESLint |
| npm test | Unit tests |
| npm run test:e2e | Playwright E2E |
| npm run lint:tailwind | Compile ตรวจ Tailwind CSS |
| npm run build | Production build พร้อม prebuild Tailwind check |
| npm run preview | Preview production build |

## Project structure

- `src/app/router/` — Route resolution และ client-side navigation
- `src/app/layouts/` — Shared site layout
- `src/app/render.ts` — Page composition
- `src/features/modules/` — Module data, listing และ module detail
- `src/features/lessons/` — Lesson detail และ Markdown rendering
- `src/content/modules/` — Module descriptions and learning outcomes
- `src/content/lessons/` — Lesson content in Markdown
- `src/styles/theme.css` — Tailwind entry and shared design tokens
- `src/styles/base.css` — Global base styles
- `src/styles/learning-content.css` — Shared Markdown lesson typography
- `labs/` — Local VS Code practical exercises
- `tests/e2e/` — Browser-level tests
- `AGENTS.md` — Project rules, approved scope, and user-trust ledger
- `.serena/memories/` — Junction to `D:\Development\serena\projects\typescript-101\memories`

## Current learning content

- Module 01 — JavaScript to TypeScript: four teaching-ready lessons and instructor guide.
- Modules 02–10: nine modules with three lessons each (27 lessons), module overviews, exercises, challenges, knowledge checks, and completion criteria.
- Total: 10 modules and 31 lessons.
- Instructor guides: `src/content/instructors/` (answer keys and assessment rubrics are kept separate from learner pages).
- Native scrollbars use the shared thin treatment defined in `src/styles/theme.css`.

## Scope boundaries

The MVP does not include accounts, authentication, backend services, database, cloud progress sync, online grading, or an online code playground. Do not add these without explicit approval.
