# TypeScript 101 — Core Project Map

- Product: Thai-first learning website plus local VS Code labs for learners with HTML/CSS/basic JavaScript knowledge; target 8–12 weeks.
- Source root: repository root. App entry: src/main.ts. Page composition: src/app/render.ts. Client-side route resolution: src/app/router/router.ts.
- Shared shell: src/app/layouts/site-layout.ts (keyboard skip link; primary nav targets at least 44px). Module data/list/detail: src/features/modules/. Lesson detail and Markdown rendering: src/features/lessons/lesson-detail.ts (desktop sidebar; collapsible mobile lesson list).
- Learning content is stored as Markdown under src/content/modules/ and src/content/lessons/. Lesson markdown is loaded with Vite import.meta.glob, rendered with marked, and sanitized with DOMPurify.
- Styles: src/styles/theme.css is the Tailwind entry and design-token source; src/styles/base.css is global base; src/styles/learning-content.css styles Markdown lessons.
- Routes: /, /#/modules, /#/modules/:moduleSlug, /#/lessons/:lessonSlug. Navigation uses Hash Routing so static NAS hosting can refresh deep links without server rewrites.
- Current content: Modules 01–10 are authored: Module 01 has four teaching-ready lessons; Modules 02–10 have three lessons each (27 new lessons), module overviews, exercises, challenges, knowledge checks and completion criteria. Instructor-only guides are under src/content/instructors/ (Module 01 guide and Modules 02–10 teaching guide with notes/rubrics). Thin native scrollbar styling is in src/styles/theme.css.
- Product invariants: vanilla TypeScript, no frontend framework; local VS Code labs; no online arbitrary-code execution, accounts, backend, cloud progress, online grading, or deployment features in MVP.
- Instructions and violation ledger: repository AGENTS.md. Read it before every task; current Violation Counter is 5, incidents #2–#3 have no details available.
- Shared standards: D:\Development\serena\standards\README.md. Shared skills are linked under .agents/skills/.
- Read mem:tech_stack, mem:conventions, mem:suggested_commands, and mem:task_completion when relevant.
