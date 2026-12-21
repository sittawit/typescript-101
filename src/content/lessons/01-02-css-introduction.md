# Lesson 02 — Introduction to CSS

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- อธิบายหน้าที่ของ CSS และความสัมพันธ์กับ HTML
- อ่านและเขียน CSS rule ได้
- เชื่อม external stylesheet เข้ากับ HTML
- ใช้ property และ value สำหรับกำหนดสี ตัวอักษร และระยะห่างพื้นฐาน
- ใช้ Browser DevTools ตรวจสอบและทดลองแก้ CSS

## 2. Prerequisites

- เข้าใจโครงสร้าง HTML จาก Lesson 01
- สร้างและเปิดไฟล์ HTML ใน Browser ได้

## 3. Concept

**CSS (Cascading Style Sheets)** ใช้กำหนดวิธีแสดงผลของ HTML เช่น สี ขนาดตัวอักษร ระยะห่าง เส้นขอบ และ layout

CSS rule มี 3 ส่วนสำคัญ:
- **Selector** เลือก element ที่ต้องการจัดรูปแบบ
- **Declaration block** กลุ่มคำสั่งภายในวงเล็บปีกกา
- **Declaration** คู่ของ property และ value ลงท้ายด้วย semicolon

รูปแบบทั่วไป:

```css
selector {
  property: value;
}
```

## 4. Syntax / Code Examples

### เชื่อมไฟล์ CSS

สร้าง `styles.css` ในโฟลเดอร์เดียวกับ `index.html` แล้วเพิ่มใน `head`:

```html
<link rel="stylesheet" href="./styles.css" />
```

ตัวอย่าง CSS:

```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  background-color: #f5f7fa;
}

h1 {
  color: #174ea6;
  font-size: 2rem;
}

p {
  line-height: 1.6;
}
```

### Property ที่ควรรู้จัก

| Property | หน้าที่ | ตัวอย่าง |
|---|---|---|
| `color` | สีข้อความ | `color: #222;` |
| `background-color` | สีพื้นหลัง | `background-color: white;` |
| `font-family` | ชุดแบบอักษร | `font-family: Arial, sans-serif;` |
| `font-size` | ขนาดตัวอักษร | `font-size: 1rem;` |
| `font-weight` | น้ำหนักตัวอักษร | `font-weight: 700;` |
| `line-height` | ระยะระหว่างบรรทัด | `line-height: 1.5;` |
| `margin` | ระยะห่างภายนอก | `margin: 1rem;` |
| `padding` | ระยะห่างภายใน | `padding: 1rem;` |
| `border` | เส้นขอบ | `border: 1px solid #ddd;` |

### หน่วยที่ใช้บ่อย

- `px`: หน่วย CSS pixel เหมาะกับค่าที่ต้องการความละเอียดคงที่บางประเภท เช่น เส้นขอบ
- `rem`: อ้างอิงขนาดตัวอักษรของ root element เหมาะกับ typography และ spacing ที่ปรับตามการตั้งค่าผู้ใช้
- `%`: อ้างอิงขนาดของ containing block ตาม property ที่ใช้
- `vw` / `vh`: อ้างอิงขนาด viewport ใช้อย่างระมัดระวัง โดยเฉพาะความสูงบน mobile

อย่าเลือกหน่วยจากความเคยชิน ให้คิดว่าค่าควรสัมพันธ์กับอะไรและต้องปรับตามหน้าจอหรือการตั้งค่าผู้ใช้หรือไม่

### วิธีเพิ่ม CSS มี 3 แบบ

1. External stylesheet — แยกไฟล์ เหมาะกับการพัฒนาและดูแลระยะยาว
2. Internal stylesheet — เขียนใน `style` ภายใน `head` เหมาะกับตัวอย่างเฉพาะหน้า
3. Inline style — เขียนใน attribute `style` เหมาะกับกรณีเฉพาะ ไม่ควรใช้เป็นแนวทางหลักของโปรเจกต์

หลักสูตรนี้ใช้ external stylesheet เป็นค่าเริ่มต้น เพื่อแยก content กับ presentation

## 5. Guided Practice

1. สร้างไฟล์ `styles.css`
2. เชื่อมไฟล์ด้วย `link`
3. กำหนดสีพื้นหลังและสีข้อความให้ `body`
4. กำหนดขนาดและน้ำหนักให้ `h1`
5. กำหนด `line-height` ให้ paragraph
6. เปิด DevTools > Elements > Styles
7. ทดลองแก้ค่าใน DevTools และสังเกตว่า declaration ใดถูกใช้

## 6. Common Mistakes

- ลืมจุดหรืออักขระใน path ของ `href`
- ลืมปีกกา หรือเขียน `property = value` แทน `property: value;`
- ลืม semicolon จนทำให้ declaration ถัดไปถูกอ่านผิดในบางกรณี
- ใช้ `font-size: 16` โดยไม่ระบุหน่วย
- คาดหวังว่า CSS ที่เขียนในไฟล์จะทำงานทั้งที่ไม่ได้เชื่อม stylesheet
- ใช้ inline style กระจายไปทุก element จนดูแลยาก

## 7. Exercises

1. กำหนดสีข้อความหลักและสีพื้นหลังให้หน้า Profile
2. ปรับ typography ของ heading และ paragraph
3. เพิ่มเส้นขอบและ padding ให้ section หนึ่งส่วน
4. เปลี่ยนค่า `px` เป็น `rem` ใน spacing บางรายการ แล้วเปรียบเทียบผล

## 8. Challenge

สร้าง style สำหรับกล่องแนะนำตัวหนึ่งกล่อง โดยใช้ background, border, padding, margin และ typography อย่างเหมาะสม โดยยังไม่ใช้ Flexbox หรือ Grid

## 9. Quiz

1. ส่วนใดใช้เลือก element ที่จะตกแต่ง?
   - A. Property
   - B. Selector
   - C. Value
   - D. Comment

2. ควรใช้ไฟล์ CSS แบบใดเป็นแนวทางหลักของโปรเจกต์?
   - A. Inline style ทุก element
   - B. External stylesheet
   - C. เขียน CSS ใน JavaScript string
   - D. ไม่ต้องใช้ CSS file

3. `rem` อ้างอิงขนาดตัวอักษรของ element ใด?
   - A. Root element
   - B. Parent element เสมอ
   - C. Element ที่อยู่ก่อนหน้า
   - D. Viewport width

**เฉลย:** 1-B, 2-B, 3-A

## 10. Summary

CSS แยกการนำเสนอออกจาก HTML โดยใช้ selector เลือกเป้าหมายและกำหนด property/value ผ่าน declarations ควรเริ่มจาก external stylesheet และใช้หน่วยให้เหมาะกับความสัมพันธ์ของ layout และ typography
