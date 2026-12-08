import type { ReactNode } from 'react';
import { BrandMark } from './BrandMark';
import { BackButton } from './BackButton';
import { SiteFooter } from './SiteFooter';
import { HOME_HERO_PHOTO } from '../lib/nav';

export function GuestAuthLayout({
  children,
  onBack,
}: {
  children: ReactNode;
  onBack?: () => void;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <section className="relative flex min-h-dvh flex-1 flex-col md:flex-row">
        {onBack ? null : (
          <div className="absolute left-5 top-5 z-20 mix-blend-multiply sm:left-8 sm:top-6">
            <BrandMark />
          </div>
        )}
        <div className="relative h-52 overflow-hidden md:h-auto md:w-1/2">
          <img
            src={HOME_HERO_PHOTO}
            alt=""
            className="absolute inset-0 h-full w-full origin-[60%_58%] scale-[1.28] object-cover object-[60%_58%]"
          />
          {onBack ? (
            <div className="absolute left-4 top-4 z-30 sm:left-6 sm:top-5">
              <BackButton
                onClick={onBack}
                label="Back"
                className="mb-0 bg-white text-navy shadow-md ring-1 ring-black/5 hover:bg-white"
              />
            </div>
          ) : null}
        </div>
        <div
          className={`flex flex-1 flex-col bg-white px-6 md:px-12 ${
            onBack ? 'items-center pb-10 pt-4 md:pt-5' : 'items-center justify-center py-10'
          }`}
        >
          {onBack ? (
            <div className="mb-10 flex justify-center sm:mb-12">
              <BrandMark large />
            </div>
          ) : null}
          <div className="w-full max-w-md">{children}</div>
        </div>
      </section>
      <SiteFooter tone="deep" />
    </div>
  );
}
