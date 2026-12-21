# Lesson 02: สร้าง Component Patterns ด้วย Tailwind

## Learning Objectives
สร้าง Button, Card และ Form field patterns ใช้ variants สม่ำเสมอ และตัดสินใจว่าเมื่อใดควร extract component

## Prerequisites
ทบทวนบทเรียนก่อนหน้าในสัปดาห์เดียวกัน และทดลองเปิด DevTools เพื่อดู computed styles

## Concept
หากรูปแบบเดียวกันซ้ำหลายจุด ควรสร้าง component abstraction ตามเครื่องมือของโปรเจกต์ ใน Vanilla TypeScript อาจใช้ template function หรือ DOM factory หลักการคือแยก structure, behavior และ visual variants อย่าสร้าง abstraction จาก markup ที่ซ้ำเพียงเล็กน้อยก่อน API ชัดเจน

## Syntax / Examples
~~~ts
type ButtonVariant = 'primary' | 'secondary';
function buttonClasses(variant: ButtonVariant): string {
 const base = 'inline-flex items-center rounded-lg px-4 py-2 font-semibold';
 const variants: Record<ButtonVariant, string> = { primary: 'bg-brand-600 text-white', secondary: 'border border-line bg-surface text-ink-950' };
 return base + ' ' + variants[variant];
}
~~~

## Guided Practice
1. สร้าง Button 2 variants
2. สร้าง Card ที่รับ title และ content
3. สร้าง Form field ที่มี label และ error text
4. ตรวจ keyboard interaction
5. เปรียบเทียบ markup ซ้ำกับ abstraction

## Common Mistakes
- component มี props มากเกินจำเป็น
- ผูก behavior กับ CSS class name
- ลืม label และ accessible name
- ใช้ variant จากข้อมูลภายนอกโดยไม่ validate

## Exercise
สร้าง Button, Card และ Text field พร้อม API ที่เข้าใจง่าย

## Challenge
ประกอบหน้า form จาก primitives โดยมี default, error และ disabled states

## Knowledge Check
1. ควร extract component เมื่อใด? เฉลย: เมื่อ pattern ซ้ำและขอบเขตชัด
2. ใช้ class จาก user input โดยตรงหรือไม่? เฉลย: ไม่ ควร map ผ่าน allowed variants
3. Form field ต้องมีอะไร? เฉลย: label ที่เชื่อมกับ input และ feedback ที่สัมพันธ์กัน

## Summary
Component patterns ช่วย reuse behavior และ design language เริ่มจาก API เล็ก ๆ และเพิ่ม abstraction เมื่อมีเหตุผล
