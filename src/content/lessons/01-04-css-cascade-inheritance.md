# Lesson 04 — CSS Cascade, Inheritance & Best Practices

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- อธิบายความหมายของ cascade และ inheritance ได้
- แยกความแตกต่างระหว่าง inherited และ non-inherited properties ได้
- ตรวจสอบต้นทางของ style ที่มีผลผ่าน DevTools ได้
- ใช้แนวทางจัดระเบียบ CSS ที่ลดการชนกันของ selectors
- เขียน CSS ที่อ่านง่ายและพร้อมขยายในสัปดาห์ถัดไปได้

## 2. Prerequisites

- เข้าใจ selector และ specificity จาก Lesson 03
- เปิด DevTools และดู computed styles ได้

## 3. Concept

### Cascade

**Cascade** คือกระบวนการตัดสินว่า declaration ใดมีผลเมื่อมีหลายกฎที่เกี่ยวข้องกับ element เดียวกัน โดยพิจารณาปัจจัยหลายด้าน เช่น:
- Cascade origin และ importance
- Cascade layers
- Specificity
- Scoping proximity ในกรณีที่เกี่ยวข้อง
- Source order

สำหรับบทเรียนพื้นฐานนี้ ให้จำว่า specificity ไม่ใช่กฎเดียวที่ใช้ตัดสิน และ “เขียนทีหลังชนะ” ใช้ได้เฉพาะเมื่อปัจจัยก่อนหน้าเสมอกัน

### Inheritance

**Inheritance** คือการที่บาง properties ถ่ายทอดค่าจาก parent ไปยัง child โดยอัตโนมัติ

ตัวอย่างที่มัก inherit:
- `color`
- `font-family`
- `font-size`
- `line-height`

ตัวอย่างที่โดยทั่วไปไม่ inherit:
- `margin`
- `padding`
- `border`
- `width`
- `height`

สามารถกำหนดค่าที่ต้องการให้สืบทอดหรือรีเซ็ตได้ด้วย CSS-wide keywords เช่น `inherit`, `initial`, `unset` และ `revert` แต่ควรใช้เมื่อเข้าใจผลของมัน

## 4. Syntax / Code Examples

### ตัวอย่าง inheritance

```css
body {
  color: #222222;
  font-family: Arial, sans-serif;
  line-height: 1.6;
}

.profile-card {
  border: 1px solid #dddddd;
  padding: 1.5rem;
}
```

ข้อความภายใน `.profile-card` จะรับสี ฟอนต์ และ line-height จาก body หากไม่มี declaration อื่นมาเปลี่ยน แต่ border และ padding ไม่ได้ถูกส่งต่อไปยังลูก

### ตัวอย่าง cascade และ source order

```css
.message {
  color: navy;
}

.message {
  color: teal;
}
```

ทั้งสอง selector มี specificity เท่ากันและอยู่ในเงื่อนไข cascade เดียวกัน declaration ที่มาทีหลังจึงมีผล

หากเพิ่ม selector ที่มี specificity สูงกว่า:

```css
#important-message {
  color: darkred;
}

.message {
  color: teal;
}
```

การเขียน `.message` ทีหลังไม่ได้แปลว่าจะชนะ ID selector

### แนวทางจัดไฟล์

สำหรับแบบฝึกหัดขนาดเล็ก เริ่มจากไฟล์เดียวได้ แต่จัดกลุ่มตามส่วนอย่างชัดเจน:

```css
/* 1. Base */
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

/* 2. Layout */
.page-container {
  width: min(100% - 2rem, 60rem);
  margin-inline: auto;
}

/* 3. Components */
.profile-card {
  padding: 1.5rem;
  border: 1px solid #dddddd;
}

/* 4. States */
.profile-card a:hover {
  text-decoration: underline;
}
```

## 5. Guided Practice

1. กำหนด `color`, `font-family` และ `line-height` ที่ body
2. สร้าง child element หลายระดับและสังเกต inheritance
3. กำหนด border ให้ parent แล้วตรวจว่า child ได้ border ตามหรือไม่
4. สร้าง declarations ที่ชนกัน แล้วดู Computed panel
5. คลิก declaration ใน DevTools เพื่อไปยังไฟล์และบรรทัดต้นทาง (ถ้า Browser แสดง source mapping ได้)

## 6. Common Mistakes

- คิดว่าทุก property inherit จาก parent
- คิดว่า source order ชนะ specificity ได้ทุกกรณี
- เพิ่ม `!important` โดยไม่ตรวจ cascade
- เขียน selector ผูกกับโครงสร้าง DOM ลึกเกินไป
- กระจายกฎที่เกี่ยวข้องกันโดยไม่มีการจัดหมวดหมู่
- ใช้ universal reset แบบครอบคลุมโดยไม่เข้าใจผลกระทบ

## 7. Exercises

1. สร้างตัวอย่างที่ child inherit `font-family` จาก body
2. พิสูจน์ว่า `padding` ของ parent ไม่ได้ inherit ไปยัง child
3. สร้าง selector สองชุดที่มี specificity เท่ากัน แล้วเปลี่ยนลำดับเพื่อดูผล
4. ใช้ DevTools อธิบายว่าค่า `color` สุดท้ายมาจาก declaration ใด

## 8. Challenge

จัดระเบียบ CSS ของ Profile Card ให้แบ่ง Base, Layout, Components และ States โดย:
- หลีกเลี่ยง selector ที่ลึกเกินจำเป็น
- ไม่ใช้ `!important`
- ลด declarations ที่ซ้ำกัน
- คงผลลัพธ์การแสดงผลเดิม

## 9. Quiz

1. Property ใดมัก inherit?
   - A. margin
   - B. border
   - C. font-family
   - D. padding

2. เมื่อ selector มี specificity เท่ากันและอยู่ในเงื่อนไข cascade เดียวกัน ปัจจัยใดช่วยตัดสินต่อ?
   - A. Source order
   - B. ชื่อไฟล์
   - C. จำนวนบรรทัด HTML
   - D. ชื่อ class ตามตัวอักษร

3. เมื่อ CSS แสดงผลไม่ตรงที่คาด ควรเริ่มตรวจสอบที่ใด?
   - A. ลบ stylesheet ทั้งหมด
   - B. DevTools Styles และ Computed
   - C. เปลี่ยนทุก selector เป็น ID
   - D. เพิ่ม `!important` ทุกบรรทัด

**เฉลย:** 1-C, 2-A, 3-B

## 10. Summary

Cascade ตัดสิน declaration ที่มีผลโดยดูหลายปัจจัย ส่วน inheritance ส่งต่อเฉพาะ properties บางประเภท การเข้าใจสองแนวคิดนี้และใช้ DevTools ตรวจสอบ จะช่วยลดการแก้ CSS แบบลองผิดลองถูก
