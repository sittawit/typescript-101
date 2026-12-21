# Lesson 03 — CSS Selectors & Specificity

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- ใช้ type, class และ ID selectors ได้
- ใช้ combinators เพื่อเลือก element ตามความสัมพันธ์ใน DOM ได้
- ใช้ attribute และ pseudo-class selectors ในกรณีพื้นฐานได้
- อธิบาย specificity และคำนวณลำดับความสำคัญเบื้องต้นได้
- เลือก selector ที่อ่านง่ายและดูแลต่อได้

## 2. Prerequisites

- เข้าใจ CSS rule และการเชื่อม stylesheet
- รู้จัก HTML elements, attributes และ class

## 3. Concept

**Selector** คือรูปแบบการระบุ element ที่ CSS rule จะนำไปใช้ การเลือกที่เจาะจงเกินไปทำให้ override ยากและเกิดความซับซ้อนโดยไม่จำเป็น

### Selectors พื้นฐาน

- Type selector: เลือกตามชื่อ element เช่น `p`
- Class selector: เลือก element ที่มี class เช่น `.profile-card`
- ID selector: เลือก element ด้วย ID เช่น `#main-title`
- Universal selector: เลือกทุก element เช่น `*`

ในงานทั่วไปควรใช้ class เป็นหลัก เพราะนำกลับมาใช้ซ้ำได้และมี specificity ต่ำกว่า ID

## 4. Syntax / Code Examples

```css
/* Type selector */
p {
  line-height: 1.6;
}

/* Class selector */
.profile-card {
  padding: 1.5rem;
}

/* ID selector */
#page-title {
  text-align: center;
}

/* Descendant combinator */
.profile-card p {
  color: #444444;
}

/* Child combinator */
.profile-card > h2 {
  margin-top: 0;
}

/* Attribute selector */
a[target="_blank"] {
  text-decoration: underline;
}

/* Pseudo-class */
a:hover {
  text-decoration-thickness: 2px;
}

button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}
```

### Combinators

| รูปแบบ | ความหมาย |
|---|---|
| `A B` | เลือก B ที่อยู่ภายใน A ในระดับใดก็ได้ |
| `A > B` | เลือก B ที่เป็นลูกโดยตรงของ A |
| `A + B` | เลือก B ที่อยู่ถัดจาก A ทันทีและมี parent เดียวกัน |
| `A ~ B` | เลือก B ที่อยู่หลัง A และมี parent เดียวกัน |

### Specificity

เมื่อ declarations หลายรายการกำหนด property เดียวกันให้ element เดียวกัน Browser ต้องตัดสินใจว่าค่าใดมีผล โดย specificity เป็นหนึ่งในเกณฑ์สำคัญ

แนวคิดการนับแบบย่อ:
- ID selectors มีน้ำหนักสูง
- Class, attribute และ pseudo-class selectors มีน้ำหนักรองลงมา
- Type และ pseudo-element selectors มีน้ำหนักต่ำกว่า
- Universal selector และ combinators ไม่เพิ่ม specificity

ตัวอย่าง:

```css
p {
  color: black;
}

.notice {
  color: navy;
}

#warning {
  color: darkred;
}
```

ถ้า paragraph มีทั้ง class `notice` และ ID `warning` ค่า `color` จาก ID selector จะมี specificity สูงกว่าในตัวอย่างนี้ ทั้งนี้ cascade ยังพิจารณา origin, importance, cascade layer และลำดับแหล่งที่มาในกรณีที่เกี่ยวข้องด้วย

อย่าแก้ปัญหา specificity ด้วยการเติม ID หรือ `!important` ต่อไปเรื่อย ๆ ให้ปรับโครงสร้าง selector ให้เรียบง่าย

## 5. Guided Practice

1. เพิ่ม class `profile-card` ให้ container
2. ใช้ class selector กำหนด padding และ border
3. ใช้ descendant selector จัดรูปแบบ paragraph ภายใน card
4. เพิ่ม `:hover` ให้ลิงก์ และ `:focus-visible` ให้ปุ่ม
5. สร้าง selector สองรายการที่กำหนด `color` ต่างกัน แล้วตรวจสอบผลใน DevTools
6. ดูแท็บ Styles ว่า declaration ใดถูกขีดทับและเหตุใด

## 6. Common Mistakes

- ใช้ ID selector กับทุก element ทำให้ reuse และ override ยาก
- ใช้ selector ยาวเกินจำเป็น เช่น `body main section div p`
- เข้าใจว่า selector ที่เขียนทีหลังชนะเสมอ โดยไม่พิจารณา specificity และ cascade
- ใช้ `:hover` อย่างเดียวกับ control ที่ต้องรองรับ keyboard
- ใช้ `!important` เพื่อแก้ทุกปัญหาโดยไม่ตรวจสอบต้นเหตุ

## 7. Exercises

1. เขียน type selector สำหรับ heading ทุกตัว
2. เขียน class selector สำหรับ Profile Card
3. เลือก paragraph เฉพาะที่อยู่ภายใน Profile Card
4. เพิ่ม focus style ที่มองเห็นได้ให้ลิงก์
5. อธิบายว่า selector ใดมี specificity สูงกว่าระหว่าง `.card p` กับ `#profile p`

## 8. Challenge

ออกแบบ class selectors สำหรับ Profile Card อย่างน้อย 3 ส่วน โดยไม่ใช้ ID selectors และไม่ใช้ `!important` จากนั้นอธิบายว่าเหตุใดโครงสร้างนี้จึงดูแลต่อได้ง่าย

## 9. Quiz

1. Selector ใดเหมาะเป็นค่าเริ่มต้นสำหรับ reusable component?
   - A. ID selector
   - B. Class selector
   - C. Inline style
   - D. Universal selector

2. `A > B` หมายถึงอะไร?
   - A. B อยู่ที่ใดก็ได้ภายใน A
   - B. B เป็นลูกโดยตรงของ A
   - C. B อยู่ก่อน A
   - D. A และ B ต้องเป็น element เดียวกัน

3. ในตัวอย่างทั่วไป selector ใดมี specificity สูงสุด?
   - A. `p`
   - B. `.notice`
   - C. `#warning`
   - D. `*`

**เฉลย:** 1-B, 2-B, 3-C

## 10. Summary

ใช้ selector ให้ตรงเป้าหมายและไม่ซับซ้อน Class selector เป็นตัวเลือกหลักสำหรับ reusable styling ส่วน specificity ช่วยอธิบายว่าทำไม declaration บางรายการจึงชนะ แต่ต้องพิจารณาร่วมกับกฎ cascade ทั้งหมด
