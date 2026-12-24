# CSS Grid สำหรับ Layout สองมิติ

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- แยกแยะสถานการณ์ที่ควรใช้ **CSS Grid** (2 มิติ) เทียบกับ **Flexbox** (1 มิติ) ได้
- สร้างโครงสร้างคอลัมน์และแถวด้วย `display: grid`, `grid-template-columns`, `fr` และ `repeat()` ได้
- สร้าง Responsive Card Grid ที่ปรับจำนวนคอลัมน์อัตโนมัติด้วย `auto-fit` และ `minmax()` ได้
- จัดวาง item ข้ามหลายคอลัมน์ด้วย `grid-column` และป้องกัน track overflow ด้วย `minmax(0, 1fr)` ได้

## 2. Prerequisites

- จบ Lesson 01 (`Flexbox สำหรับการจัด Layout`): เข้าใจแนวคิด container/item, `gap` และการจัดวาง 1 มิติ

## 3. Concept

**CSS Grid** คือระบบจัดวางแบบ **สองมิติ (2D)** ที่ควบคุมได้ทั้ง **แถว (Rows)** และ **คอลัมน์ (Columns)** พร้อมกัน เหมาะกับโครงสร้างหน้าเว็บหลัก (เช่น Header + Sidebar + Main Content + Footer), แกลเลอรีรูปภาพ หรือ Dashboard

### เมื่อไรควรใช้ Flexbox vs CSS Grid

| ลักษณะงาน | แนะนำให้ใช้ |
|---|---|
| เมนูแนวนอน, แถวปุ่ม, จัดของใน Card | **Flexbox** (เน้นขนาดตามเนื้อหาในแกนเดียว) |
| โครงหน้าเว็บ (Sidebar + Content), Card Grid ที่คอลัมน์ตรงกันทุกแถว | **CSS Grid** (คุมตาราง 2 มิติจาก container) |

### เครื่องมือสำคัญใน CSS Grid

- **หน่วย `fr` (Fraction)**: แบ่ง **พื้นที่ว่างที่เหลือ** ใน Grid container ตามสัดส่วน เช่น `1fr 2fr` คือแบ่งเป็น 3 ส่วน (ซ้าย 1 ส่วน ขวา 2 ส่วน)
- **`minmax(0, 1fr)`**: ปกติ `1fr` มีค่าต่ำสุดแฝงเป็น `auto` (ตามความกว้างเนื้อหา) ทำให้ `<pre>` หรือข้อความยาวอาจดันคอลัมน์ทะลุจอ การเขียน `minmax(0, 1fr)` บังคับให้คอลัมน์หดได้จนถึง `0` เพื่อไม่ให้ล้น
- **`repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`**: สร้างคอลัมน์อัตโนมัติตามพื้นที่ที่มี โดยแต่ละคอลัมน์กว้างอย่างน้อย `16rem` (หรือ `100%` ถ้าจอแคบกว่า `16rem`) และขยายแบ่งพื้นที่เท่าๆ กัน

## 4. Syntax / Code Examples

### โครงสร้าง HTML ตัวอย่าง

```html
<div class="dashboard">
  <aside class="sidebar">เมนูข้าง</aside>
  <main class="main-panel">
    <section class="feature-banner">
      <h1>สรุปภาพรวมโปรเจกต์</h1>
    </section>
    <section class="card-grid">
      <article class="card">Card 1</article>
      <article class="card">Card 2</article>
      <article class="card">Card 3</article>
      <article class="card">Card 4</article>
    </section>
  </main>
</div>
```

### CSS สำหรับ Dashboard Layout และ Auto-fit Card Grid

```css
/* โครงสร้าง 2 คอลัมน์: Sidebar คงที่ 16rem + เนื้อหาหลักยืดหยุ่น */
.dashboard {
  display: grid;
  grid-template-columns: 16rem minmax(0, 1fr);
  gap: 1.5rem;
}

/* Card Grid ปรับจำนวนคอลัมน์อัตโนมัติโดยไม่ต้องเขียน media query */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}

/* สั่งให้ item กินพื้นที่เต็มความกว้างจากเส้นคอลัมน์แรกถึงเส้นสุดท้าย */
.feature-banner {
  grid-column: 1 / -1;
  padding: 1.5rem;
  border-radius: 1rem;
  background-color: #eef5ff;
}
```

## 5. Guided Practice

1. สร้างไฟล์ `grid.html` และ `grid.css` ในโฟลเดอร์ `week-03-layouts`
2. สร้าง `.card-grid` ที่มี `.card` 4 ใบ แล้วลองเริ่มจาก `grid-template-columns: repeat(3, 1fr);`
3. เปลี่ยนเป็น `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` แล้วลองย่อ-ขยายหน้าต่าง Browser
4. เปิด **Browser DevTools > Elements** แล้วกดป้าย `grid` เพื่อดูเส้น Grid Lines (หมายเลข `1, 2, 3...` และ `-1`)
5. สร้าง `.dashboard` ที่มี Sidebar + Main Content โดยใช้ `minmax(0, 1fr)` แล้วทดสอบใส่ `<pre>` ยาวๆ เพื่อดูว่าคอลัมน์ไม่ดันหน้าจอล้น

## 6. Common Mistakes

- ใช้ Grid กับแถวปุ่มหรือเมนูง่ายๆ ที่ Flexbox จัดการได้สั้นและยืดหยุ่นกว่า
- เขียน `1fr` เฉยๆ ในคอลัมน์ที่มีโค้ดหรือตาราง ทำให้เกิด Horizontal Overflow (ควรใช้ `minmax(0, 1fr)`)
- เขียน `minmax(16rem, 1fr)` โดยไม่มี `min(100%, 16rem)` ทำให้เกิด overflow บนหน้าจอที่แคบกว่า `16rem` (เช่น `240px`)
- กำหนดตำแหน่งทุก item ด้วย `grid-column` / `grid-row` แบบตายตัวมากเกินไปจนปรับ responsive ยาก

## 7. Exercises

1. สร้างโครงสร้างหน้า Dashboard ที่มี Header เต็มความกว้างด้านบน (`grid-column: 1 / -1`), Sidebar ด้านซ้าย และ Main Content ด้านขวา
2. สร้างแกลเลอรีหรือชุดการ์ด 6 ใบที่ใช้ `repeat(auto-fit, minmax(min(100%, 14rem), 1fr))` และ `gap: 1.25rem`
3. ทดลองเปลี่ยน `auto-fit` เป็น `auto-fill` เมื่อมี Card เพียง 2 ใบ แล้วสังเกตความแตกต่างใน DevTools

## 8. Challenge

สร้างหน้า Portfolio Grid ที่มี Card ผลงานทั้งหมด 5 ใบ โดยให้ใบแรก (Featured Project) ขยายกว้างกินพื้นที่ 2 คอลัมน์บนหน้าจอใหญ่ แต่เมื่อหน้าจอแคบลงให้ทุกใบเรียงพอดีโดยไม่มีช่องว่างแหว่งหรือล้นขอบ

## 9. Quiz

1. หน่วย `fr` ใน CSS Grid หมายถึงอะไร?
   - A. ขนาดตัวอักษรคงที่
   - B. สัดส่วนของพื้นที่ว่างที่เหลือใน Grid container
   - C. จำนวน Pixel ของหน้าจอ
   - D. ระยะห่างขอบด้านนอก

2. เหตุใดจึงนิยมใช้ `minmax(0, 1fr)` แทน `1fr` ในคอลัมน์เนื้อหาหลัก?
   - A. เพื่อให้คอลัมน์ขยายเกินหน้าจอได้
   - B. เพื่ออนุญาตให้คอลัมน์หดขนาดลงได้เมื่อเนื้อหาภายในกว้างมาก ป้องกัน overflow
   - C. เพื่อบังคับให้คอลัมน์กว้าง `0px` เสมอ
   - D. เพื่อให้ใช้งานร่วมกับ `float` ได้

3. `grid-column: 1 / -1;` มีผลอย่างไร?
   - A. ซ่อน item ออกจาก Grid
   - B. วาง item ให้ขยายตั้งแต่เส้นคอลัมน์แรกสุดจนถึงเส้นคอลัมน์สุดท้ายของ Grid
   - C. วาง item ไว้เฉพาะคอลัมน์ที่ 1
   - D. กลับลำดับคอลัมน์จากขวาไปซ้าย

**เฉลย:** 1-B, 2-B, 3-B

## 10. Summary

CSS Grid เหมาะกับ layout สองมิติที่ต้องคุมทั้งแถวและคอลัมน์ ใช้ `fr`, `repeat()`, `auto-fit` และ `minmax()` เพื่อสร้างโครงสร้างที่ปรับตัวตามพื้นที่อัตโนมัติ และใช้ `minmax(0, 1fr)` เพื่อป้องกันเนื้อหาดันคอลัมน์จนล้น
