# Error Feedback และ Accessibility

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- แสดงข้อความ Error ของฟอร์มให้สัมพันธ์กับช่องกรอกด้วย `aria-invalid` และ `aria-describedby` ได้
- ใช้ **Live Region (`role="alert"` หรือ `aria-live="polite"`)** เพื่อให้โปรแกรมอ่านหน้าจอ (Screen Reader) แจ้งเตือนเมื่อฟอร์มมีข้อผิดพลาดได้
- จัดการ **Focus Management** ย้ายโฟกัสไปยังช่องแรกที่มีข้อผิดพลาดเมื่อกดส่งฟอร์มไม่ผ่าน
- เชื่อมโยงผลจาก Pure Validation Function เข้ากับการอัปเดต DOM อย่างปลอดภัยใน TypeScript

## 2. Prerequisites

- จบ Lesson 04 (`FormData`) และ Lesson 05 (`Validation Rules และ Error Types`)

## 3. Concept

การแสดงข้อความ Error ด้วยสีแดงเพียงอย่างเดียวไม่เพียงพอสำหรับผู้ใช้ทุกคน (เช่น ผู้ใช้คีย์บอร์ดหรือผู้ใช้ Screen Reader) ฟอร์มที่เข้าถึงได้ (**Accessible Form**) ควรมีองค์ประกอบ 4 อย่าง:

1. **Label ที่ผูกกับ Input**: `<label for="email">` คู่กับ `<input id="email">`
2. **`aria-invalid="true"`**: ระบุบน `<input>` ช่องที่กรอกผิด (และลบออกหรือตั้ง `"false"` เมื่อแก้ถูกแล้ว)
3. **`aria-describedby`**: ชี้จาก `<input>` ไปยัง `id` ของข้อความ error ของช่องนั้น เพื่อให้ Screen Reader อ่านคำแนะนำต่อจากชื่อช่อง
4. **Focus Management + Summary**: เมื่อกด submit แล้วไม่ผ่าน ให้โฟกัสไปยังช่องแรกที่ผิด (`.focus()`) และประกาศสรุปผ่าน Live Region

## 4. Syntax / Code Examples

### โครงสร้าง HTML ที่รองรับ Accessibility

```html
<form id="signup-form" novalidate>
  <div id="form-status" role="alert" aria-live="polite"></div>

  <div>
    <label for="email">อีเมล</label>
    <input id="email" name="email" type="email" aria-describedby="email-error" />
    <p id="email-error" class="error-text"></p>
  </div>

  <button type="submit">สมัครสมาชิก</button>
</form>
```

### TypeScript: อัปเดต Error State และ Focus ช่องแรกที่ผิด

```ts
type FieldName = 'email';

function setFieldFeedback(fieldId: FieldName, message: string | undefined): boolean {
  const input = document.querySelector<HTMLInputElement>(`#${fieldId}`);
  const errorEl = document.querySelector<HTMLElement>(`#${fieldId}-error`);
  if (!input || !errorEl) return false;

  if (message) {
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
    return true;
  }

  input.removeAttribute('aria-invalid');
  errorEl.textContent = '';
  return false;
}

function applyFormErrors(
  errors: Partial<Record<FieldName, string>>,
  fieldOrder: readonly FieldName[],
): void {
  let firstInvalidField: FieldName | null = null;

  for (const field of fieldOrder) {
    const hasError = setFieldFeedback(field, errors[field]);
    if (hasError && firstInvalidField === null) {
      firstInvalidField = field;
    }
  }

  if (firstInvalidField) {
    document.querySelector<HTMLInputElement>(`#${firstInvalidField}`)?.focus();
  }
}
```

### ตัวอย่าง TypeScript Error ที่พบบ่อย

```ts
const statusEl = document.querySelector('#form-status');

// ❌ Error: Property 'focus' does not exist on type 'Element'.
// สาเหตุ: querySelector คืน Element ซึ่งไม่มี .focus() (ต้องเป็น HTMLElement หรือระบุ Generic)
statusEl?.focus();

// ✅ แก้ไขโดยระบุ Generic <HTMLElement> หรือตรวจ instanceof HTMLElement
const inputEl = document.querySelector<HTMLInputElement>('#email');
inputEl?.focus();
```

## 5. Guided Practice

1. สร้างไฟล์ `06-accessible-form.ts` ในโฟลเดอร์ `week-07-dom-forms` และใส่โครงสร้าง HTML ที่มี `<label>`, `aria-describedby` และ `role="alert"`
2. เชื่อม `validateSignup` จาก Lesson 05 เข้ากับ `submit` listener ของฟอร์ม
3. เมื่อส่งฟอร์มว่าง ให้ตรวจสอบใน DevTools Elements ว่า `aria-invalid="true"` ถูกเพิ่มบน `<input>` และเคอร์เซอร์โฟกัสย้ายไปที่ช่องแรกที่ผิดอัตโนมัติ
4. ลองกรอกข้อมูลให้ถูกต้องแล้วส่งใหม่อีกครั้ง ตรวจว่า `aria-invalid` ถูกลบออกและข้อความ error ถูกล้างเป็นค่าว่าง

## 6. Common Mistakes

- ใช้ `placeholder` แทน `<label>` ทำให้ผู้ใช้ไม่รู้ว่าช่องนั้นคืออะไรเมื่อเริ่มพิมพ์
- แสดงกรอบสีแดงเมื่อผิดโดยไม่ใส่ข้อความอธิบายวิธีแก้ไขและไม่ใส่ `aria-invalid`
- ลืมใส่ `novalidate` บน `<form>` เมื่อต้องการคุมข้อความ Error เองทั้งหมด (หรือปล่อยให้ Browser Popup บัง UI ที่ออกแบบไว้)
- ลืมเคลียร์ข้อความ Error เก่าออกเมื่อผู้ใช้แก้ไขช่องนั้นจนถูกต้องแล้ว

## 7. Exercises

1. เพิ่มช่อง `fullName` พร้อม `<label>`, `aria-describedby="fullName-error"` และเชื่อมเข้ากับ `applyFormErrors`
2. อัปเดต `<div id="form-status" role="alert">` ให้แสดงจำนวนข้อผิดพลาดที่พบเมื่อส่งฟอร์มไม่ผ่าน (เช่น `"พบข้อผิดพลาด 2 จุด กรุณาตรวจสอบ"`)

## 8. Challenge

รวมเนื้อหาสัปดาห์ที่ 7 ทั้งหมดเพื่อสร้างหน้า **Project 02 Preview / Accessible Registration Form**:
- อ่านค่าด้วย `FormData`
- ตรวจสอบด้วย Pure Validation Function (`validateSignup`)
- แสดง Error ด้วย `textContent`, `aria-invalid`, `aria-describedby`, `role="alert"` และ Focus Management
- เมื่อผ่านทั้งหมดให้แสดงข้อความยืนยันอย่างปลอดภัย (ไม่ใช้ `innerHTML`) และ `npx tsc --noEmit` ผ่าน 0 errors

## 9. Quiz

1. Attribute ใดใช้เชื่อม `<input>` เข้ากับข้อความ Error ของช่องนั้นเพื่อให้ Screen Reader อ่านต่อเนื่องได้?
   - A. `aria-hidden`
   - B. `aria-describedby`
   - C. `data-error`
   - D. `tabindex="-1"`

2. เมื่อผู้ใช้กดส่งฟอร์มแล้วมีข้อผิดพลาด 2 ช่อง ควรจัดการ Focus อย่างไร?
   - A. ไม่ต้องย้ายโฟกัส ปล่อยไว้ที่ปุ่ม submit
   - B. ย้ายโฟกัสไปยังช่องกรอกแรกที่มีข้อผิดพลาดด้วย `.focus()`
   - C. ปิดการใช้งานปุ่มคีย์บอร์ด `Tab`
   - D. รีเฟรชหน้าเว็บใหม่

3. เหตุใดจึงไม่ควรใช้ `placeholder` แทน `<label>`?
   - A. เพราะ `placeholder` จะหายไปทันทีเมื่อผู้ใช้เริ่มพิมพ์ และไม่ใช่ accessible name ที่สมบูรณ์สำหรับช่องกรอก
   - B. เพราะ `placeholder` ไม่รองรับภาษาไทย
   - C. เพราะ `FormData` ไม่อ่านค่า input ที่มี `placeholder`
   - D. เพราะ CSS จัดสี `placeholder` ไม่ได้

**เฉลย:** 1-B, 2-B, 3-A

## 10. Summary

ฟอร์มที่มีคุณภาพต้องรวม Type Safety เข้ากับ Accessibility: ใช้ `<label>`, `aria-invalid`, `aria-describedby`, Live Region (`role="alert"`) และ Focus Management ไปยังช่องแรกที่ผิด เพื่อให้ทุกคนใช้งานได้อย่างราบรื่นและปลอดภัย
