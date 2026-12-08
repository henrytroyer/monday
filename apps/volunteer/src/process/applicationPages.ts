import type { VolunteerFormView } from './previewAccess';

/** One screen of the application, in the order a volunteer walks through it. */
export type ApplicationCopyPage = {
  view: VolunteerFormView;
  /** Page within that screen. A screen with one page is 1. */
  page: number;
};

/**
 * Every page of every application step, in process order.
 * Advice and Getting Started are the two pages of step 1.
 */
export const APPLICATION_COPY_PAGES: readonly ApplicationCopyPage[] = [
  { view: 'advice', page: 1 },
  { view: 'getting-started', page: 1 },
  { view: 'general-information', page: 1 },
  { view: 'passport-details', page: 1 },
  { view: 'profile-photo', page: 1 },
  { view: 'history-skills-languages', page: 1 },
  { view: 'history-skills-languages', page: 2 },
  { view: 'history-skills-languages', page: 3 },
  { view: 'family-status', page: 1 },
  { view: 'spouse-application', page: 1 },
  { view: 'spouse-application', page: 2 },
  { view: 'spouse-application', page: 3 },
  { view: 'spouse-application', page: 4 },
  { view: 'term-of-service', page: 1 },
  { view: 'other-contacts', page: 1 },
  { view: 'other-contacts', page: 2 },
  { view: 'other-contacts', page: 3 },
  { view: 'other-contacts', page: 4 },
  { view: 'guidelines', page: 1 },
  { view: 'guidelines', page: 2 },
];

export function applicationCopyPageIndex(view: VolunteerFormView, page: number): number {
  return APPLICATION_COPY_PAGES.findIndex((item) => item.view === view && item.page === page);
}
