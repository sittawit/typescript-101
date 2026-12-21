# Instructor Guide — Modules 02–10

> เอกสารสำหรับผู้สอนเท่านั้น ใช้ประกอบบทเรียนใน `src/content/lessons/` ไม่ใช่หน้าเรียนของ Intern

## วิธีใช้คู่มือ

แต่ละ Module ใช้เวลาโดยประมาณ 1 สัปดาห์ (Module 10 ใช้ 1–2 สัปดาห์) และมี 3 บทเรียน ผู้สอนควรแบ่งเวลาเป็น Concept & Demo, Guided Practice และ Independent Exercise อย่าสอนด้วยการให้คัดลอกโค้ดอย่างเดียว ให้ Intern อธิบาย Type Contract และเหตุผลของการเลือกโครงสร้างข้อมูลทุกครั้ง

## Teaching Plan

| Module | หัวข้อ | จุดเน้นในการสอน | หลักฐานการเรียนรู้ |
|---|---|---|---|
| 02 | Type System Fundamentals | Literal, Object, Union, Narrowing | อธิบาย Type ที่อนุญาตและ Narrowing ได้ |
| 03 | Functions & Advanced Types | Callback, Interface, Generics, Utility Types | ออกแบบ Function Contract และ Generic ที่มีประโยชน์ |
| 04 | DOM Manipulation & Events | DOM Types, null, EventTarget, Safe Rendering | UI ทำงานได้โดยไม่ใช้ `any` และไม่กลบ null |
| 05 | Forms & Validation | FormData, Runtime Validation, Accessibility | Form อ่านค่าและแสดง Error ที่เชื่อมกับ Field |
| 06 | Modules & Project Structure | Imports, Boundaries, Separation of Concerns | อธิบาย Dependency และหน้าที่แต่ละไฟล์ได้ |
| 07 | Asynchronous TypeScript | Promise, Await, Error, AbortController | จัดการ Loading, Error และ Cancellation |
| 08 | REST API & Data Management | HTTP, JSON Validation, UI States | ตรวจ Response และ Runtime Payload ก่อนใช้ |
| 09 | Architecture & Testing | State, Storage, Unit Tests, Debugging | State ไม่ Mutate และมี Tests สำหรับ Edge Cases |
| 10 | Production & Capstone | Quality Gate, Deployment, Project Delivery | Build/Tests ผ่านและนำเสนอการตัดสินใจได้ |

## Instructor Notes ราย Module

### Module 02 — Type System Fundamentals

- ให้ Intern สร้าง Type ของสถานะ Order และ Role ก่อนเขียน UI
- ใช้ข้อมูล Product Array เพื่อฝึก Optional Properties และการค้นหาที่อาจไม่พบ
- สร้าง Union ที่มี Discriminant แล้วให้ Intern อธิบายว่าทำไมการเข้าถึง Property ก่อน Narrowing จึงไม่ปลอดภัย
- **จุดที่ต้องระวัง:** Optional Property ไม่ได้แปลว่า Property ทุกตัวควร Optional; ใช้ Type Assertion ไม่ใช่การ Validate ข้อมูล

### Module 03 — Functions & Advanced Types

- เริ่มจาก Callback ที่มี Type ชัดเจน ก่อนแนะนำ Generic
- ให้ Intern เปรียบเทียบ Interface กับ Type Alias จาก Use Case จริง
- สอน Generic โดยเน้นการรักษาความสัมพันธ์ของ Input/Output ไม่ใช่เพิ่ม `<T>` ทุก Function
- **จุดที่ต้องระวัง:** Generic ที่ไม่จำเป็นทำให้โค้ดซับซ้อน และ Utility Types ไม่ควรซ่อน Domain Contract จนอ่านไม่ออก

### Module 04 — DOM Manipulation & Events

- เตรียม HTML Fixture ที่มี Input, Button, List และ Output
- ลบ Element บางตัวเพื่อสาธิต null จาก DOM Query
- ให้ Intern ตรวจ `currentTarget` ด้วย `instanceof` ก่อนอ่าน `value`
- **จุดที่ต้องระวัง:** หลีกเลี่ยง `innerHTML` กับข้อมูลที่ผู้ใช้ควบคุม และอย่าปิดปัญหาด้วย `!`

### Module 05 — Forms & Validation

- ให้ Intern แยก Raw Form Values ออกจาก Validated Domain Model
- ทดสอบค่าว่าง, ช่องว่าง, ตัวเลขไม่ถูกต้อง และค่าที่ขอบเขต
- ตรวจ Label, `aria-invalid`, `aria-describedby`, Error Summary และ Keyboard Focus
- **จุดที่ต้องระวัง:** Client Validation ช่วย UX แต่ไม่ทดแทน Server Validation; Regex ไม่ยืนยันว่า Email ใช้งานได้จริง

### Module 06 — Modules & Project Structure

- เริ่มจากไฟล์เดียวแล้วแยก Domain Type, Service และ UI ตามเหตุผลที่เปลี่ยนแปลง
- ให้ Intern วาด Dependency Map ก่อนและหลัง Refactor
- ตรวจ Circular Dependencies และการเปิดเผย Internal Details ผ่าน Barrel Exports
- **จุดที่ต้องระวัง:** ไม่ควรสร้าง Layer หรือ Folder มากเกินความจำเป็น

### Module 07 — Asynchronous TypeScript

- สาธิต Promise ที่ Resolve และ Reject
- ให้ Intern ตรวจ HTTP Status เพราะ Fetch ไม่ Reject เมื่อได้ 404/500
- จำลอง Request ที่เสร็จไม่เรียงลำดับและใช้ AbortController
- **จุดที่ต้องระวัง:** Catch Clause เป็น `unknown`; อย่าซ่อน Error ด้วยการคืนข้อมูลว่างโดยไม่มีสถานะผิดพลาด

### Module 08 — REST API & Data Management

- ใช้ Network Tab แสดง Method, Headers, Status และ Response
- ให้ Intern เริ่ม Parse JSON จาก `unknown` และเขียน Type Guard
- บังคับให้ UI มี Loading, Error, Empty และ Success State
- **จุดที่ต้องระวัง:** `as User` ไม่ได้ตรวจ JSON; แยก DTO จาก View Model เมื่อจำเป็น

### Module 09 — Architecture & Testing

- ให้ Intern เขียน Reducer ก่อนเชื่อม UI และตรวจว่า State เดิมไม่เปลี่ยน
- ทำให้ LocalStorage มีข้อมูลผิดรูปแบบเพื่อทดสอบ Recovery
- สอน Arrange–Act–Assert และให้ใช้ Breakpoints วิเคราะห์ Bug
- **จุดที่ต้องระวัง:** Storage เป็นข้อมูลภายนอกและต้อง Validate; Tests ต้องตรวจพฤติกรรมไม่ใช่เพียงไม่ Throw

### Module 10 — Production & Capstone

- เริ่มจาก Requirement และ Acceptance Criteria ก่อนลงมือสร้าง UI
- ใช้ Quality Gate เดียวกันในเครื่องและ CI
- ตรวจ Client Bundle ว่าไม่มี Secret และทดสอบ Direct URL Refresh บน Hosting
- ให้ Intern Demo 5–7 นาที พร้อมอธิบาย Architecture, Trade-offs, Tests และ Known Limitations
- **จุดที่ต้องระวัง:** VITE_* เป็น Public Config; ไม่เก็บ API Secret ใน Frontend

## Capstone Acceptance Criteria

1. README อธิบายปัญหา วิธีติดตั้ง วิธีรัน และข้อจำกัด
2. ใช้ Vanilla TypeScript และ Strict Mode
3. มี Domain Types ที่ชัดเจน และไม่มี `any` เพื่อหลบ Type Error
4. มี Loading, Error, Empty และ Success States ตามความเหมาะสม
5. Validate ข้อมูลจาก External Sources ก่อนใช้
6. มี Unit Tests ครอบคลุม Business Logic และ Edge Cases
7. `type-check`, `lint`, `test` และ `build` ผ่าน
8. Responsive, Keyboard Accessible และไม่มี Horizontal Overflow
9. ไม่มี Secret ใน Source หรือ Client Bundle
10. Intern อธิบายการตัดสินใจและ Known Limitations ได้

## Rubric — Module 02–09 (100 คะแนนต่อ Module)

| ด้านประเมิน | คะแนน |
|---|---:|
| Concept Understanding และคำอธิบาย Type Contract | 20 |
| Type Design และการใช้ TypeScript Strict Mode | 25 |
| Implementation และผลลัพธ์ตาม Requirement | 25 |
| Tests, Edge Cases และ Debugging | 20 |
| Code Readability และการอธิบายงาน | 10 |

**เกณฑ์ผ่านที่แนะนำ:** 70/100 และต้องไม่มี `any`, `@ts-ignore` หรือการปิด Strict Mode เพื่อหลบ Error ในงานที่ส่ง

## Rubric — Capstone (100 คะแนน)

| ด้านประเมิน | คะแนน |
|---|---:|
| Requirement และ UX | 15 |
| Architecture และ Type Design | 20 |
| Feature Completeness | 20 |
| Tests และ Reliability | 20 |
| Accessibility และ Responsive UI | 10 |
| Build, Security และ Documentation | 10 |
| Demo และการอธิบาย Trade-offs | 5 |

**เกณฑ์ผ่านที่แนะนำ:** 75/100 และ Quality Gate ต้องผ่านทุกข้อ

## Remediation

- Type Design ยังไม่ชัด: กลับไปวาดข้อมูลตัวอย่างและระบุ Type ของแต่ละ Field ก่อนเขียน Function
- ใช้ Assertion/any มากเกินไป: ให้เริ่มจาก `unknown` และเขียน Narrowing/Type Guard
- DOM/Forms ยังสับสน: ฝึกตรวจ null, Element Type และ Raw Input แยกจาก Validated Data
- Async/API ยังไม่ครบ: ให้ทำ State Diagram ของ Loading/Success/Error/Cancelled ก่อนเขียน UI
- Tests ไม่ครอบคลุม: เพิ่ม Empty, Invalid, Boundary และ Failure Cases
- Architecture ซับซ้อน: ลด Layer ให้เหลือเฉพาะส่วนที่มี Responsibility ต่างกันจริง

## Module Completion Checklist

- [ ] Intern ทำ Knowledge Check และ Exercise ครบทั้ง 3 บท
- [ ] ส่ง Challenge อย่างน้อย 1 ชิ้น
- [ ] ผู้สอนตรวจ Type Check และ Edge Cases
- [ ] ประเมิน Rubric และให้ Feedback ที่ระบุสิ่งที่ต้องปรับ
- [ ] Intern อธิบายแนวคิดและข้อจำกัดได้ด้วยตนเอง
