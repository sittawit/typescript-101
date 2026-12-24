# การบ้านประจำ Phase 1: Personal Profile & Portfolio Website

> **เป้าหมาย**: นำความรู้ HTML & Modern CSS (สัปดาห์ที่ 1–3) มาสร้างเว็บไซต์แนะนำตัวของนักศึกษาฝึกงาน 1 หน้า โดย **ไม่ใช้ JavaScript framework และไม่ใช้ Tailwind CSS**

## ขั้นตอนการทำใน VS Code
1. เปิดโฟลเดอร์ `labs/phase-1-profile/` ใน VS Code
2. แก้ไข `index.html` และ `styles.css` ตามโจทย์ด้านล่าง
3. เปิด `index.html` ใน Browser (แนะนำใช้ส่วนขยาย Live Server หรือเปิดไฟล์ตรงๆ)
4. ทดสอบใน **Browser DevTools > Device Toolbar** ที่ความกว้าง `320px`, `375px`, `768px` และ `1440px`

---

## โจทย์และข้อกำหนด (Requirements)

1. **Semantic HTML Structure**
   - ใช้ `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` และ `<footer>` ให้ตรงหน้าที่
   - ลำดับหัวข้อ (`h1` → `h2` → `h3`) ต่อเนื่องไม่ข้ามขั้น
   - ระบุ `<html lang="th">` และ `<meta name="viewport" ...>` ครบถ้วน
2. **Box Model, Sizing & Typography**
   - ใช้ `box-sizing: border-box` แบบ global
   - ใช้ `width: min(100% - 2rem, 68rem); margin-inline: auto;` สำหรับ container หลัก
   - ใช้ `clamp()` กับหัวเรื่องหลัก `h1` และ `max-width: 65ch` กับย่อหน้าแนะนำตัว
   - กำหนด CSS Variables ใน `:root` อย่างน้อย 5 tokens (`--color-canvas`, `--color-surface`, `--color-text`, `--color-muted`, `--color-brand`)
3. **Layout & Responsive Design**
   - **Header**: ใช้ **Flexbox** จัดชื่อและเมนูนำทางให้ขึ้นบรรทัดใหม่ได้ (`flex-wrap: wrap; gap: ...`)
   - **Projects / Skills Grid**: ใช้ **CSS Grid** (`repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`) แสดงผลงานอย่างน้อย 3 ชิ้น
   - ลิงก์และปุ่มทุกจุดมี `min-height: 44px` และมี `:focus-visible` ชัดเจน
   - **ห้ามมี Horizontal Overflow** ทั้งบนจอ `320px` และ `1440px`
