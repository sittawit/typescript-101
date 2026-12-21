# Lesson 02: CSS Units, Sizing และ Constraints

## Learning Objectives
เลือกใช้ rem, %, viewport units, intrinsic sizing, min(), max() และ clamp() ได้

## Prerequisites
ทบทวนบทเรียนก่อนหน้าในสัปดาห์เดียวกัน และทดลองเปิด DevTools เพื่อดู computed styles

## Concept
หน่วยแต่ละชนิดอ้างอิงต่างกัน: px เป็น CSS pixel, rem อ้าง root font size, % อ้าง containing block ตาม property, vw/vh อ้าง viewport และ ch อิงความกว้าง glyph ของเลข 0 เหมาะกับจำกัดความกว้างข้อความ การกำหนดขนาดควรยืดหยุ่นต่อ viewport และการตั้งค่าผู้ใช้

## Syntax / Examples
~~~css
.page { width: min(100% - 2rem, 72rem); margin-inline: auto; }
.article { max-width: 68ch; }
.hero-title { font-size: clamp(2rem, 5vw, 4.5rem); }
.media { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
~~~

## Guided Practice
1. จำกัด container ไม่ให้กว้างเกิน 72rem
2. จำกัดความกว้างย่อหน้าด้วย ch
3. ทำหัวเรื่อง responsive ด้วย clamp()
4. ใช้ aspect-ratio กับภาพ
5. ทดสอบ viewport 320, 768 และ 1440px

## Common Mistakes
- ใช้ width: 100vw ภายใน container จนเกิด overflow
- กำหนดความสูงตายตัวให้เนื้อหายาว
- ใช้ vh โดยไม่คำนึงถึง browser chrome บนมือถือ
- ใช้ rem โดยไม่เข้าใจ root font size

## Exercise
ทำหน้า profile ที่มี max-width, fluid heading และภาพอัตราส่วนคงที่

## Challenge
สร้าง layout ที่อ่านได้ตั้งแต่มือถือถึง desktop โดยใช้ clamp() และ min() อย่างเหมาะสม

## Knowledge Check
1. หน่วยใดอ้าง root font size? เฉลย: rem
2. ฟังก์ชันใดรับ min, preferred, max? เฉลย: clamp()
3. หน่วยใดช่วยจำกัดความกว้างบรรทัด? เฉลย: ch

## Summary
เลือกหน่วยจากความสัมพันธ์ที่ต้องการ ใช้ constraints และ intrinsic sizing เพื่อให้ layout ยืดหยุ่นและไม่ล้น
