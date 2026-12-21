export interface LessonSummary {
  slug: string;
  title: string;
  duration: string;
  description: string;
}

export interface CourseModule {
  number: number;
  slug: string;
  title: string;
  description: string;
  duration: string;
  status: 'available' | 'upcoming';
  outcomes: string[];
  lessons: LessonSummary[];
}

export const courseModules: CourseModule[] = [
  {
    number: 1,
    slug: 'javascript-to-typescript',
    title: 'JavaScript to TypeScript',
    description: 'เชื่อมโยงความรู้ JavaScript เดิมเข้ากับ TypeScript เข้าใจบทบาทของ Type Checker และเริ่มเปลี่ยนโค้ด JavaScript ให้ปลอดภัยขึ้น',
    duration: 'ประมาณ 1 สัปดาห์',
    status: 'available',
    outcomes: [
      'อธิบายความแตกต่างระหว่าง JavaScript และ TypeScript ได้',
      'แยก Type Checking, Runtime Validation และ Runtime Error ได้',
      'เข้าใจขั้นตอน Type Checking และ Compilation',
      'ใช้ Type Inference และ Type Annotation ได้',
      'กำหนด Function Types และ Interface ได้',
      'แปลงฟังก์ชัน JavaScript เป็น TypeScript และแก้ Diagnostic ได้',
    ],
    lessons: [
      { slug: '01-01-why-typescript', title: 'ทำไมต้องใช้ TypeScript', duration: '35 นาที', description: 'เข้าใจปัญหาที่ TypeScript ช่วยแก้และสิ่งที่ TypeScript ไม่ได้ทำ' },
      { slug: '01-02-typescript-workflow', title: 'รู้จัก TypeScript Workflow', duration: '40 นาที', description: 'Compiler, Type Checker และการทำงานร่วมกับ JavaScript' },
      { slug: '01-03-inference-and-annotations', title: 'Type Inference และ Type Annotations', duration: '45 นาที', description: 'ให้ TypeScript อนุมาน Type หรือระบุ Type เองเมื่อจำเป็น' },
      { slug: '01-04-convert-javascript', title: 'Workshop: เปลี่ยน JavaScript เป็น TypeScript', duration: '60 นาที', description: 'ฝึกแปลงฟังก์ชันและข้อมูลจาก JavaScript เดิม' },
    ],
  },
  {
    number: 2, slug: 'type-system-fundamentals', title: 'Type System Fundamentals',
    description: 'Primitive, Literal, Array, Object, Union Types และ Type Narrowing',
    duration: 'ประมาณ 1 สัปดาห์', status: 'available',
    outcomes: [
      'เลือก Primitive และ Literal Types ได้',
      'กำหนด Type ให้ Array และ Object ได้',
      'ใช้ Union และ Type Narrowing ได้',
    ],
    lessons: [
      { slug: '02-01-primitive-types', title: 'Primitive Types และ Literal Types', duration: '35 นาที', description: 'กำหนด string, number, boolean และจำกัดค่าด้วย Literal Union' },
      { slug: '02-02-arrays-objects', title: 'Arrays และ Object Types', duration: '40 นาที', description: 'กำหนดโครงสร้างข้อมูลด้วย Array, Object และ Optional Properties' },
      { slug: '02-03-union-narrowing', title: 'Union Types และ Type Narrowing', duration: '45 นาที', description: 'รองรับหลาย Type ด้วย typeof, in และ Discriminated Union' },
    ],
  },
  {
    number: 3, slug: 'functions-and-advanced-types', title: 'Functions & Advanced Types',
    description: 'Function Types, Interface, Type Alias, Generics และ Utility Types',
    duration: 'ประมาณ 1 สัปดาห์', status: 'available',
    outcomes: [
      'กำหนด Function และ Callback Types ได้',
      'เลือก Interface และ Type Alias ได้',
      'สร้าง Generic Function และใช้ Utility Types ได้',
    ],
    lessons: [
      { slug: '03-01-function-types-callbacks', title: 'Function Types และ Callback', duration: '40 นาที', description: 'กำหนด Function Contract, Optional Parameters และ Callback Types' },
      { slug: '03-02-interfaces-type-aliases', title: 'Interface และ Type Alias', duration: '40 นาที', description: 'ใช้ Interface, extends, Union และ Type Composition' },
      { slug: '03-03-generics-utility-types', title: 'Generics และ Utility Types', duration: '50 นาที', description: 'รักษาความสัมพันธ์ของ Type ด้วย Generic และปรับ Type ด้วย Partial, Pick, Omit, Record' },
    ],
  },
  {
    number: 4, slug: 'dom-manipulation-events', title: 'DOM Manipulation & Events',
    description: 'เลือก DOM Types, จัดการ null, Events และสร้าง UI ด้วย DOM APIs',
    duration: 'ประมาณ 1 สัปดาห์', status: 'available',
    outcomes: [
      'เลือก Element Types และตรวจ null ได้',
      'จัดการ Event Types ได้',
      'สร้างและอัปเดต DOM อย่างปลอดภัยได้',
    ],
    lessons: [
      { slug: '04-01-selecting-dom-elements', title: 'เลือก DOM Elements และ Null Safety', duration: '40 นาที', description: 'querySelector, HTMLElement และการจัดการ null' },
      { slug: '04-02-events-and-event-target', title: 'Events และ EventTarget', duration: '45 นาที', description: 'addEventListener, currentTarget และ Type Narrowing' },
      { slug: '04-03-rendering-dom-safely', title: 'สร้างและอัปเดต DOM อย่างปลอดภัย', duration: '45 นาที', description: 'createElement, append, replaceChildren และ textContent' },
    ],
  },
  {
    number: 5, slug: 'forms-and-validation', title: 'Forms & Validation',
    description: 'อ่าน FormData, ตรวจสอบข้อมูล และสร้าง Feedback ที่เข้าถึงได้',
    duration: 'ประมาณ 1 สัปดาห์', status: 'available',
    outcomes: [
      'อ่าน FormData และ Input Types ได้',
      'สร้าง Validation Rules ได้',
      'แสดง Error Feedback ที่เข้าถึงได้',
    ],
    lessons: [
      { slug: '05-01-form-elements-formdata', title: 'Form Elements และ FormData', duration: '40 นาที', description: 'Submit Event, preventDefault, FormData และแปลงค่าดิบ' },
      { slug: '05-02-validation-rules', title: 'Validation Rules และ Error Types', duration: '45 นาที', description: 'Required, Length, Email, Range และ Validation Result' },
      { slug: '05-03-accessible-form-feedback', title: 'Error Feedback และ Accessibility', duration: '40 นาที', description: 'aria-invalid, aria-describedby, live region และ focus management' },
    ],
  },
  {
    number: 6, slug: 'modules-and-project-structure', title: 'Modules & Project Structure',
    description: 'ES Modules, Import/Export, Separation of Concerns และ npm Scripts',
    duration: 'ประมาณ 1 สัปดาห์', status: 'available',
    outcomes: [
      'ใช้ Named และ Default Exports ได้',
      'จัดโครงสร้างตาม Responsibility ได้',
      'แยก Domain Logic ออกจาก UI ได้',
    ],
    lessons: [
      { slug: '06-01-es-modules-import-export', title: 'ES Modules: Import และ Export', duration: '40 นาที', description: 'Named Export, Type-only Import และ Module Boundaries' },
      { slug: '06-02-project-structure', title: 'Project Structure และ Separation of Concerns', duration: '45 นาที', description: 'แยก Domain, Services, Features และ UI ตามหน้าที่' },
      { slug: '06-03-configuration-build-scripts', title: 'Configuration และ npm Scripts', duration: '40 นาที', description: 'tsconfig, Vite Config, Scripts และ Frontend Environment Variables' },
    ],
  },
  {
    number: 7, slug: 'asynchronous-typescript', title: 'Asynchronous TypeScript',
    description: 'Promise, Async/Await, Error Handling, Loading และ Cancellation',
    duration: 'ประมาณ 1 สัปดาห์', status: 'available',
    outcomes: [
      'อธิบาย Promise<T> ได้',
      'ใช้ Async/Await และ Error Handling ได้',
      'จัดการ Cancellation และ Race Conditions ได้',
    ],
    lessons: [
      { slug: '07-01-promises-and-types', title: 'Promise และ Generic Promise', duration: '40 นาที', description: 'Promise States, Generic Promise และ Rejection' },
      { slug: '07-02-async-await-errors', title: 'Async/Await และ Error Handling', duration: '45 นาที', description: 'await, try/catch, unknown Error และ Promise.all' },
      { slug: '07-03-async-ui-cancellation', title: 'Loading State และ Request Cancellation', duration: '40 นาที', description: 'AbortController, Race Conditions และ Stale Responses' },
    ],
  },
  {
    number: 8, slug: 'rest-api-data-management', title: 'REST API & Data Management',
    description: 'Fetch, HTTP, JSON Runtime Validation และ Data States',
    duration: 'ประมาณ 1 สัปดาห์', status: 'available',
    outcomes: [
      'ใช้ Fetch และตรวจ HTTP Status ได้',
      'Validate JSON ด้วย Type Guards ได้',
      'จัดการ Loading, Error, Empty และ Success ได้',
    ],
    lessons: [
      { slug: '08-01-http-fetch-rest', title: 'HTTP และ Fetch API', duration: '40 นาที', description: 'HTTP Methods, Headers, Status Codes และ Response' },
      { slug: '08-02-json-runtime-validation', title: 'JSON และ Runtime Validation', duration: '45 นาที', description: 'unknown, Type Guards และการตรวจข้อมูลจากภายนอก' },
      { slug: '08-03-api-ui-data-states', title: 'API Data States และ Data Mapping', duration: '45 นาที', description: 'Loading, Error, Empty, Success และ DTO Mapping' },
    ],
  },
  {
    number: 9, slug: 'architecture-and-testing', title: 'Architecture & Testing',
    description: 'Application State, LocalStorage, Unit Tests และ Debugging',
    duration: 'ประมาณ 1 สัปดาห์', status: 'available',
    outcomes: [
      'ออกแบบ State Transitions ได้',
      'Validate LocalStorage ได้',
      'เขียน Unit Tests และ Debug ได้',
    ],
    lessons: [
      { slug: '09-01-application-state', title: 'Application State และ State Transitions', duration: '40 นาที', description: 'Single Source of Truth, Immutable Updates และ Reducer' },
      { slug: '09-02-localstorage-persistence', title: 'LocalStorage และ Persistence', duration: '40 นาที', description: 'Storage API, JSON Parse, Runtime Validation และ Versioning' },
      { slug: '09-03-unit-testing-debugging', title: 'Unit Testing และ Debugging', duration: '45 นาที', description: 'Arrange-Act-Assert, Edge Cases, Breakpoints และ Regression' },
    ],
  },
  {
    number: 10, slug: 'production-and-capstone', title: 'Production & Capstone',
    description: 'Production Build, Environment, Deployment และ Final Project',
    duration: 'ประมาณ 1–2 สัปดาห์', status: 'available',
    outcomes: [
      'สร้าง Quality Gate และ Production Build ได้',
      'เตรียม Environment และ Deployment อย่างปลอดภัยได้',
      'วางแผน พัฒนา ทดสอบ และนำเสนอ Capstone ได้',
    ],
    lessons: [
      { slug: '10-01-production-build-quality', title: 'Production Build และ Quality Gate', duration: '40 นาที', description: 'Type Check, Lint, Tests, Build และ Bundle Inspection' },
      { slug: '10-02-environment-deployment-security', title: 'Environment, Deployment และ Security', duration: '45 นาที', description: 'Vite Environment Variables, Static Hosting, HTTPS และ Client Security' },
      { slug: '10-03-capstone-planning-delivery', title: 'Capstone: Plan, Build & Deliver', duration: '60 นาที', description: 'Requirement, User Stories, Data Model, Test Plan, Demo และ Handover' },
    ],
  },
];

export function findModuleBySlug(slug: string): CourseModule | undefined {
  return courseModules.find((courseModule) => courseModule.slug === slug);
}

export function findLesson(slug: string): { courseModule: CourseModule; lesson: LessonSummary; index: number } | undefined {
  for (const courseModule of courseModules) {
    const index = courseModule.lessons.findIndex((lesson) => lesson.slug === slug);
    const lesson = courseModule.lessons[index];

    if (lesson) {
      return { courseModule, lesson, index };
    }
  }

  return undefined;
}
