# การบ้านประจำ Phase 2: Intern Task Tracker (Todo Application)

## เป้าหมาย
นำความรู้ TypeScript และ DOM/Forms จาก **Phase 2 (สัปดาห์ที่ 4–7)** มาสร้างเว็บแอปจัดการงานประจำวันด้วย **Vanilla TypeScript** เพื่อฝึก Type System, Null Safety, Event Delegation และ Accessible Validation

**โฟลเดอร์ฝึกทำใน VS Code:** `labs/phase-2-task-tracker/` (`index.html`, `src/main.ts`, `tsconfig.json`, `README.md`)

## Requirements
- **Strict TypeScript**: เปิด `"strict": true` และ `"noUncheckedIndexedAccess": true` — รัน `npx tsc --noEmit` ต้องผ่าน **0 errors** (ห้ามใช้ `any`, `@ts-ignore` หรือ `!` กับ `querySelector`)
- **Domain Types**: กำหนด `TaskPriority`, `FilterMode = 'all' | 'active' | 'completed'` และ `interface TaskItem`
- **FormData & Pure Validation**: อ่านค่าจากฟอร์มด้วย `new FormData(form)` และแยก `validateTaskInput(...)` เป็น Pure Function ที่คืน Discriminated Union `{ ok: true; data: ... } | { ok: false; errors: ... }`
- **Accessible Error Feedback**: แสดง error ด้วย `aria-invalid`, `aria-describedby`, `role="alert"` และย้าย `.focus()` ไปยังช่องแรกที่ผิด
- **Safe DOM & Event Delegation**: สร้างรายการด้วย `createElement` + `textContent` + `replaceChildren` (ป้องกัน XSS) และใช้ Event Delegation (`closest()`) สำหรับสลับสถานะและลบรายการ พร้อมตัวกรอง `ทั้งหมด / กำลังทำ / เสร็จแล้ว`
