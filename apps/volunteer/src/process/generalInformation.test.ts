import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { SHORT_TERM_STEP_DEFAULTS } from '../contract/volunteerApi.ts';
import {
  emptyGeneralInformation,
  isGeneralInformationComplete,
  MAILING_ADDRESS_BANNER,
  VOLUNTEER_INFO_BANNER,
} from './generalInformation.ts';
import {
  MAILING_COUNTRIES,
  regionsForCountry,
} from './mailingLocations.ts';

describe('general information copy', () => {
  it('renames the second process step', () => {
    const second = SHORT_TERM_STEP_DEFAULTS[1];
    assert.equal(second?.id, 'pastor_reference');
    assert.equal(second?.title, 'General Information');
  });

  it('includes the section banners from the source form', () => {
    assert.equal(VOLUNTEER_INFO_BANNER, 'Volunteer Information');
    assert.equal(MAILING_ADDRESS_BANNER, 'Mailing Address');
  });
});

describe('general information gate', () => {
  it('requires volunteer info and mailing address before Next', () => {
    const empty = emptyGeneralInformation();
    assert.equal(isGeneralInformationComplete(empty), false);
    const filled = {
      ...empty,
      gender: 'female' as const,
      birthdate: '2000-01-15',
      phone: '5551234567',
      street: '123 Main St',
      city: 'Springfield',
      state: 'Illinois',
      postalCode: '62701',
      country: 'United States of America',
    };
    assert.equal(isGeneralInformationComplete(filled), true);
    assert.equal(
      isGeneralInformationComplete({ ...filled, state: 'Ontario' }),
      false,
    );
  });
});

describe('mailing location lists', () => {
  it('offers the United States, Mexico, and Canada', () => {
    assert.deepEqual(MAILING_COUNTRIES, [
      'United States of America',
      'Mexico',
      'Canada',
    ]);
  });

  it('lists every American state, Mexican state, and Canadian province', () => {
    assert.equal(regionsForCountry('United States of America').length, 50);
    assert.equal(regionsForCountry('Mexico').length, 32);
    assert.equal(regionsForCountry('Canada').length, 10);
    assert.ok(regionsForCountry('United States of America').includes('Wyoming'));
    assert.ok(regionsForCountry('Mexico').includes('Jalisco'));
    assert.ok(regionsForCountry('Mexico').includes('Mexico City'));
    assert.ok(regionsForCountry('Canada').includes('Ontario'));
  });

  it('filters regions by the selected country', () => {
    assert.equal(regionsForCountry('Canada').includes('Texas'), false);
    assert.equal(regionsForCountry('United States of America').includes('Ontario'), false);
    assert.equal(regionsForCountry('').includes('Texas'), true);
    assert.equal(regionsForCountry('').includes('Ontario'), true);
  });
});
