import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';

/** §9 Bottoni: radius-sm, padding 12/24, DM Sans 500 16px, hover = cambio colore 200ms */
const base =
  'btn-pill inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border px-6 py-3 font-sans text-body font-medium transition-colors';

const variants = {
  primary: 'border-accent bg-accent text-on-accent hover:border-accent-hover hover:bg-accent-hover',
  accent: 'border-accent bg-accent text-on-accent hover:border-accent-hover hover:bg-accent-hover',
  secondary: 'border-border-strong bg-surface text-fg hover:bg-muted',
  onInk: 'border-on-ink bg-accent text-on-accent hover:bg-accent-hover',
  onInkSecondary: 'border-on-ink-muted bg-ink text-on-ink hover:border-on-ink hover:bg-ink-hover',
};

export type ButtonVariant = keyof typeof variants;

type Props = {
  to: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
};

const isExternal = (to: string) => /^(https?:|mailto:|tel:)/.test(to);

const withArrow = (v: ButtonVariant) => v === 'primary' || v === 'accent' || v === 'onInk';

export function ButtonLink({ to, variant = 'primary', children: label, className }: Props) {
  const arrow = withArrow(variant);
  const cls = cn(base, variants[variant], arrow && 'btn-has-arrow', className);
  const children = arrow ? (
    <>
      {label}
      <span className="btn-arrow" aria-hidden="true">
        <ArrowRight size={20} />
      </span>
    </>
  ) : (
    label
  );
  if (to.startsWith('#')) {
    // Ancora nella stessa pagina: scorrimento diretto, indipendente dal tipo di router.
    return (
      <a
        href={to}
        className={cls}
        onClick={(e) => {
          const el = document.getElementById(to.slice(1));
          if (!el) return;
          e.preventDefault();
          el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        }}
      >
        {children}
      </a>
    );
  }
  if (isExternal(to)) {
    const newTab = to.startsWith('http');
    return (
      <a href={to} className={cls} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={cls}>
      {children}
    </Link>
  );
}

export function buttonClass(variant: ButtonVariant = 'primary', className?: string) {
  return cn(base, variants[variant], className);
}
