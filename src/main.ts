import './styles/theme.css';
import './styles/base.css';
import './styles/learning-content.css';
import { renderApp } from './app/render';
import { navigate } from './app/router/router';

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
  if (url.hash && !url.hash.startsWith('#/')) return;

  event.preventDefault();
  const targetPath = url.hash.startsWith('#/') ? url.hash.slice(1) : url.pathname;
  const currentPath = window.location.hash.startsWith('#/') ? window.location.hash.slice(1) : '/';
  if (targetPath !== currentPath) navigate(targetPath);
}

document.addEventListener('click', handleNavigation);
window.addEventListener('hashchange', () => renderApp(app));
renderApp(app);
