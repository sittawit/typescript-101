# CSS Box Model และการจัดระยะ

## 1. Learning Objectives

เมื่อจบบทเรียนนี้ ผู้เรียนสามารถ:
- อธิบายองค์ประกอบทั้ง 4 ชั้นของ CSS Box Model (Content, Padding, Border, Margin) ได้
- คำนวณขนาดรวมของ element ภายใต้ `content-box` และ `border-box` ได้ถูกต้อง
- เลือกใช้ `padding`, `margin` และ `gap` ให้เหมาะกับหน้าที่ของระยะห่างแต่ละแบบ
- ตรวจสอบ Box Model Diagram และค่า `computed` ผ่าน Browser DevTools ได้

## 2. Prerequisites

- จบสัปดาห์ที่ 1 (`HTML & CSS Foundations`): เข้าใจการเชื่อม external stylesheet, class selectors และ cascade/inheritance
- เปิดและตรวจสอบ Styles panel ใน Browser DevTools ได้

## 3. Concept

ทุก element ที่ Browser แสดงผลบนหน้าเว็บจะถูกมองเป็น **กล่องสี่เหลี่ยม (Box)** ซึ่งประกอบด้วย 4 ชั้นจากด้านในออกด้านนอก:

1. **Content**: พื้นที่แสดงข้อความ รูปภาพ หรือ child elements
2. **Padding**: ระยะห่างภายในระหว่าง Content กับเส้นขอบ (โปร่งแสงและรับสี `background-color` ของกล่อง)
3. **Border**: เส้นขอบรอบ Padding และ Content
4. **Margin**: ระยะห่างภายนอกระหว่างกล่องนี้กับกล่องอื่น (โปร่งแสงเสมอ ไม่รับสีพื้นหลัง)

### `content-box` vs `border-box`

ค่าเริ่มต้นของ CSS คือ `box-sizing: content-box` ซึ่งหมายความว่า `width` ที่เรากำหนดจะนับเฉพาะ **Content** เท่านั้น เมื่อเพิ่ม `padding` หรือ `border` ขนาดจริงของกล่องจะบวมออก

ตัวอย่างกล่องที่ตั้ง `width: 300px; padding: 20px; border: 2px solid;`:
- **`content-box` (ค่าเริ่มต้น)**: ความกว้างจริง = `300 + (20 × 2) + (2 × 2) = 344px`
- **`border-box` (แนะนำ)**: ความกว้างจริง = `300px` พอดี (Content จะหดเหลือ `256px` เพื่อให้รวม padding และ border แล้วไม่เกิน `300px`)

### Margin Collapse (การยุบรวม Margin แนวตั้ง)

เมื่อ block elements สองตัววางต่อกันในแนวตั้ง `margin-bottom` ของตัวบนกับ `margin-top` ของตัวล่างจะ **ยุบรวมกัน** โดยใช้ค่าที่มากกว่าแทนที่จะบวกกัน (เช่น `24px` กับ `16px` จะห่างกัน `24px` ไม่ใช่ `40px`) แต่ใน Flexbox/Grid หรือเมื่อใช้ `gap` จะไม่เกิด Margin Collapse

## 4. Syntax / Code Examples

### โครงสร้าง HTML ตัวอย่าง

```html
<article class="profile-card">
  <h2 class="profile-name">กานดา ใจดี</h2>
  <p class="profile-role">Frontend Developer</p>
  <p class="profile-bio">ฝึกสร้างเว็บด้วย HTML, CSS และ TypeScript อย่างเป็นระบบ</p>
</article>
```

### CSS Reset สำหรับ `border-box` และการจัดระยะ Card

```css
/* กำหนดให้ทุก element คำนวณขนาดรวม padding และ border */
*,
*::before,
*::after {
  box-sizing: border-box;
}

.profile-card {
  width: min(100%, 22rem);
  margin-inline: auto;
  padding: 1.5rem;
  border: 1px solid #d7dce5;
  border-radius: 1rem;
  background-color: #ffffff;
}

.profile-name {
  margin-top: 0;
  margin-bottom: 0.25rem;
}

.profile-role {
  margin-top: 0;
  margin-bottom: 1rem;
  color: #596579;
}

.profile-bio {
  margin: 0;
  line-height: 1.6;
}
```

### เปรียบเทียบหน้าที่ของ `padding`, `margin` และ `gap`

| Property | ตำแหน่ง | ใช้เมื่อ |
|---|---|---|
| `padding` | ภายในเส้นขอบ | ต้องการพื้นที่หายใจรอบเนื้อหา เช่น ในปุ่ม, card, input |
| `margin` | ภายนอกเส้นขอบ | ต้องการดันระยะห่างระหว่างกล่อง หรือจัดกึ่งกลางด้วย `margin-inline: auto` |
| `gap` | ช่องว่างระหว่าง item | ใช้ใน Flex/Grid container เพื่อคุมระยะห่างระหว่างลูกให้สม่ำเสมอโดยไม่เกิด Margin Collapse |

## 5. Guided Practice

1. สร้างโฟลเดอร์ `week-02-box-model` ใน VS Code แล้วสร้างไฟล์ `index.html` และ `styles.css`
2. ใส่ `<article class="profile-card">` ตามตัวอย่างด้านบนแล้วเชื่อม `styles.css`
3. เปิดใน Browser แล้วเปิด **DevTools > Elements > Computed** เพื่อดูแผนภาพ Box Model (สีส้ม = Margin, สีเขียว = Padding, สีฟ้า = Content)
4. ลองปิดกฎ `box-sizing: border-box;` ใน DevTools แล้วสังเกตว่าขนาดรวมของ `.profile-card` เปลี่ยนไปอย่างไร
5. ลองเปลี่ยน `padding` เป็น `2rem` และ `margin-inline: auto` แล้วปรับความกว้างหน้าต่าง Browser เพื่อดูการจัดกึ่งกลาง

## 6. Common Mistakes

- คิดว่า `width: 100%` รวม `padding` และ `border` โดยอัตโนมัติ (ถ้าไม่ได้ตั้ง `box-sizing: border-box` กล่องจะล้น container)
- ใช้ `margin` แทน `padding` เพื่อเว้นระยะภายในกล่อง ทำให้สีพื้นหลังหรือเส้นขอบไม่คลุมพื้นที่นั้น
- ใส่ `margin` ทั้งด้านบนและด้านล่างซ้ำซ้อนโดยไม่เข้าใจ Margin Collapse
- ใช้ `margin` ค่าติดลบ (negative margin) เพื่อชดเชย layout ที่คำนวณขนาดผิดพลาดตั้งแต่แรก

## 7. Exercises

1. เพิ่ม `box-sizing: border-box` แบบ global และสร้าง `.profile-card` กว้างไม่เกิน `24rem` ที่มี `padding: 1.5rem` และ `border: 1px solid`
2. เพิ่มส่วนรายการทักษะ (`<ul>`) ใน card และปรับระยะห่างระหว่างหัวข้อกับรายการให้สม่ำเสมอโดยไม่มี margin ส่วนเกินที่ขอบล่างสุดของ card
3. ทดลองเปลี่ยน `padding` แบบ 1 ค่า (`1.5rem`), 2 ค่า (`1rem 1.5rem`) และ 4 ค่า (`1rem 1.5rem 2rem 1.5rem`) แล้วสังเกตผลใน Box Model Diagram

## 8. Challenge

สร้าง Card ที่มีรูปภาพปก (banner image) ชิดขอบบน ซ้าย และขวาของ Card เต็มความกว้างโดยไม่มีช่องว่าง แต่ข้อความด้านล่างรูปยังคงมี `padding: 1.5rem` ล้อมรอบ และตัว Card ไม่ล้นหน้าจอบน viewport กว้าง `320px`

## 9. Quiz

1. เมื่อกำหนด `box-sizing: border-box; width: 320px; padding: 16px; border: 2px solid;` ความกว้างรวมของกล่องบนหน้าจอจะเป็นเท่าใด?
   - A. `356px`
   - B. `352px`
   - C. `320px`
   - D. `284px`

2. ข้อใดคือความแตกต่างระหว่าง `padding` กับ `margin`?
   - A. `padding` อยู่ภายนอก border ส่วน `margin` อยู่ภายใน
   - B. `padding` รับสี `background-color` ของกล่องได้ ส่วน `margin` โปร่งแสงเสมอ
   - C. `margin` ใช้ได้เฉพาะกับข้อความเท่านั้น
   - D. `padding` เกิด Margin Collapse ในแนวตั้งเสมอ

3. `margin-inline: auto;` มักใช้เพื่อทำอะไร?
   - A. ล้าง padding ทั้งหมดของ element
   - B. จัด block element ที่มีขนาดความกว้างจำกัดให้อยู่กึ่งกลางแนวนอน
   - C. ทำให้ element ขยายเต็มความสูงหน้าจอ
   - D. ป้องกันการเกิด Scrollbar แนวตั้ง

**เฉลย:** 1-C, 2-B, 3-B

## 10. Summary

CSS Box Model แบ่งกล่องออกเป็น Content, Padding, Border และ Margin การตั้ง `box-sizing: border-box` เป็นค่าเริ่มต้นช่วยให้คุมขนาดกล่องได้แม่นยำไม่ล้นพื้นที่ จากนั้นเลือกใช้ `padding` สำหรับระยะภายใน `margin` สำหรับระยะภายนอก และ `gap` สำหรับช่องว่างระหว่างรายการใน Flex/Grid
