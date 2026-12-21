# Project 04: Expense Tracker

## เป้าหมาย
สร้างแอปบันทึกรายรับรายจ่ายด้วย TypeScript โดยจัดการ state และ persistence ฝั่ง client

## Requirements
- เพิ่ม แก้ไข และลบรายการรายรับ/รายจ่าย
- มีวันที่ หมวดหมู่ รายละเอียด และจำนวนเงิน
- สรุปยอดรายรับ รายจ่าย และยอดคงเหลือ
- ใช้ LocalStorage พร้อมตรวจสอบข้อมูลหลัง JSON.parse
- แยก domain model, storage, state และ UI
- แสดง empty/loading/error states ตามบริบท

## Deliverables
Source code, data model, test cases และ README

## Acceptance Criteria
ข้อมูลผิดรูปแบบไม่ทำให้แอปพัง, state สอดคล้องกับ UI และมี unit tests สำหรับ business rules
