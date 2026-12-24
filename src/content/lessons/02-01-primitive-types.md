# Primitive Types และ Literal Types

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- ระบุและใช้งาน Primitive Types พื้นฐาน (`string`, `number`, `boolean`, `null`, `undefined`) ใน TypeScript Strict Mode ได้
- ใช้ **Literal Types** และ **Literal Union** จำกัดค่าที่เป็นไปได้ของตัวแปรและพารามิเตอร์แทน `string` กว้างๆ ได้
- อธิบายความแตกต่างระหว่าง `null`/`undefined` ใน `strictNullChecks: true` และป้องกัน Error `Object is possibly 'undefined'` ได้
- อ่านและแก้ไข TypeScript Error ที่เกิดจากการส่งค่าผิด Type หรือนอกเหนือจาก Literal ที่กำหนดได้

## 2. Prerequisites

- จบสัปดาห์ที่ 4 (`JavaScript Review & TypeScript Introduction`): เข้าใจ `tsc --noEmit`, Type Inference และ Type Annotation

## 3. Concept

ข้อมูลพื้นฐานที่สุดใน JavaScript และ TypeScript คือ **Primitive Types** แต่ใน TypeScript เราสามารถเจาะจงลงไปได้อีกขั้นด้วย **Literal Types** เพื่อบอกคอมไพเลอร์ว่าค่าที่รับได้ไม่ได้เป็นแค่ "ข้อความใดๆ" แต่ต้องเป็น "คำที่กำหนดไว้เท่านั้น"

### Primitive Types ที่พบบ่อย

| Type | ตัวอย่างค่า | ข้อควรระวังใน TypeScript Strict Mode |
|---|---|---|
| `string` | `'Bangkok'`, `"TS"` | อย่าใช้ `String` (ตัวพิมพ์ใหญ่) ให้ใช้ `string` เสมอ |
| `number` | `42`, `3.14` | รวมทั้งจำนวนเต็มและทศนิยม (ไม่มี `int`/`float` แยก) |
| `boolean` | `true`, `false` | ใช้เฉพาะค่าความจริง ไม่ใช่ `1`/`0` |
| `null` / `undefined` | `null`, `undefined` | เมื่อเปิด `strict: true` จะไม่สามารถส่ง `null` ให้ตัวแปร `string` ตรงๆ ได้ |

### จาก `string` กว้างๆ สู่ Literal Union

หากเรากำหนด `let role: string = 'admin'` ผู้ใช้อาจพิมพ์ผิดเป็น `'admn'` โดย TypeScript ไม่เตือน แต่ถ้าใช้ **Literal Union**:
```ts
type UserRole = 'admin' | 'editor' | 'viewer';
```
TypeScript จะตรวจทันทีตั้งแต่ตอนพิมพ์ใน VS Code ว่าค่าที่ส่งมาตรงกับ 1 ใน 3 คำนี้หรือไม่

## 4. Syntax / Code Examples

### การใช้งานที่ถูกต้อง (Correct Usage)

```ts
type OrderStatus = 'pending' | 'paid' | 'shipped' | 'cancelled';

const courseName: string = 'TypeScript 101';
const weekCount: number = 12;
const isPublished: boolean = true;

function canEditContent(role: 'admin' | 'editor' | 'viewer'): boolean {
  return role === 'admin' || role === 'editor';
}

function formatDiscount(discount: number | null): string {
  if (discount === null) {
    return 'ไม่มีส่วนลด';
  }
  return `ลด ${discount}%`;
}

const currentStatus: OrderStatus = 'paid';
console.log(courseName, weekCount, isPublished, canEditContent('editor'), formatDiscount(null), currentStatus);
```

### ตัวอย่าง TypeScript Error ที่พบบ่อย

```ts
type OrderStatus = 'pending' | 'paid' | 'shipped';

// ❌ Error: Type '"complete"' is not assignable to type 'OrderStatus'.
// สาเหตุ: พิมพ์ชื่อสถานะผิดจากรายการที่กำหนดไว้ใน Literal Union
const status: OrderStatus = 'complete';

// ❌ Error: Argument of type 'string' is not assignable to parameter of type 'OrderStatus'.
// สาเหตุ: ตัวแปร let ที่ไม่มี type annotation จะถูก infer เป็น string กว้างๆ
let rawStatus = 'paid';
function updateStatus(next: OrderStatus): void {
  console.log(next);
}
updateStatus(rawStatus); // แก้ได้โดยใช้ `const rawStatus = 'paid'` หรือระบุ `let rawStatus: OrderStatus = 'paid'`
```

## 5. Guided Practice

1. สร้างโฟลเดอร์ `week-05-types` ใน VS Code และตั้งค่า `tsconfig.json` โดยเปิด `"strict": true`
2. สร้างไฟล์ `01-primitives.ts` แล้วประกาศ `type UserRole = 'admin' | 'member' | 'guest'` และ `type ProductStatus = 'draft' | 'active' | 'archived'`
3. เขียนฟังก์ชัน `getRoleBadge(role: UserRole): string` และทดลองเรียกใช้ด้วยค่าที่ถูกต้องและค่าที่พิมพ์ผิด
4. รัน `npx tsc --noEmit` เพื่อดูข้อความ Error เมื่อส่งค่าที่ไม่อยู่ใน Union หรือส่ง `null` ให้ `string`
5. ทดลองเปลี่ยน `let role = 'admin'` เป็น `const role = 'admin'` แล้วสังเกต Type ที่ VS Code อนุมานให้เมื่อเอาเมาส์ไปชี้

## 6. Common Mistakes

- ใช้ `string` กว้างๆ กับค่าสถานะ (เช่น `'loading'`, `'success'`, `'error'`) แทนที่จะใช้ Literal Union ทำให้พิมพ์ผิดได้โดยไม่รู้ตัว
- ใช้ `String`, `Number`, `Boolean` (Wrapper Object ตัวพิมพ์ใหญ่) แทน `string`, `number`, `boolean`
- ประกาศตัวแปรด้วย `let` เพื่อเก็บค่า Literal แล้วส่งเข้าฟังก์ชันที่รับ Literal Union จนเกิด Error `string is not assignable to ...`
- ปิด `strictNullChecks` เพื่อหนี Error `null`/`undefined` แทนที่จะเขียน `if (value === null)` ดักไว้

## 7. Exercises

1. สร้าง `type ThemeMode = 'light' | 'dark'` และฟังก์ชัน `getThemeLabel(mode: ThemeMode): string` ที่คืน `'โหมดสว่าง'` หรือ `'โหมดมืด'`
2. สร้างฟังก์ชัน `greetUser(name: string | null): string` ที่คืน `'สวัสดีผู้เยี่ยมชม'` เมื่อ `name` เป็น `null` และคืน `'สวัสดี ' + name` เมื่อมีชื่อ
3. ทดลองส่ง `undefined` ให้ `greetUser` และบันทึกข้อความ Error จาก `tsc --noEmit`

## 8. Challenge

ออกแบบ Type และฟังก์ชันสำหรับระบบจัดการสถานะบทเรียน:
- `type LessonStatus = 'locked' | 'in_progress' | 'completed'`
- ฟังก์ชัน `canStartQuiz(status: LessonStatus, score: number | null): boolean` ที่คืน `true` เฉพาะเมื่อ `status !== 'locked'` และ (`score === null` หรือ `score < 80`)
- ห้ามใช้ `any` และต้องรัน `npx tsc --noEmit` ผ่านโดยไม่มี Error

## 9. Quiz

1. ข้อใดคือการประกาศ Literal Union สำหรับสถานะคำสั่งซื้อที่ถูกต้อง?
   - A. `type Status = string | number;`
   - B. `type Status = 'pending' | 'paid' | 'cancelled';`
   - C. `const Status = ['pending', 'paid'];`
   - D. `type Status = String;`

2. เมื่อเปิด `strict: true` หากส่ง `null` ให้ฟังก์ชันที่รับพารามิเตอร์ `name: string` จะเกิดอะไรขึ้น?
   - A. ทำงานได้ปกติโดยแปลง `null` เป็น `""`
   - B. TypeScript แจ้ง Error เพราะ `null` ไม่ใช่ `string`
   - C. TypeScript แปลง `name` เป็น `any` ให้อัตโนมัติ
   - D. เกิด Error เฉพาะตอนรันใน Browser เท่านั้น

3. เหตุใด `let mode = 'dark'` จึงส่งเข้าฟังก์ชันที่รับ `'light' | 'dark'` ไม่ได้?
   - A. เพราะ `let` ถูกอนุมาน Type เป็น `string` กว้างๆ ไม่ใช่ `'dark'`
   - B. เพราะ TypeScript ไม่รองรับ `let` กับข้อความ
   - C. เพราะ `'dark'` ต้องเขียนเป็นตัวพิมพ์ใหญ่เท่านั้น
   - D. เพราะฟังก์ชันรับได้เฉพาะ `number`

**เฉลย:** 1-B, 2-B, 3-A

## 10. Summary

Primitive Types (`string`, `number`, `boolean`, `null`, `undefined`) เป็นรากฐานของข้อมูลทั้งหมด การใช้ **Literal Union** ช่วยจำกัดค่าสถานะให้ปลอดภัยกว่าการใช้ `string` กว้างๆ และ `strictNullChecks` ช่วยบังคับให้เราจัดการกรณี `null`/`undefined` ก่อนใช้งานจริงเสมอ
