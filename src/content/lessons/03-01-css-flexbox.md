# Flexbox สำหรับการจัด Layout

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- อธิบายความแตกต่างระหว่าง **Main Axis** (แกนหลัก) และ **Cross Axis** (แกนตั้งฉาก) ของ Flexbox ได้
- ใช้ `display: flex`, `flex-direction`, `justify-content`, `align-items`, `gap` และ `flex-wrap` จัดวาง layout หนึ่งมิติได้
- ควบคุมการยืด-หดของ Flex items ด้วย `flex: 1 1 ...` และป้องกันข้อความ/เนื้อหาล้นด้วย `min-width: 0` ได้
- ตรวจสอบ Flex overlays และการจัดเรียงผ่าน Browser DevTools ได้

## 2. Prerequisites

- จบสัปดาห์ที่ 2 (`CSS Styling & Box Model`): เข้าใจ `box-sizing: border-box`, `padding`, `margin`, `gap` และ sizing constraints

## 3. Concept

**Flexbox (Flexible Box Layout)** คือระบบจัดวางแบบ **หนึ่งมิติ (1D)** ที่ออกแบบมาเพื่อจัดเรียง elements ให้อยู่ในแถว (Row) หรือคอลัมน์ (Column) เช่น แถบนำทาง (Navigation Bar), Toolbar, กลุ่มปุ่ม หรือแถวของ Card

### Main Axis vs Cross Axis

ความเข้าใจที่สำคัญที่สุดใน Flexbox คือแกนทั้งสองขึ้นอยู่กับ `flex-direction` ไม่ได้ตายตัวว่า `justify-content` คือแนวนอนเสมอไป:

| `flex-direction` | Main Axis (`justify-content`) | Cross Axis (`align-items`) |
|---|---|---|
| `row` (ค่าเริ่มต้น) | แนวนอน (ซ้าย → ขวา) | แนวตั้ง (บน → ล่าง) |
| `column` | แนวตั้ง (บน → ล่าง) | แนวนอน (ซ้าย → ขวา) |

### Properties สำคัญใน Flex Container และ Flex Item

- **Container**:
  - `justify-content`: จัดตำแหน่งตาม **Main Axis** (`flex-start`, `center`, `flex-end`, `space-between`)
  - `align-items`: จัดตำแหน่งตาม **Cross Axis** (`stretch`, `center`, `flex-start`, `flex-end`)
  - `flex-wrap: wrap`: อนุญาตให้ item ขึ้นแถวใหม่เมื่อพื้นที่ไม่พอ (ไม่เบียดจนล้น)
  - `gap`: กำหนดระยะห่างระหว่าง item โดยตรง (สะอาดกว่าการใส่ `margin` ให้ลูกทีละตัว)
- **Item**:
  - `flex: 1 1 16rem`: ย่อมาจาก `flex-grow: 1`, `flex-shrink: 1`, `flex-basis: 16rem` หมายความว่าแต่ละใบเริ่มต้นที่ `16rem` และขยาย/หดแบ่งพื้นที่ที่เหลือเท่าๆ กัน
  - `min-width: 0`: ป้องกัน Flex item ที่มีข้อความยาวหรือโค้ดไม่ให้ดันกล่องกว้างเกินพื้นที่

## 4. Syntax / Code Examples

### โครงสร้าง HTML ตัวอย่าง

```html
<header class="site-header">
  <a href="/" class="brand">TS 101</a>
  <nav class="navigation" aria-label="เมนูหลัก">
    <a href="#about">เกี่ยวกับ</a>
    <a href="#skills">ทักษะ</a>
    <a href="#contact">ติดต่อ</a>
  </nav>
</header>

<section class="card-list" aria-label="ผลงานแนะนำ">
  <article class="card">
    <h2>Profile Card</h2>
    <p>ฝึกจัดโครงสร้าง HTML และ Box Model</p>
  </article>
  <article class="card">
    <h2>Typography</h2>
    <p>ฝึกจัดลำดับตัวอักษรและสีตามบทบาท</p>
  </article>
  <article class="card">
    <h2>Flexbox Layout</h2>
    <p>ฝึกจัดแถวการ์ดที่ขึ้นบรรทัดใหม่ได้อัตโนมัติ</p>
  </article>
</section>
```

### CSS สำหรับ Navigation Bar และ Responsive Card Row

```css
.site-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #dce3ee;
}

.navigation {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

.card-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  margin-top: 2rem;
}

.card {
  flex: 1 1 16rem;
  min-width: 0;
  padding: 1.5rem;
  border: 1px solid #dce3ee;
  border-radius: 1rem;
  background-color: #ffffff;
}
```

## 5. Guided Practice

1. สร้างโฟลเดอร์ `week-03-layouts` ใน VS Code แล้วสร้างไฟล์ `flexbox.html` และ `flexbox.css`
2. สร้าง `.site-header` ที่มีโลโก้และ `.navigation` โดยใช้ `display: flex`, `justify-content: space-between`, `align-items: center` และ `gap: 1rem`
3. สร้าง `.card-list` ที่มี `.card` อย่างน้อย 3 ใบ และกำหนด `flex: 1 1 16rem; min-width: 0;`
4. เปิด **Browser DevTools > Elements** แล้วคลิกป้าย `flex` ข้าง container เพื่อดูเส้นไกด์แกนของ Flexbox
5. ลองเปลี่ยน `flex-direction` ของ `.navigation` เป็น `column` บนจอแคบ แล้วสังเกตการสลับบทบาทของ `justify-content` กับ `align-items`

## 6. Common Mistakes

- สับสนระหว่าง `justify-content` (Main Axis) กับ `align-items` (Cross Axis) โดยเฉพาะเมื่อเปลี่ยน `flex-direction: column`
- คิดว่า Flexbox จัดได้เฉพาะแนวนอน
- ใช้ `margin-right` หรือ `margin-bottom` กับลูกทีละตัวแทนที่จะใช้ `gap` ที่ container
- ลืมใส่ `flex-wrap: wrap` ทำให้เมนูหรือ card เบียดกันจนล้นขอบขวาบนหน้าจอมือถือ

## 7. Exercises

1. สร้างแถบ Header ที่มีชื่อเว็บไซต์ด้านซ้ายและลิงก์ 3 รายการด้านขวา โดยลิงก์มีระยะห่างสม่ำเสมอด้วย `gap`
2. สร้างแถวของ Card 3 ใบที่ปรับจำนวนใบต่อแถวอัตโนมัติเมื่อย่อ-ขยายหน้าต่าง Browser โดยใช้ `flex-wrap: wrap`
3. สร้างปุ่มที่มีไอคอนและข้อความอยู่กึ่งกลางแนวตั้งและแนวนอนด้วย `display: inline-flex; align-items: center; gap: 0.5rem;`

## 8. Challenge

สร้าง Toolbar ที่มีกลุ่มปุ่มตัวกรองอยู่ด้านซ้าย และปุ่ม Action หลักอยู่ชิดขวาบนหน้าจอ Desktop แต่เมื่อหน้าจอแคบลงกว่า `480px` ให้เรียงซ้อนกันในแนวตั้งอย่างเป็นระเบียบโดยไม่มีข้อความล้น

## 9. Quiz

1. Flexbox ถูกออกแบบมาเพื่อจัดวาง layout แบบใดเป็นหลัก?
   - A. หนึ่งมิติ (แถวเดียว หรือ คอลัมน์เดียว)
   - B. สองมิติที่ต้องควบคุมทั้งแถวและคอลัมน์พร้อมกันทุกช่อง
   - C. ตารางฐานข้อมูลเท่านั้น
   - D. ภาพเคลื่อนไหวแบบ 3 มิติ

2. เมื่อตั้ง `flex-direction: column;` ข้อใดคือแกน Main Axis?
   - A. แนวนอน (ซ้ายไปขวา)
   - B. แนวตั้ง (บนลงล่าง)
   - C. แนวทแยงมุม
   - D. ไม่มี Main Axis

3. Property ใดใช้กำหนดระยะห่างระหว่าง Flex items ได้สะอาดที่สุดโดยไม่เหลือช่องว่างเกินที่ขอบนอก?
   - A. `padding`
   - B. `border-spacing`
   - C. `gap`
   - D. `text-indent`

**เฉลย:** 1-A, 2-B, 3-C

## 10. Summary

Flexbox เหมาะกับการจัด layout แบบหนึ่งมิติ (แถวหรือคอลัมน์) เข้าใจหลัก **Main Axis / Cross Axis** ใช้ `gap` แทน `margin` ระหว่าง item และใส่ `flex-wrap: wrap` ร่วมกับ `min-width: 0` เพื่อรองรับทุกขนาดหน้าจอ
