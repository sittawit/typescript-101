# Lesson 04: Workshop — เปลี่ยน JavaScript เป็น TypeScript

**เวลาเรียนในห้อง:** 60 นาที  
**เวลาทำงานและทบทวน:** 30–45 นาที  
**Module:** 01 — JavaScript to TypeScript

## Learning Objectives

เมื่อจบ Workshop Intern จะสามารถ:

1. วิเคราะห์ Function JavaScript และระบุ Contract ของข้อมูลได้
2. แปลง Function Parameters และ Return Type เป็น TypeScript ได้
3. สร้าง Interface สำหรับข้อมูล Object ได้
4. ใช้ `tsc --noEmit` ค้นหาและแก้ Type Error ได้
5. อธิบายเหตุผลของ Type ที่เลือก โดยไม่ใช้ `any` เพื่อปิดปัญหา

## Prerequisites

- ผ่าน Lesson 01–03
- มี Node.js, VS Code และ TypeScript พร้อมใช้งาน
- ทำ Workshop ใน Lesson 02 ได้

## 1. Workshop Brief

สถานการณ์: ทีมกำลังพัฒนาเว็บร้านค้า และมี Function JavaScript สำหรับคำนวณยอดรวมสินค้า เราต้องปรับ Function ให้ระบุรูปแบบข้อมูลชัดเจนและตรวจ Type ได้

เริ่มจาก JavaScript:

```js
function calculateLineTotal(price, quantity) {
  return price * quantity;
}

const lineTotal = calculateLineTotal(120, 3);
console.log(lineTotal); // 360
```

ก่อนแปลง ให้ตอบว่า:

- `price` ควรเป็นข้อมูลชนิดใด?
- `quantity` ควรเป็นข้อมูลชนิดใด?
- Function ควรคืนค่า Type ใด?
- หากส่ง `'120'` แทน `120` ควรยอมรับหรือไม่ เพราะเหตุใด?

## 2. เตรียมพื้นที่ทำงาน

ใช้ Project จาก Lesson 02 หรือสร้างโฟลเดอร์ใหม่:

```text
typescript-module-01/
├── package.json
├── tsconfig.json
├── src/
│   └── calculate.ts
└── dist/              # สร้างเมื่อ Compile
```

ตรวจให้แน่ใจว่า `tsconfig.json` เปิด `strict: true` และมี `rootDir: "./src"`, `outDir: "./dist"`

## 3. Step-by-step Conversion

### Step 1 — เปลี่ยนไฟล์เป็น TypeScript

สร้าง `src/calculate.ts` และย้าย Function จาก JavaScript มาโดยยังไม่ต้องเพิ่ม Type เพื่อให้เห็น Diagnostic ที่ TypeScript รายงาน

### Step 2 — เพิ่ม Parameter Types

```ts
function calculateLineTotal(price: number, quantity: number) {
  return price * quantity;
}
```

### Step 3 — เพิ่ม Return Type

```ts
function calculateLineTotal(price: number, quantity: number): number {
  return price * quantity;
}
```

### Step 4 — เพิ่มตัวอย่างการเรียกใช้

```ts
console.log(calculateLineTotal(120, 3));
console.log(calculateLineTotal(120, 2));
// calculateLineTotal('120', 3); // ทดลองเปิดบรรทัดนี้เพื่อดู Type Error
```

### Step 5 — ตรวจ Type

```bash
npx tsc --noEmit
```

หากมี Diagnostic ให้อ่านชื่อไฟล์ ตำแหน่ง และข้อความอธิบาย อย่าแก้ด้วย `any` หรือปิด `strict`

## 4. เพิ่ม Domain Type ด้วย Interface

เมื่อ Function รับ Object ที่มีหลาย Field ให้กำหนดโครงสร้างด้วย Interface

```ts
interface Product {
  id: number;
  name: string;
  price: number;
}

function calculateProductTotal(product: Product, quantity: number): number {
  return product.price * quantity;
}

const keyboard: Product = {
  id: 1,
  name: 'Keyboard',
  price: 1200,
};

console.log(calculateProductTotal(keyboard, 2)); // 2400
```

ลองเปลี่ยน `price` เป็น `'1200'` แล้วตรวจ Type Error จากนั้นแก้กลับเป็น Number

## 5. Refactor — คำนวณตะกร้าสินค้า

เพิ่ม Type สำหรับสินค้าในตะกร้า:

```ts
interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

function calculateCartTotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

const cart: CartItem[] = [
  { id: 1, name: 'Keyboard', price: 1200, quantity: 1 },
  { id: 2, name: 'Mouse', price: 500, quantity: 2 },
];

console.log(calculateCartTotal(cart)); // 2200
```

สังเกตว่า `CartItem[]` หมายถึง Array ที่สมาชิกแต่ละตัวต้องเป็นไปตาม Interface `CartItem`

## 6. Common Mistakes

- เปลี่ยนนามสกุล `.js` เป็น `.ts` แต่ไม่เพิ่ม Type ให้ Parameter
- ใช้ `any` กับทุก Field เพื่อให้ Type Check ผ่าน
- สับสนระหว่าง Type Annotation กับการแปลงค่าจริง
- คิดว่า Interface จะตรวจ JSON หรือข้อมูลจาก API ตอน Runtime
- ใช้ `@ts-ignore` ปิด Diagnostic โดยไม่เข้าใจสาเหตุ

## 7. Guided Practice — ทำพร้อมผู้สอน

ให้ผู้สอนทำทีละขั้นและให้ Intern พิมพ์ตาม:

1. สร้าง `calculate.ts`
2. เพิ่ม Parameter และ Return Types
3. เรียก Function ด้วยค่าที่ถูกต้อง
4. เปิดบรรทัดที่ส่ง String เพื่อสร้าง Type Error
5. อ่าน Diagnostic แล้วอธิบายสาเหตุ
6. สร้าง `Product` Interface
7. เพิ่ม `calculateProductTotal`
8. รัน `npx tsc --noEmit` จนผ่าน

**จุดตรวจระหว่างเรียน:** Intern ต้องอธิบายได้ว่า Diagnostic เกิดจากข้อมูลไม่ตรงกับ Contract ตรงไหน ไม่ใช่เพียงแก้ตามข้อความของผู้สอน

## 8. Exercise — แปลง Function ที่ได้รับ

แปลง JavaScript ต่อไปนี้เป็น TypeScript:

```js
function calculateShipping(weight, rate) {
  return weight * rate;
}

function formatProductName(name) {
  return name.trim().toUpperCase();
}
```

ข้อกำหนด:

- `weight` และ `rate` เป็น Number
- `calculateShipping` คืน Number
- `name` เป็น String
- `formatProductName` คืน String
- ทดลองส่ง Argument ผิด Type อย่างน้อย Function ละหนึ่งกรณี
- บันทึก Diagnostic และแก้กลับให้ผ่าน

## 9. Challenge — Cart Total

สร้าง `CartItem` Interface และ Function `calculateCartTotal(items)` ให้ตรงตามตัวอย่างในหัวข้อ 5

ข้อกำหนด:

- ใช้ `CartItem[]`
- ระบุ Parameter และ Return Types
- ห้ามใช้ `any`, `@ts-ignore` หรือปิด `strict`
- ทดสอบ Array ว่าง โดยผลลัพธ์ต้องเป็น `0`
- ทดสอบสินค้าสองรายการ โดยคำนวณยอดรวมได้ถูกต้อง
- ส่งไฟล์ `calculate.ts` และภาพ/ข้อความผล Type Check ให้ผู้สอน

## 10. Knowledge Check

1. เหตุใด Function Parameter ควรมี Type?
2. `Product[]` หมายถึงอะไร?
3. `npx tsc --noEmit` ใช้ทำอะไร?
4. ควรใช้ `any` เพื่อแก้ Type Error ทุกกรณีหรือไม่?
5. Interface ป้องกันข้อมูล API ผิดใน Runtime ได้หรือไม่?

**เฉลยสำหรับผู้เรียน:** 1) เพื่อกำหนด Contract และตรวจ Argument ที่ส่งเข้ามา, 2) Array ของ Product, 3) ตรวจ Type โดยไม่สร้าง Output, 4) ไม่ควร ต้องแก้ Type ให้ตรงกับข้อมูลจริง, 5) ไม่ได้ ต้อง Validate ข้อมูลจริงแยกต่างหาก

## 11. Summary

- เริ่ม Migration จาก Function ที่มีขอบเขตชัดเจน
- ระบุ Parameter Types และ Return Type
- สร้าง Interface เพื่ออธิบายโครงสร้าง Object
- ใช้ Type Checker และอ่านข้อความ Diagnostic
- หลีกเลี่ยง `any` และการปิด Type Checking เพื่อให้ผ่านแบบไม่แก้สาเหตุ

## เกณฑ์ผ่าน Workshop

Intern ต้องส่ง Function ที่แปลงแล้วและ `CartItem` Interface โดย `npx tsc --noEmit` ผ่าน, ไม่มี `any`, คำนวณกรณีทดสอบได้ถูกต้อง และอธิบาย Type Error ที่ตนเองทดลองสร้างได้
