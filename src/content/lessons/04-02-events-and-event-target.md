# Events และ EventTarget

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- กำหนด Type ให้ Event Listener (`MouseEvent`, `KeyboardEvent`, `InputEvent`, `SubmitEvent`) ได้ถูกต้อง
- อธิบายความแตกต่างระหว่าง `event.target` (`EventTarget | null`) และ `event.currentTarget` ได้
- ใช้ **Event Delegation** ร่วมกับ `element.closest(...)` และ `instanceof` เพื่อ Narrow Type ของ Element ที่ถูกคลิกได้อย่างปลอดภัย
- แก้ไข Type Error เมื่อเข้าถึง `.value` หรือ `.dataset` จาก `event.target` ได้

## 2. Prerequisites

- จบ Lesson 01 (`เลือก DOM Elements และ Null Safety`): เข้าใจ `HTMLElement` และ `instanceof`

## 3. Concept

เมื่อผู้ใช้คลิกปุ่ม พิมพ์ข้อความ หรือส่งฟอร์ม Browser จะส่ง **Event Object** เข้ามาใน Listener แต่จุดที่ผู้เรียนมักติดบ่อยที่สุดคือ **`event.target`**:
- `event.target` มี Type เป็น **`EventTarget | null`** เพราะจุดที่คลิกอาจเป็น `<span>` หรือ `SVGElement` ที่ซ้อนอยู่ข้างในปุ่มก็ได้ ไม่ใช่แค่ `HTMLElement`
- ส่วน `event.currentTarget` คือ element ที่เราผูก `addEventListener` ไว้โดยตรง

### ตาราง Event Types ที่ใช้บ่อย

| Event | Event Type | ตัวอย่าง Property เฉพาะ |
|---|---|---|
| `'click'` | `MouseEvent` | `event.button`, `event.clientX`, `event.metaKey` |
| `'keydown'` | `KeyboardEvent` | `event.key`, `event.code`, `event.shiftKey` |
| `'input'` / `'change'` | `Event` | ต้อง Narrow `event.target instanceof HTMLInputElement` เพื่ออ่าน `.value` |
| `'submit'` | `SubmitEvent` | `event.preventDefault()`, `event.submitter` |

## 4. Syntax / Code Examples

### การใช้งานที่ถูกต้อง: Event Listener และ Event Delegation

```ts
const searchInput = document.querySelector<HTMLInputElement>('#search');
const taskList = document.querySelector<HTMLUListElement>('#task-list');

// 1. ตรวจ target เมื่อฟัง event จาก input
searchInput?.addEventListener('input', (event: Event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;
  console.log('คำค้นหา:', target.value.trim());
});

// 2. Event Delegation ด้วย closest() บน list
taskList?.addEventListener('click', (event: MouseEvent) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const deleteButton = target.closest<HTMLButtonElement>('button[data-delete-id]');
  if (!deleteButton) return;

  const id = deleteButton.dataset.deleteId;
  console.log('ต้องการลบรายการ id:', id);
});
```

### ตัวอย่าง TypeScript Error ที่พบบ่อย

```ts
document.addEventListener('input', (event) => {
  // ❌ Error: 'event.target' is possibly 'null'.
  // ❌ Error: Property 'value' does not exist on type 'EventTarget'.
  // สาเหตุ: event.target เป็น EventTarget | null ซึ่งไม่มี .value
  console.log(event.target.value);
});

// ✅ แก้ไขโดย Narrow ด้วย instanceof HTMLInputElement
document.addEventListener('input', (event) => {
  if (event.target instanceof HTMLInputElement) {
    console.log(event.target.value);
  }
});
```

## 5. Guided Practice

1. สร้างไฟล์ `02-events.ts` ในโฟลเดอร์ `week-07-dom-forms`
2. ผูก `addEventListener('keydown', ...)` บน `document` เพื่อตรวจจับปุ่ม `Escape` (`event.key === 'Escape'`)
3. สร้าง `<ul id="menu">` ที่มี `<button data-action="edit"><span>แก้ไข</span></button>` อยู่ข้างใน
4. ผูก `click` listener ที่ `ul` แล้วลองใช้ `event.target` ตรงๆ เทียบกับ `target.closest<HTMLButtonElement>('button[data-action]')` เมื่อคลิกที่ตัวคำว่า "แก้ไข" (`<span>`)
5. รัน `npx tsc --noEmit` เพื่อยืนยันว่าไม่มี Type Error

## 6. Common Mistakes

- พยายามอ่าน `event.target.value` หรือ `event.target.dataset` โดยไม่ Narrow Type ก่อน
- ลืมกรณีที่ผู้ใช้คลิกโดนลูก (`<span>` หรือ `<svg>`) ภายใน `<button>` ทำให้เช็ก `target instanceof HTMLButtonElement` แล้วไม่ติด (ควรใช้ `target.closest('button')` แทน)
- ผูก `click` listener แยกให้ปุ่มทีละตัวในรายการที่มีเป็นร้อยรายการแทนการใช้ Event Delegation บน parent
- ใช้ `any` กับพารามิเตอร์ `(event: any)` เพื่อข้ามการตรวจ Type

## 7. Exercises

1. สร้าง `input` listener ที่นับจำนวนตัวอักษรแบบ real-time แล้วแสดงผลลงใน `<span id="char-count">`
2. สร้าง `keydown` listener ที่ตรวจจับการกด `Enter` ในช่อง input และพิมพ์ค่าปัจจุบันออกทาง console

## 8. Challenge

สร้างระบบแท็บ (`TabList`) ด้วย Event Delegation:
- ผูก `click` listener เพียงตัวเดียวที่ `<div role="tablist">`
- เมื่อคลิก `<button role="tab" data-tab="...">` (แม้คลิกโดน `<span>` ข้างใน) ให้สลับ `aria-selected="true"` และแสดง `<section>` ที่ตรงกัน
- รัน `npx tsc --noEmit` ผ่าน 0 errors

## 9. Quiz

1. `event.target` ใน `addEventListener` มี Type พื้นฐานเป็นอะไร?
   - A. `HTMLElement`
   - B. `HTMLInputElement | null`
   - C. `EventTarget | null`
   - D. `Element`

2. เมื่อผู้ใช้คลิกโดน `<span>` ที่ซ้อนอยู่ภายใน `<button data-id="5">` ควรใช้วิธีใดเพื่อหา `<button>` ตัวนั้น?
   - A. `event.target.parentNode` เสมอ
   - B. `if (event.target instanceof Element) { event.target.closest<HTMLButtonElement>('button[data-id]') }`
   - C. `document.querySelector('button')`
   - D. `(event.target as HTMLButtonElement).dataset.id`

3. ข้อใดคือความแตกต่างระหว่าง `event.target` กับ `event.currentTarget`?
   - A. ทั้งสองตัวชี้ไปที่ element เดียวกันเสมอ
   - B. `target` คือจุดที่เกิด event จริง ส่วน `currentTarget` คือ element ที่ผูก `addEventListener` ไว้
   - C. `currentTarget` ใช้ได้เฉพาะกับ `KeyboardEvent`
   - D. `target` ไม่มีใน `MouseEvent`

**เฉลย:** 1-C, 2-B, 3-B

## 10. Summary

การจัดการ Events ใน TypeScript ต้องเข้าใจว่า `event.target` มี Type เป็น `EventTarget | null` ให้ใช้ `instanceof` และ `closest()` เพื่อ Narrow Type อย่างปลอดภัยก่อนเข้าถึง `.value` หรือ `.dataset`
