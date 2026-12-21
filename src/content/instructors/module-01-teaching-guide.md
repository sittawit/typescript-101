# Instructor Guide — Module 01: JavaScript to TypeScript

> เอกสารสำหรับผู้สอนเท่านั้น ไม่ใช่เนื้อหาสำหรับแสดงบนหน้า Lesson ของ Intern

## ข้อมูลการสอน

- กลุ่มเป้าหมาย: Intern ที่ใช้ HTML, CSS และ JavaScript พื้นฐานได้
- ระยะเวลาแนะนำ: 1 สัปดาห์
- เวลาเรียนแบบนำสอน: ประมาณ 3 ชั่วโมง (แบ่งเป็น 2–3 ช่วงได้)
- เวลาฝึก/ทบทวน: 1–2 ชั่วโมง
- รูปแบบ: อธิบายสั้น → Live Coding → ให้ Intern ลงมือ → ตรวจความเข้าใจ
- เครื่องมือ: Node.js LTS, VS Code, Terminal, TypeScript
- ผลงานปลาย Module: `calculate.ts` ที่มี `Product`/`CartItem`, Function Types และผ่าน `npx tsc --noEmit`

## เตรียมก่อนสอน

### ตรวจเครื่องของ Intern

- [ ] `node --version` แสดงเวอร์ชัน Node.js ที่ติดตั้ง
- [ ] `npm --version` ทำงานได้
- [ ] เปิด VS Code และ Integrated Terminal ได้
- [ ] สร้างโฟลเดอร์งานและบันทึกไฟล์ได้
- [ ] สามารถรัน `npx tsc --noEmit` ใน Project ที่ติดตั้ง TypeScript แล้ว

### เตรียมสื่อและไฟล์

- ใช้บทเรียน 01–04 บน Learning Website เป็นเอกสารหลัก
- เตรียมตัวอย่าง `calculateDiscount`, `getTotal` และ `calculateCartTotal`
- ให้ Intern สร้าง Project แยกในเครื่องตนเอง ไม่แก้ Source ของ Learning Website
- ไม่ควรให้ Intern คัดลอกเฉลยก่อนลงมือทำ

## แผนการสอน (Teaching Plan)

| ช่วง | เวลา | ผู้สอนทำอะไร | หลักฐานความเข้าใจ |
|---|---:|---|---|
| Lesson 01: Why TypeScript | 35 นาที | Demo Type Coercion, `NaN`, Type Checking | อธิบาย Type Checking vs Runtime Validation ได้ |
| Lesson 02: Workflow | 40 นาที | สร้าง Project, `tsconfig`, `tsc --noEmit`, Compile | แสดง Diagnostic และไฟล์ `dist` ได้ |
| Lesson 03: Inference | 45 นาที | Hover Type, Function Parameters, Return Type | เลือก Inference/Annotation พร้อมเหตุผล |
| Lesson 04: Workshop | 60 นาที | Live Conversion จาก JS → TS และ Cart | ส่งงานที่ Type Check ผ่าน |
| Independent Practice | 60–120 นาที | ทำ Exercise/Challenge และทบทวน | ส่งไฟล์และคำอธิบายสั้น ๆ |

## แนวทางสอนรายบท

### Lesson 01 — ทำไมต้องใช้ TypeScript

**Demo ที่ควรทำ:**

1. รัน `getTotal(120, 3)`, `getTotal('120', 3)`, `getTotal(120, 'three')` ใน JavaScript
2. ถาม Intern ว่าผลลัพธ์แต่ละกรณีควรเป็นอย่างไร
3. เพิ่ม Parameter Types ใน TypeScript แล้วให้ลองส่ง String
4. ย้ำว่า TypeScript ตรวจโค้ดตาม Type ไม่ได้ Validate JSON จริง

**คำถามชวนคิด:** ถ้า API ส่ง `{ id: "abc", name: 123 }` มา แต่เราเขียน `as User` จะเกิดอะไรขึ้น?

**คำตอบที่คาดหวัง:** Type Assertion ไม่ตรวจข้อมูลจริง อาจทำให้โค้ดเชื่อข้อมูลผิดและเกิด Runtime Error ภายหลัง

### Lesson 02 — TypeScript Workflow

**Demo ที่ควรทำ:** สร้าง Project ตาม Lesson และแสดงความต่างระหว่าง `tsc --noEmit` กับ `tsc`

**จุดที่ต้องย้ำ:** Vite สามารถ Transpile TypeScript แต่ไม่ใช่ Type Checker แทน `tsc` การ Build ผ่านเพียงอย่างเดียวไม่รับประกันว่าไม่มี Type Error เว้นแต่มีการเพิ่ม Type Check ใน Pipeline

**ตรวจระหว่างเรียน:** ให้ Intern เปิด `dist/index.js` และชี้ให้เห็นว่า Type Annotation ไม่อยู่ใน JavaScript Output

### Lesson 03 — Inference และ Annotation

**Demo ที่ควรทำ:** ให้ Intern ใช้ Hover ใน VS Code ตรวจ `let`, `const`, Parameter และ Return Type

**จุดที่ต้องย้ำ:** Parameter ของ Function ควรประกาศ Type ให้ชัดเจน ส่วนตัวแปรที่มีค่าเริ่มต้นและ Type อนุมานได้ชัดเจนไม่จำเป็นต้องเขียน Annotation ซ้ำทุกจุด

### Lesson 04 — Workshop

**วิธีสอน:** อย่าแสดงโค้ดสุดท้ายตั้งแต่ต้น ให้ Intern แปลงทีละขั้น: ย้ายไฟล์ → เพิ่ม Parameter Types → เพิ่ม Return Type → ทดลอง Argument ผิด → สร้าง Interface → ตรวจ Type

**เกณฑ์สังเกต:** Intern ต้องอ่าน Diagnostic และอธิบายสาเหตุได้ ไม่ใช่เพียงแก้จน Error หาย

## Answer Key — สำหรับผู้สอน

### Lesson 01

1. `getTotal(120, 3)` → `360`
2. `getTotal('120', 3)` → `360` เพราะ `*` แปลง String ที่เป็นตัวเลขเป็น Number
3. `getTotal(120, 'three')` → `NaN` เพราะแปลง String เป็น Number ไม่ได้
4. Static Type Checking ตรวจความสอดคล้องของ Type ก่อน Runtime; Runtime Validation ตรวจค่าจริงเมื่อโปรแกรมทำงาน
5. Interface ไม่ตรวจ JSON จริง เพราะ Type ถูกลบออกจาก JavaScript และ Type Assertion ไม่ได้ Validate
6. Logic Error ตัวอย่าง: ใช้ `price + discount` แทน `price - discount` โดยทั้งคู่เป็น Number

### Lesson 02

1. `npx tsc --noEmit` ตรวจ Type โดยไม่สร้างไฟล์ Output
2. `npx tsc` Compile ตาม `tsconfig.json`
3. `rootDir` คือรากของ Source Files; `outDir` คือปลายทางของไฟล์ที่ Compile แล้ว
4. `src/index.ts` จะสร้างเป็น `dist/index.js` เมื่อกำหนด `rootDir: "./src"` และ `outDir: "./dist"`
5. Vite เน้น Transpile/Bundle จึงควรเพิ่ม Type Check แยก เช่น `tsc --noEmit`

### Lesson 03

1. `let courseName = 'TypeScript 101'` → `string`
2. `const taxRate = 0.07` → Literal Type `0.07`
3. `let studentCount = 25` → `number`
4. `getProfileLabel(username: string, age: number): string` เป็น Function Contract ที่ถูกต้อง
5. `age = '24'` หรือส่ง `'24'` ให้ Parameter Number ทำให้ TypeScript diagnostic

### Lesson 04 — ตัวอย่างคำตอบ

```ts
function calculateShipping(weight: number, rate: number): number {
  return weight * rate;
}

function formatProductName(name: string): string {
  return name.trim().toUpperCase();
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

function calculateCartTotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}
```

ผลทดสอบที่คาดหวัง:

- `calculateShipping(2, 30)` → `60`
- `formatProductName('  keyboard ')` → `'KEYBOARD'`
- Keyboard 1,200 × 1 และ Mouse 500 × 2 → `2,200`
- `calculateCartTotal([])` → `0`
- `calculateShipping('2', 30)` → TypeScript diagnostic

## Rubric — ประเมินผลงาน Module 01 (100 คะแนน)

| ด้านประเมิน | คะแนน | เกณฑ์เต็ม |
|---|---:|---|
| Concept Understanding | 20 | อธิบาย Type Checking, Runtime Validation และข้อจำกัดของ TypeScript ได้ถูกต้อง |
| Workflow & Tooling | 20 | ใช้ `tsc --noEmit`, Compile และอ่าน Diagnostic ได้ |
| Type Design | 25 | กำหนด Parameter, Return Type และ Interface ได้เหมาะสม |
| Implementation | 25 | Function ทำงานถูกต้อง ครอบคลุมกรณีปกติและ Array ว่าง ไม่มี `any` |
| Explanation & Debugging | 10 | อธิบายสาเหตุ Type Error และวิธีแก้ได้ |

**เกณฑ์ผ่านที่แนะนำ:** 70/100 คะแนน และต้องผ่านเงื่อนไขบังคับทุกข้อ:

- Type Check ผ่านในเวอร์ชันส่งงาน
- ไม่มี `any`, `@ts-ignore` หรือการปิด `strict` เพื่อหลบ Error
- ผลคำนวณตัวอย่างถูกต้อง รวมกรณี Array ว่าง
- อธิบาย Type Error ที่ตนเองสร้างและแก้ได้

## Checklist ก่อนปิด Module

- [ ] Intern ทำ Knowledge Check ครบทั้ง 4 บท
- [ ] Intern ทำ Exercise อย่างน้อย Lesson 01, 03 และ 04
- [ ] Intern ส่ง `calculate.ts` หรือไฟล์เทียบเท่า
- [ ] ผู้สอนตรวจ Type Check และผลลัพธ์จริง
- [ ] ประเมินด้วย Rubric และแจ้งจุดที่ต้องทบทวน
- [ ] Intern อธิบายได้ว่า TypeScript ไม่ได้แทน Runtime Validation

## Remediation — หาก Intern ยังไม่ผ่าน

- สับสน Type กับ Runtime: กลับไปทดลอง Lesson 01 และอธิบาย Type Coercion ด้วยตนเอง
- ใช้ `tsc` ไม่ได้: ทำ Lesson 02 ซ้ำโดยให้ผู้สอนดู Terminal ทีละคำสั่ง
- ไม่เข้าใจ Inference: ใช้ Hover ตรวจ Type ใน Lesson 03 และเขียนคำอธิบายประกอบ
- แก้ Diagnostic ไม่ได้: ให้ระบุ Parameter, Argument และ Type ที่คาดหวังก่อนแก้โค้ด
- ใช้ `any` เพื่อให้ผ่าน: ให้ย้อนกลับไปกำหนด Contract และอธิบายข้อมูลที่ Function ต้องรับจริง
