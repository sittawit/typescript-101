# Typography, Color และ Visual Styling

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- ออกแบบ Visual Hierarchy ด้วยขนาด น้ำหนัก และระยะห่างของตัวอักษรได้
- กำหนด `line-height`, `letter-spacing` และความกว้างบรรทัดให้เหมาะกับข้อความภาษาไทยและอังกฤษ
- กำหนดระบบสีตามบทบาท (Semantic Color Roles) เช่น text, muted, surface และ border ได้
- ตรวจสอบค่า Contrast Ratio เบื้องต้นตามหลัก Accessibility (WCAG) ได้

## 2. Prerequisites

- จบ Lesson 02 (`CSS Units, Sizing และ Constraints`): เข้าใจ `rem`, `ch` และ `clamp()`
- เข้าใจการกำหนดตัวแปรหรือค่าสีใน CSS พื้นฐาน

## 3. Concept

ข้อความคือเนื้อหาหลักของเว็บไซต์ส่วนใหญ่ การจัด **Typography** และ **Color** ที่ดีไม่ได้มีไว้เพื่อความสวยงามเท่านั้น แต่มีหน้าที่สื่อ **ลำดับความสำคัญ (Visual Hierarchy)** และทำให้ผู้อ่านเข้าใจโครงสร้างข้อมูลได้ทันที

### หลักการจัด Typography

- **Hierarchy (ลำดับชั้น)**: หัวข้อหลัก (`h1`), หัวข้อรอง (`h2`), เนื้อหา (`p`) และข้อความเสริม (caption/muted) ควรมีขนาดและน้ำหนักที่แยกจากกันชัดเจน
- **Line Height (ระยะบรรทัด)**:
  - หัวข้อใหญ่ใช้ `line-height` แคบลงเล็กน้อย (`1.15–1.3`) เพื่อให้ข้อความหลายบรรทัดดูเกาะกลุ่มกัน
  - เนื้อหาย่อหน้า (โดยเฉพาะภาษาไทยที่มีสระบน-ล่างและวรรณยุกต์) ควรใช้ `line-height` ประมาณ `1.6–1.8` เพื่อไม่ให้สระซ้อนทับกัน
- **Line Length**: จำกัดความกว้างบรรทัดไว้ที่ `55ch–70ch`

### ระบบสีตามบทบาท (Color Roles) และ Contrast

แทนที่จะใช้สีแบบสุ่ม ให้ตั้งชื่อและกำหนดสีตามหน้าที่:
- **Text (`ink`)**: สีข้อความหลัก ตัดกับพื้นหลังชัดเจน
- **Muted**: สีข้อความรองหรือคำอธิบาย (ต้องยังอ่านออกชัดเจน ไม่จางเกินไป)
- **Surface / Canvas**: สีพื้นหลังของการ์ดและพื้นหลังหน้าเว็บ
- **Border (`line`)**: สีเส้นคั่นหรือขอบกล่องที่นุ่มนวล ไม่แย่งความเด่นจากเนื้อหา
- **Action (`brand`)**: สีสำหรับปุ่มหลักและลิงก์

**เกณฑ์ Contrast ขั้นต่ำ (WCAG AA)**:
- ข้อความทั่วไป: อัตราส่วนความต่างสีอย่างน้อย **4.5 : 1**
- ข้อความขนาดใหญ่ (≥ 18pt หรือตัวหนา ≥ 14pt): อย่างน้อย **3 : 1**
- ห้ามใช้สีเพียงอย่างเดียวในการสื่อความหมาย (เช่น แสดงสถานะ error ด้วยสีแดงอย่างเดียว ควรมีข้อความหรือไอคอนกำกับด้วย)

## 4. Syntax / Code Examples

### โครงสร้าง HTML ตัวอย่าง

```html
<article class="post-card">
  <p class="post-meta">บทความแนะนำ · อ่าน 5 นาที</p>
  <h2 class="post-title">ออกแบบ Visual Hierarchy ให้อ่านง่าย</h2>
  <p class="post-excerpt">
    การจัดลำดับตัวอักษรและเลือกคู่สีที่มี contrast เหมาะสม
    ช่วยให้ผู้ใช้สแกนเนื้อหาสำคัญเจอได้ภายในไม่กี่วินาที
  </p>
  <a href="#read-more" class="post-link">อ่านต่อ →</a>
</article>
```

### CSS สำหรับ Typography Scale และ Color Roles

```css
:root {
  --color-canvas: #f6f8fc;
  --color-surface: #ffffff;
  --color-text: #101827;
  --color-muted: #526075;
  --color-border: #dce3ee;
  --color-brand: #2864d5;
}

body {
  margin: 0;
  background-color: var(--color-canvas);
  color: var(--color-text);
  font-family: "Noto Sans Thai", system-ui, sans-serif;
  line-height: 1.7;
}

.post-card {
  max-width: 65ch;
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  background-color: var(--color-surface);
}

.post-meta {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-muted);
}

.post-title {
  margin: 0.5rem 0 0.75rem;
  font-size: clamp(1.35rem, 2.5vw, 1.75rem);
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.post-excerpt {
  margin: 0 0 1.25rem;
  color: var(--color-muted);
}

.post-link {
  font-weight: 600;
  color: var(--color-brand);
  text-decoration: none;
}

.post-link:hover,
.post-link:focus-visible {
  text-decoration: underline;
}
```

## 5. Guided Practice

1. เปิดโปรเจกต์ `week-02-box-model` ใน VS Code และเพิ่ม CSS variables สำหรับ `--color-canvas`, `--color-surface`, `--color-text`, `--color-muted`, `--color-border` และ `--color-brand` ใน `:root`
2. ปรับ `line-height` ของ `body` เป็น `1.7` และหัวข้อเป็น `1.3`
3. ทดลองวางข้อความภาษาไทยที่มีสระบน-ล่างและวรรณยุกต์ (เช่น "ผู้พัฒนาเว็บไซต์รุ่นใหม่") ร่วมกับคำภาษาอังกฤษ เพื่อเช็กความสมดุลของบรรทัด
4. เปิด **Browser DevTools > Elements > Styles** แล้วคลิกที่กล่องสีของ `color` เพื่อดูค่า **Contrast ratio** ว่าผ่านเกณฑ์ AA (✓) หรือไม่

## 6. Common Mistakes

- ใช้สีเทาอ่อนเกินไป (เช่น `#aaaaaa` บนพื้นขาว) กับข้อความขนาดเล็ก ทำให้อ่านยากและไม่ผ่านเกณฑ์ Contrast
- ใช้ `line-height` น้อยเกินไป (เช่น `1.0` หรือ `1.1`) กับย่อหน้าภาษาไทย ทำให้วรรณยุกต์ชนกับบรรทัดบน
- ใช้สีสันหรือขนาดตัวอักษรแตกต่างกันมากเกินไปทุกจุด จนไม่มีจุดโฟกัสหลัก (ขาด Visual Hierarchy)
- สื่อสารสถานะสำคัญด้วยสีเพียงอย่างเดียว โดยไม่มีข้อความหรือสัญลักษณ์กำกับ

## 7. Exercises

1. กำหนด CSS Variables ตามบทบาทสีอย่างน้อย 5 tokens (`canvas`, `surface`, `text`, `muted`, `border`) ให้หน้า Profile ของคุณ
2. สร้างลำดับขนาดตัวอักษร (Type Scale) สำหรับ `h1`, `h2`, `p` และ `.meta` ที่แยกความสำคัญได้ชัดเจน
3. ตรวจค่า Contrast ของข้อความหลักและข้อความ muted ใน DevTools ให้ผ่านอย่างน้อย `4.5:1`

## 8. Challenge

สร้างหน้าบทความสั้น (Article Preview) ที่ประกอบด้วยหัวเรื่อง คำโปรย ย่อหน้าเนื้อหา `blockquote` และรายการ `ul` โดยกำหนดโทนสีและระยะบรรทัดให้ข้อความไทยและอังกฤษอ่านแยกจากกันได้ชัดเจนและผ่าน Contrast Check ทุกจุด

## 9. Quiz

1. `line-height` ที่เหมาะสมสำหรับย่อหน้าภาษาไทยทั่วไปควรอยู่ในช่วงใด?
   - A. `0.9 – 1.0`
   - B. `1.1 – 1.2`
   - C. `1.6 – 1.8`
   - D. `3.0 – 3.5`

2. ตามเกณฑ์ WCAG AA ข้อความขนาดปกติควรมีอัตราส่วนความต่างสี (Contrast Ratio) อย่างน้อยเท่าใด?
   - A. `1.5 : 1`
   - B. `2.5 : 1`
   - C. `4.5 : 1`
   - D. `10 : 1`

3. เหตุใดจึงไม่ควรใช้สีเพียงอย่างเดียวในการแจ้งเตือนข้อผิดพลาด (Error)?
   - A. เพราะ CSS ไม่รองรับการเปลี่ยนสีในฟอร์ม
   - B. เพราะผู้ใช้ที่มีปัญหาการแยกสีอาจมองไม่เห็นความแตกต่าง จึงควรมีข้อความหรือไอคอนประกอบ
   - C. เพราะสีแดงทำให้ Browser โหลดช้าลง
   - D. เพราะใช้ได้เฉพาะในโหมดมืดเท่านั้น

**เฉลย:** 1-C, 2-C, 3-B

## 10. Summary

Typography และ Color คือเครื่องมือสร้าง Visual Hierarchy และความสบายตาในการอ่าน กำหนดสีตามบทบาทผ่าน CSS Variables ปรับ `line-height` ให้เหมาะกับภาษาไทย และตรวจสอบ Contrast Ratio ทุกครั้งเพื่อให้ทุกคนเข้าถึงเนื้อหาได้
