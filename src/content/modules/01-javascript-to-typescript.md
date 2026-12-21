# Module 01: JavaScript to TypeScript

## ภาพรวม

Module นี้เชื่อมความรู้ JavaScript ที่ Intern มีอยู่แล้วเข้ากับ TypeScript โดยเริ่มจากเหตุผลที่ควรใช้ TypeScript ทำความเข้าใจ Type Checking และ Compiler Workflow ฝึกอ่าน Type ที่อนุมานได้ และจบด้วย Workshop แปลง Function JavaScript เป็น TypeScript

**ระยะเวลาแนะนำ:** 1 สัปดาห์  
**เวลาเรียนแบบนำสอน:** ประมาณ 3 ชั่วโมง  
**เวลาฝึกด้วยตนเอง:** 1–2 ชั่วโมง  
**ความรู้ก่อนเรียน:** HTML, CSS, JavaScript พื้นฐาน, Variables, Functions, Arrays และ Objects

## Learning Outcomes

เมื่อเรียนจบ Intern จะสามารถ:

1. อธิบายความแตกต่างระหว่าง JavaScript และ TypeScript ได้
2. แยก TypeScript Type Checking, Runtime Validation และ Runtime Error ได้
3. ใช้ TypeScript Compiler ตรวจ Type และสร้าง JavaScript Output ได้
4. เลือกใช้ Type Inference และ Type Annotation ได้เหมาะสม
5. กำหนด Function Parameter Types, Return Types และ Interface ได้
6. แปลง Function JavaScript พื้นฐานให้เป็น TypeScript และแก้ Diagnostic ได้

## Lesson Sequence

| ลำดับ | บทเรียน | เวลาในห้อง |
|---|---|---:|
| 1 | ทำไมต้องใช้ TypeScript | 35 นาที |
| 2 | รู้จัก TypeScript Workflow | 40 นาที |
| 3 | Type Inference และ Type Annotations | 45 นาที |
| 4 | Workshop: เปลี่ยน JavaScript เป็น TypeScript | 60 นาที |

## Practical Lab

สร้างโฟลเดอร์ `module-01-javascript-to-typescript` ในพื้นที่ฝึกของตนเอง แล้วทำ Workshop แปลง Function คำนวณยอดรวมจาก JavaScript เป็น TypeScript เพิ่ม `Product` และ `CartItem` Interface พร้อมทดสอบด้วย `npx tsc --noEmit`

## Assessment

- Knowledge Check ทั้ง 4 บท
- Exercise ใน Lesson 01, 03 และ 04
- Workshop ส่งไฟล์ TypeScript ที่ Type Check ผ่าน
- ประเมินผลงานด้วย Rubric 100 คะแนนใน Instructor Guide

## Completion Criteria

- อธิบายได้ว่า TypeScript ตรวจอะไรและไม่ได้ตรวจอะไร
- สร้าง Project และรัน Type Checker ได้
- อธิบายเหตุผลของ Type Annotation และ Interface ที่เพิ่มเข้าไปได้
- ส่ง Function และ Cart Item Types ที่ไม่มี `any` และผ่าน Type Check
- ทดสอบกรณีปกติและกรณี Array ว่างได้ถูกต้อง
- อธิบาย Type Error ที่ตนเองสร้างและแก้ไขได้

## เอกสารผู้สอน

ผู้สอนใช้ `src/content/instructors/module-01-teaching-guide.md` สำหรับแผนการสอน Answer Key, Rubric และแนวทางทบทวนสำหรับ Intern ที่ยังไม่ผ่านเกณฑ์
