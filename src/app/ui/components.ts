export type ButtonVariant = 'primary' | 'secondary' | 'outline-light';
export type BadgeTone = 'brand' | 'neutral' | 'success';

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-brand-600 text-white shadow-sm hover:bg-brand-700',
  secondary: 'border border-line bg-surface text-ink-950 shadow-sm hover:border-brand-500/60 hover:bg-brand-50',
  'outline-light': 'border border-hero-line bg-hero-fg/5 text-hero-fg hover:bg-hero-fg/10',
};

const BADGE_TONES: Record<BadgeTone, string> = {
  brand: 'bg-brand-50 text-brand-700',
  neutral: 'bg-canvas text-ink-800',
  success: 'bg-success-50 text-success',
};

export interface ButtonLinkOptions {
  href: string;
  label: string;
  variant?: ButtonVariant;
  className?: string;
}

/** Render a shared, high-contrast link button using design tokens. */
export function renderButtonLink({
  href,
  label,
  variant = 'primary',
  className = '',
}: ButtonLinkOptions): string {
  const variantClasses = BUTTON_VARIANTS[variant];
  return `<a href="${href}" class="inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition ${variantClasses} ${className}">${label}</a>`;
}

export interface BadgeOptions {
  label: string;
  tone?: BadgeTone;
  className?: string;
}

/** Render a pill badge with semantic color tokens. */
export function renderBadge({
  label,
  tone = 'neutral',
  className = '',
}: BadgeOptions): string {
  const toneClasses = BADGE_TONES[tone];
  return `<span class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${toneClasses} ${className}">${label}</span>`;
}

export interface CardOptions {
  content: string;
  tag?: 'article' | 'section' | 'aside' | 'div' | 'a';
  href?: string;
  interactive?: boolean;
  className?: string;
  attributes?: string;
}

/** Render a shared surface card container using design tokens. */
export function renderCard({
  content,
  tag = 'article',
  href,
  interactive = false,
  className = '',
  attributes = '',
}: CardOptions): string {
  const interactiveClasses = interactive
    ? 'transition hover:border-brand-500/50 hover:shadow-md'
    : '';
  const hrefAttr = tag === 'a' && href ? ` href="${href}"` : '';
  const extraAttrs = attributes ? ` ${attributes}` : '';

  return `<${tag}${hrefAttr}${extraAttrs} class="rounded-2xl border border-line bg-surface ${interactiveClasses} ${className}">${content}</${tag}>`;
}

export interface SidebarNavItem {
  href: string;
  label: string;
  prefix?: string;
  active?: boolean;
}

export interface SidebarCardOptions {
  backHref: string;
  backLabel: string;
  title: string;
  mobileSummary: string;
  items: SidebarNavItem[];
}

/** Render a shared responsive sidebar navigation card (sticky on desktop, collapsible on mobile). */
export function renderSidebarCard({
  backHref,
  backLabel,
  title,
  mobileSummary,
  items,
}: SidebarCardOptions): string {
  const links = items.map((item) => {
    const activeClasses = item.active
      ? 'bg-brand-50 font-semibold text-brand-700'
      : 'text-muted hover:bg-canvas hover:text-ink-950';
    const prefixHtml = item.prefix
      ? `<span class="font-mono text-xs">${item.prefix}</span>`
      : '';
    return `<li><a href="${item.href}" data-sidebar-link class="flex min-h-11 gap-3 rounded-lg px-3 py-2.5 text-sm leading-6 transition ${activeClasses}" ${item.active ? 'aria-current="page"' : ''}>${prefixHtml}<span>${item.label}</span></a></li>`;
  }).join('');

  return renderCard({
    tag: 'aside',
    className: 'h-fit p-4 lg:sticky lg:top-24 lg:p-5',
    attributes: 'data-sidebar-nav',
    content: `
      <a href="${backHref}" class="text-xs font-semibold text-brand-600 hover:text-brand-700">${backLabel}</a>
      <details class="mt-3 lg:hidden">
        <summary class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg bg-canvas px-3 py-2 text-sm font-semibold text-ink-950 marker:hidden">
          <span>${mobileSummary}</span><span class="text-brand-600" aria-hidden="true">⌄</span>
        </summary>
        <ol class="mt-2 space-y-1">${links}</ol>
      </details>
      <div class="hidden lg:block">
        <h2 class="mt-3 font-semibold text-ink-950">${title}</h2>
        <ol class="mt-5 space-y-1">${links}</ol>
      </div>
    `,
  });
}

export interface EmptyStateOptions {
  title: string;
  description: string;
  href: string;
  linkText: string;
}

/** Render a centered fallback/not-found message with a primary action button. */
export function renderEmptyState({
  title,
  description,
  href,
  linkText,
}: EmptyStateOptions): string {
  return `
    <section class="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <h1 class="text-2xl font-bold text-ink-950">${title}</h1>
      <p class="mt-3 leading-7 text-muted">${description}</p>
      <div class="mt-6">
        ${renderButtonLink({ href, label: linkText, variant: 'primary' })}
      </div>
    </section>
  `;
}
