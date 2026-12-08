import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { applicationDocumentPages } from './applicationDocument.ts';
import { applicationDocumentStatus } from './applicationFormFill.ts';
import { JANE_MILLER } from '../mock/fixtures.ts';
import { APPLICATION_COPY_PAGES } from '../process/applicationPages.ts';
import { PASSPORT_TIPS } from '../process/informationNeeded.ts';
import { PERSONAL_CONDUCT_BULLETS, DRESS_CODE_LADIES_BULLETS } from '../process/guidelines.ts';

describe('application document mock', () => {
  const pages = applicationDocumentPages();

  it('has one sheet for every process page', () => {
    assert.equal(pages.length, APPLICATION_COPY_PAGES.length);
    assert.equal(pages.length, 20);
  });

  it('fills Jane’s forms for the uploaded application pages', () => {
    const filled = applicationDocumentStatus(JANE_MILLER);
    assert.equal(filled.gettingStarted?.fullName, 'Jane Miller');
    assert.equal(filled.generalInformation?.city, 'Charlotte');
    assert.equal(filled.spouseApplication?.firstName, 'Daniel');
    assert.equal(filled.otherContacts?.fieldContactName, 'Elena Papadopoulos');
    assert.equal(filled.guidelines?.personalAgreed, true);
    assert.equal(filled.guidelines?.dressAgreed, true);

    const saved = applicationDocumentStatus({
      ...JANE_MILLER,
      generalInformation: {
        gender: 'male',
        birthdate: '1990-01-01',
        phone: '5550100000',
        street: '1 Main',
        city: 'Athens',
        state: '',
        postalCode: '10551',
        country: 'Greece',
      },
    });
    assert.equal(saved.generalInformation?.city, 'Athens');
  });

  it('writes every field and the advice lists in full', () => {
    const text = JSON.stringify(pages);
    assert.match(text, /Jane Miller/);
    assert.match(text, /Emma Miller/);
    assert.match(text, /Daniel/);
    assert.match(text, /Elena Papadopoulos/);
    assert.match(text, /Lesvos Greece/);
    assert.ok(text.includes(PASSPORT_TIPS[0]));
    assert.ok(text.includes(PERSONAL_CONDUCT_BULLETS[0]));
    assert.ok(text.includes(DRESS_CODE_LADIES_BULLETS[0]));
    for (const page of pages) {
      const filled = page.sections.some(
        (section) => section.lines.length > 0 || section.paragraphs.length > 0,
      );
      assert.equal(filled, true);
      for (const section of page.sections) {
        for (const line of section.lines) {
          assert.ok(line.value.trim().length > 0, line.label);
        }
      }
    }
  });
});
