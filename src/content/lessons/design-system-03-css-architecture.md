# Lesson 03: CSS Architecture และ Component Styling

## Learning Objectives
จัด CSS ตามขอบเขต แยก base/layout/component/utilities ลด specificity conflicts และตั้งชื่อให้ดูแลได้

## Prerequisites
ทบทวนบทเรียนก่อนหน้าในสัปดาห์เดียวกัน และทดลองเปิด DevTools เพื่อดู computed styles

## Concept
เมื่อโปรเจกต์โต CSS ที่กระจายและ selector ซับซ้อนจะดูแลยาก ควรกำหนด layer: Base สำหรับ reset/element defaults, Tokens สำหรับ visual values, Layout สำหรับ container/grid, Components สำหรับ reusable UI และ Utilities สำหรับ class เฉพาะหน้าที่ Cascade Layers ช่วยกำหนดลำดับ cascade อย่างชัดเจน

## Syntax / Examples
~~~css
@layer reset, tokens, base, layout, components, utilities;
@layer components { .card { border: 1px solid var(--color-border); border-radius: var(--radius-card); padding: var(--space-4); background: var(--color-surface); } .card__title { margin-block: 0 .5rem; } }
~~~

## Guided Practice
1. แยก token และ base styles
2. สร้าง .card ที่ไม่ผูกกับตำแหน่งหน้า
3. เพิ่ม modifier สำหรับ featured state
4. ตรวจ specificity ด้วย DevTools
5. ทดลอง cascade layers

## Common Mistakes
- selector ลึกและเฉพาะโครงสร้างเกินไป
- ใช้ !important เพื่อแก้ cascade ที่ไม่เข้าใจ
- สร้าง component style ที่ผูกกับ page ID
- ทำ abstraction ก่อนมี pattern ชัดเจน

## Exercise
จัด stylesheet ของ profile project เป็น tokens, base, layout และ components

## Challenge
สร้าง Card ที่ใช้ซ้ำสองบริบทโดยไม่เพิ่ม selector เฉพาะหน้า

## Knowledge Check
1. Base layer เก็บอะไร? เฉลย: reset และ element defaults
2. @layer ช่วยเรื่องใด? เฉลย: กำหนดลำดับ cascade
3. ทำไมหลีกเลี่ยง selector ลึก? เฉลย: specificity สูง ผูกกับโครงสร้างและแก้ยาก

## Summary
CSS architecture จัดขอบเขตและลำดับให้ดูแลได้ แยก token/base/layout/component และหลีกเลี่ยง specificity ที่ไม่จำเป็น
