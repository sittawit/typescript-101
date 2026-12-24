export type TaskPriority = 'low' | 'medium' | 'high';
export type FilterMode = 'all' | 'active' | 'completed';

export interface TaskItem {
  readonly id: number;
  title: string;
  priority: TaskPriority;
  completed: boolean;
}

export type TaskField = 'title' | 'priority';
export type TaskFormErrors = Partial<Record<TaskField, string>>;

export type ValidationResult =
  | { ok: true; data: { title: string; priority: TaskPriority } }
  | { ok: false; errors: TaskFormErrors };

function isTaskPriority(value: string): value is TaskPriority {
  return value === 'low' || value === 'medium' || value === 'high';
}

/** TODO 1: ขยายกฎการตรวจสอบใน Pure Function นี้ตามต้องการ */
export function validateTaskInput(rawTitle: string, rawPriority: string): ValidationResult {
  const errors: TaskFormErrors = {};
  const title = rawTitle.trim();

  if (title.length < 3) {
    errors.title = 'กรุณากรอกชื่องานอย่างน้อย 3 ตัวอักษร';
  }
  if (!isTaskPriority(rawPriority)) {
    errors.priority = 'ระดับความสำคัญไม่ถูกต้อง';
  }

  if (Object.keys(errors).length > 0 || !isTaskPriority(rawPriority)) {
    return { ok: false, errors };
  }

  return { ok: true, data: { title, priority: rawPriority } };
}

/** TODO 2: เชื่อม DOM Elements, FormData, Accessible Feedback, Event Delegation และ Filter */
const form = document.querySelector<HTMLFormElement>('#task-form');
const taskList = document.querySelector<HTMLUListElement>('#task-list');
const summaryEl = document.querySelector<HTMLParagraphElement>('#task-summary');

let tasks: TaskItem[] = [];
const activeFilter: FilterMode = 'all';

function renderTasks(): void {
  if (!taskList || !summaryEl) return;

  const visibleTasks = tasks.filter((task) => {
    if (activeFilter === 'active') return !task.completed;
    if (activeFilter === 'completed') return task.completed;
    return true;
  });

  const fragment = document.createDocumentFragment();
  for (const task of visibleTasks) {
    const li = document.createElement('li');
    li.dataset.taskId = String(task.id);

    const text = document.createElement('span');
    text.textContent = `[${task.priority}] ${task.title}${task.completed ? ' (เสร็จแล้ว)' : ''}`;

    li.appendChild(text);
    fragment.appendChild(li);
  }

  taskList.replaceChildren(fragment);
  const remainingCount = tasks.filter((task) => !task.completed).length;
  summaryEl.textContent = `เหลือ ${remainingCount} งาน`;
}

form?.addEventListener('submit', (event: SubmitEvent) => {
  event.preventDefault();
  const currentForm = event.currentTarget;
  if (!(currentForm instanceof HTMLFormElement)) return;

  const formData = new FormData(currentForm);
  const rawTitle = formData.get('title');
  const rawPriority = formData.get('priority');

  const result = validateTaskInput(
    typeof rawTitle === 'string' ? rawTitle : '',
    typeof rawPriority === 'string' ? rawPriority : '',
  );

  if (!result.ok) {
    // TODO 3: แสดง aria-invalid, ข้อความใน #title-error, #form-status และเรียก .focus()
    return;
  }

  tasks = [...tasks, { id: Date.now(), ...result.data, completed: false }];
  currentForm.reset();
  renderTasks();
});

renderTasks();
