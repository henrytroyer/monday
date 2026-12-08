import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { JANE_MILLER, previewStatusForNewAccount } from '../mock/fixtures.ts';
import { STATE_LABEL } from '../process/generalInformation.ts';
import { applicationCopy, applicationCopyHtml } from './applicationCopy.ts';

describe('application copy', () => {
  it('fills Jane’s application in the paper-form sections', () => {
    const copy = applicationCopy(JANE_MILLER);
    const mailing = copy.sections.find((section) => section.title === 'Mailing Address');
    const passport = copy.sections.find((section) => section.title === 'Passport Details');
    assert.equal(copy.name, 'Jane Miller');
    assert.equal(mailing?.lines.find((item) => item.label === STATE_LABEL)?.value, 'NC');
    assert.equal(mailing?.lines.find((item) => item.label === 'Street Number and Name')?.value, '428 Oak Street');
    assert.equal(passport?.lines.find((item) => item.label === 'Passport Number')?.value, '548291763');
    assert.equal(
      copy.sections.find((section) => section.title === 'Family Status')?.lines[0]?.value,
      'Single',
    );
  });

  it('leaves a new application blank instead of using Jane’s answers', () => {
    const fresh = previewStatusForNewAccount({
      name: 'Ada Tour',
      email: 'ada.tour@example.com',
    });
    const copy = applicationCopy(fresh);
    const mailing = copy.sections.find((section) => section.title === 'Mailing Address');
    assert.equal(copy.name, 'Ada Tour');
    assert.equal(copy.sections[0]?.lines[0]?.value, 'Ada Tour');
    assert.equal(mailing?.lines.find((item) => item.label === 'Street Number and Name')?.value, '');
  });

  it('prints the filled sheet with the paper section bars', () => {
    const html = applicationCopyHtml(JANE_MILLER);
    assert.match(html, /Volunteer application/);
    assert.match(html, /background: #d9e4f0/);
    assert.match(html, /428 Oak Street/);
    assert.match(html, /State\/Province/);
    assert.doesNotMatch(html, /ada.tour@example.com/);
  });
});
