# Responsive Design และ Media Queries

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- ออกแบบ CSS แบบ **Mobile-first** (เริ่มจากหน้าจอแคบแล้วค่อยขยายเมื่อมีพื้นที่) ได้
- เลือก **Breakpoints** จากจุดที่เนื้อหาเริ่มอึดอัดแทนการยึดตามรุ่นอุปกรณ์ได้
- ใช้ `@media` queries สำหรับปรับ layout และรองรับความต้องการของผู้ใช้ เช่น `prefers-reduced-motion` ได้
- ตรวจสอบ Horizontal Overflow, Focus Order และขนาดปุ่ม/ลิงก์ (Target Size) บนหน้าจอมือถือได้

## 2. Prerequisites

- จบ Lesson 01 (`Flexbox`) และ Lesson 02 (`CSS Grid`) ของสัปดาห์ที่ 3
- มี `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` ในไฟล์ HTML แล้ว

## 3. Concept

**Responsive Design** ไม่ใช่แค่การย่อหน้าจอ Desktop ให้เล็กลงบนมือถือ แต่คือการออกแบบให้ **เนื้อหาอ่านง่าย** และ **ปุ่ม/ลิงก์ใช้งานสะดวก** บนทุกขนาดหน้าจอ

### แนวคิด Mobile-first

ในการเขียน CSS แบบ Mobile-first:
1. เขียนสไตล์พื้นฐานสำหรับ **หน้าจอแคบ (1 คอลัมน์)** เป็นค่าเริ่มต้น (ไม่ต้องอยู่ใน `@media`)
2. ใช้ `@media (min-width: ...)` เพิ่ม layout แบบหลายคอลัมน์หรือระยะห่างที่กว้างขึ้นเมื่อหน้าจอใหญ่พอ

ข้อดีคือโค้ดสั้นกว่า ดูแลง่ายกว่า และอุปกรณ์พกพาไม่ต้องโหลดกฎที่ซับซ้อนเกินจำเป็น

### ตัวอย่าง Breakpoints ที่นิยมใช้ (เลือกจากเนื้อหาเป็นหลัก)

| ช่วงความกว้าง (หน่วย `rem` / `px`) | ตัวอย่างการใช้งาน |
|---|---|
| ค่าเริ่มต้น (`< 40rem` / `< 640px`) | มือถือ: แสดง 1 คอลัมน์ เมนูพับได้ ปุ่มกดง่าย |
| `@media (min-width: 48rem)` (`768px`) | แท็บเล็ต: เริ่มแบ่ง 2 คอลัมน์ หรือแสดง Sidebar |
| `@media (min-width: 64rem)` (`1024px`) | เดสก์ท็อป: ขยาย container กว้างขึ้น แสดง layout เต็มรูปแบบ |

### Accessibility ใน Responsive Design

- **Target Size**: ปุ่มและลิงก์บนมือถือควรมีพื้นที่กดอย่างน้อย `44 × 44px` (`min-height: 2.75rem`)
- **No Horizontal Overflow**: หน้าเว็บไม่ควรมีแถบเลื่อนแนวนอนบนจอ `320px–375px`
- **`prefers-reduced-motion`**: ผู้ใช้บางคนตั้งค่าลดการเคลื่อนไหวในระบบปฏิบัติการ เราควรเคารพการตั้งค่านี้ผ่าน Media Query

## 4. Syntax / Code Examples

### โครงสร้าง HTML ตัวอย่าง

```html
<div class="page-layout">
  <aside class="sidebar">
    <h2>บทเรียน</h2>
    <ul>
      <li><a href="#sec-1">บทที่ 1</a></li>
      <li><a href="#sec-2">บทที่ 2</a></li>
    </ul>
  </aside>
  <main class="content">
    <h1>เนื้อหาหลัก</h1>
    <img src="./diagram.png" alt="แผนภาพโครงสร้าง Responsive Layout" />
    <p>ข้อความตัวอย่างที่อ่านง่ายทั้งบนมือถือและเดสก์ท็อป</p>
  </main>
</div>
```

### CSS แบบ Mobile-first พร้อม Media Queries

```css
/* 1. ค่าเริ่มต้นสำหรับมือถือ (1 คอลัมน์) */
.page-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
}

/* ป้องกันรูปภาพล้นกรอบบนจอแคบ */
img {
  display: block;
  max-width: 100%;
  height: auto;
}

/* พื้นที่กดขั้นต่ำสำหรับลิงก์บนมือถือ */
.sidebar a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
}

/* 2. ขยายเป็น 2 คอลัมน์เมื่อหน้าจอกว้างตั้งแต่ 48rem (768px) ขึ้นไป */
@media (min-width: 48rem) {
  .page-layout {
    grid-template-columns: 16rem minmax(0, 1fr);
    gap: 2rem;
  }
}

/* 3. ลด animation สำหรับผู้ใช้ที่เปิด Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## 5. Guided Practice

1. เปิดโปรเจกต์ `week-03-layouts` ใน VS Code และสร้างไฟล์ `responsive.html` กับ `responsive.css`
2. วางโครงสร้าง `.page-layout` แบบ 1 คอลัมน์เป็นค่าเริ่มต้น และเพิ่ม `@media (min-width: 48rem)` สำหรับ 2 คอลัมน์
3. เปิด **DevTools Device Toolbar** แล้วทดสอบความกว้าง: `320px`, `375px`, `768px`, `1024px` และ `1440px`
4. ตรวจสอบว่าไม่มี Horizontal Overflow ที่ `320px` และ `375px`
5. ลองกดปุ่ม **Tab** ไล่โฟกัสจากบนลงล่างเพื่อดูว่าลำดับ Focus (Focus Order) ตรงกับลำดับการมองเห็นหรือไม่

## 6. Common Mistakes

- ตั้ง Breakpoints ตามชื่อรุ่นโทรศัพท์มือถือ (เช่น iPhone รุ่นเก่า/ใหม่) แทนที่จะดูว่า layout เริ่มอึดอัดที่ความกว้างใด
- ซ่อน Navigation บนมือถือด้วย `display: none` โดยไม่มีปุ่มหรือ `<details>` ให้ผู้ใช้เปิดใช้งานได้
- กำหนด `width` แบบตายตัวให้รูปภาพหรือการ์ด (เช่น `width: 500px`) จนทะลุขอบจอมือถือ
- ทดสอบเฉพาะหน้าจอ Desktop ขนาดเดียว หรือลืมทดสอบเมื่อผู้ใช้ Zoom หน้าจอ `200%`

## 7. Exercises

1. ปรับหน้า Personal Profile จากสัปดาห์ที่ 1–2 ให้เป็น Single-column บนมือถือ และ Two-column บนหน้าจอตั้งแต่ `48rem` ขึ้นไป
2. ตรวจสอบลิงก์และปุ่มทุกจุดในหน้าให้มี `min-height: 2.75rem` เพื่อกดง่ายบนหน้าจอสัมผัส
3. เพิ่มกฎ `@media (prefers-reduced-motion: reduce)` ลงใน stylesheet ของคุณ

## 8. Challenge

สร้างหน้า Project 01 (Personal Profile Website) ที่สมบูรณ์บน VS Code โดยรวมความรู้ทั้ง 3 สัปดาห์ (Semantic HTML, Box Model, Sizing Units, Typography/Contrast, Flexbox/Grid และ Mobile-first Responsive) ให้ไม่มี Horizontal Overflow ตั้งแต่ `320px` ถึง `1440px` และใช้งานผ่านคีย์บอร์ดได้ครบทุกจุด

## 9. Quiz

1. แนวคิด **Mobile-first** หมายถึงข้อใด?
   - A. เขียน styles สำหรับหน้าจอ Desktop ก่อน แล้วค่อยลบออกบนมือถือ
   - B. เขียน styles สำหรับหน้าจอแคบเป็นค่าเริ่มต้น แล้วใช้ `@media (min-width: ...)` เพิ่ม layout เมื่อหน้าจอกว้างขึ้น
   - C. ทำเว็บไซต์ให้เปิดได้เฉพาะบนโทรศัพท์มือถือเท่านั้น
   - D. ใช้ `px` กำหนดขนาดทุกอย่างบนมือถือ

2. ควรตัดสินใจเลือกจุด Breakpoint ของ `@media` จากอะไรเป็นหลัก?
   - A. รุ่นของสมาร์ตโฟนที่ออกใหม่ในปีนั้น
   - B. จุดที่เนื้อหาหรือ layout เริ่มอึดอัด อ่านยาก หรือเสียสมดุล
   - C. ต้องตั้งไว้ที่ `500px` และ `1000px` เสมอ
   - D. จำนวนบรรทัดของไฟล์ CSS

3. Media Query ใดใช้ตรวจสอบว่าผู้ใช้ตั้งค่าลดการเคลื่อนไหวในระบบปฏิบัติการหรือไม่?
   - A. `@media (hover: none)`
   - B. `@media (prefers-color-scheme: dark)`
   - C. `@media (prefers-reduced-motion: reduce)`
   - D. `@media (orientation: landscape)`

**เฉลย:** 1-B, 2-B, 3-C

## 10. Summary

Responsive Design ที่ดีเริ่มจาก Mobile-first ใช้ fluid sizing (`min()`, `minmax()`, `max-width: 100%`) ควบคู่กับ `@media (min-width: ...)` เมื่อเนื้อหาต้องการพื้นที่เพิ่ม และทดสอบจริงทั้งความกว้าง `320px–1440px` รวมถึง Accessibility อย่าง Target Size และ `prefers-reduced-motion`
