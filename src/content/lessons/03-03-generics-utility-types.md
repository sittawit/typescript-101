# Generics และ Utility Types

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- เขียน **Generic Functions (`<T>`)** และ **Generic Interfaces** เพื่อใช้ซ้ำกับข้อมูลหลาย Type โดยไม่เสีย Type Safety ได้
- ใช้ **Generic Constraints (`<T extends ...>`)** เพื่อจำกัดว่า Type `T` ต้องมี property ที่ต้องการ
- ใช้ Built-in Utility Types (`Partial<T>`, `Pick<T, K>`, `Omit<T, K>`, `Record<K, V>`) จัดการโครงสร้างข้อมูลจริงได้
- แยกแยะว่าเมื่อไรควรใช้ Generic `<T>` แทน `any`

## 2. Prerequisites

- จบ Lesson 01 (`Function Types`) และ Lesson 02 (`Interface และ Type Alias`)

## 3. Concept

สมมติเราต้องการฟังก์ชัน `getFirstItem` ที่คืนสมาชิกตัวแรกของ Array:
- ถ้าใช้ `any[]` → TypeScript จะลืม Type เดิมของสมาชิกไปเลย (`any`)
- ถ้าใช้ **Generic `<T>`** → TypeScript จะจำ Type ที่ส่งเข้ามาจริงได้ (ส่ง `number[]` ก็คืน `number | undefined`, ส่ง `User[]` ก็คืน `User | undefined`)

### Built-in Utility Types ที่ใช้บ่อย

| Utility Type | หน้าที่ | ตัวอย่างการใช้งานจริง |
|---|---|---|
| `Partial<T>` | ทำให้ทุก property ของ `T` เป็น Optional (`?`) | ฟังก์ชัน `updateUser(id, patch: Partial<User>)` |
| `Pick<T, K>` | เลือกเฉพาะบาง property `K` จาก `T` | สร้าง Card Summary ที่ใช้แค่ `id` และ `title` |
| `Omit<T, K>` | ตัด property `K` ออกจาก `T` | ฟอร์มสร้างข้อมูลใหม่ที่ยังไม่มี `id` (`Omit<User, 'id'>`) |
| `Record<K, V>` | สร้าง Object Type ที่ Key เป็น `K` และ Value เป็น `V` | Map สถานะ: `Record<OrderStatus, string>` |

## 4. Syntax / Code Examples

### การใช้งานที่ถูกต้อง (Correct Usage)

```ts
// 1. Generic Function พร้อม Constraint
function findById<T extends { id: number }>(items: readonly T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}

interface Task {
  id: number;
  title: string;
  completed: boolean;
  secretNote: string;
}

// 2. Utility Types: Omit, Pick, Partial, Record
type CreateTaskInput = Omit<Task, 'id'>;
type TaskPreview = Pick<Task, 'id' | 'title' | 'completed'>;
type TaskPatch = Partial<CreateTaskInput>;

const statusLabels: Record<'todo' | 'done', string> = {
  todo: 'ยังไม่เสร็จ',
  done: 'เสร็จแล้ว',
};

const tasks: Task[] = [
  { id: 1, title: 'เรียน Generics', completed: false, secretNote: 'สำคัญ' },
];

const found = findById(tasks, 1); // Type ของ found คือ Task | undefined
const patch: TaskPatch = { completed: true };
const preview: TaskPreview = { id: 1, title: 'เรียน Generics', completed: true };

console.log(found?.title, patch, preview, statusLabels.todo);
```

### ตัวอย่าง TypeScript Error ที่พบบ่อย

```ts
// ❌ Error: Property 'id' does not exist on type 'T'.
// สาเหตุ: ไม่ได้ใส่ Constraint `<T extends { id: number }>` ทำให้ TS ไม่มั่นใจว่า T มี .id
function brokenFindById<T>(items: readonly T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}

// ❌ Error: Property 'done' is missing in type '{ todo: string; }' but required in type 'Record<"todo" | "done", string>'.
// สาเหตุ: Record บังคับให้มี Key ครบทุกตัวใน Union
const incompleteLabels: Record<'todo' | 'done', string> = {
  todo: 'ยังไม่เสร็จ',
};
```

## 5. Guided Practice

1. สร้างไฟล์ `03-generics-utility.ts` ในโฟลเดอร์ `week-06-functions`
2. เขียน Generic Function `wrapInArray<T>(value: T): T[]` และทดสอบส่งทั้ง `string` และ `number`
3. เขียน `findById<T extends { id: number }>` และลองเอา `extends { id: number }` ออกเพื่อดู Error จาก `npx tsc --noEmit`
4. สร้าง `interface User` (`id`, `name`, `email`, `role`) แล้วสร้าง `type NewUserInput = Omit<User, 'id'>` และ `type UserPatch = Partial<NewUserInput>`
5. สร้าง `Record<'admin' | 'member', string>` เพื่อเก็บป้ายชื่อภาษาไทยของแต่ละ role

## 6. Common Mistakes

- ใช้ `any` แทน Generic `<T>` จนสูญเสีย Auto-complete และการตรวจ Type ของค่าที่คืนกลับ
- สร้าง Generic `<T>` ขึ้นมาแต่ลืมใส่ Constraint (`extends`) เมื่อต้องเข้าถึง property เฉพาะอย่าง `.length` หรือ `.id`
- แก้ข้อมูลด้วย `Partial<T>` แล้วลืมว่าทุก field ในนั้นเป็น `undefined` ได้
- ใช้ `Record<string, unknown>` กว้างเกินไปทั้งที่รู้ชุด Key ที่แน่นอน (ควรใช้ `Record<KnownUnion, Value>`)

## 7. Exercises

1. เขียน Generic Function `getFirstOrNull<T>(items: readonly T[]): T | null`
2. จาก `interface Product { id: number; name: string; price: number; stock: number }` ให้สร้าง `type ProductCard = Pick<Product, 'id' | 'name' | 'price'>` และ `type ProductUpdate = Partial<Omit<Product, 'id'>>`
3. สร้าง `Record<'low' | 'medium' | 'high', string>` สำหรับระดับความสำคัญของงาน

## 8. Challenge

สร้าง Generic Interface `ApiResponse<T>` (`{ ok: true; data: T } | { ok: false; error: string }`) และฟังก์ชัน `unwrapResponse<T>(res: ApiResponse<T>, fallback: T): T` ที่คืน `res.data` เมื่อ `res.ok === true` และคืน `fallback` เมื่อ `res.ok === false` โดยรัน `npx tsc --noEmit` ผ่าน 0 errors

## 9. Quiz

1. ข้อใดคือประโยชน์หลักของ Generic `<T>` เมื่อเทียบกับ `any`?
   - A. Generic รันโค้ดเร็วกว่าใน Browser
   - B. Generic รักษาความสัมพันธ์ของ Type ระหว่าง Input กับ Output ให้คง Type Safety อยู่เสมอ
   - C. Generic ช่วยข้ามการตรวจ `strictNullChecks`
   - D. Generic ใช้ได้เฉพาะกับ `number` เท่านั้น

2. หากต้องการสร้าง Type สำหรับอัปเดตข้อมูล User โดยให้ทุก field ของ `User` เป็น Optional ยกเว้น `id` ที่ห้ามส่งมาแก้ ควรใช้ Utility Type คู่ใด?
   - A. `Pick<User, 'id'>`
   - B. `Partial<Omit<User, 'id'>>`
   - C. `Record<User, string>`
   - D. `Readonly<User>`

3. `Record<'pending' | 'paid', number>` หมายถึง Object แบบใด?
   - A. Array ที่มีสมาชิก 2 ตัว
   - B. Object ที่มี Key ครบทั้ง `'pending'` และ `'paid'` โดยแต่ละ Key มีค่าเป็น `number`
   - C. Union ระหว่าง `'pending'` กับ `number`
   - D. Object ที่รับเฉพาะ Key `'pending'` เท่านั้น

**เฉลย:** 1-B, 2-B, 3-B

## 10. Summary

**Generics (`<T>`)** ช่วยให้เขียนฟังก์ชันและโครงสร้างที่นำกลับมาใช้ซ้ำได้โดยยังคง Type Safety ครบถ้วน และ **Utility Types** (`Partial`, `Pick`, `Omit`, `Record`) ช่วยแปลงโครงสร้างข้อมูลที่มีอยู่แล้วได้อย่างกระชับโดยไม่ต้องเขียน Type ซ้ำซ้อน
