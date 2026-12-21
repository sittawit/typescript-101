# Lesson 01: CSS Box Model และการจัดระยะ

## Learning Objectives
เมื่อจบบทเรียน ผู้เรียนอธิบาย Content, Padding, Border, Margin, คำนวณขนาดกล่อง และเลือกใช้ box-sizing ได้

## Prerequisites
ทบทวนบทเรียนก่อนหน้าในสัปดาห์เดียวกัน และทดลองเปิด DevTools เพื่อดู computed styles

## Concept
ทุก element ที่แสดงผลเป็นกล่องมี 4 ชั้นจากในออกนอก ได้แก่ Content (พื้นที่เนื้อหา), Padding (พื้นที่ภายในขอบ), Border (เส้นขอบ) และ Margin (พื้นที่ภายนอก) ค่าเริ่มต้น content-box นับ width เฉพาะ content ส่วน border-box รวม padding และ border ไว้ใน width จึงคุม layout ได้ง่ายกว่า ใช้ margin สำหรับระยะภายนอกและ padding สำหรับระยะภายใน

## Syntax / Examples
~~~css
*, *::before, *::after { box-sizing: border-box; }
.profile-card { width: min(100%, 22rem); padding: 1.5rem; border: 1px solid #d7dce5; margin-inline: auto; border-radius: 1rem; }
~~~

## Guided Practice
1. สร้าง card กว้าง 22rem และ padding 24px
2. เปิด DevTools ดู Box Model
3. สลับ content-box กับ border-box แล้วเปรียบเทียบ
4. ใช้ margin-inline: auto จัด card ให้อยู่กลาง
5. ตรวจ computed styles เมื่อระยะห่างไม่ตรงคาด

## Common Mistakes
- คิดว่า width รวม padding เสมอ
- ใช้ margin แทน padding ทั้งที่เป็นระยะภายใน
- เพิ่ม margin ซ้อนกันโดยไม่ตรวจ cascade
- ใช้ค่าติดลบเพื่อชดเชย layout ที่ผิด

## Exercise
สร้าง profile card ที่ใช้ global border-box, padding ภายใน และ gap ระหว่างองค์ประกอบ

## Challenge
สร้าง card ที่มีภาพเต็มความกว้างและไม่ล้น viewport ที่กว้าง 320px

## Knowledge Check
1. border-box รวมอะไรใน width? เฉลย: content, padding และ border
2. ระยะภายในขอบกล่องคืออะไร? เฉลย: padding
3. margin-inline: auto ใช้ทำอะไรได้? เฉลย: จัด block ที่มีขนาดจำกัดให้อยู่กึ่งกลาง

## Summary
Box Model เป็นพื้นฐานของการคุมขนาดและช่องว่าง กำหนด border-box เป็นค่าเริ่มต้น แล้วเลือก margin, padding และ gap ให้ตรงหน้าที่
