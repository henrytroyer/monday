import type { ReactNode } from 'react';

/** Camp photo behind the application steps, washed out like the certificate pages. */
export function ApplicationStepFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative left-1/2 flex w-screen min-h-full flex-1 -translate-x-1/2 flex-col">
      <img
        src="/brand/application-step-camp.jpg"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center brightness-105"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-white/70"
      />
      <div className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-5 py-8">{children}</div>
    </div>
  );
}
