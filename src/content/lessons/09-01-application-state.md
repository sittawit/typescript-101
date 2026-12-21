# Lesson 09.1: Application State และ State Transitions

**เวลาเรียนในห้อง:** 40 นาที  
**Module:** 09 — Architecture & Testing

## Learning Objectives

เมื่อจบบทเรียน Intern จะสามารถ:

1. อธิบายแนวคิด Single Source of Truth, Immutable Updates และ Reducer ด้วยภาษาของตนเองได้
2. อ่านและเขียน TypeScript ที่ใช้แนวคิดนี้ได้
3. ตรวจ Type Error และอธิบายสาเหตุได้
4. นำแนวคิดไปใช้กับ Feature ของเว็บแอปพลิเคชันได้

## Prerequisites

- ผ่าน Module 01: JavaScript to TypeScript
- ใช้ VS Code, Terminal และ TypeScript Compiler ได้
- เปิด Project ฝึกของตนเองและรัน `npx tsc --noEmit` ได้

## 1. Concept

Single Source of Truth, Immutable Updates และ Reducer

หัวใจสำคัญคือ TypeScript ช่วยอธิบาย Contract ของข้อมูลและตรวจความสอดคล้องระหว่างการพัฒนา แต่ Type Annotation จะไม่ตรวจค่าจริงจาก Network, Storage หรือผู้ใช้โดยอัตโนมัติ หากเป็นข้อมูลภายนอกให้เริ่มจาก `unknown` และตรวจสอบก่อนใช้งาน

## 2. Syntax และตัวอย่าง

ตัวอย่างต่อไปนี้แสดงรูปแบบพื้นฐานของหัวข้อ:

```ts
type Action = { type: "add"; title: string } | { type: "remove"; id: string };
function reducer(state: Task[], action: Action): Task[] { switch (action.type) { case "add": return [...state, { id: crypto.randomUUID(), title: action.title, completed: false }]; case "remove": return state.filter((task) => task.id !== action.id); } }
```

**สิ่งที่ควรสังเกต**

- Type ของข้อมูลต้องสอดคล้องกับการใช้งานจริง
- Function ควรระบุ Contract ของ Input และ Output ให้ชัดเจน
- หลีกเลี่ยง `any` และ Type Assertion ที่ใช้เพื่อข้ามการตรวจ
- เมื่อข้อมูลมีหลายรูปแบบ ให้ตรวจและ Narrow Type ก่อนเข้าถึง Property

## 3. Guided Practice

ทำตามลำดับใน VS Code:

1. สร้างไฟล์ TypeScript สำหรับหัวข้อนี้ในโฟลเดอร์ Module ของตนเอง
2. พิมพ์ตัวอย่างและรัน `npx tsc --noEmit`
3. ทดลองเปลี่ยน Type หรือส่งค่าที่ไม่ตรง Contract เพื่อสร้าง Diagnostic
4. อ่านตำแหน่งและข้อความ Error แล้วแก้ที่สาเหตุ
5. อธิบายให้เพื่อนร่วมทีมฟังว่า Type ที่กำหนดช่วยป้องกันความผิดพลาดอย่างไร

## 4. Common Mistakes

- ใช้ `any` เพื่อปิด Type Error แทนการออกแบบ Type ให้ถูกต้อง
- ใช้ `as` โดยไม่ตรวจข้อมูลจริง โดยเฉพาะข้อมูลจาก API หรือ LocalStorage
- ใช้ Non-null Assertion (`!`) โดยไม่พิจารณาว่าค่านั้นอาจไม่มี
- เขียน Type ซ้ำหลายจุดแทนการสร้าง Domain Type ที่มีความหมาย
- ทดสอบเฉพาะกรณีปกติและไม่ตรวจ Empty, Invalid หรือ Boundary Cases

## 5. Exercise

เพิ่ม Toggle และ Rename Actions พร้อมตรวจว่าไม่ Mutate State เดิม

**ข้อกำหนด:**

- ใช้ TypeScript Strict Mode
- ไม่ใช้ `any`, `@ts-ignore` หรือปิด `strict`
- ระบุ Type ของ Function Parameters และ Return Values ตามความเหมาะสม
- ทดสอบกรณีปกติอย่างน้อย 2 กรณี และกรณีผิดรูปแบบหรือขอบเขตอย่างน้อย 1 กรณี
- รัน `npx tsc --noEmit` ก่อนส่งงาน

## 6. Challenge

ขยาย Exercise ให้เป็น Feature เล็ก ๆ ที่นำไปใช้ในเว็บแอปได้จริง โดยแยก Domain Logic ออกจาก UI และเพิ่มกรณีทดสอบที่ผู้ใช้จริงอาจพบอย่างน้อย 2 กรณี

เขียน README สั้น ๆ ระบุวิธีรัน ตัวอย่าง Input/Output และข้อจำกัดของงาน

## 7. Knowledge Check

1. แนวคิดหลักของบทเรียนนี้ช่วยแก้ปัญหาอะไร?
2. TypeScript ตรวจข้อมูลจริงจาก API หรือ LocalStorage ตอน Runtime ให้โดยอัตโนมัติหรือไม่?
3. เมื่อ TypeScript แจ้ง Diagnostic ควรตรวจอะไรเป็นอันดับแรก?
4. เหตุใดจึงไม่ควรใช้ `any` หรือ `@ts-ignore` เพื่อให้ Type Check ผ่าน?
5. ยกตัวอย่างกรณี Edge Case ที่ควรเพิ่มในการทดสอบ Feature นี้

**แนวคำตอบสำหรับผู้เรียน:** อธิบาย Contract ของข้อมูลให้ชัด, ไม่ถือว่า Static Type เป็น Runtime Validation, อ่านตำแหน่งและ Type ที่คาดหวังจาก Diagnostic, แก้สาเหตุแทนการปิด Checker และทดสอบทั้งกรณีปกติ/ผิดรูปแบบ/ขอบเขต

## 8. Summary

- ใช้ TypeScript Types เพื่อทำให้ Contract ของข้อมูลชัดเจน
- เขียนโค้ดให้รองรับกรณีที่ข้อมูลอาจไม่เป็นไปตามที่คาด
- ตรวจ Diagnostic และแก้ที่ต้นเหตุ
- ทดสอบทั้ง Success Path และ Edge Cases
- แยก Runtime Validation ออกจาก Static Type Checking

## เกณฑ์ผ่านบทเรียน

Intern ต้องส่ง Exercise ที่ Type Check ผ่าน อธิบาย Type ที่เลือกได้ และแสดงการทดสอบกรณีปกติพร้อม Edge Case อย่างน้อยหนึ่งกรณี
