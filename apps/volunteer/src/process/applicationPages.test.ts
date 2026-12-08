import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  APPLICATION_COPY_PAGES,
  applicationCopyPageIndex,
} from './applicationPages.ts';
import type { VolunteerFormView } from './previewAccess.ts';

const VIEWS: VolunteerFormView[] = [
  'advice',
  'getting-started',
  'general-information',
  'passport-details',
  'profile-photo',
  'history-skills-languages',
  'family-status',
  'spouse-application',
  'term-of-service',
  'other-contacts',
  'guidelines',
];

describe('application copy pages', () => {
  it('lists every page of every step in process order', () => {
    assert.deepEqual(
      APPLICATION_COPY_PAGES.map((item) => `${item.view}:${item.page}`),
      [
        'advice:1',
        'getting-started:1',
        'general-information:1',
        'passport-details:1',
        'profile-photo:1',
        'history-skills-languages:1',
        'history-skills-languages:2',
        'history-skills-languages:3',
        'family-status:1',
        'spouse-application:1',
        'spouse-application:2',
        'spouse-application:3',
        'spouse-application:4',
        'term-of-service:1',
        'other-contacts:1',
        'other-contacts:2',
        'other-contacts:3',
        'other-contacts:4',
        'guidelines:1',
        'guidelines:2',
      ],
    );
  });

  it('includes each application screen, with pages numbered from 1', () => {
    for (const view of VIEWS) {
      const pages = APPLICATION_COPY_PAGES.filter((item) => item.view === view).map(
        (item) => item.page,
      );
      assert.ok(pages.length > 0, view);
      assert.deepEqual(
        pages,
        pages.map((_, index) => index + 1),
      );
    }
  });

  it('finds a page by its screen and page number', () => {
    assert.equal(applicationCopyPageIndex('advice', 1), 0);
    assert.equal(applicationCopyPageIndex('history-skills-languages', 2), 6);
    assert.equal(applicationCopyPageIndex('guidelines', 2), APPLICATION_COPY_PAGES.length - 1);
    assert.equal(applicationCopyPageIndex('guidelines', 3), -1);
  });
});
