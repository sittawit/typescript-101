# เลือก DOM Elements และ Null Safety

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- เลือก DOM Elements ด้วย `document.querySelector<T>` และ `querySelectorAll<T>` พร้อมระบุ Type เฉพาะของ Element ได้
- อธิบายความแตกต่างระหว่าง `Element`, `HTMLElement`, `HTMLInputElement` และ `HTMLButtonElement` ได้
- จัดการค่า `Element | null` ใน `strictNullChecks: true` อย่างปลอดภัยโดยไม่พึ่ง Non-null Assertion (`!`) พร่ำเพรื่อ
- อ่านและแก้ไข Type Error เมื่อเข้าถึง property เฉพาะของ Element ที่ไม่ได้ระบุ Type หรือไม่ได้ตรวจ `null`

## 2. Prerequisites

- จบสัปดาห์ที่ 6 (`Functions & Advanced Types`): เข้าใจ Generics (`<T>`), Interfaces และ Type Narrowing

## 3. Concept

ใน Browser เมื่อเราใช้ `document.querySelector(...)` TypeScript ไม่สามารถรู้ล่วงหน้าได้ว่า HTML จริงในหน้าเว็บมี element นั้นอยู่หรือไม่ คอมไพเลอร์จึงคืน Type เป็น **`Element | null`** (หรือ `T | null` เมื่อระบุ Generic)

### ตาราง DOM Element Types ที่ใช้บ่อย

| HTML Tag | TypeScript Type | Property เฉพาะที่ต้องใช้ Type นี้ |
|---|---|---|
| `<div>`, `<section>` | `HTMLElement` | `.dataset`, `.style`, `.hidden` |
| `<input>` | `HTMLInputElement` | `.value`, `.checked`, `.disabled` |
| `<button>` | `HTMLButtonElement` | `.disabled`, `.type` |
| `<form>` | `HTMLFormElement` | `.reset()`, `.elements` |
| `<a>` | `HTMLAnchorElement` | `.href`, `.target` |

**หลักสำคัญ**: อย่าใช้ `!` (`document.querySelector('#title')!`) หรือ `as HTMLInputElement` เพื่อปิดคำเตือนโดยไม่ตรวจ `null` ให้ใช้ `if (!element)` หรือ `instanceof` เพื่อพิสูจน์ว่ามีอยู่จริง

## 4. Syntax / Code Examples

### การใช้งานที่ถูกต้อง (Correct Usage)

```ts
const titleEl = document.querySelector<HTMLHeadingElement>('#page-title');
const nameInput = document.querySelector<HTMLInputElement>('#name-input');
const submitBtn = document.querySelector<HTMLButtonElement>('#submit-btn');

if (!titleEl || !nameInput || !submitBtn) {
  throw new Error('Required DOM elements were not found.');
}

// ผ่านการตรวจ null แล้ว จึงเข้าถึง property เฉพาะของแต่ละ Element ได้ปลอดภัย
titleEl.textContent = 'แบบฟอร์มลงทะเบียน';
nameInput.value = 'สมชาย';
submitBtn.disabled = false;
```

### ตัวอย่าง TypeScript Error ที่พบบ่อย

```ts
const input = document.querySelector('#name-input');

// ❌ Error: 'input' is possibly 'null'.
// สาเหตุ: querySelector อาจคืน null ได้เมื่อไม่พบ selector
console.log(input.textContent);

// ❌ Error: Property 'value' does not exist on type 'Element'.
// สาเหตุ: ไม่ได้ระบุ Generic <HTMLInputElement> หรือตรวจด้วย instanceof HTMLInputElement
if (input) {
  console.log(input.value);
}

// ✅ แก้ไขโดยใช้ instanceof (ปลอดภัยทั้งตอน Type Check และ Runtime!)
if (input instanceof HTMLInputElement) {
  console.log(input.value);
}
```

## 5. Guided Practice

1. สร้างโฟลเดอร์ `week-07-dom-forms` ใน VS Code พร้อมไฟล์ `index.html` และ `01-dom-select.ts`
2. ใน `index.html` ใส่ `<h1 id="title">`, `<input id="email" type="email">` และ `<button id="save-btn">`
3. ใน `01-dom-select.ts` ลองเลือก `#email` ด้วย `document.querySelector('#email')` โดยยังไม่ใส่ Generic แล้วสังเกต Error เมื่อเข้าถึง `.value`
4. เพิ่ม `<HTMLInputElement>` และเขียน `if (!emailInput) return;` จากนั้นรัน `npx tsc --noEmit`
5. ทดลองเปลี่ยนเป็น `if (el instanceof HTMLInputElement)` แล้วสังเกตความมั่นใจระดับ Runtime

## 6. Common Mistakes

- ใช้ `document.querySelector('#input')!` (Non-null Assertion) ทุกจุด หากใน HTML พิมพ์ id ผิด เว็บจะพังเป็น `TypeError: Cannot read properties of null` ทันทีตอนรัน
- ใช้ `as HTMLInputElement` กับ element ที่อาจเป็น `<div>` หรือ `null`
- ลืมระบุ Generic `<HTMLButtonElement>` แล้วสงสัยว่าทำไม `.disabled` ไม่ขึ้น Auto-complete
- ใช้ `querySelectorAll` แล้วคิดว่าจะได้ `Array` ปกติ (จริงๆ ได้ `NodeListOf<T>` ซึ่งใช้ `.forEach()` ได้ แต่ถ้าจะใช้ `.map()` ต้องแปลงด้วย `Array.from(...)`)

## 7. Exercises

1. เลือก `<a id="docs-link">` ด้วย Type ที่ถูกต้อง ตรวจ `null` แล้วตั้งค่า `.href` และ `.textContent`
2. เลือก `<li class="task-item">` ทั้งหมดด้วย `querySelectorAll<HTMLLIElement>` และนับจำนวนรายการที่แสดงผล

## 8. Challenge

เขียน helper function `requireElement<T extends Element>(selector: string, ctor: new () => T): T` (ใช้ `instanceof`) ที่ค้นหา element ใน DOM หากไม่พบหรือเป็น element ผิดประเภทให้โยน `Error` พร้อมบอกชื่อ `selector` ชัดเจน และรัน `npx tsc --noEmit` ผ่าน 0 errors

## 9. Quiz

1. `document.querySelector('#username')` มี Return Type เริ่มต้นเป็นอะไรใน Strict Mode?
   - A. `HTMLInputElement`
   - B. `HTMLElement`
   - C. `Element | null`
   - D. `any`

2. หากต้องการเข้าถึง `.value` ของ `<input>` อย่างปลอดภัยที่สุดทั้งระดับ Type และ Runtime ควรใช้วิธีใด?
   - A. `el!.value`
   - B. `if (el instanceof HTMLInputElement) { el.value }`
   - C. `(el as any).value`
   - D. `document.getElementsByTagName('input')[0].value`

3. เหตุใดจึงควรหลีกเลี่ยง Non-null Assertion (`!`) กับผลลัพธ์ของ `querySelector`?
   - A. เพราะทำให้โค้ดคอมไพล์ไม่ผ่าน
   - B. เพราะเป็นการบอกคอมไพเลอร์ว่าไม่เป็น `null` ทั้งที่ตอนรันจริงอาจหา element ไม่เจอและเกิด Runtime Error
   - C. เพราะ `!` ใช้ได้เฉพาะกับตัวเลขเท่านั้น
   - D. เพราะ Browser ไม่รองรับเครื่องหมาย `!`

**เฉลย:** 1-C, 2-B, 3-B

## 10. Summary

การเลือก DOM Elements ใน TypeScript ต้องคำนึงถึง Null Safety เสมอ ใช้ Generic (`querySelector<HTMLInputElement>`) ร่วมกับการตรวจ `null` หรือ `instanceof` แทนการใช้ `!` หรือ `as` เพื่อป้องกัน Error ทั้งตอนพัฒนาและตอนรันจริง
