import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { SHORT_TERM_STEP_DEFAULTS } from '../contract/volunteerApi.ts';
import {
  emptySpouseApplication,
  isSpouseApplicationComplete,
  isSpouseDetailsComplete,
  isSpousePassportPageComplete,
  isSpouseProfilePageComplete,
  PASSPORT_EXPIRED_ALERT,
  PASSPORT_VALID_ALERT,
  passportAlertFor,
  passportFileStatus,
  resolvePassportOnFile,
  SPOUSE_APPLICATION_BANNER,
  SPOUSE_EMAIL_LABEL,
  SPOUSE_FIRST_NAME_LABEL,
  SPOUSE_INFO_HEADING,
  SPOUSE_JOINING_LABEL,
  SPOUSE_LAST_NAME_LABEL,
  SPOUSE_LAST_TERM_LABEL,
  SPOUSE_PASSPORT_EXPIRATION_LABEL,
  SPOUSE_PASSPORT_NUMBER_LABEL,
  SPOUSE_PASSPORT_PHOTO_LABEL,
  SPOUSE_PASSPORT_UPDATED_LABEL,
  SPOUSE_PREVIOUS_LABEL,
  spouseNameFields,
} from './spouseApplication.ts';

function yesDraft(
  overrides: Partial<ReturnType<typeof emptySpouseApplication>> = {},
) {
  return {
    ...emptySpouseApplication(),
    spouseJoining: 'yes' as const,
    firstName: 'Alex',
    lastName: 'Miller',
    email: 'alex@example.com',
    phone: '5551234567',
    previousVolunteer: 'no' as const,
    birthdate: '1990-01-01',
    gender: 'female' as const,
    passportPhotoFileName: 'passport.jpg',
    passportNumber: 'X1234567',
    passportExpiration: '2030-01-01',
    updateProfilePhoto: 'yes' as const,
    profilePhotoFileName: 'id.jpg',
    testimony: 'Spouse testimony',
    languages: ['English'],
    skills: ['Cooking'],
    ...overrides,
  };
}

describe('spouse application copy', () => {
  it('renames the seventh process step', () => {
    const seventh = SHORT_TERM_STEP_DEFAULTS[6];
    assert.equal(seventh?.id, 'flight_info');
    assert.equal(seventh?.title, 'Spouse Application');
    assert.equal(seventh?.audience, 'volunteer');
  });

  it('includes the joining question and spouse section labels', () => {
    assert.equal(SPOUSE_APPLICATION_BANNER, 'Spouse Application');
    assert.equal(
      SPOUSE_JOINING_LABEL,
      'Do you have a spouse joining you as a volunteer?',
    );
    assert.equal(SPOUSE_INFO_HEADING, 'Spouse Information');
    assert.equal(SPOUSE_FIRST_NAME_LABEL, 'First name');
    assert.equal(SPOUSE_LAST_NAME_LABEL, 'Last name');
    assert.equal(SPOUSE_EMAIL_LABEL, 'Email');
    assert.equal(SPOUSE_PREVIOUS_LABEL, 'Are you a previous volunteer?');
    assert.equal(SPOUSE_LAST_TERM_LABEL, 'Date of Last Term of Service');
    assert.equal(SPOUSE_PASSPORT_UPDATED_LABEL, 'Have you updated your passport?');
    assert.equal(SPOUSE_PASSPORT_PHOTO_LABEL, 'New Passport Photo');
    assert.equal(SPOUSE_PASSPORT_NUMBER_LABEL, 'New Passport Number');
    assert.equal(SPOUSE_PASSPORT_EXPIRATION_LABEL, 'New Passport Expiration');
    for (const label of [
      SPOUSE_EMAIL_LABEL,
      SPOUSE_PREVIOUS_LABEL,
      SPOUSE_LAST_TERM_LABEL,
      SPOUSE_PASSPORT_UPDATED_LABEL,
      SPOUSE_PASSPORT_PHOTO_LABEL,
      SPOUSE_PASSPORT_NUMBER_LABEL,
      SPOUSE_PASSPORT_EXPIRATION_LABEL,
    ]) {
      assert.equal(label.includes('Spouse'), false);
    }
  });
});

describe('spouse application gate', () => {
  it('allows Next as soon as the spouse is not joining', () => {
    assert.equal(isSpouseApplicationComplete(emptySpouseApplication()), false);
    assert.equal(
      isSpouseApplicationComplete({
        ...emptySpouseApplication(),
        spouseJoining: 'no',
      }),
      true,
    );
  });

  it('requires the screenshot fields when a spouse is joining', () => {
    assert.equal(
      isSpouseApplicationComplete({
        ...emptySpouseApplication(),
        spouseJoining: 'yes',
      }),
      false,
    );
    assert.equal(isSpouseApplicationComplete(yesDraft()), true);
  });

  it('requires the new passport only after they say it was updated', () => {
    assert.equal(
      isSpouseApplicationComplete(yesDraft({ firstName: '', lastName: 'Miller' })),
      false,
    );
    assert.equal(
      isSpouseApplicationComplete(
        yesDraft({
          passportUpdated: 'yes',
          passportPhotoFileName: '',
          passportNumber: '',
          passportExpiration: '',
        }),
      ),
      false,
    );
    assert.equal(
      isSpouseApplicationComplete(yesDraft({ passportUpdated: 'yes' })),
      true,
    );
    assert.equal(
      isSpouseApplicationComplete(
        yesDraft({
          passportUpdated: 'no',
          passportPhotoFileName: '',
          passportNumber: '',
          passportExpiration: '',
        }),
      ),
      true,
    );
  });

  it('keeps each spouse page complete on its own fields', () => {
    assert.equal(isSpouseDetailsComplete(yesDraft()), true);
    assert.equal(isSpouseDetailsComplete(yesDraft({ birthdate: '' })), false);
    assert.equal(
      isSpousePassportPageComplete(
        yesDraft({ passportUpdated: 'no', passportNumber: '' }),
      ),
      true,
    );
    assert.equal(
      isSpousePassportPageComplete(
        yesDraft({ passportUpdated: 'yes', passportNumber: '' }),
      ),
      false,
    );
    assert.equal(
      isSpouseProfilePageComplete(yesDraft({ profilePhotoFileName: '' })),
      false,
    );
    assert.equal(
      isSpouseProfilePageComplete(
        yesDraft({ updateProfilePhoto: 'no', profilePhotoFileName: '' }),
      ),
      true,
    );
    assert.equal(
      isSpouseApplicationComplete(
        yesDraft({ updateProfilePhoto: 'no', profilePhotoFileName: '' }),
      ),
      true,
    );
  });

  it('requires last term of service only for a returning spouse', () => {
    assert.equal(
      isSpouseApplicationComplete(
        yesDraft({ previousVolunteer: 'yes', lastTermDate: '' }),
      ),
      false,
    );
    assert.equal(
      isSpouseApplicationComplete(
        yesDraft({ previousVolunteer: 'yes', lastTermDate: '2024-06-01' }),
      ),
      true,
    );
  });

  it('splits a legacy full name and reads the passport already on file', () => {
    assert.deepEqual(
      spouseNameFields({ ...emptySpouseApplication(), name: 'Alex Miller' }),
      { firstName: 'Alex', lastName: 'Miller' },
    );
    assert.equal(
      passportFileStatus('2029-08-18', new Date(2026, 11, 7)),
      'valid',
    );
    assert.equal(
      passportFileStatus('2027-06-01', new Date(2026, 11, 7)),
      'expired',
    );
    assert.equal(
      passportFileStatus('2026-01-01', new Date(2026, 11, 7)),
      'expired',
    );
    assert.equal(
      passportAlertFor('2029-08-18', new Date(2026, 11, 7)),
      PASSPORT_VALID_ALERT,
    );
    assert.equal(
      passportAlertFor('2026-01-01', new Date(2026, 11, 7)),
      PASSPORT_EXPIRED_ALERT,
    );
    assert.equal(
      resolvePassportOnFile({
        spouse: { passportExpiration: '2026-02-01', passportNumber: 'S1' },
        application: { expirationDate: '2029-08-18', passportNumber: 'A1' },
      })?.expirationDate,
      '2026-02-01',
    );
    assert.equal(
      resolvePassportOnFile({
        application: { expirationDate: '2029-08-18', passportNumber: 'A1' },
        previewFallback: {
          photoFileName: 'passport.jpg',
          passportNumber: '548291763',
          expirationDate: '2029-08-18',
        },
      })?.passportNumber,
      'A1',
    );
  });

  it('requires Other descriptions when Other is selected', () => {
    assert.equal(
      isSpouseApplicationComplete(yesDraft({ languages: ['Other'] })),
      false,
    );
    assert.equal(
      isSpouseApplicationComplete(
        yesDraft({ languages: ['Other'], otherLanguage: 'Dutch' }),
      ),
      true,
    );
  });
});
