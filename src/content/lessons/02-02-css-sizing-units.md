# CSS Units, Sizing และ Constraints

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- แยกความแตกต่างของหน่วย `px`, `rem`, `em`, `%`, `vw`/`vh` และ `ch` ได้
- ใช้ฟังก์ชัน `min()`, `max()` และ `clamp()` กำหนดขนาดแบบยืดหยุ่น (Fluid Sizing) ได้
- ควบคุมสัดส่วนภาพและสื่อด้วย `aspect-ratio` และ `object-fit` โดยไม่ทำให้ภาพบิดเบี้ยว
- ป้องกันปัญหา Horizontal Overflow จากการกำหนดขนาดตายตัวได้

## 2. Prerequisites

- จบ Lesson 01 (`CSS Box Model และการจัดระยะ`): เข้าใจ `box-sizing: border-box`, `width`, `padding` และ `margin`

## 3. Concept

การกำหนดขนาดใน CSS สมัยใหม่ไม่ควรระบุตัวเลขตายตัวแบบ `width: 800px` เพราะหน้าจอของผู้ใช้มีตั้งแต่ `320px` บนมือถือไปจนถึง `1440px+` บนเดสก์ท็อป เราจึงควรเลือกหน่วยตาม **สิ่งที่ต้องการอ้างอิง** และใช้ **Constraints** (ขอบเขตต่ำสุด/สูงสุด) คุมไม่ให้ layout แตก

### ตารางเปรียบเทียบหน่วย CSS ที่ใช้บ่อย

| หน่วย | อ้างอิงจากอะไร | เหมาะกับงานแบบไหน |
|---|---|---|
| `px` | CSS pixel (ค่าคงที่) | เส้นขอบ (`border: 1px`), เงาเล็กๆ, จุดที่ต้องการความคมชัดคงที่ |
| `rem` | `font-size` ของ root (`<html>` ปกติ = `16px`) | ขนาดตัวอักษร, `padding`, `margin`, `max-width` ที่ขยายตามการตั้งค่าผู้ใช้ |
| `em` | `font-size` ของ element นั้น (หรือ parent) | ระยะห่างที่ผูกกับขนาดตัวอักษรของ component เอง เช่น `padding` ของปุ่ม |
| `%` | ขนาดของ parent (containing block) | แบ่งสัดส่วนความกว้าง เช่น `width: 100%` |
| `ch` | ความกว้างของตัวเลข `0` ในฟอนต์ปัจจุบัน | จำกัดความยาวบรรทัดบทความ เช่น `max-width: 65ch` เพื่อให้อ่านสบายตา |
| `vw` / `vh` | ความกว้าง / ความสูงของ viewport (1% ต่อ 1 หน่วย) | ขนาดที่สัมพันธ์กับหน้าจอ (ระวัง `100vw` เมื่อมี scrollbar และ `100vh` บนมือถือ) |

### ฟังก์ชัน Sizing Constraints

- `min(a, b)`: เลือกค่าที่ **น้อยกว่า** เช่น `width: min(100% - 2rem, 72rem)` หมายความว่าปกติกว้างได้สูงสุด `72rem` แต่ถ้าจอแคบให้หดเหลือ `100% - 2rem` (มีขอบซ้ายขวาข้างละ `1rem` เสมอ)
- `max(a, b)`: เลือกค่าที่ **มากกว่า** เช่น `padding: max(1rem, 3vw)` เพื่อไม่ให้ระยะห่างแคบกว่า `1rem`
- `clamp(min, preferred, max)`: กำหนดช่วงค่าต่ำสุด ค่ากลางที่ยืดหยุ่น และค่าสูงสุด เช่น `font-size: clamp(1.75rem, 4vw, 3rem)`

## 4. Syntax / Code Examples

### โครงสร้าง HTML ตัวอย่าง

```html
<main class="page">
  <h1 class="hero-title">สร้างเว็บด้วย TypeScript 101</h1>
  <figure class="media-frame">
    <img src="./cover.jpg" alt="ตัวอย่างพื้นที่ทำงานใน VS Code" class="media" />
  </figure>
  <article class="article">
    <p>
      การจำกัดความกว้างของย่อหน้าให้อยู่ในช่วง 60 ถึง 70 ตัวอักษรต่อบรรทัด
      ช่วยให้ผู้อ่านกวาดสายตาได้ต่อเนื่องและไม่ล้าเมื่ออ่านบทความยาว
    </p>
  </article>
</main>
```

### CSS สำหรับ Responsive Container, Fluid Typography และ Media

```css
/* Container กว้างสูงสุด 72rem และมีระยะขอบซ้ายขวาบนจอแคบ */
.page {
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
  padding-block: 2rem;
}

/* หัวเรื่องปรับขนาดตามความกว้างจอ แต่ไม่เล็กกว่า 1.75rem และไม่ใหญ่เกิน 3.5rem */
.hero-title {
  font-size: clamp(1.75rem, 4vw + 1rem, 3.5rem);
  line-height: 1.2;
}

/* จำกัดความกว้างย่อหน้าให้อ่านง่าย */
.article {
  max-width: 65ch;
}

/* รักษาสัดส่วนภาพ 16:9 โดยไม่ยืดหรือบีบภาพ */
.media-frame {
  margin: 1.5rem 0;
}

.media {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 0.75rem;
}
```

## 5. Guided Practice

1. ใช้โฟลเดอร์ `week-02-box-model` เดิมหรือสร้างไฟล์ใหม่ใน VS Code
2. สร้าง `.page` ที่ใช้ `width: min(100% - 2rem, 72rem); margin-inline: auto;`
3. เพิ่ม `.hero-title` ด้วย `clamp()` และย่อหน้า `.article` ด้วย `max-width: 65ch`
4. เพิ่มรูปภาพ (หรือกล่อง `div` จำลองภาพ) ที่กำหนด `aspect-ratio: 16 / 9` และ `object-fit: cover`
5. เปิด DevTools Device Toolbar แล้วทดสอบย่อ-ขยายหน้าจอที่ `320px`, `768px` และ `1440px` เพื่อดูค่าจริงใน Computed panel

## 6. Common Mistakes

- ใช้ `width: 100vw` กับ section บนเว็บที่มี vertical scrollbar ทำให้เกิด horizontal overflow ล้นขอบขวา (ควรใช้ `width: 100%` แทน)
- กำหนด `height` ตายตัว (เช่น `height: 200px`) ให้กล่องที่มีข้อความยาว เมื่อจอแคบลงข้อความจะล้นทะลุกล่อง (ควรใช้ `min-height` หรือปล่อยให้สูงตามเนื้อหา)
- ใช้ `100vh` บนมือถือโดยไม่ระวัง address bar ของ browser ที่อาจบังส่วนล่างของหน้าจอ (ในงานจริงควรใช้ `min-height: 100dvh` เมื่อต้องการเต็มจอ)
- ใช้ `px` กำหนด `font-size` ทุกจุด ทำให้ผู้ใช้ที่ปรับขนาดฟอนต์เริ่มต้นใน Browser ไม่ได้รับผล

## 7. Exercises

1. ปรับหน้า Profile ให้ใช้ `.page` container ที่รองรับทั้งจอ `320px` และ `1440px` โดยไม่มี scrollbar แนวนอน
2. เปลี่ยนขนาดหัวเรื่อง `h1` และ `h2` ให้ใช้ `clamp()` เพื่อให้ขนาดพอดีทั้งบนมือถือและเดสก์ท็อป
3. กำหนด `max-width: 65ch` ให้ส่วนคำอธิบายตัว (About) และตรวจสอบจำนวนตัวอักษรต่อบรรทัด

## 8. Challenge

สร้างส่วนแสดงผลงาน (Featured Project Card) ที่มีรูปภาพอัตราส่วน `16 / 9` หัวเรื่องแบบ `clamp()` และคำอธิบายที่จำกัดความกว้างด้วย `ch` โดยไม่ใช้ `@media` query เลย แต่ยังดูสมดุลตั้งแต่ความกว้าง `320px` ถึง `1280px`

## 9. Quiz

1. หน่วย `rem` อ้างอิงขนาดตัวอักษรของส่วนใด?
   - A. Element แม่ (Parent element)
   - B. Root element (`<html>`)
   - C. ความกว้างของหน้าจอ (`viewport`)
   - D. ขนาดของรูปภาพที่ใกล้ที่สุด

2. ข้อใดคือความหมายของ `width: min(100% - 2rem, 72rem)`?
   - A. กว้าง `72rem` เสมอไม่ว่าหน้าจอจะเล็กแค่ไหน
   - B. กว้างเท่ากับ `100%` บวกเพิ่มอีก `2rem`
   - C. เลือกค่าที่น้อยกว่าระหว่าง `100% - 2rem` กับ `72rem`
   - D. กำหนดความกว้างต่ำสุดไว้ที่ `72rem`

3. หน่วยใดเหมาะที่สุดสำหรับจำกัดความยาวบรรทัดของย่อหน้าบทความให้อ่านง่าย?
   - A. `vw`
   - B. `vh`
   - C. `ch`
   - D. `%`

**เฉลย:** 1-B, 2-C, 3-C

## 10. Summary

การเลือกหน่วย CSS ที่เหมาะสม (`rem`, `%`, `ch`) ร่วมกับ sizing constraints (`min()`, `max()`, `clamp()`) และ `aspect-ratio` ช่วยให้ layout ยืดหยุ่นตามขนาดหน้าจอและการตั้งค่าของผู้ใช้ โดยลดการเขียน media queries ที่ไม่จำเป็นและป้องกันปัญหา overflow
