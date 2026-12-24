import './styles/theme.css';
import './styles/base.css';
import './styles/learning-content.css';
import { renderApp } from './app/render';
import { navigate } from './app/router/router';
import { updateScrollProgress } from './app/scroll-progress';
import { applyTheme, getStoredTheme, setTheme } from './app/theme';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Application root element "#app" was not found.');
}

function handleNavigation(event: MouseEvent): void {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }

  const target = event.target;
  if (!(target instanceof Element)) return;

  const link = target.closest<HTMLAnchorElement>('a[href]');
  if (!link || link.target === '_blank' || link.hasAttribute('download')) return;

  const url = new URL(link.href);
  if (url.origin !== window.location.origin) return;
  if (url.hash && !url.hash.startsWith('#/')) {
    event.preventDefault();
    const targetSection = document.getElementById(url.hash.slice(1));
    if (targetSection) {
      const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
      const top = targetSection.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }

    const sidebarNav = link.closest('[data-sidebar-nav]');
    if (sidebarNav) {
      for (const item of sidebarNav.querySelectorAll<HTMLAnchorElement>('[data-sidebar-link]')) {
        const isSelected = item === link;
        item.classList.toggle('bg-brand-50', isSelected);
        item.classList.toggle('font-semibold', isSelected);
        item.classList.toggle('text-brand-700', isSelected);
        item.classList.toggle('text-muted', !isSelected);
        item.classList.toggle('hover:bg-canvas', !isSelected);
        item.classList.toggle('hover:text-ink-950', !isSelected);
        if (isSelected) {
          item.setAttribute('aria-current', 'location');
        } else {
          item.removeAttribute('aria-current');
        }
      }
      const details = sidebarNav.querySelector('details');
      if (details) details.open = false;
    }
    return;
  }

  event.preventDefault();
  const targetPath = url.hash.startsWith('#/') ? url.hash.slice(1) : url.pathname;
  const currentPath = window.location.hash.startsWith('#/') ? window.location.hash.slice(1) : '/';
  if (targetPath !== currentPath) navigate(targetPath);
}

function handleThemeToggle(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const button = target.closest<HTMLButtonElement>('button[data-theme-toggle]');
  const nextTheme = button?.dataset.themeToggle;
  if (nextTheme !== 'light' && nextTheme !== 'dark') return;

  setTheme(nextTheme);
  if (app) renderApp(app);
}

function handleMobileMenuToggle(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const button = target.closest<HTMLButtonElement>('button[data-mobile-menu-toggle]');
  if (!button) return;

  const menu = document.querySelector<HTMLElement>('#mobile-nav');
  if (!menu) return;

  const isExpanded = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!isExpanded));
  button.setAttribute('aria-label', isExpanded ? 'เปิดเมนูหลัก' : 'ปิดเมนูหลัก');
  menu.hidden = isExpanded;
}

applyTheme(getStoredTheme());
document.addEventListener('click', handleNavigation);
document.addEventListener('click', handleThemeToggle);
document.addEventListener('click', handleMobileMenuToggle);
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress, { passive: true });
window.addEventListener('hashchange', () => renderApp(app));
renderApp(app);
