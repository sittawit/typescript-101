# คู่มือเครื่องมือและสภาพแวดล้อม (Tools & Setup Guide)

หน้านี้รวบรวมวิธีติดตั้ง ตั้งค่า และใช้งานเครื่องมือหลักสำหรับทำแบบฝึกหัดและ Lab ใน VS Code ตลอดทั้ง 12 สัปดาห์ เพื่อให้นักศึกษาฝึกงานทุกคนทำงานบนมาตรฐานเดียวกัน

---

<h2 id="vscode">1. Visual Studio Code (VS Code)</h2>

**VS Code** คือ Editor หลักของหลักสูตรนี้ จุดที่สำคัญที่สุดสำหรับมือใหม่คือ **ต้องเปิดเป็นโฟลเดอร์ (Open Folder)** ไม่ใช่เปิดไฟล์เดี่ยว เพื่อให้อ่าน `tsconfig.json`, `package.json` และเปิดใช้งาน TypeScript IntelliSense ได้เต็มรูปแบบ

### วิธีเปิดโปรเจกต์ที่ถูกต้อง
1. เปิด VS Code → เลือกเมนู **File → Open Folder...** (หรือลากโฟลเดอร์ เช่น `labs/phase-2-task-tracker/` มาวางใน VS Code)
2. ตรวจสอบแถบด้านซ้าย (Explorer) ว่าเห็นไฟล์ทั้งหมดในโฟลเดอร์โปรเจกต์

### ส่วนขยาย (Extensions) ที่แนะนำให้ติดตั้ง

| Extension | หน้าที่หลัก | ช่วงที่ใช้งาน |
|---|---|---|
| **Live Server** (Ritwick Dey) | จำลองเว็บเซิร์ฟเวอร์และรีเฟรชอัตโนมัติเมื่อแก้ HTML/CSS | Phase 1 (สัปดาห์ที่ 1–3) |
| **ESLint** (Microsoft) | แจ้งเตือนโค้ดที่ผิดกฎหรือมีจุดเสี่ยงทันทีขณะพิมพ์ | Phase 2–4 |
| **Error Lens** (Alexander) | แสดงข้อความ TypeScript Error ต่อท้ายบรรทัดโค้ดโดยตรง ไม่ต้องเลื่อนเมาส์ไปชี้ | Phase 2–4 |
| **Prettier - Code formatter** | จัดรูปแบบโค้ดให้สวยงามและสม่ำเสมออัตโนมัติ | ทุก Phase |
| **Tailwind CSS IntelliSense** | แสดง Auto-complete ของ Tailwind classes และค่าสีจริง | Phase 3 (สัปดาห์ที่ 10+) |

### การตั้งค่า VS Code ที่แนะนำ
เปิด Settings (`Ctrl + ,`) แล้วแนะนำให้เปิด 2 ตัวนี้:
- **Editor: Format On Save** → เปิด `true` เพื่อจัดระเบียบโค้ดทุกครั้งที่บันทึก
- **Editor: Tab Size** → ตั้งเป็น `2` เพื่อให้อ่าน HTML/CSS/TS ง่ายและไม่ย่อหน้าลึกเกินไป

### Shortcut ที่ใช้ทุกวันใน VS Code

| คำสั่ง | Windows / Linux | macOS | ใช้ทำอะไร |
|---|---|---|---|
| เปิด/ปิด Terminal ใน VS Code | ``Ctrl + ` `` | ``Cmd + ` `` | รัน `npm`, `npx tsc --noEmit`, `git` |
| Quick Fix | `Ctrl + .` | `Cmd + .` | ดูคำแนะนำแก้ Type Error หรือ auto-import |
| Problems Panel | `Ctrl + Shift + M` | `Cmd + Shift + M` | ดูรวม Error และ Warning ทั้งโปรเจกต์ |
| Go to Definition | `F12` หรือ `Ctrl + Click` | `F12` หรือ `Cmd + Click` | กระโดดไปดู Type หรือฟังก์ชันต้นทาง |
| Select Next Occurrence | `Ctrl + D` | `Cmd + D` | เลือกคำซ้ำเพื่อแก้ไขพร้อมกันหลายจุด |
| Format Document | `Shift + Alt + F` | `Shift + Option + F` | จัดย่อหน้าและช่องว่างทั้งไฟล์ |

---

<h2 id="devtools">2. Browser DevTools (Chrome / Edge)</h2>

**DevTools** คือเครื่องมือสำหรับตรวจสอบสิ่งที่เกิดขึ้นจริงบนหน้าเว็บ กดเปิดด้วย `F12` หรือ `Ctrl + Shift + I` (macOS: `Cmd + Option + I`)

### แท็บและฟีเจอร์ที่ใช้บ่อย

| แท็บ / เครื่องมือ | ใช้ตรวจสอบอะไร | ตัวอย่างการใช้งานจริง |
|---|---|---|
| **Elements → Styles** | ดูว่า CSS rule ใดชนะใน Cascade และ rule ใดถูกขีดฆ่า | คลิก `:hov` เพื่อจำลองสถานะ `:hover` หรือ `:focus-visible` |
| **Elements → Computed** | ดูแผนภาพ **Box Model** (Margin, Border, Padding, Content) | เช็กขนาดจริงเป็น `px` หลังคำนวณ `rem`, `clamp()`, `border-box` |
| **Layout Badges (`flex` / `grid`)** | แสดงเส้นไกด์ของ Flexbox และ Grid บนหน้าเว็บจริง | ตรวจว่า Main Axis / Cross Axis หรือ Grid Lines ตรงตามที่คิดหรือไม่ |
| **Contrast Checker** | ตรวจอัตราส่วนความต่างสีตัวอักษรกับพื้นหลัง | คลิกกล่องสีใน Styles แล้วดูค่า Contrast (ควรผ่าน **AA ≥ 4.5:1**) |
| **Device Toolbar (`Ctrl + Shift + M`)** | จำลองหน้าจอมือถือ แท็บเล็ต และเดสก์ท็อป | ทดสอบความกว้าง `320px`, `375px`, `768px`, `1024px`, `1440px` |
| **Console** | ดู Error ตอนรัน (Runtime Errors) และผล `console.log` | ตรวจว่ามี `TypeError` หรือ `null` error หรือไม่ |
| **Network** | ดู HTTP Request / Response จาก API (ใช้ใน Phase 4) | ตรวจ Status Code (`200`, `404`, `500`) และ JSON Payload |

### วิธีเช็ก Horizontal Overflow บนจอมือถือใน Console
เปิด Device Toolbar ที่ความกว้าง `320px` หรือ `375px` แล้วลองรันคำสั่งนี้ในแท็บ **Console**:
```js
document.documentElement.scrollWidth > document.documentElement.clientWidth
```
ถ้าคืนค่า **`false`** แปลว่าหน้าเว็บไม่มีแถบเลื่อนแนวนอนล้นขอบจอครับ

---

<h2 id="nodejs-npm">3. Node.js, npm และ Vite</h2>

ใน Phase 2–4 เราใช้ **Node.js** และ **npm** สำหรับจัดการเครื่องมือพัฒนา (TypeScript, Vite, Vitest)

### ตรวจสอบการติดตั้งครั้งแรก
```powershell
node -v   # ควรเป็น Node.js v20 LTS หรือ v22 LTS ขึ้นไป
npm -v    # แสดงเวอร์ชันของ npm ที่มาพร้อม Node.js
```

### รู้จักไฟล์สำคัญในโปรเจกต์
- **`package.json`**: เก็บรายชื่อ dependencies และคำสั่ง `scripts` (เช่น `dev`, `type-check`, `build`)
- **`package-lock.json`**: ล็อกเวอร์ชันของแพ็กเกจให้ทุกคนในทีมได้เวอร์ชันตรงกัน (ต้อง commit ขึ้น Git)
- **`node_modules/`**: โฟลเดอร์เก็บไลบรารีที่ดาวน์โหลดมา (**ห้ามแก้ไขไฟล์ข้างใน และห้าม commit ขึ้น Git**)

### คำสั่ง npm ที่ใช้บ่อย

| คำสั่ง | หน้าที่ | ใช้เมื่อไร |
|---|---|---|
| `npm install` | ดาวน์โหลดแพ็กเกจทั้งหมดตาม `package.json` | ครั้งแรกหลัง clone โปรเจกต์ หรือเปิด Lab ใหม่ |
| `npm run dev` | เปิด Vite Dev Server พร้อม Hot Reload | ระหว่างเขียนโค้ดและดูผลใน Browser |
| `npm run type-check` | รัน TypeScript ตรวจ Type ทั้งโปรเจกต์ | ก่อนส่งงานและหลังแก้ Type |
| `npm run lint` | ตรวจมาตรฐานโค้ดด้วย ESLint | ก่อน commit หรือส่งงาน |
| `npm test` | รัน Unit Tests ด้วย Vitest | เมื่อเขียนหรือแก้ฟังก์ชัน Logic (Phase 4) |
| `npm run build` | สร้างไฟล์ static สำหรับขึ้นใช้งานจริงใน `dist/` | เมื่อต้องการเตรียม Deploy |

### ปัญหาที่พบบ่อยกับ npm / Vite
- **`'vite' is not recognized`**: ลืมรัน `npm install` ในโฟลเดอร์โปรเจกต์นั้นก่อน
- **พอร์ตถูกใช้งานอยู่**: ปิดเซิร์ฟเวอร์เก่าใน Terminal อื่นด้วย `Ctrl + C` แล้วรัน `npm run dev` ใหม่

---

<h2 id="typescript-cli">4. TypeScript Compiler (<code>tsc --noEmit</code>) และ <code>tsconfig.json</code></h2>

ข้อควรระวังสำคัญ: **Vite แปลง TypeScript เป็น JavaScript เพื่อให้รันได้เร็ว แต่ไม่ได้ตรวจ Type Error ทั้งหมดให้** ดังนั้นต้องรันคำสั่งตรวจ Type แยกเสมอ:

```powershell
npx tsc --noEmit
```

### Option สำคัญใน `tsconfig.json` ที่ใช้ในหลักสูตร
- **`"strict": true`**: เปิดกฎความปลอดภัยทั้งหมด (รวมถึงห้าม `null`/`undefined` ปะปน และห้าม implicit `any`)
- **`"noUncheckedIndexedAccess": true`**: เมื่อเข้าถึงสมาชิก Array ด้วย index เช่น `items[0]` จะได้ Type `T | undefined` เพื่อบังคับให้เช็กก่อนใช้
- **`"noUnusedLocals": true`**: เตือนเมื่อประกาศตัวแปรทิ้งไว้โดยไม่ได้ใช้งาน
- **`"noEmit": true`**: ให้ `tsc` ตรวจ Type อย่างเดียว ไม่สร้างไฟล์ `.js` ทับซ้อนกับ Vite

### ตารางรหัส TypeScript Error ที่พบบ่อย

| รหัส Error | ตัวอย่างข้อความ | สาเหตุและวิธีแก้ที่ถูกต้อง |
|---|---|---|
| **TS2322** | `Type 'string' is not assignable to type 'number'` | ส่งค่าผิด Type ให้ตัวแปร/return — แก้ค่าหรือแก้ Type ให้ตรงความจริง |
| **TS2339** | `Property 'value' does not exist on type 'Element'` | ไม่ได้ระบุ Generic ให้ `querySelector<HTMLInputElement>` หรือยังไม่ใช้ `instanceof` |
| **TS2531 / TS18047** | `'el' is possibly 'null'` | ค่าอาจเป็น `null` (เช่น `querySelector`, `formData.get`) — ใช้ `if (!el) return;` |
| **TS7006** | `Parameter 'x' implicitly has an 'any' type` | ลืมใส่ `: Type` ให้ parameter ของฟังก์ชัน |
| **TS2345** | `Argument of type '...' is not assignable to parameter of type '...'` | ส่ง Argument ไม่ตรง Contract ของฟังก์ชัน หรือส่ง `let` string กว้างๆ ให้ Literal Union |

---

<h2 id="git-github">5. Git &amp; GitHub พื้นฐาน (สำหรับส่งงาน)</h2>

### ตั้งค่าชื่อและอีเมลครั้งแรก (ทำครั้งเดียวต่อเครื่อง)
```powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

### ขั้นตอนส่งงานในแต่ละสัปดาห์
```powershell
# 1. ตรวจสอบว่าแก้ไฟล์ไหนไปบ้าง (เช็กทุกครั้งก่อน add!)
git status

# 2. ดูรายละเอียดบรรทัดที่แก้ไข
git diff

# 3. นำไฟล์ที่ต้องการเข้า Staging
git add .

# 4. บันทึก Commit พร้อมข้อความที่อธิบายว่าทำอะไร
git commit -m "Complete Phase 2 task tracker validation"

# 5. อัปโหลดขึ้น GitHub
git push
```

> **ข้อควรระวัง:** ตรวจสอบ `.gitignore` เสมอว่าไม่มีโฟลเดอร์ `node_modules/`, `dist/` หรือไฟล์ `.env` หลุดเข้าไปใน `git status` ก่อนสั่ง `git add .`

---

<h2 id="checklist">6. Checklist ก่อนส่งงานทุกครั้ง</h2>

1. รัน `npx tsc --noEmit` (หรือ `npm run type-check`) แล้ว **ผ่าน 0 errors**
2. ไม่มี `any`, `@ts-ignore` หรือ `!` ที่ข้ามการตรวจ `null` ในโค้ด
3. ทดสอบใน Browser DevTools ทั้งขนาด **`320px`**, **`375px`** และ **`1440px`** ไม่มี Horizontal Overflow
4. ทดสอบกด **`Tab`** ไล่โฟกัสด้วยคีย์บอร์ดได้ครบทุกปุ่ม/ลิงก์/ช่องกรอก
5. ทดสอบป้อนข้อมูลว่างและ `<script>alert(1)</script>` ในฟอร์ม เพื่อยืนยันการ Validate และป้องกัน XSS
