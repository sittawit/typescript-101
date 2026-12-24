export type AppRoute =
  | { name: 'home' }
  | { name: 'modules' }
  | { name: 'tools' }
  | { name: 'module-detail'; slug: string }
  | { name: 'lesson-detail'; slug: string }
  | { name: 'project-detail'; slug: string }
  | { name: 'instructor-rubric' }
  | { name: 'not-found' };

export function resolveRoute(pathname: string): AppRoute {
  const path = pathname.replace(/\/+$/, '') || '/';

  if (path === '/') return { name: 'home' };
  if (path === '/modules') return { name: 'modules' };
  if (path === '/tools') return { name: 'tools' };
  if (path === '/instructor-rubric') return { name: 'instructor-rubric' };

  const moduleMatch = path.match(/^\/modules\/([a-z0-9-]+)$/);
  if (moduleMatch?.[1]) return { name: 'module-detail', slug: moduleMatch[1] };

  const lessonMatch = path.match(/^\/lessons\/([a-z0-9-]+)$/);
  if (lessonMatch?.[1]) return { name: 'lesson-detail', slug: lessonMatch[1] };

  const projectMatch = path.match(/^\/projects\/([a-z0-9-]+)$/);
  if (projectMatch?.[1]) return { name: 'project-detail', slug: projectMatch[1] };

  return { name: 'not-found' };
}

export function navigate(path: string): void {
  const normalizedPath = path.replace(/\/+$/, '') || '/';
  window.location.hash = '#' + normalizedPath;
}
