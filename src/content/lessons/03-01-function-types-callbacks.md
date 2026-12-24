# Function Types และ Callback

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- กำหนด Type ของ Function Parameters, Return Types, Optional และ Default Parameters ได้ถูกต้อง
- แยกความแตกต่างระหว่าง Return Type `void` กับ `undefined` และใช้ `void` กับ Callback ได้
- ประกาศและใช้งาน **Function Type / Callback Types** (เช่น `(item: T) => void`) ได้
- อ่านและแก้ไข TypeScript Error เมื่อส่ง Callback ผิด Signature หรือขาด Parameter ได้

## 2. Prerequisites

- จบสัปดาห์ที่ 5 (`Type System Fundamentals`): เข้าใจ Primitive Types, Arrays, Objects, Union และ Type Narrowing

## 3. Concept

ใน TypeScript ฟังก์ชันไม่ได้มีแค่โค้ดที่ทำงานได้ แต่มี **Contract (สัญญา)** ของ Input และ Output ที่ชัดเจน รวมถึงสามารถส่งฟังก์ชันหนึ่งเข้าไปเป็น Argument ของอีกฟังก์ชันหนึ่งได้ (**Callback**)

### ส่วนประกอบของ Function Type

```ts
type Formatter = (value: number, currency?: string) => string;
```
- **Parameter Types**: ระบุ Type ให้ parameter เสมอ (เพื่อไม่ให้เป็น implicit `any`)
- **Optional Parameter (`?`)**: ต้องอยู่หลัง Required Parameters เสมอ เช่น `(amount: number, label?: string)`
- **Default Parameter**: เช่น `(taxRate: number = 0.07)` จะกลายเป็น Optional โดยอัตโนมัติและมี Type เป็น `number`
- **Return Type `void`**: ใช้กับฟังก์ชันที่ **ไม่คืนค่าที่นำไปใช้ต่อ** (เช่น event handler หรือ callback อย่าง `onClick: () => void`)

## 4. Syntax / Code Examples

### การใช้งานที่ถูกต้อง (Correct Usage)

```ts
type PriceFormatter = (amount: number) => string;

interface Product {
  id: number;
  name: string;
  price: number;
}

const formatTHB: PriceFormatter = (amount) => `${amount.toLocaleString('th-TH')} บาท`;

function renderProductList(
  items: readonly Product[],
  formatPrice: PriceFormatter,
  onSelect?: (product: Product) => void,
): string[] {
  return items.map((item) => {
    onSelect?.(item);
    return `${item.name}: ${formatPrice(item.price)}`;
  });
}

const products: Product[] = [{ id: 1, name: 'Keyboard', price: 2490 }];
const lines = renderProductList(products, formatTHB, (selected) => {
  console.log('Selected:', selected.name);
});
console.log(lines);
```

### ตัวอย่าง TypeScript Error ที่พบบ่อย

```ts
// ❌ Error: A required parameter cannot follow an optional parameter.
// สาเหตุ: วาง parameter ที่บังคับ (b) ไว้หลัง parameter ที่ optional (a?)
function brokenAdd(a?: number, b: number): number {
  return (a ?? 0) + b;
}

// ❌ Error: Type '(amount: string) => string' is not assignable to type '(amount: number) => string'.
// สาเหตุ: ส่ง callback ที่รับ parameter ผิด Type
type NumberFormatter = (amount: number) => string;
const wrongFormatter: NumberFormatter = (amount: string) => amount;
```

## 5. Guided Practice

1. สร้างโฟลเดอร์ `week-06-functions` ใน VS Code แล้วสร้างไฟล์ `01-callbacks.ts`
2. ประกาศ `type FilterPredicate<T>` หรือ `type TaskFilter = (task: { title: string; done: boolean }) => boolean`
3. เขียนฟังก์ชัน `filterTasks(tasks, predicate)` ที่รับ Array ของ Task และ Callback `predicate`
4. ทดลองส่ง Callback ที่คืนค่าเป็น `string` แทน `boolean` แล้วรัน `npx tsc --noEmit` เพื่ออ่าน Diagnostic
5. แก้ Callback ให้คืน `boolean` และเพิ่ม Optional Callback `onComplete?: (count: number) => void` แล้วรัน `npx tsc --noEmit` อีกครั้ง

## 6. Common Mistakes

- ลืมระบุ Type ให้ Function Parameter จนเกิด Error `Parameter 'x' implicitly has an 'any' type`
- วาง Optional Parameter (`?`) ไว้หน้า Required Parameter
- ใช้ `Function` (ตัวพิมพ์ใหญ่) เป็น Type ของ Callback ซึ่งกว้างเกินไปและไม่ตรวจ Parameter/Return Type (ควรเขียน `(arg: Type) => ReturnType` แทน)
- เข้าใจผิดว่า Callback ที่รับ `() => void` ห้ามส่งฟังก์ชันที่คืนค่า (ใน TypeScript `() => void` ยอมรับฟังก์ชันที่คืนค่าได้แต่จะไม่นำค่าที่คืนไปใช้)

## 7. Exercises

1. สร้าง `type MathOperation = (a: number, b: number) => number` และฟังก์ชัน `applyOperation(a: number, b: number, op: MathOperation): number`
2. สร้างฟังก์ชัน `formatUserLabel(name: string, role: string = 'Member'): string` โดยใช้ Default Parameter
3. สร้างฟังก์ชัน `forEachItem(items: readonly string[], callback: (item: string, index: number) => void): void`

## 8. Challenge

สร้างฟังก์ชัน `fetchWithRetry` จำลองการทำงานแบบ Synchronous/Callback:
- รับ `taskName: string`, `runner: () => boolean` และ `onResult: (success: boolean, attempt: number) => void`
- ทดลองรัน `runner()` สูงสุด 3 ครั้ง หากคืน `true` ให้หยุดและเรียก `onResult(true, attempt)` ทันที หากครบ 3 ครั้งแล้วยัง `false` ให้เรียก `onResult(false, 3)`
- รัน `npx tsc --noEmit` ต้องผ่าน 0 errors

## 9. Quiz

1. ข้อใดประกาศ Function Type สำหรับ Callback ที่รับ `id: number` และไม่คืนค่าได้ถูกต้อง?
   - A. `type OnSelect = Function;`
   - B. `type OnSelect = (id: number) => void;`
   - C. `type OnSelect = number -> void;`
   - D. `type OnSelect = (id: any) => never;`

2. ข้อใดจะทำให้ TypeScript แจ้ง Error ทันที?
   - A. `function greet(name: string, title?: string): string`
   - B. `function greet(name: string = 'Guest'): string`
   - C. `function greet(title?: string, name: string): string`
   - D. `function greet(name: string): void`

3. เหตุใดจึงไม่ควรใช้ Type `Function` (ตัวพิมพ์ใหญ่) กับ Callback?
   - A. เพราะทำให้โค้ดรันช้าลงใน Browser
   - B. เพราะ `Function` ไม่ตรวจสอบจำนวนและ Type ของ Parameters และ Return Value
   - C. เพราะ `Function` ใช้ไม่ได้กับ Arrow Function
   - D. เพราะ TypeScript ห้ามใช้ `Function` ใน Strict Mode

**เฉลย:** 1-B, 2-C, 3-B

## 10. Summary

การกำหนด Function Types และ Callback Signatures อย่างชัดเจนช่วยให้ฟังก์ชันที่ส่งต่อกันมี Contract ที่ปลอดภัย วาง Optional Parameter ไว้ท้ายสุด ใช้ `void` สำหรับ Callback ที่ไม่ต้องการค่าตอบกลับ และหลีกเลี่ยง `Function` แบบกว้างๆ
