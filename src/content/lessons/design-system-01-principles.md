# Lesson 01: Design System คืออะไร

## Learning Objectives
อธิบาย Design System, UI Kit และ Component Library พร้อมระบุ design foundations และหลักการ reuse ได้

## Prerequisites
ทบทวนบทเรียนก่อนหน้าในสัปดาห์เดียวกัน และทดลองเปิด DevTools เพื่อดู computed styles

## Concept
Design System คือระบบข้อตกลงที่ทำให้ผลิตภัณฑ์มีประสบการณ์สม่ำเสมอ ประกอบด้วย design principles, tokens, typography, color roles, spacing scale, component patterns, accessibility rules และ documentation การมี component อย่างเดียวไม่ได้แปลว่ามี Design System หากไม่มีหลักเกณฑ์และเอกสารกำกับ

## Syntax / Examples
~~~css
:root { --color-text: #172033; --color-surface: #fff; --color-action: #2457c5; --space-1: .25rem; --space-2: .5rem; --space-3: .75rem; --space-4: 1rem; }
.button-primary { color: white; background: var(--color-action); }
~~~

## Guided Practice
1. สำรวจหน้าเว็บที่สร้างในสัปดาห์ก่อน
2. จัดกลุ่มสี ระยะห่าง radius และ font size ที่ซ้ำ
3. ระบุหลักการ UI 3–5 ข้อ
4. เลือก component ที่ควร reuse พร้อมเหตุผล
5. เขียน guideline ว่า component ใช้เมื่อใด

## Common Mistakes
- สร้าง token ทุกค่าโดยไม่มีความจำเป็น
- ใช้ชื่อ token ตามสีแทนบทบาท
- สร้าง abstraction ก่อนมี use case ซ้ำ
- คิดว่า Design System เป็นเพียงไฟล์ CSS

## Exercise
ทำ inventory ของสี typography spacing และ radius แล้วเสนอ token ที่เหมาะสม

## Challenge
กำหนด foundations สำหรับ mini product พร้อม Button, Card และ Form field ที่ใช้กฎเดียวกัน

## Knowledge Check
1. Design System มีอะไรนอกเหนือจาก component? เฉลย: principles, tokens, patterns, guidelines และ documentation
2. semantic token สื่ออะไร? เฉลย: บทบาท/การใช้งาน
3. UI Kit กับ Design System เหมือนกันหรือไม่? เฉลย: ไม่เหมือน UI Kit เป็นชุดชิ้นส่วน ส่วน Design System ครอบคลุมกฎและแนวทางด้วย

## Summary
Design System ทำให้การตัดสินใจด้าน UI เป็นระบบ เริ่มจากหลักการและ token ที่จำเป็น แล้วค่อยสร้าง component ที่ใช้ซ้ำจริง
