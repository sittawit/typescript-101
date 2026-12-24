# Lesson 02: รู้จัก TypeScript Workflow

**เวลาเรียนในห้อง:** 40 นาที  
**เวลาฝึกด้วยตนเอง:** 20 นาที  
**Module:** 01 — JavaScript to TypeScript

## Learning Objectives

เมื่อจบบทเรียน Intern จะสามารถ:

1. อธิบายบทบาทของ Type Checker, Compiler และ JavaScript Runtime ได้
2. สร้าง TypeScript Project ขนาดเล็กใน VS Code ได้
3. ใช้ `tsc --noEmit` ตรวจ Type โดยไม่สร้าง JavaScript Output ได้
4. ตั้งค่า `rootDir` และ `outDir` เพื่อแยก Source กับ Build Output ได้
5. อธิบายได้ว่า Vite Transpile TypeScript แต่ไม่ได้ทำ Type Checking ครบถ้วนแทน `tsc`

## Prerequisites

- ผ่าน Lesson 01
- ติดตั้ง Node.js LTS และ VS Code แล้ว
- เปิด Terminal ใน VS Code และใช้คำสั่ง `cd`, `mkdir` ได้

## 1. ภาพรวม Workflow

```text
เขียนไฟล์ .ts
    ↓
Type Checker ตรวจ Type ตาม tsconfig.json
    ↓
Compiler / Transpiler สร้าง JavaScript
    ↓
JavaScript Runtime (Browser หรือ Node.js) ทำงาน
```

คำศัพท์ที่ต้องแยกให้ออก:

- **Type Checker:** ตรวจว่าโค้ดสอดคล้องกับ Type ที่กำหนดหรือไม่
- **Compiler (`tsc`):** ตรวจ Type และสร้าง JavaScript ตามการตั้งค่า (หรือใช้ `--noEmit` เพื่อไม่สร้าง Output)
- **Transpilation:** แปลง Syntax/TypeScript ให้เป็น JavaScript ที่ Runtime ใช้งานได้
- **Runtime:** สภาพแวดล้อมที่รัน JavaScript เช่น Browser หรือ Node.js

ไฟล์ `.ts` ไม่ใช่ไฟล์ที่ Browser ทั่วไปรันโดยตรง Workflow ปกติจะส่ง JavaScript ให้ Browser

## 2. สร้าง Project ใน VS Code

เปิด Terminal แล้วทำตามทีละคำสั่ง:

```bash
mkdir typescript-workflow
cd typescript-workflow
npm init -y
npm install --save-dev typescript
npx tsc --init
```

ความหมายของคำสั่ง:

| คำสั่ง | หน้าที่ |
|---|---|
| `npm init -y` | สร้าง `package.json` ค่าเริ่มต้น |
| `npm install --save-dev typescript` | ติดตั้ง TypeScript เป็น Development Dependency |
| `npx tsc --init` | สร้าง `tsconfig.json` |

สร้างโฟลเดอร์ `src` และไฟล์ `src/index.ts`:

```ts
const courseName: string = 'TypeScript 101';
const durationWeeks: number = 10;

console.log(`${courseName}: ${durationWeeks} weeks`);
```

## 3. ตั้งค่า Compiler Output

เปิด `tsconfig.json` แล้วกำหนดค่าหลักต่อไปนี้ โดยคงค่าอื่นที่ `tsc --init` สร้างไว้ได้:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "noEmitOnError": true,
    "skipLibCheck": true
  },
  "include": ["src/**/*.ts"]
}
```

สำหรับ Workshop นี้ เราจะใช้ `tsc` เพื่อเรียนรู้การตรวจและ Compile โดยตรง หากใช้ Vite ในโปรเจกต์เว็บจริง รูปแบบ `module` และ `moduleResolution` อาจต่างจากตัวอย่างนี้ ให้ยึดค่าที่เครื่องมือสร้างให้

## 4. ตรวจ Type และ Compile

**ตรวจ Type โดยไม่สร้างไฟล์ Output**

```bash
npx tsc --noEmit
```

**Compile เป็น JavaScript**

```bash
npx tsc
```

เมื่อ Compile สำเร็จ ควรได้ไฟล์ `dist/index.js` จาก `src/index.ts` เนื่องจากเรากำหนด `rootDir` และ `outDir` ไว้

ลองเปลี่ยน `durationWeeks` เป็น String:

```ts
const durationWeeks: number = 'ten';
```

รัน `npx tsc --noEmit` แล้วอ่าน Diagnostic จากนั้นแก้ค่ากลับเป็น Number

## 5. ทำไม Vite ยังต้องมี Type Check

Vite เน้นพัฒนาและ Build เว็บ โดยแปลง TypeScript ให้เป็น JavaScript ได้รวดเร็ว แต่การแปลงไฟล์ไม่เท่ากับการตรวจ Type ทั้งโปรเจกต์

ในโปรเจกต์ Vite ควรมีคำสั่งแยก เช่น:

```json
{
  "scripts": {
    "dev": "vite",
    "type-check": "tsc --noEmit",
    "build": "tsc --noEmit && vite build"
  }
}
```

คำสั่ง `build` ข้างต้นเป็นตัวอย่าง Script สำหรับโปรเจกต์ที่ตั้งค่า TypeScript ให้เหมาะกับ Vite แล้ว ไม่ควรคัดลอก `tsconfig` แบบ NodeNext จาก Workshop ไปใช้โดยไม่ตรวจสอบ

## 6. Common Mistakes

- คิดว่า Vite Dev Server ตรวจ Type ครบถ้วนให้อัตโนมัติ
- เข้าใจว่า `tsc --noEmit` จะสร้างไฟล์ JavaScript
- ไม่ตรวจ `tsconfig.json` และไม่รู้ว่าไฟล์ Output ไปอยู่ที่ใด
- Compile ผ่านแล้วคิดว่า Logic ถูกต้องทั้งหมด
- ใช้การตั้งค่า TypeScript สำหรับ Node.js กับ Vite โดยไม่พิจารณา Module Resolution

## 7. Guided Practice

1. สร้าง Project ตามขั้นตอนในหัวข้อ 2
2. สร้าง `src/index.ts` ตามตัวอย่าง
3. รัน `npx tsc --noEmit` และบันทึกผล
4. เปลี่ยน `durationWeeks` ให้เป็น String แล้วตรวจอีกครั้ง
5. แก้ Type ให้ถูกต้อง
6. รัน `npx tsc` และตรวจว่ามี `dist/index.js`
7. เปิดไฟล์ Output เพื่อสังเกตว่า Type Annotation ถูกนำออก เหลือ JavaScript

**จุดตรวจระหว่างเรียน:** Intern ต้องแสดงให้เห็นได้ว่า `--noEmit` ไม่สร้าง Output และ `tsc` สร้าง JavaScript ตาม `outDir`

## 8. Exercise

1. อธิบายความแตกต่างระหว่าง Type Checker, Compiler และ Runtime
2. คำสั่งใดใช้ตรวจ Type โดยไม่สร้าง Output?
3. `rootDir` และ `outDir` ทำหน้าที่ต่างกันอย่างไร?
4. เพราะเหตุใดโปรเจกต์ Vite จึงควรรัน `tsc --noEmit` แยกจาก Vite Build?

## 9. Challenge

เพิ่มไฟล์ `src/product.ts` ที่มี Function คำนวณยอดรวมสินค้า แล้วตั้งค่าให้ Compile ไปยัง `dist/product.js`

เงื่อนไข:

- เปิดใช้ `strict: true`
- ห้ามใช้ `any`
- ทดลองทำให้เกิด Type Error หนึ่งจุด
- บันทึก Diagnostic ก่อนแก้ไข และผลหลังแก้ไข
- ตรวจว่า Output ไม่มี Type Annotation

## 10. Knowledge Check

1. Browser ใช้ไฟล์ใดในการทำงานตาม Workflow ปกติ?
2. คำสั่งใดตรวจ Type โดยไม่สร้าง Output?
3. การที่ Vite แปลง TypeScript ได้ หมายความว่า Type Error ทุกกรณีจะถูกตรวจพบหรือไม่?
4. ถ้า `rootDir` คือ `src` และ `outDir` คือ `dist` ไฟล์ `src/index.ts` จะถูกสร้างเป็นไฟล์ใด?

**เฉลยสำหรับผู้เรียน:** 1) JavaScript, 2) `npx tsc --noEmit`, 3) ไม่ใช่ ต้องรัน Type Checker แยก, 4) `dist/index.js`

## 11. Summary

- เขียน Source Code เป็น `.ts` แต่ Runtime ทำงานกับ JavaScript
- `tsc --noEmit` ใช้ตรวจ Type โดยไม่สร้าง Output
- `tsc` Compile JavaScript ตาม `tsconfig.json`
- แยก Source (`src`) ออกจาก Build Output (`dist`)
- Vite Transpile ได้ แต่ควรมี Type Check แยกต่างหาก

## เกณฑ์ผ่านบทเรียน

Intern ต้องสร้าง Project ได้ รัน Type Check ได้ทั้งกรณีผ่านและไม่ผ่าน และอธิบายตำแหน่งไฟล์ JavaScript Output ได้ถูกต้อง
