# เกณฑ์การตรวจการบ้านนักศึกษาฝึกงาน (Instructor Rubric)

> เอกสารนี้สำหรับพี่เลี้ยง / ผู้สอนใช้ตรวจงานและให้คะแนน ไม่แสดงบนหน้าเว็บสำหรับผู้เรียน

## Phase 1: Personal Profile & Portfolio Website (100 คะแนน)

**โฟลเดอร์ตรวจงาน:** `labs/phase-1-profile/`

| หมวดประเมิน | คะแนน | เกณฑ์พิจารณาและจุดตรวจใน DevTools |
|---|---|---|
| Semantic HTML & Accessibility | 25 | ใช้ `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` ตรงหน้าที่, มี `lang="th"`, ลำดับ heading ไม่ข้ามขั้น, `:focus-visible` ชัดเจน |
| Box Model, Units & Typography | 25 | ใช้ `box-sizing: border-box`, `clamp()`, `max-width: 65ch`, CSS Variables ≥ 5 tokens, ระยะบรรทัดภาษาไทยอ่านง่าย, Contrast ผ่าน |
| Flexbox & CSS Grid Layout | 25 | Header ใช้ Flexbox + `flex-wrap` + `gap`, ผลงานใช้ CSS Grid `auto-fit` + `minmax()` |
| Responsive (320px–1440px) | 25 | ทดสอบที่ `320px`, `375px`, `768px`, `1440px` แล้วไม่มี Horizontal Overflow |

---

## Phase 2: Intern Task Tracker (100 คะแนน)

**โฟลเดอร์ตรวจงาน:** `labs/phase-2-task-tracker/`

| หมวดประเมิน | คะแนน | เกณฑ์พิจารณาและจุดตรวจ |
|---|---|---|
| TypeScript Strictness & Types | 25 | รัน `npx tsc --noEmit` ผ่าน 0 errors, ไม่มี `any` / `@ts-ignore` / `!`, ใช้ Union & Narrowing ถูกต้อง |
| FormData & Pure Validation | 25 | อ่านค่าด้วย `new FormData`, แยก Pure Function คืน Discriminated Union, ตรวจค่าว่าง/trim ถูกต้อง |
| Accessible Feedback & Focus | 25 | มี `<label>`, `aria-invalid`, `aria-describedby`, `role="alert"` และย้าย `.focus()` ไปยังช่องแรกที่ผิด |
| Safe DOM & Event Delegation | 25 | ทดสอบพิมพ์ `<script>alert(1)</script>` ในชื่องานแล้วไม่รัน (XSS-safe), ใช้ Event Delegation + Filter ทำงานครบ |
