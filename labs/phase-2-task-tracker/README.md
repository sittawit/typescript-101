# การบ้านประจำ Phase 2: Intern Task Tracker (Vanilla TypeScript)

> **เป้าหมาย**: นำความรู้ Phase 2 (สัปดาห์ที่ 4–7: TypeScript Strict Mode, Unions, Generics, DOM, Events, FormData, Validation และ Accessibility) มาสร้างเว็บแอปจัดการงานประจำวันใน VS Code

## ขั้นตอนการเริ่มทำใน VS Code
1. เปิด Terminal ในโฟลเดอร์ `labs/phase-2-task-tracker/`
2. รันคำสั่ง `npm install` เพื่อติดตั้ง `typescript` และ `vite`
3. รัน `npm run dev` เพื่อเปิดเว็บแอป และรัน `npm run type-check` (`tsc --noEmit`) เพื่อตรวจ Type
4. ทำตาม `TODO` ใน `src/main.ts` และ `index.html` ให้ครบตามข้อกำหนด

---

## โจทย์และข้อกำหนด (Requirements)

1. **TypeScript Strict Mode & Domain Types**
   - เปิด `"strict": true`, `"noUncheckedIndexedAccess": true` (ตั้งค่าไว้ใน `tsconfig.json` แล้ว)
   - **ห้ามใช้ `any`**, `@ts-ignore` หรือ Non-null Assertion (`!`) กับ `querySelector`
   - กำหนด `type TaskPriority = 'low' | 'medium' | 'high'`, `type FilterMode = 'all' | 'active' | 'completed'` และ `interface TaskItem`
2. **FormData & Pure Validation**
   - ผูก `submit` event บน `<form>` พร้อม `event.preventDefault()` และอ่านค่าด้วย `new FormData(form)`
   - แยกฟังก์ชัน `validateTaskInput(...)` เป็น Pure Function ที่คืน Discriminated Union `{ ok: true; data: ... } | { ok: false; errors: Partial<Record<TaskField, string>> }`
   - ตรวจสอบอย่างน้อย: ชื่องานต้องไม่ว่างและยาวอย่างน้อย 3 ตัวอักษร (หลัง `.trim()`)
3. **Accessible Error Feedback**
   - แสดงข้อความ error ด้วย `aria-invalid="true"`, `aria-describedby`, `role="alert"` และย้าย `.focus()` ไปยังช่องแรกที่ผิด
4. **Safe DOM Rendering & Event Delegation**
   - สร้างรายการงานด้วย `document.createElement`, `textContent` และ `replaceChildren` (ห้ามใช้ `innerHTML` กับข้อความจากผู้ใช้)
   - ใช้ Event Delegation (ผูก `click` ที่ `<ul>` เพียงจุดเดียวร่วมกับ `closest()`) สำหรับสลับสถานะเสร็จ/ยังไม่เสร็จ และลบงาน
   - มีปุ่มกรอง `ทั้งหมด` / `กำลังทำ` / `เสร็จแล้ว` และแสดงจำนวนงานที่เหลือ
