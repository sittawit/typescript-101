# Lesson 03: Type Inference และ Type Annotations

**เวลาเรียนในห้อง:** 45 นาที  
**เวลาฝึกด้วยตนเอง:** 20 นาที  
**Module:** 01 — JavaScript to TypeScript

## Learning Objectives

เมื่อจบบทเรียน Intern จะสามารถ:

1. อธิบาย Type Inference และ Type Annotation ได้
2. อ่าน Type ที่ TypeScript อนุมานจาก `let` และ `const` ได้
3. ระบุ Type ให้ Function Parameters และ Return Value ได้
4. เลือกใช้ Inference หรือ Annotation โดยไม่เขียน Type ซ้ำซ้อนเกินจำเป็น

## Prerequisites

- ผ่าน Lesson 01–02
- รู้จัก Primitive Types ได้แก่ `string`, `number` และ `boolean`
- ใช้ Function Parameters และ Return Value ได้

## 1. Type Inference คืออะไร

**Type Inference** คือความสามารถที่ TypeScript อนุมาน Type จากค่าเริ่มต้นหรือบริบท โดยไม่ต้องเขียน Annotation ทุกจุด

```ts
let courseName = 'TypeScript 101';
let studentCount = 25;
const taxRate = 0.07;

courseName = 'Web Development'; // ผ่าน: courseName เป็น string
studentCount = 30;              // ผ่าน: studentCount เป็น number
studentCount = 'thirty';        // Type Error
```

ข้อสังเกต:

- `let courseName` อนุมานเป็น `string` เพราะตัวแปรสามารถเปลี่ยนค่าได้
- `studentCount` อนุมานเป็น `number`
- `const taxRate` อนุมานเป็น Literal Type `0.07` เพราะค่าของ `const` เปลี่ยนไม่ได้

## 2. Type Annotation คืออะไร

**Type Annotation** คือการระบุ Type อย่างชัดเจนด้วยเครื่องหมาย Colon (`:`)

```ts
let price: number = 250;
let productName: string = 'Keyboard';
let isAvailable: boolean = true;
```

หากกำหนดค่าที่ไม่ตรงกับ Type TypeScript จะแจ้ง Diagnostic:

```ts
let price: number = '250'; // Type Error: string ไม่ใช่ number
```

## 3. กำหนด Type ให้ Function

Parameter ควรมี Type ชัดเจน เพื่อกำหนด Contract ให้ผู้เรียก Function

```ts
function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}

const total = calculateTotal(120, 3);
```

ในตัวอย่างนี้:

- `price: number` ระบุ Type ของ Parameter ตัวแรก
- `quantity: number` ระบุ Type ของ Parameter ตัวที่สอง
- `: number` หลังวงเล็บระบุ Return Type
- `total` สามารถใช้ Inference ได้ เพราะ TypeScript อนุมานจากค่าที่ Function คืนมา

TypeScript สามารถอนุมาน Return Type ได้เช่นกัน:

```ts
function calculateTax(amount: number) {
  return amount * 0.07;
}
```

ในตัวอย่างนี้ Return Type ถูกอนุมานเป็น `number` การระบุ Return Type เพิ่มเติมเหมาะกับ Function ที่เป็น Public Contract หรือมีความสำคัญต่อความเข้าใจและการดูแลรักษา

## 4. เลือกใช้ Inference หรือ Annotation เมื่อใด

| สถานการณ์ | แนวทางแนะนำ | เหตุผล |
|---|---|---|
| ตัวแปรมีค่าเริ่มต้นชัดเจน | Inference | ลดโค้ดซ้ำซ้อน |
| Function Parameter | Annotation | ผู้เรียกต้องรู้รูปแบบข้อมูล |
| Return Type ของ Function สำคัญ | พิจารณา Annotation | ทำให้ Contract ชัดเจน |
| ตัวแปรประกาศก่อนกำหนดค่า | Annotation | กำหนด Type ตั้งแต่ต้น |
| ข้อมูลจากภายนอก | อย่าเชื่อจาก Annotation อย่างเดียว | ต้อง Validate ตอน Runtime |

ตัวอย่างตัวแปรที่ยังไม่มีค่าเริ่มต้น:

```ts
let selectedProduct: string;
selectedProduct = 'Keyboard';
```

## 5. อ่าน Type จากโค้ด

พิจารณาโค้ดนี้และลองใช้ Hover ใน VS Code เพื่อดู Type ที่ Editor อนุมาน:

```ts
const storeName = 'Bytewise';
let itemCount = 3;
const taxRate = 0.07;

function calculateTax(amount: number) {
  return amount * taxRate;
}

const tax = calculateTax(1000);
```

คาดการณ์ก่อน Hover:

- `storeName` เป็น Literal Type ของ String
- `itemCount` เป็น `number`
- `taxRate` เป็น Literal Type `0.07`
- Parameter `amount` เป็น `number`
- Return Type ของ `calculateTax` เป็น `number`
- `tax` เป็น `number`

## 6. Common Mistakes

- ใส่ Annotation ซ้ำทุกตัวแปร ทั้งที่ Inference ชัดเจนอยู่แล้ว
- ลืมระบุ Type ของ Function Parameters
- ใช้ `any` เพื่อปิด Type Error แทนการแก้สาเหตุ
- คิดว่า `const` และ `let` อนุมาน Type เหมือนกันทุกกรณี
- คิดว่า Return Type ต้องเขียนเสมอ ทั้งที่บางกรณี Inference ชัดเจน

## 7. Guided Practice

สร้างไฟล์ `inference.ts` แล้วพิมพ์โค้ดนี้:

```ts
const courseName = 'TypeScript 101';
let lessonCount = 4;
let isPublished = false;

function getCourseLabel(name: string, lessons: number): string {
  return `${name} (${lessons} lessons)`;
}

console.log(getCourseLabel(courseName, lessonCount));
```

จากนั้น:

1. ใช้ Hover ดู Type ของ `courseName`, `lessonCount` และ `isPublished`
2. ลองกำหนด `lessonCount = 'four'` แล้วสังเกต Diagnostic
3. ลองลบ Return Type `: string` แล้วตรวจว่า TypeScript ยังอนุมาน Type ได้หรือไม่
4. อธิบายว่าจุดใดควรใช้ Inference และจุดใดควรระบุ Annotation

**จุดตรวจระหว่างเรียน:** Intern ต้องอธิบายได้ว่า Function Parameters ต้องมี Annotation แต่ตัวแปรที่มีค่าเริ่มต้นชัดเจนมักใช้ Inference ได้

## 8. Exercise

สร้างตัวแปรต่อไปนี้โดยใช้ Inference:

- `username` เก็บชื่อ `'Mina'`
- `age` เก็บเลข `24`
- `isMember` เก็บค่า `true`

จากนั้นสร้าง Function:

```ts
getProfileLabel(username, age)
```

ข้อกำหนด:

- Parameter ทั้งสองต้องมี Type ที่เหมาะสม
- Return Type เป็น `string`
- คืนข้อความในรูปแบบ `Mina (24)`
- ทดลองส่ง String ให้ Parameter `age` แล้วบันทึก Diagnostic

## 9. Challenge — ออกแบบ Function Contract

สร้าง Function `calculateOrderTotal(price, quantity, taxRate)`

- `price` และ `taxRate` เป็น Number
- `quantity` เป็น Number
- Return Type เป็น Number
- คำนวณ `(price * quantity) * (1 + taxRate)`
- ใช้ Inference กับตัวแปรผลลัพธ์ที่ Type ชัดเจน
- ห้ามใช้ `any`

ทดสอบด้วย `price = 100`, `quantity = 2`, `taxRate = 0.07` และอธิบายผลลัพธ์

## 10. Knowledge Check

1. Type Inference หมายถึงอะไร?
2. เครื่องหมายที่ใช้เขียน Type Annotation คืออะไร?
3. เพราะเหตุใด Function Parameter จึงควรมี Type ชัดเจน?
4. ตัวแปร `let count = 5` อนุมานเป็น Type ใด?
5. ถ้า Function รับ `age: number` แล้วส่ง `'24'` จะเกิดอะไรขึ้น?

**เฉลยสำหรับผู้เรียน:** 1) การอนุมาน Type จากค่าและบริบท, 2) Colon (`:`), 3) เพื่อกำหนด Contract ของ Function, 4) `number`, 5) TypeScript diagnostic เพราะส่ง `string` แทน `number`

## 11. Summary

- ใช้ Type Inference เมื่อ Type ชัดเจนจากค่าและบริบท
- ใช้ Type Annotation เพื่อกำหนด Contract โดยเฉพาะ Function Parameters
- Return Type อาจอนุมานได้ แต่ระบุชัดเจนได้เมื่อช่วยให้เข้าใจระบบ
- อย่าใช้ `any` เพื่อหลีกเลี่ยงการออกแบบ Type
- Annotation ไม่ได้แทน Runtime Validation

## เกณฑ์ผ่านบทเรียน

Intern ต้องระบุ Type ของ Function Parameters ได้ถูกต้อง เลือกใช้ Inference กับตัวแปรทั่วไปได้เหมาะสม และอธิบายเหตุผลของการเลือกได้
