# Interface และ Type Alias

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- ใช้ `interface` และ `type` (Type Alias) เพื่อตั้งชื่อให้โครงสร้างข้อมูลได้
- ขยายโครงสร้างข้อมูลด้วย `interface ... extends` และ Intersection Type (`&`) ได้
- อธิบายความแตกต่างระหว่าง `interface` กับ `type` และเลือกใช้ให้เหมาะกับงานได้
- แก้ไข Type Error จากการขยายโครงสร้างที่มีชื่อ property ขัดแย้งกันได้

## 2. Prerequisites

- จบ Lesson 01 (`Function Types และ Callback`) และเข้าใจ Object Types จากสัปดาห์ที่ 5

## 3. Concept

ใน TypeScript ทั้ง `interface` และ `type` ใช้กำหนดรูปร่างของ Object ได้เหมือนกัน แต่แต่ละแบบมีความสามารถเฉพาะตัวที่ต่างกัน:

### ตารางเปรียบเทียบ `interface` vs `type`

| ความสามารถ | `interface` | `type` (Type Alias) |
|---|---|---|
| กำหนดโครงสร้าง Object | ได้ | ได้ |
| Union (`A \| B`), Primitive, Tuple | **ไม่ได้** | **ได้** (จุดเด่นหลักของ `type`) |
| การสืบทอด / ขยาย | `interface Admin extends User` | `type Admin = User & { ... }` (Intersection) |
| Declaration Merging (ประกาศชื่อซ้ำเพื่อรวม) | ได้ (เช่น ขยาย global `Window`) | ไม่ได้ (แจ้ง Duplicate identifier) |

**แนวทางการเลือกใช้ในโปรเจกต์**:
- ใช้ **`interface`** สำหรับโครงสร้าง Object / Domain Models / Component Props ที่อาจขยายต่อด้วย `extends`
- ใช้ **`type`** สำหรับ Union (`'loading' | 'success'`), Function Types และ Type Composition (`&`, Utility Types)

## 4. Syntax / Code Examples

### การใช้งานที่ถูกต้อง (Correct Usage)

```ts
// Domain Model ด้วย interface
interface BaseEntity {
  readonly id: string;
  createdAt: string;
}

interface LessonItem extends BaseEntity {
  title: string;
  durationMinutes: number;
}

// Composition และ Union ด้วย type
type PublishState = 'draft' | 'published';

type PublishedLesson = LessonItem & {
  status: PublishState;
  publishedBy: string;
};

const lesson: PublishedLesson = {
  id: '03-02',
  createdAt: '2026-12-24',
  title: 'Interface และ Type Alias',
  durationMinutes: 40,
  status: 'published',
  publishedBy: 'Instructor',
};

console.log(lesson);
```

### ตัวอย่าง TypeScript Error ที่พบบ่อย

```ts
interface User {
  id: number;
  name: string;
}

// ❌ Error: Interface 'Admin' incorrectly extends interface 'User'.
// Types of property 'id' are incompatible. Type 'string' is not assignable to type 'number'.
// สาเหตุ: ขยาย interface แล้วเปลี่ยน type ของ property ชื่อเดิมให้ขัดแย้งกัน
interface Admin extends User {
  id: string;
  permissions: string[];
}

// ⚠️ ข้อควรระวังกับ Intersection (&) ที่ขัดแย้งกัน:
// id จะกลายเป็น `number & string` ซึ่งก็คือ `never` (สร้างค่าจริงไม่ได้!)
type Conflicted = { id: number } & { id: string };
```

## 5. Guided Practice

1. สร้างไฟล์ `02-interfaces-types.ts` ในโฟลเดอร์ `week-06-functions`
2. สร้าง `interface UserProfile` (`id: number`, `name: string`, `email: string`) และ `interface InstructorProfile extends UserProfile` ที่เพิ่ม `courses: string[]`
3. สร้าง `type AccountStatus = 'active' | 'suspended'` และ `type AccountRecord = UserProfile & { status: AccountStatus }`
4. ทดลองเขียน `interface BadProfile extends UserProfile { id: string }` แล้วรัน `npx tsc --noEmit` เพื่อดู Error ที่เกิดขึ้น
5. แก้ไขให้ถูกต้องและทดสอบสร้างตัวแปรจาก `InstructorProfile` และ `AccountRecord`

## 6. Common Mistakes

- สลับใช้ `interface` กับ `type` แบบสุ่มในไฟล์เดียวกันโดยไม่มีแนวทางที่สม่ำเสมอ
- พยายามใช้ `interface` กับ Union Type (เช่น `interface Status = 'a' | 'b'` ซึ่งผิด syntax ต้องใช้ `type`)
- ใช้ Intersection (`&`) รวมสอง Type ที่มี property ชื่อเดียวกันแต่ Type ต่างกัน จน property นั้นกลายเป็น `never`
- คัดลอก properties เดิมซ้ำๆ แทนที่จะใช้ `extends` หรือ `&`

## 7. Exercises

1. สร้าง `interface BaseResponse` (`ok: boolean`, `timestamp: number`) และขยายเป็น `interface UserResponse extends BaseResponse` ที่มี `userName: string`
2. สร้าง `type ApiMethod = 'GET' | 'POST' | 'DELETE'` และ `type RequestConfig = { url: string; method: ApiMethod }`
3. สร้างฟังก์ชัน `createRequest(config: RequestConfig): string` ที่คืนข้อความสรุป Method และ URL

## 8. Challenge

ออกแบบโครงสร้างข้อมูลสำหรับระบบโพสต์บทความ:
- `interface Timestamps` (`createdAt: string`, `updatedAt?: string`)
- `interface Author` (`id: number`, `displayName: string`)
- `interface Article extends Timestamps` (`slug: string`, `title: string`, `author: Author`)
- `type ArticleSummary = Pick<Article, 'slug' | 'title'> & { status: 'draft' | 'live' }` (หรือระบุ field เองหากยังไม่ใช้ `Pick`)
- เขียนฟังก์ชันรับ `Article` แล้วแปลงเป็น `ArticleSummary` โดย `npx tsc --noEmit` ผ่าน 0 errors

## 9. Quiz

1. กรณีใดที่ **ต้องใช้ `type`** และไม่สามารถใช้ `interface` แทนได้?
   - A. การกำหนดโครงสร้าง Object ของ User
   - B. การประกาศ Union Type เช่น `'idle' | 'loading' | 'done'`
   - C. การระบุ property แบบ `readonly`
   - D. การระบุ Optional Property (`?`)

2. หาก `interface A` มี `id: number` และ `interface B extends A` พยายามกำหนด `id: string` จะเกิดอะไรขึ้น?
   - A. `id` ใน `B` จะกลายเป็น `number | string`
   - B. TypeScript แจ้ง Error เพราะ `id` ขัดแย้งกับ `interface A`
   - C. `B` จะลบ `id` ของ `A` ทิ้งโดยอัตโนมัติ
   - D. คอมไพล์ผ่านโดยไม่มีคำเตือน

3. การรวม Type ด้วย `{ a: string } & { b: number }` เรียกว่าอะไร?
   - A. Union Type
   - B. Literal Type
   - C. Intersection Type
   - D. Tuple Type

**เฉลย:** 1-B, 2-B, 3-C

## 10. Summary

ทั้ง `interface` และ `type` ใช้สร้าง Type ของ Object ได้ โดย `interface` เด่นเรื่องการสืบทอดด้วย `extends` สำหรับ Domain Models ส่วน `type` ยืดหยุ่นกว่าสำหรับ Union, Function Types และ Intersection (`&`) การเลือกใช้อย่างสม่ำเสมอช่วยให้โค้ดอ่านและขยายต่อได้ง่าย
