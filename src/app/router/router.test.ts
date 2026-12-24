import { describe, expect, it } from 'vitest';
import { resolveRoute } from './router';

describe('resolveRoute', () => {
  it('resolves the home and module index routes', () => {
    expect(resolveRoute('/')).toEqual({ name: 'home' });
    expect(resolveRoute('/modules')).toEqual({ name: 'modules' });
    expect(resolveRoute('/tools')).toEqual({ name: 'tools' });
  });

  it('resolves module and lesson detail routes', () => {
    expect(resolveRoute('/modules/javascript-to-typescript')).toEqual({
      name: 'module-detail',
      slug: 'javascript-to-typescript',
    });
    expect(resolveRoute('/lessons/01-01-why-typescript')).toEqual({
      name: 'lesson-detail',
      slug: '01-01-why-typescript',
    });
    expect(resolveRoute('/projects/01-personal-profile-website')).toEqual({
      name: 'project-detail',
      slug: '01-personal-profile-website',
    });
    expect(resolveRoute('/instructor-rubric')).toEqual({
      name: 'instructor-rubric',
    });
  });

  it('normalizes trailing slashes and rejects unknown paths', () => {
    expect(resolveRoute('/modules/')).toEqual({ name: 'modules' });
    expect(resolveRoute('/unknown')).toEqual({ name: 'not-found' });
  });
});
