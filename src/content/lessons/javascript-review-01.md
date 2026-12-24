# ทบทวน JavaScript Core Syntax ก่อนเริ่ม TypeScript

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- เลือกใช้ `const` และ `let` ตามพฤติกรรมของ Primitive และ Object Reference ได้ถูกต้อง
- อ่านและเขียน Arrow Functions, Destructuring และ Template Literals ได้คล่อง
- ใช้ Array methods (`map`, `filter`, `reduce`) โดยไม่แก้ไขข้อมูลต้นฉบับ (Immutability) ได้
- แยกฟังก์ชันและข้อมูลออกเป็นไฟล์ด้วย ES Modules (`import` / `export`) เพื่อเตรียมต่อยอดสู่ TypeScript ได้

## 2. Prerequisites

- จบ Phase 1 (สัปดาห์ที่ 1–3): เข้าใจ HTML, CSS และการใช้งาน VS Code / Browser DevTools
- เคยเขียน JavaScript พื้นฐาน (ตัวแปร, ฟังก์ชัน, array, object) มาก่อน

## 3. Concept

TypeScript ไม่ได้มาแทนที่ JavaScript แต่เป็นการ **เพิ่มระบบ Type ลงบนโครงสร้าง JavaScript เดิม** ดังนั้นความเข้าใจเรื่องข้อมูลเข้า-ออกของฟังก์ชัน การอ้างอิง Object และการแบ่งโมดูลจึงสำคัญมาก

### `const` vs `let` และ Object Reference

- ใช้ **`const` เป็นค่าเริ่มต้น** เมื่อตัวแปรนั้นไม่ถูก assign ค่าใหม่ (`=`)
- ใช้ **`let`** เฉพาะเมื่อจำเป็นต้องเปลี่ยนค่า binding ใหม่ (เช่น ตัวนับใน loop หรือค่าสถานะที่เปลี่ยนไปเรื่อยๆ)
- **ข้อควรจำ**: `const` ป้องกันการเปลี่ยนตัวแปรไปชี้ค่าใหม่ แต่ **ไม่ได้ล็อกค่า property ภายใน Object หรือสมาชิกใน Array**

### Array Methods ที่ใช้บ่อยใน TypeScript

| Method | หน้าที่ | ค่าที่คืนกลับ |
|---|---|---|
| `map` | แปลงสมาชิกทุกตัวเป็นรูปแบบใหม่ | Array ใหม่ที่มีความยาวเท่าเดิม |
| `filter` | คัดเลือกเฉพาะสมาชิกที่ผ่านเงื่อนไข | Array ใหม่ที่มีความยาว ≤ เดิม |
| `reduce` | ยุบรวมสมาชิกทั้งหมดให้เหลือค่าเดียว (เช่น ผลรวม) | ค่าเดียวตามค่าเริ่มต้นที่กำหนด |
| `find` | ค้นหาสมาชิกตัวแรกที่ตรงเงื่อนไข | สมาชิกตัวนั้น หรือ `undefined` (จุดนี้ TypeScript จะบังคับให้เช็ก!) |

## 4. Syntax / Code Examples

### ตัวอย่างการจัดการข้อมูลสินค้าด้วย Modern JavaScript

```js
// cart.js — แยกฟังก์ชันคำนวณออกจากข้อมูล
export function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

export function getAffordableNames(items, maxPrice) {
  return items
    .filter((item) => item.price <= maxPrice)
    .map(({ name }) => name);
}
```

### ตัวอย่างการนำเข้าและใช้งาน

```js
// main.js
import { calculateTotal, getAffordableNames } from './cart.js';

const cartItems = [
  { id: 1, name: 'Notebook', price: 120, qty: 2 },
  { id: 2, name: 'Pen', price: 25, qty: 3 },
  { id: 3, name: 'Keyboard', price: 1200, qty: 1 },
];

const total = calculateTotal(cartItems);
const affordableNames = getAffordableNames(cartItems, 200);

console.log(`ยอดรวม: ${total} บาท`);
console.log('สินค้าราคาไม่เกิน 200:', affordableNames);
```

ในบทถัดไปของสัปดาห์นี้ เราจะนำโครงสร้าง `cartItems` และฟังก์ชันอย่าง `calculateTotal` มาเพิ่ม TypeScript Types เพื่อให้ Editor ช่วยตรวจจับข้อผิดพลาดตั้งแต่ก่อนรันโค้ด

## 5. Guided Practice

1. สร้างโฟลเดอร์ `week-04-js-review` ใน VS Code แล้วสร้างไฟล์ `cart.js` และ `main.js`
2. คัดลอกตัวอย่างด้านบนลงในไฟล์ทั้งสอง (หรือสร้าง `package.json` ที่มี `"type": "module"` เพื่อรันด้วย `node main.js`)
3. ทดลองเปลี่ยน `const cartItems` เป็นการเพิ่มสินค้าผ่าน `.push(...)` แล้วสังเกตว่าแม้ใช้ `const` ก็ยังแก้ไขสมาชิกภายใน Array ได้
4. เพิ่มฟังก์ชัน `findItemById(items, id)` ด้วย `items.find(...)` แล้วสังเกตผลลัพธ์เมื่อส่ง `id` ที่ไม่มีอยู่จริง (`undefined`)
5. เตรียมสังเกตว่าหากส่ง `price: "120"` (String) เข้าไปใน `calculateTotal` JavaScript จะคำนวณเพี้ยนอย่างไร

## 6. Common Mistakes

- ใช้ `let` กับทุกตัวแปรทั้งที่ไม่มีการ reassign ทำให้โค้ดอ่านยากว่าค่าใดเปลี่ยนได้บ้าง
- เข้าใจว่า `const user = { name: 'A' }` จะเปลี่ยน `user.name` ไม่ได้
- ใช้ `.push()` หรือ `.sort()` แก้ไข Array ต้นฉบับโดยตรงแทนที่จะสร้าง Array ใหม่
- เขียนฟังก์ชันขนาดใหญ่ที่ปนทั้งการคำนวณและการแก้ไข DOM ไว้ในฟังก์ชันเดียว
- ลืมตรวจสอบกรณีที่ `.find()` คืนค่า `undefined` ก่อนนำไปเข้าถึง property

## 7. Exercises

1. เขียนฟังก์ชัน `filterByMinPrice(items, minPrice)` ที่คืน Array ของสินค้าที่มีราคาตั้งแต่ `minPrice` ขึ้นไปโดยไม่แก้ไข Array เดิม
2. เขียนฟังก์ชัน `formatSummary(items)` ที่ใช้ Destructuring และ Template Literal คืนข้อความสรุปจำนวนรายการและราคารวม
3. แยกฟังก์ชันทั้งสองไว้ในไฟล์ `inventory.js` แล้ว `import` ไปเรียกใช้ใน `index.js`

## 8. Challenge

สร้างไฟล์ข้อมูลสินค้าและโมดูลจัดการตะกร้าสินค้า (`addItem`, `removeItemById`, `calculateTotal`) โดยให้ทุกฟังก์ชันเป็น Pure Functions (ไม่แก้ไข Array เดิมที่รับเข้ามา) พร้อมทดสอบกรณีสินค้าไม่พบ (`undefined`) และตะกร้าว่าง (`[]`)

## 9. Quiz

1. ควรเลือกใช้ `const` เมื่อใด?
   - A. เมื่อต้องการเปลี่ยนค่าตัวแปรใหม่ทุกครั้งใน loop
   - B. เป็นค่าเริ่มต้นเมื่อไม่ต้อง assign ค่าให้ตัวแปรนั้นใหม่
   - C. เมื่อต้องการล็อก Object ไม่ให้แก้ property ได้เลย
   - D. ใช้ได้เฉพาะกับตัวเลขและข้อความเท่านั้น

2. ข้อใดกล่าวถูกต้องเกี่ยวกับ `const user = { name: 'Ann' }`?
   - A. ไม่สามารถเปลี่ยน `user.name` ได้
   - B. สามารถเปลี่ยน `user.name = 'Bo'` ได้ แต่ไม่สามารถ `user = {}` ได้
   - C. `const` ทำให้ Object กลายเป็น `readonly` อัตโนมัติ
   - D. เกิด SyntaxError ทันทีเมื่อรันโค้ด

3. `Array.prototype.map` แตกต่างจาก `filter` อย่างไร?
   - A. `map` แก้ไข Array เดิม ส่วน `filter` สร้าง Array ใหม่
   - B. `map` คืนค่าเดียว ส่วน `filter` คืน Array เสมอ
   - C. `map` แปลงสมาชิกทุกตัวเป็นค่าใหม่ ส่วน `filter` คัดเลือกสมาชิกตามเงื่อนไข
   - D. ทั้งสองคำสั่งทำงานเหมือนกันทุกประการ

**เฉลย:** 1-B, 2-B, 3-C

## 10. Summary

TypeScript สร้างต่อยอดจาก JavaScript โดยตรง การใช้ `const` เป็นค่าเริ่มต้น เข้าใจ Object Reference, Pure Array Methods (`map`, `filter`, `reduce`, `find`) และ ES Modules จะช่วยให้การเขียน Type Annotations ในบทถัดไปเป็นธรรมชาติและลดบั๊กได้มาก
