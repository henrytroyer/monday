import { useState } from 'react';
import type { VolunteerApplicationStatus } from '../contract/volunteerApi';
import { APPLICATION_DOCUMENT_PHOTO } from '../lib/applicationDocument';
import { downloadApplicationCopy, printApplicationCopy } from '../lib/applicationCopy';
import { APPLICATION_COPY_PAGES } from '../process/applicationPages';
import { ApplicationFormPage } from './ApplicationFormPage';
import { PreviewDialog } from './PreviewDialog';

export function ApplicationDocumentDialog({
  me,
  onClose,
}: {
  me: VolunteerApplicationStatus;
  onClose: () => void;
}) {
  const pages = APPLICATION_COPY_PAGES;
  const [index, setIndex] = useState(0);
  const page = pages[index];
  const atStart = index === 0;
  const atEnd = index === pages.length - 1;

  return (
    <PreviewDialog
      wide
      label="Volunteer application"
      onClose={onClose}
      onDownload={() => downloadApplicationCopy(me)}
      onPrint={() => printApplicationCopy(me)}
    >
      <div className="flex items-start gap-2 sm:gap-3">
        <MarginArrow
          direction="previous"
          disabled={atStart}
          onClick={() => setIndex((current) => Math.max(0, current - 1))}
        />
        <article className="min-w-0 flex-1 bg-white shadow-sm">
          <span className="relative block h-48 w-full overflow-hidden sm:h-60">
            <img
              src={APPLICATION_DOCUMENT_PHOTO}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
            />
            <span className="absolute inset-0 bg-black/20" aria-hidden />
            <span className="relative flex h-full flex-col items-center justify-center px-2 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
              <span className="font-script -mb-3 text-5xl leading-none sm:-mb-5 sm:text-6xl">
                Volunteer
              </span>
              <span className="text-2xl font-light tracking-[0.22em] sm:text-5xl">
                APPLICATION
              </span>
            </span>
          </span>
          <p className="border-b border-neutral-200 px-5 py-3 text-center text-xs font-semibold tracking-[0.16em] text-neutral-500 uppercase">
            {index + 1} / {pages.length}
          </p>
          <div className="pointer-events-none px-3 py-4 select-none sm:px-5">
            <ApplicationFormPage
              key={`${page.view}-${page.page}`}
              me={me}
              view={page.view}
              page={page.page}
            />
          </div>
        </article>
        <MarginArrow
          direction="next"
          disabled={atEnd}
          onClick={() => setIndex((current) => Math.min(pages.length - 1, current + 1))}
        />
      </div>
    </PreviewDialog>
  );
}

function MarginArrow({
  direction,
  disabled,
  onClick,
}: {
  direction: 'previous' | 'next';
  disabled: boolean;
  onClick: () => void;
}) {
  const previous = direction === 'previous';
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={previous ? 'Previous page' : 'Next page'}
      className="sticky top-[42vh] z-10 flex h-11 w-11 shrink-0 items-center justify-center self-start rounded-full bg-navy text-white shadow-md hover:bg-navy-dark disabled:cursor-default disabled:bg-navy/25 disabled:hover:bg-navy/25"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          fill="currentColor"
          d={
            previous
              ? 'M14.7 5.3a1 1 0 0 1 0 1.4L9.42 12l5.3 5.3a1 1 0 1 1-1.42 1.4l-6-6a1 1 0 0 1 0-1.4l6-6a1 1 0 0 1 1.42 0z'
              : 'M9.3 5.3a1 1 0 0 1 1.4 0l6 6a1 1 0 0 1 0 1.4l-6 6a1 1 0 0 1-1.4-1.4l5.29-5.3-5.3-5.3a1 1 0 0 1 0-1.4z'
          }
        />
      </svg>
    </button>
  );
}
