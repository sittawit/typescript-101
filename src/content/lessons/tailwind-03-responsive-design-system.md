# Lesson 03: Tailwind Responsive, States และ Design System

## Learning Objectives
ใช้ responsive/state variants ผูก Tailwind theme กับ tokens ตรวจ utility conflicts และสร้าง UI ที่เข้าถึงได้

## Prerequisites
ทบทวนบทเรียนก่อนหน้าในสัปดาห์เดียวกัน และทดลองเปิด DevTools เพื่อดู computed styles

## Concept
Tailwind รองรับ responsive variants เช่น sm:, md:, lg: และ state variants เช่น hover:, focus-visible:, disabled: แนวคิดเป็น mobile-first: utility ที่ไม่มี prefix เป็นค่าเริ่มต้น แล้ว breakpoint ที่กว้างขึ้นจึง override ต้องมีแหล่งกำหนด tokens กลาง ไม่กำหนดสีและ spacing แบบสุ่มทุกหน้า

## Syntax / Examples
~~~css
.card-grid { display: grid; grid-template-columns: repeat(1, minmax(0, 1fr)); gap: 1rem; }
@media (min-width: 48rem) { .card-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
/* Tailwind: grid grid-cols-1 gap-4 md:grid-cols-2 */
~~~

## Guided Practice
1. ทำ grid ที่ 1, 2 และ 3 คอลัมน์ตาม viewport
2. เพิ่ม hover, focus-visible และ disabled states
3. ตรวจ contrast และ focus ring
4. ใช้ theme token สำหรับสีและ spacing
5. ตรวจ class conflicts และ build output

## Common Mistakes
- เข้าใจ md: เป็น mobile-first ผิด; prefix ใช้ตั้งแต่ breakpoint นั้นขึ้นไป
- ใช้ hover เป็น feedback เพียงแบบเดียว
- กำหนด arbitrary colors กระจายทั่ว markup
- ซ่อน control โดยไม่มี alternative
- ลืมทดสอบ focus และ reduced motion

## Exercise
ปรับ Design System project ให้ใช้ Tailwind utilities ที่อ้าง token กลางและรองรับ mobile/desktop

## Challenge
สร้าง component showcase แสดง Button states, Card variants และ Form field states พร้อม responsive layout

## Knowledge Check
1. utility ที่ไม่มี prefix ใช้กับ viewport ใด? เฉลย: ทุกขนาดเป็นค่าเริ่มต้น
2. focus-visible: มีประโยชน์อย่างไร? เฉลย: แสดง focus style เมื่อควรแสดง
3. ทำไมต้องใช้ token กลาง? เฉลย: เพื่อความสม่ำเสมอและเปลี่ยนค่าจากแหล่งเดียว

## Summary
Tailwind ทำงานได้ดีเมื่อใช้ร่วมกับ Design System ที่มี tokens ชัดเจน ตรวจ responsive, state, accessibility และ class consistency
