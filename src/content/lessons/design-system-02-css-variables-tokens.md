# Lesson 02: Design Tokens และ CSS Custom Properties

## Learning Objectives
สร้าง token layers ใช้ CSS custom properties แยก primitive/semantic tokens และปรับ theme จากแหล่งกลางได้

## Prerequisites
ทบทวนบทเรียนก่อนหน้าในสัปดาห์เดียวกัน และทดลองเปิด DevTools เพื่อดู computed styles

## Concept
CSS Custom Properties ประกาศด้วย --name และอ่านด้วย var() โดย cascade และ inherit ได้ Primitive token คือค่าพื้นฐาน เช่น palette และ spacing scale ส่วน semantic token คือความหมายใน UI เช่น text, surface, border และ action Component ควรใช้ semantic tokens เป็นหลัก

## Syntax / Examples
~~~css
:root { --blue-700: #1d4ed8; --slate-900: #0f172a; --color-text: var(--slate-900); --color-surface: #fff; --color-action: var(--blue-700); }
.button-primary { color: white; background: var(--color-action); }
[data-theme='dark'] { --color-text: #f8fafc; --color-surface: #0f172a; }
~~~

## Guided Practice
1. สร้าง primitive palette
2. map เป็น semantic tokens
3. เปลี่ยน semantic token จุดเดียว
4. ตรวจ component ที่อ้าง token
5. เพิ่ม dark theme ผ่าน data-theme selector

## Common Mistakes
- component อ้าง primitive โดยตรงจนเปลี่ยนบทบาทยาก
- ประกาศ token ซ้ำหลาย stylesheet
- ใช้ custom property กับค่าที่ไม่มีเหตุผลต้องแชร์
- ลืมตรวจ contrast เมื่อเปลี่ยน theme

## Exercise
ย้ายสีและ spacing ที่ซ้ำไปไว้ใน token layer แล้วแก้ component ให้ใช้อ้างอิง token

## Challenge
ทำ light/dark theme ด้วย semantic tokens โดยไม่เขียน selector แยกทุก component

## Knowledge Check
1. CSS Custom Property เริ่มด้วยอะไร? เฉลย: --
2. semantic token บอกอะไร? เฉลย: บทบาทใน UI
3. ทำไม component ควรอ้าง semantic token? เฉลย: เปลี่ยน theme/ค่าได้โดยไม่ผูกกับ palette

## Summary
Design Tokens เป็น single source of truth ใช้ primitive สำหรับค่าพื้นฐานและ semantic สำหรับบทบาทที่ component ต้องการ
