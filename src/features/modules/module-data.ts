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
    description: 'Primitive Types, Literal Types, Type Narrowing และการออกแบบข้อมูลให้ชัดเจน',
    duration: 'ประมาณ 1 สัปดาห์', status: 'upcoming', outcomes: [], lessons: [],
  },
  {
    number: 3, slug: 'functions-and-advanced-types', title: 'Functions & Advanced Types',
    description: 'Function Types, Interface, Union, Generics และ Utility Types',
    duration: 'ประมาณ 1 สัปดาห์', status: 'upcoming', outcomes: [], lessons: [],
  },
  {
    number: 4, slug: 'dom-manipulation-events', title: 'DOM Manipulation & Events',
    description: 'เชื่อม TypeScript กับ Browser DOM, Events และ Element Types',
    duration: 'ประมาณ 1 สัปดาห์', status: 'upcoming', outcomes: [], lessons: [],
  },
  {
    number: 5, slug: 'forms-and-validation', title: 'Forms & Validation',
    description: 'จัดการ Form Input, Validation และแสดงข้อผิดพลาดอย่างเหมาะสม',
    duration: 'ประมาณ 1 สัปดาห์', status: 'upcoming', outcomes: [], lessons: [],
  },
  {
    number: 6, slug: 'modules-and-project-structure', title: 'Modules & Project Structure',
    description: 'Import, Export, แยกความรับผิดชอบ และจัดโครงสร้างแอปพลิเคชัน',
    duration: 'ประมาณ 1 สัปดาห์', status: 'upcoming', outcomes: [], lessons: [],
  },
  {
    number: 7, slug: 'asynchronous-typescript', title: 'Asynchronous TypeScript',
    description: 'Promise, Async/Await, Error Handling และการจัดการงานแบบไม่พร้อมกัน',
    duration: 'ประมาณ 1 สัปดาห์', status: 'upcoming', outcomes: [], lessons: [],
  },
  {
    number: 8, slug: 'rest-api-data-management', title: 'REST API & Data Management',
    description: 'Fetch API, JSON, การตรวจสอบข้อมูลจาก API และการจัดการสถานะ',
    duration: 'ประมาณ 1 สัปดาห์', status: 'upcoming', outcomes: [], lessons: [],
  },
  {
    number: 9, slug: 'architecture-and-testing', title: 'Architecture & Testing',
    description: 'Application State, LocalStorage, Debugging และ Automated Testing',
    duration: 'ประมาณ 1 สัปดาห์', status: 'upcoming', outcomes: [], lessons: [],
  },
  {
    number: 10, slug: 'production-and-capstone', title: 'Production & Capstone',
    description: 'Build, Environment, Deployment และโปรเจกต์สรุปหลักสูตร',
    duration: 'ประมาณ 1–2 สัปดาห์', status: 'upcoming', outcomes: [], lessons: [],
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
