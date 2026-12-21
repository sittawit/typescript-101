# Lesson 01: Flexbox สำหรับการจัด Layout

## Learning Objectives
อธิบาย main axis/cross axis และใช้ display:flex, justify-content, align-items, gap และ flex-wrap ได้

## Prerequisites
ทบทวนบทเรียนก่อนหน้าในสัปดาห์เดียวกัน และทดลองเปิด DevTools เพื่อดู computed styles

## Concept
Flexbox เป็น layout แบบหนึ่งมิติ เหมาะกับ navigation, toolbar, card row และการจัดตำแหน่งภายใน component แกนหลักขึ้นกับ flex-direction ไม่ได้เป็นแนวนอนเสมอไป: main axis คือแกนตาม flex-direction ส่วน cross axis คือแกนตั้งฉาก

## Syntax / Examples
~~~css
.navigation { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.card-list { display: flex; flex-wrap: wrap; gap: 1.25rem; }
.card { flex: 1 1 16rem; min-width: 0; }
~~~

## Guided Practice
1. สร้าง header ที่มี logo และ navigation
2. ใช้ space-between จัดองค์ประกอบ
3. สร้าง card row ที่ wrap ได้
4. ทดลองเปลี่ยน flex-direction เป็น column
5. ทดลอง align-items และ align-self

## Common Mistakes
- สับสน justify-content กับ align-items
- คิดว่า Flexbox จัดได้เฉพาะแนวนอน
- ใช้ margin หลายจุดแทน gap
- ลืม flex-wrap จน item เบียดกัน

## Exercise
สร้าง navigation และ card 3 ใบที่ขึ้นแถวใหม่ได้โดยไม่ใช้ position

## Challenge
สร้าง toolbar ที่ปุ่ม action อยู่ท้ายแถวบน desktop และเรียงลงบน mobile

## Knowledge Check
1. Flexbox เป็น layout กี่มิติ? เฉลย: หนึ่งมิติ
2. property ใดกำหนดระยะระหว่าง item? เฉลย: gap
3. main axis ขึ้นกับอะไร? เฉลย: flex-direction

## Summary
ใช้ Flexbox เมื่อความสัมพันธ์หลักเป็นแถวหรือคอลัมน์เดียว และเข้าใจ main/cross axis ก่อนเลือก alignment
