# Validation Rules และ Error Types

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- แยก **Validation Logic** ออกจากโค้ด DOM เพื่อให้อ่านง่ายและทดสอบด้วย Unit Test ได้
- ออกแบบ Type สำหรับผลลัพธ์การตรวจสอบด้วย **Discriminated Union (`ValidationResult<T>`)** และ **Field Errors (`Partial<Record<Field, string>>`)** ได้
- สร้างฟังก์ชันตรวจรูปแบบข้อมูลพื้นฐาน (Required, Min Length, Email, Number Range) ใน Strict Mode ได้
- อ่านและแก้ไข Type Error เมื่อจัดการ Object ของ Error ที่ Key อาจเป็น `undefined` ได้

## 2. Prerequisites

- จบ Lesson 04 (`Form Elements และ FormData`) และเข้าใจ Utility Types (`Partial`, `Record`) จากสัปดาห์ที่ 6

## 3. Concept

ข้อผิดพลาดที่พบบ่อยคือการเขียน `if/else` ตรวจสอบฟอร์มปะปนไปกับการสั่ง `element.textContent = ...` ในไฟล์เดียวกัน ทำให้ทดสอบยากและแก้ไขยาก

แนวทางที่ดีกว่าคือการแยก **Pure Validation Function**:
- **Input**: รับข้อมูลดิบจากฟอร์ม (`RawFormInput`)
- **Output**: คืนผลลัพธ์เป็น **Discriminated Union** ที่แยกชัดเจนระหว่าง "ผ่าน (พร้อมข้อมูลที่สะอาดแล้ว)" กับ "ไม่ผ่าน (พร้อมรายการ Error ของแต่ละช่อง)"

```ts
type ValidationResult<T, E extends string> =
  | { ok: true; data: T }
  | { ok: false; errors: Partial<Record<E, string>> };
```

## 4. Syntax / Code Examples

### การใช้งานที่ถูกต้อง: Pure Validation Module

```ts
export interface SignupInput {
  fullName: string;
  email: string;
  ageText: string;
}

export interface ValidatedSignup {
  fullName: string;
  email: string;
  age: number;
}

export type SignupField = keyof SignupInput;
export type SignupErrors = Partial<Record<SignupField, string>>;

export type SignupValidationResult =
  | { ok: true; data: ValidatedSignup }
  | { ok: false; errors: SignupErrors };

export function validateSignup(input: SignupInput): SignupValidationResult {
  const errors: SignupErrors = {};
  const fullName = input.fullName.trim();
  const email = input.email.trim();
  const age = Number(input.ageText);

  if (fullName.length < 2) {
    errors.fullName = 'กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร';
  }
  if (!email.includes('@') || !email.includes('.')) {
    errors.email = 'รูปแบบอีเมลไม่ถูกต้อง';
  }
  if (!Number.isInteger(age) || age < 13 || age > 120) {
    errors.ageText = 'กรุณากรอกอายุเป็นจำนวนเต็มระหว่าง 13–120 ปี';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, data: { fullName, email, age } };
}
```

### ตัวอย่าง TypeScript Error ที่พบบ่อย

```ts
type Field = 'fullName' | 'email';

// ❌ Error: Property 'email' is missing in type '{ fullName: string; }' but required in type 'Record<Field, string>'.
// สาเหตุ: ใช้ Record<Field, string> โดยไม่ครอบด้วย Partial ทำให้ต้องใส่ error ให้ครบทุกช่องตั้งแต่เริ่มต้น
const brokenErrors: Record<Field, string> = {
  fullName: 'กรุณากรอกชื่อ',
};

// ✅ แก้ไขด้วย Partial<Record<Field, string>>
const safeErrors: Partial<Record<Field, string>> = {
  fullName: 'กรุณากรอกชื่อ',
};
console.log(safeErrors);
```

## 5. Guided Practice

1. สร้างไฟล์ `05-validation.ts` ในโฟลเดอร์ `week-07-dom-forms` (แยกจากไฟล์ DOM)
2. เขียน `validateSignup` ตามตัวอย่างด้านบน
3. ทดลองเปลี่ยน `Partial<Record<SignupField, string>>` เป็น `Record<SignupField, string>` แล้วรัน `npx tsc --noEmit` เพื่อดู Error
4. เรียกใช้ `const result = validateSignup(...)` แล้วเช็ก `if (!result.ok)` เพื่อดูว่า TypeScript Narrow ให้เข้าถึง `result.errors` และ `result.data` ได้ถูกต้องอย่างไร
5. ทดสอบเรียก `validateSignup` ด้วยข้อมูลที่ผิดทุกช่อง ข้อมูลที่ผิดบางช่อง และข้อมูลที่ถูกต้อง

## 6. Common Mistakes

- เขียน Validation ผูกกับ `document.querySelector` โดยตรง ทำให้ทดสอบ logic แยกไม่ได้
- ใช้ `Record<Field, string>` แทน `Partial<Record<Field, string>>` ทั้งที่ในความเป็นจริงอาจมี error เพียงบางช่อง
- ตรวจเฉพาะ `Boolean(age)` โดยไม่เช็ก `Number.isNaN(age)` หรือช่วงตัวเลขที่สมเหตุสมผล
- ลืม `trim()` ข้อความก่อนเช็กความยาว ทำให้ผู้ใช้กรอกช่องว่าง `"   "` ผ่านการตรวจไปได้

## 7. Exercises

1. เพิ่มกฎตรวจสอบ `password` (ต้องยาวอย่างน้อย 8 ตัวอักษร) และ `confirmPassword` (ต้องตรงกับ `password`) ลงในฟังก์ชัน `validatePasswordForm`
2. เขียนฟังก์ชัน `hasFieldError<K extends string>(errors: Partial<Record<K, string>>, field: K): boolean`

## 8. Challenge

ออกแบบ Pure Validation Function สำหรับฟอร์มสร้างกิจกรรม (`title`, `startDate`, `maxParticipantsText`) ที่ตรวจสอบ:
- `title` ไม่ว่างและไม่เกิน 80 ตัวอักษร
- `startDate` ต้องเป็นวันที่ที่ถูกต้อง (`!Number.isNaN(Date.parse(startDate))`)
- `maxParticipants` เป็นจำนวนเต็มตั้งแต่ 1 ถึง 500
- คืนค่าเป็น Discriminated Union `{ ok: true; data: ... } | { ok: false; errors: ... }` และรัน `npx tsc --noEmit` ผ่าน 0 errors

## 9. Quiz

1. เหตุใดจึงควรแยก Validation Rules ออกจากโค้ด DOM?
   - A. เพื่อให้เขียนโค้ดยาวขึ้น
   - B. เพื่อให้ง่ายต่อการอ่าน ใช้ซ้ำ และทดสอบด้วย Unit Test โดยไม่ต้องจำลองหน้าเว็บ
   - C. เพราะ TypeScript ห้ามเขียน `if` ในไฟล์ที่มี `document`
   - D. เพื่อให้ Browser ข้ามการตรวจสอบฟอร์ม

2. ถ้าต้องการ Object เก็บข้อความ Error เฉพาะบางช่องของฟอร์ม (ช่องที่ผ่านจะไม่มี Key) ควรใช้ Type ใด?
   - A. `Record<Field, string>`
   - B. `Partial<Record<Field, string>>`
   - C. `string[]`
   - D. `Readonly<Field>`

3. ข้อใดคือประโยชน์ของการคืนค่า `ValidationResult` แบบ `{ ok: true; data: ValidatedData } | { ok: false; errors: FieldErrors }`?
   - A. เมื่อตรวจ `if (result.ok)` TypeScript จะ Narrow ให้รู้ว่ามี `result.data` ที่ผ่านการตรวจแล้วอย่างแน่นอน
   - B. ทำให้ไม่ต้องตรวจ `trim()`
   - C. ใช้แทน `try/catch` ได้ทุกกรณี
   - D. ทำให้ฟอร์มส่งข้อมูลได้โดยไม่ต้องกดปุ่ม

**เฉลย:** 1-B, 2-B, 3-A

## 10. Summary

การออกแบบ Validation Rules เป็น Pure Function ที่คืนค่าแบบ Discriminated Union ร่วมกับ `Partial<Record<Field, string>>` ช่วยแยก Logic ออกจาก UI ได้สะอาด และทำให้ TypeScript ช่วยยืนยันว่าโค้ดส่วนถัดไปจะได้รับเฉพาะข้อมูลที่ผ่านการตรวจสอบแล้วเท่านั้น
