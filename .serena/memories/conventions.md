# Project Conventions

- User-facing instructional content is Thai-first; retain standard English technical terms and API names.
- Audience already knows HTML, CSS, and basic JavaScript. Do not teach web development from absolute zero.
- Use vanilla TypeScript and browser APIs; do not add React/Vue/Angular without explicit approval.
- TypeScript strict mode is mandatory. Avoid any; prefer explicit domain types, narrowing, and unknown for untrusted values.
- Use semantic HTML, accessible names, and keyboard-visible focus states.
- Mobile-first responsive UI.
- Use Tailwind CSS 4 utilities. Shared visual values belong in src/styles/theme.css; global base rules belong in src/styles/base.css. Markdown lesson typography belongs in src/styles/learning-content.css. Prefer design tokens; do not scatter raw palette colors or duplicate page-specific styles.
- Noto Sans Thai is the primary UI font; JetBrains Mono is used for code.
- Keep learning content separate from presentation. Author module and lesson content in Markdown under src/content; do not hardcode lesson copy in view components.
- Lesson pages render Markdown using marked and sanitize the resulting HTML with DOMPurify before assigning it to the DOM. Never bypass sanitization for authored or external content.
- Route paths are /, /modules, /modules/:moduleSlug, and /lessons/:lessonSlug. Keep route resolution separate from rendering.
- Every lesson should cover objectives, prerequisites, concepts, syntax/examples, guided practice, common mistakes, exercises, challenge, quiz, and summary.
- Practical labs run locally in VS Code. Never execute arbitrary student code in the main site.
- Keep abstractions and dependencies justified; MVP has no backend, accounts, database, cloud progress sync, online grading, or browser playground.
