import type { FormEvent, ReactNode } from 'react';

const CARD = 'mx-auto w-full max-w-3xl px-5 py-8 sm:px-8';
const PLAIN = 'rounded-2xl bg-white shadow-sm ring-1 ring-sand/70';

export function FormCard({
  children,
  onSubmit,
  hidden = false,
  paper = false,
  className,
}: {
  children: ReactNode;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  hidden?: boolean;
  /** Application steps: a printed form with a white page and ruled lines. */
  paper?: boolean;
  className?: string;
}) {
  const cardClass = [CARD, paper ? 'paper-form' : PLAIN, className]
    .filter(Boolean)
    .join(' ');
  if (onSubmit) {
    return (
      <form onSubmit={onSubmit} aria-hidden={hidden} className={cardClass}>
        {children}
      </form>
    );
  }
  return (
    <div aria-hidden={hidden || undefined} className={cardClass}>
      {children}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={
        className ?? 'mx-auto mb-6 w-full max-w-3xl'
      }
    >
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-navy">
        {title}
      </h1>
      {description ? (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-crm-slate">
          {description}
        </p>
      ) : null}
      {children}
    </header>
  );
}
