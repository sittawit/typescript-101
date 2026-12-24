# สร้างและอัปเดต DOM อย่างปลอดภัย

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- สร้าง DOM Elements ด้วย `document.createElement` และกำหนดข้อความด้วย `textContent` ได้
- อธิบายความเสี่ยงด้านความปลอดภัย **XSS (Cross-Site Scripting)** จากการใช้ `innerHTML` กับข้อมูลที่ผู้ใช้กรอกหรือข้อมูลจากภายนอก
- ใช้ `DocumentFragment` หรือ `replaceChildren` เพื่ออัปเดตรายการ DOM หลายชิ้นอย่างสะอาดและมีประสิทธิภาพ
- ตรวจสอบค่า `null` และ Type เมื่อจัดการ DOM Nodes ใน TypeScript Strict Mode

## 2. Prerequisites

- จบ Lesson 01 (`เลือก DOM Elements`) และ Lesson 02 (`Events และ EventTarget`)

## 3. Concept

เมื่อต้องนำข้อมูลจาก JavaScript/TypeScript (เช่น รายการสินค้าหรือข้อความคอมเมนต์) มาแสดงบนหน้าเว็บ เรามี 2 แนวทางหลัก:
1. **`createElement` + `textContent`** (ปลอดภัยเป็นค่าเริ่มต้น): Browser จะมองข้อความเป็น **Text ล้วน** ไม่นำไปตีความเป็นแท็ก HTML หรือ `<script>`
2. **`innerHTML`**: Browser จะ **Parse และรัน HTML** หากนำข้อความที่ผู้ใช้กรอก (เช่น `<img src=x onerror=alert(1)>`) ไปต่อ string เข้า `innerHTML` โดยไม่ sanitize จะเกิดช่องโหว่ **XSS** ทันที

### เปรียบเทียบ `textContent` vs `innerHTML`

| คุณสมบัติ | `textContent` | `innerHTML` |
|---|---|---|
| ความปลอดภัยจาก XSS | **ปลอดภัย** (escape ข้อความอัตโนมัติ) | **เสี่ยง XSS** หากไม่ sanitize หรือ escape |
| การสร้าง HTML Tag | ไม่สร้าง tag (แสดงเป็นข้อความตรงๆ) | สร้าง DOM ตาม HTML string |
| แนะนำให้ใช้เมื่อ | แสดงข้อมูลจากผู้ใช้, ข้อความทั่วไป | เฉพาะกับ HTML ที่ควบคุม/sanitize แล้ว (เช่นผ่าน DOMPurify) |

## 4. Syntax / Code Examples

### การใช้งานที่ถูกต้อง: สร้างการ์ดด้วย `createElement` + `textContent`

```ts
interface Task {
  id: number;
  title: string;
  done: boolean;
}

function createTaskElement(task: Task): HTMLLIElement {
  const li = document.createElement('li');
  li.dataset.taskId = String(task.id);

  const titleSpan = document.createElement('span');
  // ปลอดภัยแม้ task.title จะมีอักขระ <script> หรือ <b>
  titleSpan.textContent = task.title;

  const badge = document.createElement('span');
  badge.textContent = task.done ? 'เสร็จแล้ว' : 'กำลังทำ';

  li.append(titleSpan, ' ', badge);
  return li;
}

function renderTaskList(container: HTMLUListElement, tasks: readonly Task[]): void {
  const fragment = document.createDocumentFragment();
  for (const task of tasks) {
    fragment.appendChild(createTaskElement(task));
  }
  container.replaceChildren(fragment);
}
```

### ตัวอย่างข้อผิดพลาดด้านความปลอดภัยและ TypeScript

```ts
function unsafeRenderComment(box: HTMLElement, userComment: string): void {
  // ⚠️ อันตราย XSS: ถ้า userComment เป็น "<img src=x onerror=alert(1)>" โค้ดจะรันทันที!
  box.innerHTML = `<p>${userComment}</p>`;
}

// ❌ Error: Type 'string | null' is not assignable to type 'string'.
// สาเหตุ: el.textContent มี Type เป็น string | null เมื่ออ่านค่าออกมา
function getUpperText(el: HTMLElement): string {
  return el.textContent.toUpperCase();
}

// ✅ แก้ไขโดยใช้ Nullish Coalescing
function getUpperTextSafe(el: HTMLElement): string {
  return (el.textContent ?? '').toUpperCase();
}
```

## 5. Guided Practice

1. สร้างไฟล์ `03-render-dom.ts` ในโฟลเดอร์ `week-07-dom-forms`
2. เขียนฟังก์ชัน `renderTaskList` ตามตัวอย่างโดยใช้ `document.createElement`, `textContent` และ `replaceChildren`
3. ทดลองส่งข้อมูล `{ id: 99, title: '<script>alert("XSS")</script>', done: false }` เข้าไป แล้วเปิดดูใน Browser ว่าข้อความถูกแสดงเป็นตัวอักษรธรรมดาโดยไม่รัน script
4. ลองอ่าน `el.textContent.trim()` เพื่อสังเกต Error `possibly 'null'` จาก `tsc --noEmit` แล้วแก้ด้วย `?? ''`

## 6. Common Mistakes

- นำข้อมูลที่ผู้ใช้พิมพ์หรือข้อมูลจาก API มาต่อ String ใส่ `innerHTML` โดยไม่ sanitize
- เรียก `container.appendChild(...)` ใน loop โดยไม่เคลียร์ของเก่าออกก่อน ทำให้รายการซ้ำซ้อนเมื่อ re-render (ใช้ `container.replaceChildren(fragment)` จะสะอาดกว่า)
- ลืมว่า `el.textContent` ตอน **อ่านค่า** มี Type เป็น `string | null`
- สร้าง HTML ยาวๆ ด้วย `innerHTML` จนทำให้ Event Listeners ที่ผูกไว้กับ element ลูกเดิมหลุดหายไปหมดทุกครั้งที่อัปเดต

## 7. Exercises

1. เขียนฟังก์ชัน `createBadge(label: string, tone: 'ok' | 'warn'): HTMLSpanElement` โดยใช้ `createElement` และ `textContent`
2. เขียนฟังก์ชัน `renderEmptyState(container: HTMLElement, message: string): void` ที่ล้างเนื้อหาเดิมด้วย `replaceChildren` แล้วใส่ `<p>` ที่มีข้อความ

## 8. Challenge

สร้างฟังก์ชัน `renderProductCards(container: HTMLElement, products: readonly { id: number; name: string; price: number }[]): void` ที่สร้าง `<article>` พร้อมหัวข้อ ราคา และปุ่ม "เลือก" (`data-product-id`) ด้วย `createElement` และ `DocumentFragment` โดยไม่ใช้ `innerHTML` เลย และรัน `npx tsc --noEmit` ผ่าน 0 errors

## 9. Quiz

1. เหตุใด `textContent` จึงปลอดภัยกว่า `innerHTML` เมื่อแสดงข้อความที่ผู้ใช้กรอก?
   - A. เพราะ `textContent` ลบตัวอักษรภาษาไทยออกทั้งหมด
   - B. เพราะ `textContent` แสดงข้อความเป็น Text ล้วน ไม่ตีความเป็น HTML หรือรัน Script
   - C. เพราะ `textContent` เข้ารหัสข้อมูลเป็น Base64 อัตโนมัติ
   - D. เพราะ `innerHTML` ใช้กับ `<div>` ไม่ได้

2. Method ใดช่วยล้างลูกเดิมทั้งหมดใน container แล้วแทนที่ด้วยชุด Node ใหม่ในคำสั่งเดียว?
   - A. `container.push()`
   - B. `container.replaceChildren(fragment)`
   - C. `container.cloneNode()`
   - D. `container.remove()`

3. เมื่ออ่านค่า `element.textContent` ใน TypeScript Strict Mode ค่าที่ได้มี Type เป็นอะไร?
   - A. `string`
   - B. `string | null`
   - C. `HTMLElement`
   - D. `void`

**เฉลย:** 1-B, 2-B, 3-B

## 10. Summary

การสร้างและอัปเดต DOM อย่างปลอดภัยควรเริ่มจาก `document.createElement`, `textContent` และ `DocumentFragment` + `replaceChildren` เพื่อป้องกันช่องโหว่ XSS และรักษาความสะอาดของ DOM พร้อมจัดการค่า `string | null` ให้ครบถ้วน
