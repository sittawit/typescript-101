# Lesson 03: Responsive Design และ Media Queries

## Learning Objectives
ออกแบบ mobile-first เลือก breakpoint จากเนื้อหา ใช้ media queries และตรวจ overflow/accessibility ได้

## Prerequisites
ทบทวนบทเรียนก่อนหน้าในสัปดาห์เดียวกัน และทดลองเปิด DevTools เพื่อดู computed styles

## Concept
Responsive Design ทำให้เนื้อหาและ interaction ใช้งานได้ในหลายขนาด ไม่ใช่แค่ย่อ desktop ให้เล็กลง เริ่มจาก layout ที่เหมาะกับจอแคบ แล้วเพิ่ม enhancement เมื่อมีพื้นที่เพียงพอ Breakpoint ควรเกิดเมื่อเนื้อหาเริ่มอึดอัด ไม่ใช่ยึดชื่ออุปกรณ์

## Syntax / Examples
~~~css
.page-layout { display: grid; grid-template-columns: 1fr; gap: 1rem; }
@media (min-width: 48rem) { .page-layout { grid-template-columns: 16rem minmax(0, 1fr); gap: 2rem; } }
img { display: block; max-width: 100%; height: auto; }
~~~

## Guided Practice
1. เริ่ม layout เป็นหนึ่งคอลัมน์
2. เพิ่ม sidebar เมื่อมีพื้นที่
3. ตรวจที่ 320, 375, 768, 1024 และ 1440px
4. ใช้ DevTools device emulation
5. ตรวจ horizontal overflow, focus order และ target size

## Common Mistakes
- เลือก breakpoint ตามรุ่นอุปกรณ์
- ซ่อน navigation โดยไม่มีวิธีเปิดที่เข้าถึงได้
- กำหนด width ตายตัวให้รูปหรือ card
- ทดสอบเพียง viewport เดียว
- ลืม zoom และ reduced motion

## Exercise
ทำหน้า profile ให้เปลี่ยนจาก single-column เป็น two-column โดยไม่มี horizontal overflow

## Challenge
สร้าง dashboard ที่ sidebar เปลี่ยนเป็น navigation panel บน mobile และใช้งานด้วย keyboard ได้

## Knowledge Check
1. mobile-first เริ่มจากอะไร? เฉลย: layout สำหรับพื้นที่แคบ
2. เลือก breakpoint จากอะไร? เฉลย: จุดที่เนื้อหา/layout ต้องเปลี่ยน
3. media query ใดตรวจ reduced motion? เฉลย: prefers-reduced-motion

## Summary
Responsive Design รักษาความอ่านง่ายและการใช้งานทุก viewport เริ่มจาก mobile ใช้ fluid layout และทดสอบทั้งจอและ accessibility
