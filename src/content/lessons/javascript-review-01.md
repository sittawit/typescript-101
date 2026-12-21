# JavaScript Review: Core Syntax ก่อนเริ่ม TypeScript

## Learning Objectives
ทบทวน const/let, primitive values, functions, arrays, objects, destructuring, array methods และ module syntax ที่จำเป็นต่อการเรียน TypeScript

## Prerequisites
มีพื้นฐาน JavaScript เบื้องต้น สามารถอ่าน function และ object ได้

## Concept
สัปดาห์นี้เป็นการทบทวนแบบรวบรัด ไม่เริ่มสอน JavaScript จากศูนย์ จุดสำคัญคือเข้าใจค่าที่ส่งเข้า/ออกจาก function, การเปลี่ยนแปลงข้อมูล และรูปแบบการแยกโค้ดเป็นส่วนย่อย เพราะ TypeScript เพิ่ม type information ลงบนโครงสร้าง JavaScript เหล่านี้

ใช้ const เป็นค่าเริ่มต้นเมื่อไม่ต้อง assign ตัวแปรใหม่ และใช้ let เมื่อจำเป็นต้อง reassign แยกความหมายของ primitive values กับ object references: const ป้องกันการ assign binding ใหม่ แต่ไม่ได้ทำให้ object immutable

## Syntax / Examples
~~~js
const products = [
  { id: 1, name: 'Notebook', price: 120 },
  { id: 2, name: 'Pen', price: 25 },
];
function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}
const names = products.map(({ name }) => name);
const total = calculateTotal(products);
~~~

ใน TypeScript เราจะเพิ่ม type ให้ parameter, return value และ object shape โดยไม่เปลี่ยน runtime behavior ของ JavaScript

## Guided Practice
1. อ่านตัวอย่างแล้วระบุ parameter, return value และ object properties
2. เปลี่ยน function declaration เป็น arrow function
3. ใช้ map เพื่อสร้าง array ของชื่อ
4. ใช้ filter เพื่อเลือกสินค้าที่ราคามากกว่า 50
5. แยก function คำนวณยอดรวมออกเป็นไฟล์ module

## Common Mistakes
- ใช้ let ทุกตัวแปรทั้งที่ไม่มีการ reassign
- เข้าใจว่า const ทำให้ object เปลี่ยนค่าไม่ได้
- เปลี่ยน array เดิมโดยไม่จำเป็น
- เขียน function ที่ทำหลายหน้าที่
- ไม่ตรวจค่าจากภายนอกก่อนนำไปใช้

## Exercise
สร้าง function คำนวณยอดรวมสินค้าและ function กรองสินค้าตามราคาขั้นต่ำ จากนั้นอธิบาย input/output ของแต่ละ function

## Challenge
แยกข้อมูลสินค้า, calculation functions และ UI rendering ออกจากกันเป็น modules โดยยังไม่ใช้ TypeScript

## Knowledge Check
1. ควรใช้ const เมื่อใด? เฉลย: เมื่อไม่ต้อง assign binding ใหม่
2. const object เปลี่ยน property ได้หรือไม่? เฉลย: ได้ หาก object ไม่ถูก freeze
3. map ต่างจาก filter อย่างไร? เฉลย: map แปลงสมาชิก ส่วน filter คัดสมาชิกตามเงื่อนไข

## Summary
TypeScript ทำงานบน JavaScript จึงต้องเข้าใจ function, object, array และ module syntax ก่อน สัปดาห์นี้ทบทวนเฉพาะส่วนที่จำเป็นแล้วต่อยอดด้วย type system
