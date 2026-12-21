# Lesson 01: ทำไมต้องใช้ TypeScript

**เวลาเรียนในห้อง:** 35 นาที  
**เวลาฝึกด้วยตนเอง:** 15 นาที  
**Module:** 01 — JavaScript to TypeScript

## Learning Objectives

เมื่อจบบทเรียน Intern จะสามารถ:

1. อธิบายความแตกต่างระหว่าง JavaScript และ TypeScript ในมุมของ Type System ได้
2. อธิบายว่า Static Type Checking ช่วยค้นหาปัญหาก่อน Runtime อย่างไร
3. แยก TypeScript compiler diagnostic ออกจาก JavaScript runtime error ได้
4. ระบุข้อจำกัดของ TypeScript เมื่อรับข้อมูลจาก API หรือผู้ใช้ได้

## Prerequisites

- ใช้ `let`, `const`, Function และ Object ใน JavaScript ได้
- เข้าใจการส่ง Argument เข้า Function และการคืนค่าด้วย `return`
- ใช้ Browser Console หรือ VS Code Terminal เบื้องต้นได้

## 1. เริ่มจากปัญหาที่พบใน JavaScript

JavaScript เป็นภาษาแบบ **Dynamically Typed** ค่าที่เก็บในตัวแปรสามารถเปลี่ยนชนิดระหว่าง Runtime ได้ และ JavaScript มีการแปลงชนิดข้อมูลอัตโนมัติบางกรณี (Type Coercion)

```js
let total = 100;
total = 'one hundred';

console.log(total); // one hundred
```

โค้ดนี้ถูกต้องตามกติกาของ JavaScript แต่ในระบบร้านค้า ตัวแปร `total` ควรเก็บยอดเงินเป็นตัวเลข การยอมให้ข้อมูลเปลี่ยนเป็นข้อความอาจทำให้ความผิดพลาดหลุดไปถึงขั้นตอนถัดไป

ลองดู Function คำนวณส่วนลด:

```js
function calculateDiscount(price, discount) {
  return price - discount;
}

console.log(calculateDiscount(1000, '100'));          // 900
console.log(calculateDiscount(1000, 'one hundred')); // NaN
```

JavaScript แปลงข้อความ `'100'` เป็นตัวเลขได้ แต่แปลง `'one hundred'` ไม่ได้ จึงได้ `NaN` (Not a Number) ปัญหานี้อาจเกิดเมื่อระบบได้รับข้อมูลบางรูปแบบใน Runtime

## 2. TypeScript ช่วยตรงไหน

TypeScript เพิ่ม **Static Type System** ให้ JavaScript ช่วยตรวจความสอดคล้องของ Type ระหว่างการพัฒนา โดยไม่ต้องรอให้ Function ทำงานจริง

```ts
function calculateDiscount(price: number, discount: number): number {
  return price - discount;
}

calculateDiscount(1000, 100);       // ผ่าน Type Check
calculateDiscount(1000, '100');     // TypeScript แจ้งข้อผิดพลาด
```

TypeScript แจ้งว่า Argument ตัวที่สองเป็น `string` แต่ Function ต้องการ `number` เราจึงแก้ปัญหาได้ก่อนนำโค้ดไปทำงานจริง

> คำว่า TypeScript error ในบทเรียนนี้หมายถึงข้อผิดพลาดที่ Type Checker รายงาน ไม่ใช่ JavaScript `TypeError` ที่เกิดขึ้นขณะ Runtime

## 3. Type Checking ไม่ใช่ Runtime Validation

TypeScript ตรวจสอบโค้ดตาม Type ที่ประกาศไว้ แต่ Type Annotation และ Interface จะถูกลบออกเมื่อแปลงเป็น JavaScript จึงไม่ได้ตรวจสอบข้อมูลจริงจากภายนอกให้อัตโนมัติ

ตัวอย่าง: เราอาจประกาศว่าข้อมูล API มีหน้าตาแบบนี้

```ts
interface User {
  id: number;
  name: string;
}

const user = JSON.parse('{"id":"not-a-number","name":123}') as User;
console.log(user.id.toFixed(0));
```

โค้ดนี้แสดงข้อจำกัดสำคัญ: `as User` เป็นการบอก TypeScript ให้เชื่อเรา ไม่ได้ตรวจข้อมูล JSON จริง และอาจเกิด Runtime Error เมื่อเรียก `toFixed()` กับ String

หลักปฏิบัติ: ข้อมูลจาก API, Local Storage, Form หรือไฟล์ภายนอกต้องผ่าน Runtime Validation ก่อนนำไปใช้ เรื่องการตรวจข้อมูลจะลงรายละเอียดใน Module ที่เกี่ยวข้อง

## 4. เปรียบเทียบข้อผิดพลาด

| ประเภท | เกิดเมื่อ | ตัวอย่าง |
|---|---|---|
| TypeScript diagnostic | ตอน Type Checking | ส่ง String ให้ Parameter ที่กำหนดเป็น Number |
| JavaScript runtime error | ขณะโปรแกรมทำงาน | เรียก Method จาก `null` หรือ `undefined` |
| Logic error | โปรแกรมทำงานได้ แต่ผลลัพธ์ผิด | ใช้สูตรส่วนลดผิด แม้ทุกค่าจะเป็น Number |

TypeScript ช่วยลดข้อผิดพลาดบางประเภท ไม่ได้รับประกันว่าโปรแกรมจะไม่มี Runtime Error หรือ Logic Error

## 5. Guided Practice — ทดลองเปรียบเทียบ

**ทำใน VS Code หรือ Browser Console**

1. สร้างไฟล์ `compare.js`
2. วางโค้ดนี้แล้วรันด้วย Node.js (`node compare.js`) หรือ Browser Console

```js
function getTotal(price, quantity) {
  return price * quantity;
}

console.log(getTotal(120, 3));
console.log(getTotal('120', 3));
console.log(getTotal(120, 'three'));
```

3. บันทึกผลลัพธ์ทั้งสามกรณี
4. อธิบายว่ากรณีใด JavaScript แปลงชนิดข้อมูลให้ และกรณีใดได้ `NaN`
5. ยังไม่ต้องแก้โค้ด ให้คาดการณ์ว่า TypeScript ควรแจ้งปัญหาตรงไหน

**จุดตรวจระหว่างเรียน:** Intern ต้องอธิบายได้ว่า JavaScript ยอมรับ String บางกรณีเพราะ Type Coercion ไม่ใช่เพราะข้อมูลนั้นถูกต้องตามกฎธุรกิจ

## 6. Common Mistakes

- คิดว่า TypeScript ป้องกันข้อมูลผิดทุกชนิดใน Runtime ได้
- คิดว่า Browser ต้องติดตั้ง TypeScript เพื่อรันเว็บไซต์
- เข้าใจว่า Interface ตรวจสอบ JSON จาก API จริง ๆ
- ใช้ `as SomeType` แล้วคิดว่าเป็นการแปลงหรือ Validate ข้อมูล
- สับสนระหว่าง TypeScript diagnostic กับ JavaScript `TypeError`

## 7. Exercise

ตอบคำถามโดยเขียนคำอธิบายสั้น ๆ พร้อมตัวอย่างโค้ด

1. เพราะเหตุใด `getTotal('120', 3)` จึงอาจทำงานได้ใน JavaScript แต่ไม่ควรยอมรับใน Function ที่ต้องการ Number เท่านั้น?
2. อธิบายความแตกต่างระหว่าง Static Type Checking กับ Runtime Validation
3. เพราะเหตุใดการประกาศ `interface User` จึงไม่รับประกันว่า JSON จาก API เป็น User จริง?
4. ยกตัวอย่าง Logic Error หนึ่งกรณีที่ TypeScript อาจตรวจไม่พบ

## 8. Challenge — กำหนด Contract ให้ Function

เขียนไฟล์ `discount.ts` โดยกำหนดให้ Function `calculateDiscount(price, discount)` รับ Number ทั้งสองค่าและคืน Number

- ทดลองเรียกด้วย `(1000, 100)`
- ทดลองเรียกด้วย `(1000, '100')`
- บันทึกข้อความ TypeScript diagnostic ที่ได้รับ
- อธิบายว่าเหตุใดการแก้ Type ให้ถูกต้องจึงดีกว่าการปิดการตรวจด้วย `any`

ยังไม่ต้องติดตั้งเครื่องมือในบทนี้ ให้ใช้ตัวอย่างเป็นการคาดการณ์ก่อนเรียน Workflow ใน Lesson 02

## 9. Knowledge Check

1. TypeScript ตรวจ Type หลัก ๆ ในช่วงใด?
   - A. หลัง Deploy เท่านั้น
   - B. ระหว่างการพัฒนา/Type Checking
   - C. เฉพาะเมื่อผู้ใช้เปิดหน้าเว็บ
   - D. หลัง Browser ปิดหน้าเว็บ
2. ข้อใดถูกต้องเกี่ยวกับ Interface?
   - A. ตรวจ JSON จาก API ให้อัตโนมัติ
   - B. ทำให้ข้อมูลภายนอกถูกต้องเสมอ
   - C. ใช้ตรวจโครงสร้างข้อมูลในช่วง Type Checking แต่ไม่ Validate ข้อมูลจริงใน Runtime
   - D. แทนที่การทดสอบโปรแกรมทั้งหมด
3. ข้อใดเป็น Logic Error?
   - A. ส่ง String ให้ Parameter ที่กำหนดเป็น Number
   - B. ใช้สูตรคำนวณภาษีผิด แม้ชนิดข้อมูลถูกต้อง
   - C. เรียก Method จาก `null`
   - D. ลืมติดตั้ง TypeScript

**เฉลยสำหรับผู้เรียน:** 1) B, 2) C, 3) B

## 10. Summary

- JavaScript เป็น Dynamically Typed และมี Type Coercion
- TypeScript เพิ่ม Static Type Checking เพื่อค้นหาปัญหาเกี่ยวกับ Type ก่อน Runtime
- TypeScript ไม่ได้แทนที่ JavaScript; โค้ด TypeScript จะถูกแปลงเป็น JavaScript
- Type Annotation ไม่ใช่ Runtime Validation
- ยังต้องทดสอบ Logic และตรวจข้อมูลจากแหล่งภายนอก

## เกณฑ์ผ่านบทเรียน

Intern ผ่านบทเรียนเมื่ออธิบายความต่างระหว่าง Type Checking กับ Runtime Validation ได้ถูกต้อง และยกตัวอย่าง Type Error กับ Logic Error ได้อย่างละหนึ่งกรณี
