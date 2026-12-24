# Form Elements และ FormData

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- จัดการ `submit` event ของ `<form>` (`HTMLFormElement`) และหยุดการรีเฟรชหน้าด้วย `event.preventDefault()` ได้
- อ่านค่าจากฟอร์มด้วย `new FormData(form)` ได้
- อธิบาย Type **`FormDataEntryValue | null`** (`string | File | null`) และแปลงค่าเป็น `string` อย่างปลอดภัยได้
- อ่านและแก้ไข Type Error เมื่อนำค่าจาก `formData.get(...)` ไปใช้กับฟังก์ชันที่รับ `string` ได้

## 2. Prerequisites

- จบ Lesson 01–03 ของสัปดาห์ที่ 7: เข้าใจ `HTMLFormElement`, `SubmitEvent` และ Null Safety

## 3. Concept

เมื่อผู้ใช้กดส่งฟอร์ม (คลิกปุ่ม `type="submit"` หรือกด `Enter` ในช่องกรอกข้อมูล) Browser จะส่ง `SubmitEvent` ออกมา โดยค่าเริ่มต้นฟอร์มจะรีเฟรชหน้าเว็บและส่งข้อมูลไปที่ URL เราจึงต้องเรียก **`event.preventDefault()`** ก่อนจัดการข้อมูลด้วย TypeScript

### การอ่านค่าด้วย `FormData`

แทนที่จะ `querySelector` หา `<input>` ทีละ 10 ช่อง เราสามารถใช้ `new FormData(form)` เพื่อดึงค่าจากทุก element ที่มี attribute `name` ได้ทันที แต่มีจุดสำคัญใน TypeScript:
- `formData.get('email')` มี Return Type เป็น **`FormDataEntryValue | null`**
- โดย `FormDataEntryValue` คือ **`string | File`** (เพราะ `<input type="file">` ก็ส่งผ่าน `FormData` เช่นกัน!)
- ดังนั้นก่อนจะเรียก `.trim()` เราต้องตรวจว่า `typeof raw === 'string'` เสียก่อน

## 4. Syntax / Code Examples

### การใช้งานที่ถูกต้อง (Correct Usage)

```ts
interface RegisterInput {
  fullName: string;
  email: string;
  agreeTerms: boolean;
}

function getStringField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

const form = document.querySelector<HTMLFormElement>('#register-form');

form?.addEventListener('submit', (event: SubmitEvent) => {
  event.preventDefault();

  const currentForm = event.currentTarget;
  if (!(currentForm instanceof HTMLFormElement)) return;

  const formData = new FormData(currentForm);
  const payload: RegisterInput = {
    fullName: getStringField(formData, 'fullName'),
    email: getStringField(formData, 'email'),
    agreeTerms: formData.get('agreeTerms') === 'on',
  };

  console.log('Form payload:', payload);
});
```

### ตัวอย่าง TypeScript Error ที่พบบ่อย

```ts
function readEmailBroken(formData: FormData): string {
  const email = formData.get('email');

  // ❌ Error: 'email' is possibly 'null'.
  // ❌ Error: Property 'trim' does not exist on type 'FormDataEntryValue'.
  // Property 'trim' does not exist on type 'File'.
  // สาเหตุ: email เป็น string | File | null จึงยังเรียก .trim() ตรงๆ ไม่ได้
  return email.trim();
}

// ✅ แก้ไขโดย Narrow ด้วย typeof === 'string'
function readEmailSafe(formData: FormData): string {
  const email = formData.get('email');
  return typeof email === 'string' ? email.trim() : '';
}
```

## 5. Guided Practice

1. สร้างไฟล์ `04-formdata.ts` และเพิ่ม `<form id="register-form">` ใน `index.html` โดยมี `<input name="fullName">`, `<input name="email" type="email">`, `<input name="agreeTerms" type="checkbox">` และ `<button type="submit">ส่งข้อมูล</button>`
2. เขียน `submit` listener ที่เรียก `event.preventDefault()` แล้วอ่านค่าด้วย `new FormData(currentForm)`
3. ลองเรียก `formData.get('email').trim()` ตรงๆ แล้วรัน `npx tsc --noEmit` เพื่ออ่าน Diagnostic
4. สร้าง helper `getStringField(formData, key)` ตามตัวอย่าง แล้วรัน `npx tsc --noEmit` อีกครั้ง
5. ทดลองติ๊ก/ไม่ติ๊ก checkbox `agreeTerms` แล้วสังเกตค่าที่ได้จาก `formData.get('agreeTerms')` (`'on'` หรือ `null`)

## 6. Common Mistakes

- ลืมใส่ attribute `name="..."` บน `<input>` หรือ `<select>` ทำให้ `formData.get(...)` คืน `null` เสมอ
- ลืมเรียก `event.preventDefault()` ทำให้หน้าเว็บรีโหลดหายไปตอนกดส่งฟอร์ม
- ใช้ `as string` กับ `formData.get(...)` แทนการเช็ก `typeof value === 'string'`
- ผูก `click` event บนปุ่ม submit แทน `submit` event บน `<form>` ทำให้ไม่ทำงานเมื่อผู้ใช้กด `Enter` ในช่องกรอก

## 7. Exercises

1. สร้างฟอร์มติดต่อ (ชื่อ, อีเมล, ข้อความ) แล้วแปลง `FormData` เป็น Object `{ name: string; email: string; message: string }`
2. เพิ่ม `<select name="topic">` ในฟอร์มและอ่านค่าที่ผู้ใช้เลือกด้วย `getStringField`

## 8. Challenge

เขียน helper function `parseFormFields<K extends string>(formData: FormData, keys: readonly K[]): Record<K, string>` ที่รับรายชื่อ field `keys` แล้วคืน Object ที่มี Key ครบตาม `keys` โดยทุกค่าถูก `trim()` และผ่านการตรวจ `typeof value === 'string'` พร้อมรัน `npx tsc --noEmit` ผ่าน 0 errors

## 9. Quiz

1. Return Type ของ `formData.get('username')` ใน TypeScript คืออะไร?
   - A. `string`
   - B. `string | undefined`
   - C. `FormDataEntryValue | null` (`string | File | null`)
   - D. `HTMLInputElement | null`

2. เหตุใดจึงควรผูก event `'submit'` ที่ `<form>` แทนการผูก `'click'` ที่ `<button type="submit">`?
   - A. เพื่อรองรับทั้งการคลิกปุ่มและการกด `Enter` ในช่องกรอกข้อมูล
   - B. เพราะปุ่ม `<button>` ไม่มี click event
   - C. เพราะ `'submit'` ไม่ต้องใช้ `event.preventDefault()`
   - D. เพราะ `FormData` ใช้ได้เฉพาะใน click event

3. ถ้า `<input>` ไม่มี attribute `name` เมื่อเรียก `formData.get(...)` จะได้ค่าอะไร?
   - A. ค่า `.value` ของ input นั้น
   - B. `null`
   - C. `""`
   - D. Error ตอนคอมไพล์

**เฉลย:** 1-C, 2-A, 3-B

## 10. Summary

การจัดการฟอร์มด้วย `submit` event + `event.preventDefault()` + `new FormData(form)` ช่วยให้อ่านข้อมูลทุกช่องที่มี `name` ได้สะอาด และใน TypeScript ต้อง Narrow `FormDataEntryValue | null` ด้วย `typeof value === 'string'` ก่อนนำไปใช้งานเสมอ
