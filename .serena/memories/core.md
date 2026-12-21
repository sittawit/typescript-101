# TypeScript 101 — Core Project Map

- Product: Thai-first learning website plus local VS Code labs; 12-week curriculum.
- Stack: Vanilla TypeScript + Vite, Tailwind CSS 4, Markdown via marked and DOMPurify, Vitest and Playwright.
- Source root: repository root. App entry: src/main.ts. Page composition: src/app/render.ts. Hash route resolution: src/app/router/router.ts.
- Shared shell: src/app/layouts/site-layout.ts. Module data/list/detail: src/features/modules/. Lesson detail and Markdown rendering: src/features/lessons/lesson-detail.ts.
- The existing website architecture is the single learner-facing course. Week data and lesson ordering are defined in src/features/modules/module-data.ts. Lesson markdown is loaded from src/content/lessons/*.md via Vite import.meta.glob, rendered with marked, and sanitized with DOMPurify.
- Revised curriculum: 1 HTML & CSS Foundations; 2 CSS Styling & Box Model; 3 CSS Layout & Responsive; 4 JavaScript Review & TypeScript Introduction; 5 Type System Fundamentals; 6 Functions & Advanced Types; 7 DOM, Events & Forms; 8 Modules & Component Architecture; 9 Design System Fundamentals; 10 Component Library & Tailwind; 11 API, Quality & Security; 12 Production & Capstone.
- CSS is taught before Tailwind; Tailwind begins in Week 10. Projects: Personal Profile Website, Todo Application, Design System, Expense Tracker, Capstone. Assessment weights: quizzes 15%, exercises 20%, mini projects 25%, design system 15%, capstone 25%.
- Curriculum overview: src/content/CURRICULUM.md. Assessment: src/content/ASSESSMENT.md. Project briefs: src/content/projects/. Instructor-only guides: src/content/instructors/.
- Styles: src/styles/theme.css is Tailwind entry/design-token source; src/styles/base.css is global base; src/styles/learning-content.css styles lesson Markdown.
- Routes: /, /#/modules, /#/modules/:moduleSlug, /#/lessons/:lessonSlug. Hash Routing supports static NAS hosting deep-link refresh.
- Product invariants: vanilla TypeScript, no frontend framework; local VS Code labs; no arbitrary code execution, accounts, backend, cloud progress, or online grading in MVP.
- User trust ledger: see AGENTS.md. Current confirmed Violation Counter is 6 as of 2026-12-21.
- Shared standards: D:\Development\serena\standards\README.md. Shared skills are linked under .agents/skills/.
