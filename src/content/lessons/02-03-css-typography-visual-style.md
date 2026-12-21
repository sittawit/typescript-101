# Lesson 03: Typography, Color และ Visual Styling

## Learning Objectives
สร้างลำดับชั้นตัวอักษร เลือก line-height และความกว้างบรรทัด กำหนดสีอย่างเป็นระบบ และตรวจ contrast เบื้องต้นได้

## Prerequisites
ทบทวนบทเรียนก่อนหน้าในสัปดาห์เดียวกัน และทดลองเปิด DevTools เพื่อดู computed styles

## Concept
Typography รวม font family, size, weight, line-height, letter spacing และความยาวบรรทัด ลำดับชั้นที่ดีช่วยให้ผู้อ่านแยกหัวข้อ เนื้อหา และคำอธิบายได้ สีควรกำหนดตามบทบาท เช่น text, muted, surface, border และ action ไม่ใช้สีเป็นสัญญาณเพียงอย่างเดียว

## Syntax / Examples
~~~css
:root { --color-text: #172033; --color-muted: #596579; --color-surface: #fff; --color-border: #d8deea; }
body { color: var(--color-text); line-height: 1.6; }
h1, h2, h3 { line-height: 1.2; letter-spacing: -0.02em; }
.article-copy { max-width: 68ch; font-size: 1rem; }
~~~

## Guided Practice
1. สร้าง heading scale สำหรับ h1, h2, h3
2. กำหนด body line-height ประมาณ 1.5–1.7
3. สร้างสี text, muted, surface และ border
4. ตรวจ contrast ด้วยเครื่องมือที่เชื่อถือได้
5. ทดสอบข้อความไทยและอังกฤษผสมกัน

## Common Mistakes
- ใช้สีเทาอ่อนเกินไปกับข้อความขนาดเล็ก
- ใช้ line-height ต่ำจนบรรทัดชนกัน
- ใช้สีและน้ำหนักมากเกินไปจนไม่มี visual hierarchy
- จำกัดความสูงแทนความกว้างของเนื้อหา

## Exercise
ปรับหน้า profile ให้มี typography scale และสีตามบทบาทอย่างน้อย 4 tokens

## Challenge
สร้างบทความที่มี heading, paragraph, blockquote, list และ code block โดยทุกส่วนอ่านแยกได้ชัดเจน

## Knowledge Check
1. line-height ควบคุมอะไร? เฉลย: ระยะบรรทัด
2. ทำไมจำกัดความกว้างข้อความ? เฉลย: เพื่อให้อ่านความยาวบรรทัดได้สะดวก
3. ทำไมสีไม่ควรเป็นสัญญาณเดียว? เฉลย: ผู้ใช้บางคนแยกสีได้ยาก ต้องมีข้อความหรือสัญลักษณ์ประกอบ

## Summary
Typography และสีเป็นระบบสื่อสารข้อมูล กำหนดบทบาทให้ชัด ใช้ line-height และความกว้างบรรทัดที่อ่านง่าย และตรวจ contrast
