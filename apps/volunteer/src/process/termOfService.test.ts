import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { SHORT_TERM_STEP_DEFAULTS } from '../contract/volunteerApi.ts';
import {
  emptyTermOfService,
  isTermOfServiceComplete,
  locationChoicesFor,
  LOCATION_PREFERENCE_LABEL,
  LOCATION_RANK_LABELS,
  SCHEDULE_NOTE,
  TERM_OF_SERVICE_BANNER,
  withLocationPreference,
} from './termOfService.ts';

describe('term of service copy', () => {
  it('renames the eighth process step', () => {
    const eighth = SHORT_TERM_STEP_DEFAULTS[7];
    assert.equal(eighth?.id, 'invoice');
    assert.equal(eighth?.title, 'Term of Service');
    assert.equal(eighth?.audience, 'volunteer');
  });

  it('includes the labels from the source form', () => {
    assert.equal(TERM_OF_SERVICE_BANNER, 'Term of Service');
    assert.equal(LOCATION_PREFERENCE_LABEL, 'i58 Location Preference');
    assert.deepEqual([...LOCATION_RANK_LABELS], [
      'Top preference',
      'Second preference',
      'Third preference',
    ]);
    assert.equal(
      SCHEDULE_NOTE.endsWith('please inform us:'),
      true,
    );
    assert.equal(SCHEDULE_NOTE.includes('info@i58global.org'), false);
  });
});

describe('term of service gate', () => {
  it('requires a top location, dates, and airport before Next', () => {
    assert.equal(isTermOfServiceComplete(emptyTermOfService()), false);
    assert.equal(
      isTermOfServiceComplete({
        ...emptyTermOfService(),
        locationPreferences: ['Lesvos Greece', '', ''],
        preferredDates: 'Summer 2026',
        nearbyAirport: 'PHL',
      }),
      true,
    );
  });

  it('keeps one location from filling more than one preference', () => {
    const ranked = withLocationPreference(
      ['Lesvos Greece', 'Germany', ''],
      2,
      'Germany',
    );
    assert.deepEqual(ranked, ['Lesvos Greece', '', 'Germany']);
    assert.deepEqual(locationChoicesFor(ranked, 0), [
      'Lesvos Greece',
      'Athens/Malakasa Greece',
    ]);
    assert.equal(
      isTermOfServiceComplete({
        ...emptyTermOfService(),
        locationPreferences: ['Germany', 'Germany', ''],
        preferredDates: 'Fall 2026',
        nearbyAirport: 'PHL',
      }),
      false,
    );
  });
});
