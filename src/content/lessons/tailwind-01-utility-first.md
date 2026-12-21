# Lesson 01: แนวคิด Utility-first และ Tailwind CSS

## Learning Objectives
อธิบาย utility-first อ่าน utility classes แปลง CSS ที่เข้าใจแล้วเป็น Tailwind และใช้ responsive/state variants ได้

## Prerequisites
ทบทวนบทเรียนก่อนหน้าในสัปดาห์เดียวกัน และทดลองเปิด DevTools เพื่อดู computed styles

## Concept
Tailwind CSS เป็น utility-first framework ที่ให้ประกอบ UI ด้วย class ขนาดเล็ก เช่น flex, gap-4, rounded-lg และ text-sm จุดสำคัญคือ Tailwind ไม่ได้แทนความรู้ CSS Workflow คือวาง semantic HTML, ระบุ CSS declarations, แปลงเป็น utilities, ตรวจ responsive/states และ extract component เมื่อ pattern ซ้ำจริง

## Syntax / Examples
~~~css
.card { display: flex; gap: 1rem; padding: 1.5rem; border: 1px solid var(--color-border); border-radius: .75rem; }
/* Tailwind equivalent: flex gap-4 rounded-xl border p-6 */
~~~

## Guided Practice
1. สร้าง card ด้วย CSS ปกติ
2. ระบุ declarations ที่ใช้
3. แปลงเป็น utilities
4. เพิ่ม responsive width และ hover/focus states
5. ตรวจ class ที่ซ้ำหรือขัดแย้ง

## Common Mistakes
- ใช้ utility โดยไม่เข้าใจ CSS
- ใส่ class ซ้ำหรือขัดแย้ง
- ใช้ arbitrary values ทั้งที่มี token
- ลืม focus-visible และ responsive behavior
- ทำ class string ยาวซ้ำหลายหน้าแทน reuse

## Exercise
แปลง profile card จาก CSS ปกติเป็น Tailwind โดยคงหน้าตาและ responsive behavior

## Challenge
สร้าง card collection ด้วย Tailwind และ theme tokens โดยไม่กระจาย arbitrary colors/spacing

## Knowledge Check
1. Utility-first หมายถึงอะไร? เฉลย: ประกอบ UI จาก class utilities ขนาดเล็ก
2. Tailwind ทำให้ไม่ต้องรู้ CSS หรือไม่? เฉลย: ไม่ ต้องเข้าใจ CSS
3. sm: ใช้ทำอะไร? เฉลย: ใช้ utility ตั้งแต่ breakpoint นั้นขึ้นไป

## Summary
Tailwind เป็นวิธีเขียน CSS ผ่าน utilities ไม่ใช่สิ่งทดแทนพื้นฐาน CSS เรียนรู้ property ก่อนแล้วค่อยแปลงเป็น utility
