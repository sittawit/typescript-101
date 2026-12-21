# Lesson 02: CSS Grid สำหรับ Layout สองมิติ

## Learning Objectives
สร้าง grid columns/rows ใช้ fr, repeat(), minmax(), auto-fit และวาง item ตาม grid lines ได้

## Prerequisites
ทบทวนบทเรียนก่อนหน้าในสัปดาห์เดียวกัน และทดลองเปิด DevTools เพื่อดู computed styles

## Concept
CSS Grid ออกแบบ layout สองมิติทั้งแถวและคอลัมน์ เหมาะกับ dashboard, gallery และหน้าเว็บที่ต้องควบคุมพื้นที่หลายส่วน Grid container กำหนด tracks ส่วน child เป็น grid items หน่วย fr แบ่งพื้นที่ว่างตามสัดส่วน และ minmax() กำหนดขอบเขต track

## Syntax / Examples
~~~css
.dashboard { display: grid; grid-template-columns: 16rem minmax(0, 1fr); gap: 1.5rem; }
.card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: 1rem; }
.feature { grid-column: 1 / -1; }
~~~

## Guided Practice
1. สร้าง card grid 3 คอลัมน์
2. เปลี่ยนเป็น auto-fit และ minmax()
3. เพิ่ม sidebar และ main content
4. ใช้ grid-column: 1 / -1 กับ banner
5. ทดสอบจอแคบโดยไม่กำหนด width ตายตัว

## Common Mistakes
- ใช้ Grid กับ layout แนวเดียวที่ Flexbox ง่ายกว่า
- ใช้ 1fr โดยไม่คำนึงถึง min-content overflow
- ลืม minmax(0, 1fr) ใน main column
- วาง item ด้วย grid lines มากเกินจน responsive ยาก

## Exercise
สร้าง dashboard ที่มี sidebar, header, main panel และ card grid

## Challenge
ทำ gallery ที่จำนวนคอลัมน์ปรับอัตโนมัติตามพื้นที่โดยไม่เขียน media query หลาย breakpoint

## Knowledge Check
1. Grid เหมาะกับ layout แบบใด? เฉลย: สองมิติ
2. fr หมายถึงอะไร? เฉลย: หน่วยแบ่งพื้นที่ว่างใน grid
3. minmax() ใช้ทำอะไร? เฉลย: กำหนดช่วงขนาดต่ำสุดและสูงสุดของ track

## Summary
ใช้ Grid เมื่อจำเป็นต้องควบคุมแถวและคอลัมน์ร่วมกัน ใช้ minmax() และ intrinsic sizing เพื่อให้ layout ยืดหยุ่น
