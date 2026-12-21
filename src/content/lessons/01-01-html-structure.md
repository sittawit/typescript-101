# HTML Structure และ Semantic Elements

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- อธิบายบทบาทของ HTML, CSS และ JavaScript ที่ทำงานร่วมกันบนหน้าเว็บ
- แยกโครงสร้างเอกสาร HTML ออกจากเนื้อหาที่แสดงผลได้
- ใช้ semantic elements สำหรับส่วนหลักของหน้าเว็บ
- ตรวจสอบโครงสร้าง DOM ผ่าน Browser DevTools ได้

## 2. Prerequisites

- เคยเปิดและแก้ไขไฟล์ HTML
- รู้จักการใช้ Browser และ VS Code
- บทนี้ทบทวนโครงสร้างให้เป็นมาตรฐานเดียวกัน ไม่ได้สอนการใช้งานคอมพิวเตอร์เบื้องต้น

## 3. Concept

เว็บเพจหนึ่งหน้ามีหน้าที่หลักที่แยกกัน:

- **HTML** กำหนดโครงสร้างและความหมายของเนื้อหา (Structure and Semantics)
- **CSS** กำหนดการนำเสนอ เช่น สี ระยะห่าง และ layout (Presentation)
- **JavaScript** เพิ่มพฤติกรรมและการโต้ตอบ (Behavior and Interaction)

Browser อ่าน HTML แล้วสร้างโครงสร้างที่เรียกว่า **DOM (Document Object Model)** จากนั้นนำ CSS มาคำนวณรูปแบบและวาดผลลัพธ์บนหน้าจอ JavaScript สามารถอ่านหรือเปลี่ยน DOM ได้

หลักสำคัญ: อย่าเลือก HTML element เพียงเพราะค่าเริ่มต้นของ Browser ทำให้หน้าตาเหมือนสิ่งที่ต้องการ ให้เลือกจากความหมายก่อน แล้วใช้ CSS ควบคุมรูปลักษณ์

## 4. Syntax / Code Example

ตัวอย่างโครงสร้างเอกสาร:

```html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ประวัติส่วนตัว</title>
    <meta
      name="description"
      content="เว็บไซต์แนะนำตัวและผลงาน"
    />
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <header>
      <h1>สวัสดี ฉันชื่อ...</h1>
      <p>Frontend Developer</p>
    </header>

    <main>
      <section aria-labelledby="about-heading">
        <h2 id="about-heading">เกี่ยวกับฉัน</h2>
        <p>ข้อความแนะนำตัว...</p>
      </section>

      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading">ทักษะ</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
        </ul>
      </section>
    </main>

    <footer>
      <small>© 2026 My Profile</small>
    </footer>
  </body>
</html>
```

องค์ประกอบที่ควรรู้:
- `<!doctype html>` ประกาศเอกสาร HTML มาตรฐานปัจจุบัน
- `lang="th"` ระบุภาษาหลัก ช่วยเครื่องมืออ่านหน้าจอและระบบที่ประมวลผลภาษา
- `charset="UTF-8"` รองรับอักขระภาษาไทยและภาษาอื่น
- `viewport` ทำให้ layout ใช้ viewport ของอุปกรณ์ได้ถูกต้อง
- `header`, `main`, `section`, `footer` สื่อความหมายของส่วนต่าง ๆ
- `h1`–`h6` สร้างลำดับหัวข้อ ไม่ใช่เครื่องมือเลือกขนาดตัวอักษร

### Semantic HTML ที่พบบ่อย

| Element | ใช้เมื่อ |
|---|---|
| `header` | ส่วนแนะนำของหน้า หรือส่วนหัวของ section |
| `nav` | กลุ่มลิงก์นำทางหลัก |
| `main` | เนื้อหาหลักเฉพาะของหน้านั้น |
| `section` | กลุ่มเนื้อหาที่มีหัวข้อร่วมกัน |
| `article` | เนื้อหาที่แยกไปเผยแพร่หรืออ่านเดี่ยวได้ |
| `aside` | เนื้อหาเสริมที่สัมพันธ์กับเนื้อหาหลัก |
| `footer` | ข้อมูลท้ายหน้า หรือท้าย section |

## 5. Guided Practice

1. สร้างโฟลเดอร์ `week-01-profile-card`
2. สร้างไฟล์ `index.html`
3. ใส่โครงสร้างเอกสาร HTML ให้ครบ
4. เพิ่ม `header`, `main`, `section` และ `footer`
5. เปิดไฟล์ใน Browser
6. เปิด DevTools แล้วเลือกแท็บ Elements เพื่อดู DOM tree
7. ลองปิด element หนึ่งชั่วคราวใน DevTools แล้วสังเกตผล (การแก้ใน DevTools ไม่ได้เปลี่ยนไฟล์ต้นฉบับ)

## 6. Common Mistakes

- ใช้ `div` ทุกจุดทั้งที่มี semantic element เหมาะสมกว่า
- ข้ามระดับ heading เพื่อให้ตัวอักษรใหญ่ขึ้น เช่น ใช้ `h4` ต่อจาก `h1` โดยไม่มีเหตุผลด้านโครงสร้าง
- ลืม `lang` หรือ `viewport`
- วางเนื้อหาหลักหลายชุดใน `main` โดยไม่จำเป็น
- เข้าใจว่า HTML element ที่มีหน้าตาคล้ายกันสามารถใช้แทนกันได้ทุกกรณี

## 7. Exercises

1. สร้างหน้าแนะนำตัวที่มีส่วน About, Skills และ Contact
2. ใช้ heading ให้มีลำดับที่สมเหตุสมผล
3. เปลี่ยนกลุ่มลิงก์ติดต่อให้เป็นรายการลิงก์ที่มีข้อความอธิบายชัดเจน
4. ตรวจสอบว่าเอกสารมี `main` เพียงหนึ่งส่วนหลัก

## 8. Challenge

เพิ่มส่วน Projects โดยแต่ละผลงานมีชื่อ คำอธิบาย และลิงก์ โดยเลือกใช้ `article` หรือ element อื่นพร้อมอธิบายเหตุผลในการเลือก

## 9. Quiz

1. HTML มีหน้าที่หลักอะไร?
   - A. กำหนดโครงสร้างและความหมาย
   - B. จัดการฐานข้อมูล
   - C. กำหนดสีเท่านั้น
   - D. Compile TypeScript

2. ควรใช้ `main` เพื่ออะไร?
   - A. แสดงโลโก้เท่านั้น
   - B. ระบุเนื้อหาหลักของหน้า
   - C. ทำตัวอักษรหนา
   - D. สร้างปุ่ม

3. เหตุใดจึงควรใส่ `lang="th"`?
   - A. เพื่อเปลี่ยนสี
   - B. เพื่อให้ Browser ซ่อนภาษาอื่น
   - C. เพื่อระบุภาษาหลักของเอกสาร
   - D. เพื่อโหลด JavaScript

**เฉลย:** 1-A, 2-B, 3-C

## 10. Summary

HTML สร้างโครงสร้างและความหมายของหน้าเว็บ ใช้ semantic elements ตามหน้าที่จริงของเนื้อหา ส่วนการตกแต่งจะย้ายไปอยู่ใน CSS เพื่อให้โครงสร้างและการนำเสนอแยกจากกันอย่างชัดเจน
