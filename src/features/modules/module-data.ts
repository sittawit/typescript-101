export type CoursePhaseId =
  | 'foundations'
  | 'typescript-dom'
  | 'architecture-design'
  | 'api-production';

export interface CoursePhase {
  id: CoursePhaseId;
  number: number;
  title: string;
  weekRange: string;
  description: string;
  projectSlug?: string;
  projectTitle?: string;
}

export interface LessonSummary {
  slug: string;
  title: string;
  duration: string;
  description: string;
}

export interface CourseModule {
  number: number;
  phase: CoursePhaseId;
  slug: string;
  title: string;
  description: string;
  duration: string;
  status: 'available' | 'upcoming';
  outcomes: string[];
  lessons: LessonSummary[];
}

export const coursePhases: CoursePhase[] = [
  {
    id: 'foundations',
    number: 1,
    title: 'Phase 1: Web Foundations — HTML & CSS',
    weekRange: 'สัปดาห์ที่ 1–3',
    description: 'วางพื้นฐาน Semantic HTML, Box Model, Sizing, Typography, Flexbox, Grid และ Mobile-first Responsive Design ก่อนเข้าสู่ TypeScript',
    projectSlug: '01-personal-profile-website',
    projectTitle: 'การบ้านประจำ Phase 1: Personal Profile Website',
  },
  {
    id: 'typescript-dom',
    number: 2,
    title: 'Phase 2: TypeScript Core & Browser DOM',
    weekRange: 'สัปดาห์ที่ 4–7',
    description: 'เชื่อม JavaScript สู่ TypeScript Strict Mode, ระบบ Type, Generics และการจัดการ DOM, Events และ Forms อย่างปลอดภัย',
    projectSlug: '02-todo-application',
    projectTitle: 'การบ้านประจำ Phase 2: Intern Task Tracker',
  },
  {
    id: 'architecture-design',
    number: 3,
    title: 'Phase 3: Architecture, Design System & Tailwind CSS',
    weekRange: 'สัปดาห์ที่ 8–10',
    description: 'จัดโครงสร้างโมดูล ออกแบบ Design Tokens และ CSS Architecture แล้วต่อยอดสู่ Component Patterns ด้วย Tailwind CSS',
  },
  {
    id: 'api-production',
    number: 4,
    title: 'Phase 4: Async API, Quality & Production Capstone',
    weekRange: 'สัปดาห์ที่ 11–12',
    description: 'ทำงานกับ Async/REST API, Runtime Validation, State/Persistence, Unit Testing, Quality Gate และส่งมอบ Capstone Project',
  },
];

const lesson = (
  slug: string,
  title: string,
  duration: string,
  description: string,
): LessonSummary => ({ slug, title, duration, description });

const modules: Array<Omit<CourseModule, 'number' | 'duration'>> = [
  {
    phase: 'foundations',
    slug: 'html-css-foundations',
    title: 'HTML & CSS Foundations',
    description: 'ทบทวนโครงสร้าง HTML และเริ่ม CSS จากพื้นฐาน ตั้งแต่ selectors, specificity, cascade และ inheritance',
    status: 'available',
    outcomes: [
      'จัดโครงสร้าง HTML เชิงความหมายได้',
      'เขียนและเชื่อม external CSS ได้',
      'เข้าใจ selector, specificity, cascade และ inheritance',
      'สร้างหน้า Profile Card ด้วย HTML/CSS ได้',
    ],
    lessons: [
      lesson('01-01-html-structure', 'HTML Structure และ Semantic Elements', '40 นาที', 'จัดโครงสร้างเอกสารและเลือก semantic elements'),
      lesson('01-02-css-introduction', 'Introduction to CSS', '45 นาที', 'CSS rules, selectors, properties และ external stylesheet'),
      lesson('01-03-css-selectors-specificity', 'CSS Selectors และ Specificity', '50 นาที', 'เลือก element ด้วย selectors และเข้าใจ specificity'),
      lesson('01-04-css-cascade-inheritance', 'Cascade, Inheritance และ CSS Best Practices', '45 นาที', 'ลำดับ cascade, inheritance และการจัดระเบียบ CSS'),
    ],
  },
  {
    phase: 'foundations',
    slug: 'css-styling-box-model',
    title: 'CSS Styling & Box Model',
    description: 'เข้าใจขนาดกล่อง ระยะห่าง หน่วย CSS และ typography',
    status: 'available',
    outcomes: [
      'อธิบาย Box Model และ box-sizing ได้',
      'เลือกหน่วยและ sizing constraints ได้',
      'สร้าง typography และ visual hierarchy ได้',
    ],
    lessons: [
      lesson('02-01-css-box-model', 'CSS Box Model และการจัดระยะ', '45 นาที', 'Content, Padding, Border, Margin และ box-sizing'),
      lesson('02-02-css-sizing-units', 'CSS Units, Sizing และ Constraints', '45 นาที', 'rem, %, viewport units, min(), max(), clamp()'),
      lesson('02-03-css-typography-visual-style', 'Typography, Color และ Visual Styling', '50 นาที', 'ลำดับชั้นตัวอักษร สี contrast และ visual hierarchy'),
    ],
  },
  {
    phase: 'foundations',
    slug: 'css-layout-responsive',
    title: 'CSS Layout & Responsive Design',
    description: 'สร้าง layout ด้วย Flexbox และ Grid พร้อมออกแบบ mobile-first',
    status: 'available',
    outcomes: [
      'เลือกใช้ Flexbox และ Grid ได้',
      'สร้าง responsive layout แบบ mobile-first ได้',
      'ตรวจสอบ overflow และ usability ได้',
    ],
    lessons: [
      lesson('03-01-css-flexbox', 'Flexbox สำหรับการจัด Layout', '50 นาที', 'Main axis, cross axis, alignment และ gap'),
      lesson('03-02-css-grid', 'CSS Grid สำหรับ Layout สองมิติ', '50 นาที', 'Grid tracks, fr, minmax() และ auto-fit'),
      lesson('03-03-responsive-design', 'Responsive Design และ Media Queries', '50 นาที', 'Mobile-first, breakpoints และ accessibility'),
    ],
  },
  {
    phase: 'typescript-dom',
    slug: 'javascript-to-typescript',
    title: 'JavaScript Review & TypeScript Introduction',
    description: 'เชื่อม JavaScript เดิมเข้ากับ TypeScript เข้าใจ Type Checker และ workflow',
    status: 'available',
    outcomes: [
      'ทบทวน JavaScript ที่จำเป็นได้',
      'อธิบาย Type Checking และ Compilation ได้',
      'ใช้ Type Inference และ Annotation ได้',
      'แปลง JavaScript เป็น TypeScript ได้',
    ],
    lessons: [
      lesson('javascript-review-01', 'ทบทวน JavaScript Core Syntax', '35 นาที', 'ทบทวน variables, functions, arrays, objects และ modules'),
      lesson('01-01-why-typescript', 'ทำไมต้องใช้ TypeScript', '35 นาที', 'ปัญหาที่ TypeScript ช่วยแก้'),
      lesson('01-02-typescript-workflow', 'รู้จัก TypeScript Workflow', '40 นาที', 'Compiler, Type Checker และ JavaScript'),
      lesson('01-03-inference-and-annotations', 'Type Inference และ Type Annotations', '45 นาที', 'อนุมาน Type หรือระบุ Type เอง'),
      lesson('01-04-convert-javascript', 'Workshop: เปลี่ยน JavaScript เป็น TypeScript', '60 นาที', 'แปลงฟังก์ชันและข้อมูลจาก JavaScript'),
    ],
  },
  {
    phase: 'typescript-dom',
    slug: 'type-system-fundamentals',
    title: 'Type System Fundamentals',
    description: 'Primitive, Literal, Array, Object, Union Types และ Type Narrowing',
    status: 'available',
    outcomes: [
      'เลือก Primitive และ Literal Types ได้',
      'กำหนด Type ให้ Array และ Object ได้',
      'ใช้ Union และ Type Narrowing ได้',
    ],
    lessons: [
      lesson('02-01-primitive-types', 'Primitive Types และ Literal Types', '35 นาที', 'string, number, boolean และ Literal Union'),
      lesson('02-02-arrays-objects', 'Arrays และ Object Types', '40 นาที', 'Array, Object และ Optional Properties'),
      lesson('02-03-union-narrowing', 'Union Types และ Type Narrowing', '45 นาที', 'typeof, in และ Discriminated Union'),
    ],
  },
  {
    phase: 'typescript-dom',
    slug: 'functions-and-advanced-types',
    title: 'Functions & Advanced Types',
    description: 'Function Types, Interface, Type Alias, Generics และ Utility Types',
    status: 'available',
    outcomes: [
      'กำหนด Function และ Callback Types ได้',
      'เลือก Interface และ Type Alias ได้',
      'ใช้ Generics และ Utility Types ได้',
    ],
    lessons: [
      lesson('03-01-function-types-callbacks', 'Function Types และ Callback', '40 นาที', 'Function Contract และ Callback Types'),
      lesson('03-02-interfaces-type-aliases', 'Interface และ Type Alias', '40 นาที', 'Interface, extends, Union และ Composition'),
      lesson('03-03-generics-utility-types', 'Generics และ Utility Types', '50 นาที', 'Generic, Partial, Pick, Omit และ Record'),
    ],
  },
  {
    phase: 'typescript-dom',
    slug: 'dom-events-forms',
    title: 'DOM, Events & Forms',
    description: 'เลือก DOM Types, จัดการ Events, สร้าง UI และตรวจสอบ Form data',
    status: 'available',
    outcomes: [
      'เลือก DOM Elements และตรวจ null ได้',
      'จัดการ Event Types ได้',
      'สร้าง DOM อย่างปลอดภัยได้',
      'อ่าน FormData และสร้าง validation ได้',
    ],
    lessons: [
      lesson('04-01-selecting-dom-elements', 'เลือก DOM Elements และ Null Safety', '40 นาที', 'querySelector และ null'),
      lesson('04-02-events-and-event-target', 'Events และ EventTarget', '45 นาที', 'addEventListener และ Type Narrowing'),
      lesson('04-03-rendering-dom-safely', 'สร้างและอัปเดต DOM อย่างปลอดภัย', '45 นาที', 'createElement และ textContent'),
      lesson('05-01-form-elements-formdata', 'Form Elements และ FormData', '40 นาที', 'Submit Event และ FormData'),
      lesson('05-02-validation-rules', 'Validation Rules และ Error Types', '45 นาที', 'Validation Rules และ Results'),
      lesson('05-03-accessible-form-feedback', 'Error Feedback และ Accessibility', '40 นาที', 'ARIA, live region และ focus management'),
    ],
  },
  {
    phase: 'architecture-design',
    slug: 'modules-and-component-architecture',
    title: 'Modules & Component Architecture',
    description: 'จัดโครงสร้างโปรเจกต์ด้วย ES Modules แยกความรับผิดชอบและ component boundaries',
    status: 'available',
    outcomes: [
      'ใช้ Import และ Export ได้',
      'จัดโครงสร้างตาม Responsibility ได้',
      'แยก Domain Logic ออกจาก UI ได้',
    ],
    lessons: [
      lesson('06-01-es-modules-import-export', 'ES Modules: Import และ Export', '40 นาที', 'Named Export และ Module Boundaries'),
      lesson('06-02-project-structure', 'Project Structure และ Separation of Concerns', '45 นาที', 'แยก Domain, Services, Features และ UI'),
      lesson('06-03-configuration-build-scripts', 'Configuration และ npm Scripts', '40 นาที', 'tsconfig, Vite และ Scripts'),
    ],
  },
  {
    phase: 'architecture-design',
    slug: 'design-system-fundamentals',
    title: 'Design System Fundamentals',
    description: 'วางหลักการออกแบบ สร้าง Design Tokens และจัดระเบียบ CSS architecture',
    status: 'available',
    outcomes: [
      'อธิบายองค์ประกอบ Design System ได้',
      'ออกแบบ primitive และ semantic tokens ได้',
      'จัด CSS layers และ component styles ได้',
    ],
    lessons: [
      lesson('design-system-01-principles', 'Design System คืออะไร', '45 นาที', 'Principles, tokens, components และ guidelines'),
      lesson('design-system-02-css-variables-tokens', 'Design Tokens และ CSS Custom Properties', '50 นาที', 'Primitive/semantic tokens และ theme switching'),
      lesson('design-system-03-css-architecture', 'CSS Architecture และ Component Styling', '50 นาที', 'Base, layout, components และ cascade layers'),
    ],
  },
  {
    phase: 'architecture-design',
    slug: 'component-library-tailwind',
    title: 'Component Library & Tailwind CSS',
    description: 'นำ CSS ที่เข้าใจแล้วมาใช้กับ Tailwind สร้าง component patterns และ responsive UI',
    status: 'available',
    outcomes: [
      'อธิบาย utility-first ได้',
      'แปลง CSS เป็น utilities ได้',
      'สร้าง component patterns ได้',
      'ใช้ responsive variants และ tokens ได้',
    ],
    lessons: [
      lesson('tailwind-01-utility-first', 'แนวคิด Utility-first และ Tailwind CSS', '50 นาที', 'แปลง CSS declarations เป็น utility classes'),
      lesson('tailwind-02-components-and-patterns', 'สร้าง Component Patterns ด้วย Tailwind', '50 นาที', 'Button, Card, Form field และ variants'),
      lesson('tailwind-03-responsive-design-system', 'Tailwind Responsive, States และ Design System', '50 นาที', 'Responsive/state variants, tokens และ accessibility'),
    ],
  },
  {
    phase: 'api-production',
    slug: 'api-quality-security',
    title: 'API, Quality & Security',
    description: 'ทำงาน asynchronous เชื่อม REST API ตรวจข้อมูล ทดสอบและ debug แอปพลิเคชัน',
    status: 'available',
    outcomes: [
      'ใช้ Promise และ Async/Await ได้',
      'เรียก API และตรวจ HTTP status ได้',
      'validate JSON runtime ได้',
      'เขียน Unit Tests และ debug ได้',
    ],
    lessons: [
      lesson('07-01-promises-and-types', 'Promise และ Generic Promise', '40 นาที', 'Promise States และ Rejection'),
      lesson('07-02-async-await-errors', 'Async/Await และ Error Handling', '45 นาที', 'try/catch และ unknown Error'),
      lesson('07-03-async-ui-cancellation', 'Loading State และ Request Cancellation', '40 นาที', 'AbortController และ Race Conditions'),
      lesson('08-01-http-fetch-rest', 'HTTP และ Fetch API', '40 นาที', 'HTTP Methods, Status Codes และ Response'),
      lesson('08-02-json-runtime-validation', 'JSON และ Runtime Validation', '45 นาที', 'unknown และ Type Guards'),
      lesson('08-03-api-ui-data-states', 'API Data States และ Data Mapping', '45 นาที', 'Loading, Error, Empty และ Success'),
      lesson('09-01-application-state', 'Application State และ State Transitions', '40 นาที', 'Single Source of Truth และ Reducer'),
      lesson('09-02-localstorage-persistence', 'LocalStorage และ Persistence', '40 นาที', 'Storage API และ Runtime Validation'),
      lesson('09-03-unit-testing-debugging', 'Unit Testing และ Debugging', '45 นาที', 'Arrange-Act-Assert และ Regression'),
    ],
  },
  {
    phase: 'api-production',
    slug: 'production-and-capstone',
    title: 'Production & Capstone',
    description: 'ตรวจคุณภาพ สร้าง production build เตรียม deployment และส่งมอบ Capstone Project',
    status: 'available',
    outcomes: [
      'สร้าง Quality Gate และ Production Build ได้',
      'เตรียม Environment และ Deployment ได้',
      'วางแผน พัฒนา ทดสอบ และนำเสนอ Capstone ได้',
    ],
    lessons: [
      lesson('10-01-production-build-quality', 'Production Build และ Quality Gate', '40 นาที', 'Type Check, Lint, Tests และ Build'),
      lesson('10-02-environment-deployment-security', 'Environment, Deployment และ Security', '45 นาที', 'Environment Variables, Static Hosting และ HTTPS'),
      lesson('10-03-capstone-planning-delivery', 'Capstone: Plan, Build & Deliver', '60 นาที', 'Requirement, Test Plan, Demo และ Handover'),
    ],
  },
];

export const courseModules: CourseModule[] = modules.map((item, index) => ({
  ...item,
  number: index + 1,
  duration: 'สัปดาห์ที่ ' + (index + 1),
}));

export function findModuleBySlug(slug: string): CourseModule | undefined {
  return courseModules.find((item) => item.slug === slug);
}

export function findLesson(
  slug: string,
): { courseModule: CourseModule; lesson: LessonSummary; index: number } | undefined {
  for (const courseModule of courseModules) {
    const index = courseModule.lessons.findIndex((item) => item.slug === slug);
    const lessonItem = courseModule.lessons[index];
    if (lessonItem) return { courseModule, lesson: lessonItem, index };
  }
  return undefined;
}
