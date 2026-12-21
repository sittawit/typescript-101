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

  event.preventDefault();
  if (url.pathname !== window.location.pathname) {
    navigate(url.pathname);
  }
}

document.addEventListener('click', handleNavigation);
window.addEventListener('popstate', () => renderApp(app));
renderApp(app);
