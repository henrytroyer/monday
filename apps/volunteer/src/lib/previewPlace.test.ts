import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  locationForPreviewPlace,
  previewPlaceAt,
  previewPlaceIndexForLocation,
} from './previewPlace.ts';

describe('preview place', () => {
  it('wraps the arrow between Greece and Germany', () => {
    assert.equal(previewPlaceAt(0), 'Greece');
    assert.equal(previewPlaceAt(1), 'Germany');
    assert.equal(previewPlaceAt(2), 'Greece');
    assert.equal(previewPlaceAt(-1), 'Germany');
  });

  it('starts on Greece unless the confirmed location is Germany', () => {
    assert.equal(previewPlaceIndexForLocation('Lesvos (confirmed)'), 0);
    assert.equal(previewPlaceIndexForLocation('Preference not listed'), 0);
    assert.equal(previewPlaceIndexForLocation(''), 0);
    assert.equal(previewPlaceIndexForLocation('Germany'), 1);
  });

  it('previews Lesvos for Greece when the account is unassigned or already in Germany', () => {
    assert.equal(locationForPreviewPlace('Lesvos (confirmed)', 'Greece'), 'Lesvos (confirmed)');
    assert.equal(locationForPreviewPlace('Preference not listed', 'Greece'), 'Lesvos');
    assert.equal(locationForPreviewPlace('Germany', 'Greece'), 'Lesvos');
    assert.equal(locationForPreviewPlace('Lesvos (confirmed)', 'Germany'), 'Germany');
    assert.equal(locationForPreviewPlace('Preference not listed', 'Germany'), 'Germany');
  });
});
