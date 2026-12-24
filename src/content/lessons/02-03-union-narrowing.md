# Union Types และ Type Narrowing

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- สร้าง **Union Types (`A | B`)** สำหรับข้อมูลที่มีได้หลายรูปแบบ
- ใช้ **Type Narrowing** (`typeof`, `in`, `===`, `Array.isArray`) เพื่อแคบขอบเขต Type ให้ปลอดภัยก่อนใช้งาน
- ออกแบบ **Discriminated Union** (Tagged Union) ด้วย property ร่วมอย่าง `type` หรือ `status` ได้
- ใช้ `never` ตรวจสอบ **Exhaustiveness** เพื่อให้มั่นใจว่าจัดการครบทุกกรณีของ Union

## 2. Prerequisites

- จบ Lesson 01 (`Primitive Types`) และ Lesson 02 (`Arrays และ Object Types`)

## 3. Concept

ในโลกจริง ค่าหนึ่งค่าอาจมีได้มากกว่า 1 รูปแบบ เช่น:
- ฟังก์ชันที่รับ `id` เป็นได้ทั้ง `string` หรือ `number`
- สถานะการโหลดข้อมูลจาก API ที่เป็นได้ทั้ง `'loading'`, `'success'` (มี `data`) หรือ `'error'` (มี `message`)

**Union Type (`A | B`)** คือการบอกว่าค่านี้เป็นได้ทั้งแบบ `A` หรือแบบ `B` แต่เมื่อต้องการเรียกใช้ property เฉพาะของ `A` TypeScript จะบังคับให้เรา **Narrow Type** (พิสูจน์ว่าเป็น `A` จริงๆ) เสียก่อน

### เทคนิค Type Narrowing ที่พบบ่อย

| วิธีตรวจสอบ | ใช้เมื่อไร | ตัวอย่าง |
|---|---|---|
| `typeof x === 'string'` | แยก Primitive Types (`string`, `number`, `boolean`) | `typeof id === 'number' ? id.toFixed(0) : id.trim()` |
| `'key' in obj` | เช็กว่า Object มี property นั้นอยู่หรือไม่ | `'message' in result` |
| `Array.isArray(x)` | เช็กว่าค่าเป็น Array หรือไม่ | `Array.isArray(input) ? input.join(', ') : input` |
| **Discriminated Union** | Object หลายแบบที่มี property ชื่อเดียวกัน (เช่น `status` / `kind`) | `switch (state.status)` |

## 4. Syntax / Code Examples

### การใช้งานที่ถูกต้อง: Discriminated Union

```ts
type RequestState =
  | { status: 'loading' }
  | { status: 'success'; data: string[] }
  | { status: 'error'; message: string };

function renderStateMessage(state: RequestState): string {
  switch (state.status) {
    case 'loading':
      return 'กำลังโหลดข้อมูล...';
    case 'success':
      // TypeScript รู้ทันทีว่าใน case นี้มี state.data เป็น string[]
      return `พบข้อมูล ${state.data.length} รายการ`;
    case 'error':
      // TypeScript รู้ทันทีว่าใน case นี้มี state.message เป็น string
      return `เกิดข้อผิดพลาด: ${state.message}`;
    default: {
      // Exhaustive check: ถ้าเพิ่ม status ใหม่แล้วลืมแก้ switch บรรทัดนี้จะแจ้ง Error ทันที
      const _exhaustive: never = state;
      return _exhaustive;
    }
  }
}

console.log(renderStateMessage({ status: 'success', data: ['TS', 'CSS'] }));
```

### ตัวอย่าง TypeScript Error ที่พบบ่อย

```ts
function printId(id: string | number): void {
  // ❌ Error: Property 'toUpperCase' does not exist on type 'string | number'.
  // Property 'toUpperCase' does not exist on type 'number'.
  // สาเหตุ: ยังไม่ได้ Narrow Type ว่า id เป็น string
  console.log(id.toUpperCase());
}

// ✅ แก้ไขโดย Narrow ด้วย typeof ก่อนเรียกใช้
function printIdSafe(id: string | number): void {
  if (typeof id === 'string') {
    console.log(id.toUpperCase());
    return;
  }
  console.log(id.toFixed(0));
}
```

## 5. Guided Practice

1. สร้างไฟล์ `03-union-narrowing.ts` ในโฟลเดอร์ `week-05-types`
2. เขียนฟังก์ชัน `formatPrice(price: number | string): string` แล้วลองเรียก `price.toFixed(2)` โดยยังไม่ตรวจ `typeof` เพื่อดู Error จาก `npx tsc --noEmit`
3. เพิ่ม `if (typeof price === 'number')` เพื่อ Narrow Type แล้วรัน `npx tsc --noEmit` อีกครั้ง
4. สร้าง Discriminated Union `type PaymentMethod` ที่มี `{ type: 'cash'; received: number }` และ `{ type: 'transfer'; referenceCode: string }`
5. เขียน `switch (payment.type)` พร้อม `default` ที่ตรวจด้วย `never` แล้วลองเพิ่ม `{ type: 'card'; last4: string }` เข้าไปใน Union เพื่อดูว่า TypeScript เตือนจุดที่ลืมรองรับอย่างไร

## 6. Common Mistakes

- พยายามเรียก method เฉพาะของ `string` หรือ `number` บนตัวแปร Union โดยไม่ Narrow Type ก่อน
- ใช้ Type Assertion (`as`) เพื่อบังคับให้ TypeScript เงียบแทนที่จะใช้ `typeof` หรือ `if` ตรวจสอบจริง
- ออกแบบ State เป็น Object เดียวที่มี field optional เต็มไปหมด (เช่น `{ isLoading?: boolean; data?: string[]; error?: string }`) แทนที่จะใช้ Discriminated Union ซึ่งแยกกรณีเป็นไปไม่ได้ออกจากกันได้ชัดเจนกว่า
- ลืมใส่ Exhaustive Check (`never`) ใน `switch` ทำให้เวลาเพิ่มเคสใหม่ในอนาคตแล้วลืมอัปเดตฟังก์ชันที่เกี่ยวข้อง

## 7. Exercises

1. เขียนฟังก์ชัน `normalizeTags(input: string | string[]): string[]` ที่ถ้าได้รับ `string` ให้แยกด้วย `.split(',')` และ `.trim()` แต่ถ้าได้รับ `string[]` ให้คืนค่าที่ `.trim()` ทุกตัว
2. สร้าง Discriminated Union `type Shape` (`circle` มี `radius`, `rectangle` มี `width` และ `height`) แล้วเขียนฟังก์ชัน `getArea(shape: Shape): number`

## 8. Challenge

ออกแบบ Discriminated Union `type FormAction` สำหรับจัดการฟอร์ม (เช่น `'change_field'`, `'submit'`, `'reset'`) และเขียนฟังก์ชัน `reduceFormState(state, action)` ที่จัดการครบทุก action พร้อม Exhaustive Check (`never`) โดยต้องรัน `npx tsc --noEmit` ผ่านทั้งหมด

## 9. Quiz

1. หากมีพารามิเตอร์ `value: string | number` แล้วต้องการเรียก `value.toUpperCase()` ต้องทำอย่างไรให้ถูกต้องตามหลัก TypeScript?
   - A. ใช้ `(value as any).toUpperCase()`
   - B. ตรวจสอบด้วย `if (typeof value === 'string')` ก่อนเรียกใช้
   - C. เปลี่ยนเป็น `value: any`
   - D. ใส่ `// @ts-ignore` เหนือบรรทัดนั้น

2. ข้อใดคือจุดเด่นของ **Discriminated Union** (เช่น `{ status: 'success'; data: ... } | { status: 'error'; message: ... }`)?
   - A. ทำให้ไม่ต้องระบุ Type ของ property ใดๆ เลย
   - B. ช่วยให้ `switch` หรือ `if` บน property ร่วม (`status`) แยกแยะข้อมูลแต่ละแบบได้แม่นยำและป้องกันสถานะที่ขัดแย้งกัน
   - C. ใช้แทน Array ได้ทุกกรณี
   - D. ทำงานเร็วกว่า JavaScript ปกติ 10 เท่า

3. ในบล็อก `default` ของ `switch` ที่ทำ Exhaustive Check นิยมกำหนด Type ของตัวแปรที่รับค่าที่เหลือเป็นอะไร?
   - A. `unknown`
   - B. `any`
   - C. `void`
   - D. `never`

**เฉลย:** 1-B, 2-B, 3-D

## 10. Summary

Union Types (`A | B`) ใช้แทนค่าที่มีได้หลายรูปแบบ ร่วมกับ **Type Narrowing** (`typeof`, `in`, `Array.isArray`) เพื่อตรวจสอบก่อนใช้งาน และการออกแบบ **Discriminated Union** พร้อม Exhaustive Check (`never`) ช่วยให้โค้ดจัดการทุกสถานะได้อย่างปลอดภัยและไม่ตกหล่นเมื่อขยายระบบ
