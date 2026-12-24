# การบ้านประจำ Phase 1: Personal Profile Website

## เป้าหมาย
นำความรู้ HTML และ Modern CSS จาก **Phase 1 (สัปดาห์ที่ 1–3)** มาสร้างเว็บไซต์แนะนำตัวของนักศึกษาฝึกงาน 1 หน้า โดย **ยังไม่ใช้ JavaScript framework และไม่ใช้ Tailwind CSS**

**โฟลเดอร์ฝึกทำใน VS Code:** `labs/phase-1-profile/` (`index.html`, `styles.css`, `README.md`)

## Requirements
- **Semantic HTML**: ใช้ `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` และ `<footer>` ให้ตรงความหมาย, ระบุ `<html lang="th">` และ `<meta name="viewport">`
- **Box Model & Sizing**: ใช้ `box-sizing: border-box`, `width: min(100% - 2rem, 68rem)`, `clamp()` สำหรับหัวเรื่อง และ `max-width: 65ch` สำหรับย่อหน้า
- **Typography & Color Tokens**: กำหนด CSS Variables ใน `:root` อย่างน้อย 5 tokens (`canvas`, `surface`, `text`, `muted`, `brand`) และตรวจ Contrast ให้ผ่านเกณฑ์
- **Flexbox & CSS Grid**: ใช้ Flexbox จัด Header/Navigation และใช้ CSS Grid (`auto-fit` + `minmax()`) แสดงการ์ดผลงานอย่างน้อย 3 ชิ้น
- **Responsive & Accessibility**: รองรับหน้าจอ `320px–1440px` โดยไม่มี Horizontal Overflow, ลิงก์กดง่าย (`min-height: 44px`) และมี `:focus-visible`
