# Arrays และ Object Types

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- กำหนด Type ให้ Array ทั้งแบบ `T[]` และ `readonly T[]` ได้ถูกต้อง
- กำหนดโครงสร้าง Object Type ด้วย Inline Type หรือ `interface` พร้อมแยก **Required** และ **Optional Properties (`?`)** ได้
- อธิบายความหมายของ `readonly` properties และป้องกันการแก้ไขข้อมูลโดยไม่ตั้งใจได้
- ตรวจสอบและแก้ไข Type Error เมื่อเข้าถึง Optional Property ที่อาจเป็น `undefined` ได้

## 2. Prerequisites

- จบ Lesson 01 (`Primitive Types และ Literal Types`): เข้าใจ `string`, `number`, `boolean`, `null` และ `undefined`

## 3. Concept

ในเว็บแอปพลิเคชันจริง ข้อมูลส่วนใหญ่ไม่ได้มาเป็นค่าเดี่ยวๆ แต่มาเป็น **Object** (เช่น ข้อมูลสินค้า 1 ชิ้น) และ **Array ของ Object** (เช่น รายการสินค้าทั้งหมดในตะกร้า)

### วิธีเขียน Array Types

- `string[]` หรือ `Array<string>`: Array ของข้อความ (แบบ `T[]` อ่านกระชับและนิยมใช้ทั่วไป)
- `readonly string[]`: Array ที่อ่านได้อย่างเดียว ห้าม `.push()`, `.pop()` หรือแก้สมาชิกภายใน

### Object Types และ Optional Properties (`?`)

ใน Object เราสามารถระบุว่า property ใด **ต้องมีเสมอ** และ property ใด **จะมีหรือไม่มีก็ได้ (Optional)** ด้วยเครื่องหมาย `?`:
```ts
interface Product {
  readonly id: number;
  name: string;
  price: number;
  description?: string; // มีค่าเป็น string | undefined
}
```
เมื่อเข้าถึง `product.description` ใน Strict Mode TypeScript จะถือว่าค่านี้อาจเป็น `undefined` จึงต้องตรวจสอบก่อนเรียกใช้ method ของ `string` (เช่น `.toUpperCase()`)

## 4. Syntax / Code Examples

### การใช้งานที่ถูกต้อง (Correct Usage)

```ts
interface Product {
  readonly id: number;
  name: string;
  price: number;
  description?: string;
}

const products: readonly Product[] = [
  { id: 1, name: 'Mechanical Keyboard', price: 2490, description: 'Thai/EN Keycaps' },
  { id: 2, name: 'USB-C Cable', price: 290 },
];

function formatProductLabel(product: Product): string {
  const detail = product.description ? ` — ${product.description}` : '';
  return `${product.name} (${product.price} บาท)${detail}`;
}

function getProductNames(items: readonly Product[]): string[] {
  return items.map((item) => item.name);
}

console.log(products.map(formatProductLabel));
console.log(getProductNames(products));
```

### ตัวอย่าง TypeScript Error ที่พบบ่อย

```ts
interface Product {
  readonly id: number;
  name: string;
  price: number;
  description?: string;
}

const item: Product = { id: 1, name: 'Mouse', price: 790 };

// ❌ Error: Cannot assign to 'id' because it is a read-only property.
// สาเหตุ: พยายามแก้ค่า property ที่ประกาศเป็น readonly
item.id = 2;

// ❌ Error: 'item.description' is possibly 'undefined'.
// สาเหตุ: description เป็น Optional Property จึงอาจไม่มีค่า
console.log(item.description.toUpperCase());

// ✅ แก้ไขด้วย Optional Chaining และ Nullish Coalescing
console.log(item.description?.toUpperCase() ?? 'ไม่มีคำอธิบาย');
```

## 5. Guided Practice

1. สร้างไฟล์ `02-arrays-objects.ts` ในโฟลเดอร์ `week-05-types`
2. ประกาศ `interface Student` ที่มี `readonly id: number`, `name: string`, `skills: string[]` และ `bio?: string`
3. สร้าง `const students: Student[]` อย่างน้อย 2 คน (คนหนึ่งมี `bio` อีกคนไม่มี `bio`)
4. เขียนฟังก์ชัน `formatStudentBio(student: Student): string` และลองเรียก `student.bio.trim()` ตรงๆ เพื่อดู Error จาก `npx tsc --noEmit`
5. แก้ไขให้ปลอดภัยด้วย `student.bio?.trim() ?? 'ยังไม่มีข้อมูล'` แล้วรัน `npx tsc --noEmit` อีกครั้ง

## 6. Common Mistakes

- เขียน `[]` เปล่าๆ เช่น `const items = []` โดยไม่ระบุ Type ทำให้ในบางกรณี TypeScript อนุมานเป็น `never[]` หรือ `any[]`
- ลืมตรวจสอบ `undefined` ก่อนใช้งาน Optional Property (`?`)
- ใช้ `any[]` เพื่อเก็บข้อมูลหลายแบบแทนที่จะสร้าง `interface` ที่ชัดเจน
- แก้ไข Array หรือ Object ที่ควรเป็น `readonly` โดยตรง จนเกิดผลข้างเคียง (Side Effects) ในส่วนอื่นของโปรแกรม

## 7. Exercises

1. สร้าง `interface CourseLesson` ที่มี `slug: string`, `title: string`, `minutes: number` และ `isFree?: boolean`
2. สร้างฟังก์ชัน `calculateTotalMinutes(lessons: readonly CourseLesson[]): number` เพื่อรวมเวลาเรียนทั้งหมด
3. สร้างฟังก์ชัน `getFreeLessons(lessons: readonly CourseLesson[]): CourseLesson[]` ที่กรองเฉพาะบทเรียนที่ `isFree === true`

## 8. Challenge

สร้างระบบจัดการรายการสินค้าขนาดเล็ก:
- `interface CartItem` (`readonly productId: number`, `title: string`, `price: number`, `quantity: number`, `note?: string`)
- ฟังก์ชัน `addCartItem(cart: readonly CartItem[], newItem: CartItem): CartItem[]` ที่คืน Array ใหม่โดยไม่แก้ `cart` เดิม (ถ้ามี `productId` ซ้ำให้บวก `quantity` เพิ่ม)
- ฟังก์ชัน `summarizeCart(cart: readonly CartItem[]): { totalItems: number; totalPrice: number }`
- รัน `npx tsc --noEmit` ต้องผ่าน 0 errors

## 9. Quiz

1. การประกาศ `description?: string` ใน `interface` หมายความว่าอย่างไร?
   - A. `description` ต้องมีค่าเป็น `string` เสมอ ห้ามเว้นว่าง
   - B. `description` เป็น Optional Property ที่อาจมีค่าเป็น `string` หรือ `undefined`
   - C. `description` เป็น `readonly` แก้ไขไม่ได้
   - D. `description` สามารถใส่ค่าเป็น `number` ได้ด้วย

2. ถ้าต้องการป้องกันไม่ให้ฟังก์ชันเรียก `.push()` แก้ไข Array ที่ส่งเข้าไป ควรประกาศ Type ของ parameter อย่างไร?
   - A. `items: string[]`
   - B. `items: const string[]`
   - C. `items: readonly string[]`
   - D. `items: any[]`

3. เมื่อเข้าถึง `user.nickname` (ที่เป็น `nickname?: string`) อย่างปลอดภัยโดยไม่ให้เกิด Error ควรใช้วิธีใด?
   - A. `user.nickname.toLowerCase()`
   - B. `user.nickname?.toLowerCase() ?? 'Guest'`
   - C. `(user.nickname as any).toLowerCase()`
   - D. ลบ `?` ออกจาก `interface`

**เฉลย:** 1-B, 2-C, 3-B

## 10. Summary

Array และ Object Types ช่วยให้โครงสร้างข้อมูลซับซ้อนมีรูปร่างที่ชัดเจน ใช้ `T[]` หรือ `readonly T[]` เพื่อคุมการแก้ไขข้อมูล ใช้ `?` กับข้อมูลที่ไม่บังคับ และตรวจ `undefined` ก่อนใช้งานเสมอ
