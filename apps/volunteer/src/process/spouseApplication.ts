import type { VolunteerSpouseApplication } from '../contract/volunteerApi';
import { LANGUAGE_OPTIONS, SKILL_OPTIONS } from './historySkillsLanguages';

export const SPOUSE_APPLICATION_BANNER = 'Spouse Application';
export const SPOUSE_JOINING_LABEL =
  'Do you have a spouse joining you as a volunteer?';
export const SPOUSE_INFO_HEADING = 'Spouse Information';
export const SPOUSE_INFO_LINE_1 =
  'We need specific information about your spouse to register with local authority (where applicable)';
export const SPOUSE_INFO_LINE_2 =
  'We also need to know a little bit about your spouse.';
export const SPOUSE_FIRST_NAME_LABEL = 'First name';
export const SPOUSE_LAST_NAME_LABEL = 'Last name';
export const SPOUSE_EMAIL_LABEL = 'Email';
export const SPOUSE_EMAIL_HINT = 'Verify Accuracy';
export const SPOUSE_PHONE_LABEL = 'Phone Number';
export const SPOUSE_PHONE_HINT = 'Enter without dashes and slashes';
export const SPOUSE_PREVIOUS_LABEL = 'Are you a previous volunteer?';
export const SPOUSE_LAST_TERM_LABEL = 'Date of Last Term of Service';
export const SPOUSE_BIRTHDATE_LABEL = 'Birthdate';
export const SPOUSE_GENDER_LABEL = 'Gender';
export const PASSPORT_SECTION = 'Passport';
export const SPOUSE_PASSPORT_UPDATED_LABEL = 'Have you updated your passport?';
export const SPOUSE_PASSPORT_PHOTO_LABEL = 'New Passport Photo';
export const SPOUSE_PASSPORT_PHOTO_HINT = 'Please ensure a clear photo';
export const SPOUSE_PASSPORT_NUMBER_LABEL = 'New Passport Number';
export const SPOUSE_PASSPORT_EXPIRATION_LABEL = 'New Passport Expiration';
export const PASSPORT_EXPIRED_ALERT = 'Passport is expired!';
export const PASSPORT_VALID_ALERT = 'Your passport is valid!';
/** A passport still counts as valid when at least this many months remain. */
export const PASSPORT_VALID_MONTHS = 9;
export const PROFILE_SECTION = 'Profile Photo';
export const SPOUSE_UPDATE_PHOTO_LABEL = 'Do you want to update your profile photo?';
export const SPOUSE_PROFILE_TIP_HEADING = 'Profile Photo';
export const SPOUSE_PROFILE_TIP_LEAD =
  'Please upload a photo that resembles the one below.';
export const SPOUSE_PROFILE_TIP_NOTE =
  'Note- Only you in the picture and with a white background.';
export const SPOUSE_PROFILE_TIP_ACCESS =
  'This photo is submitted to local authorities (where applicable) for access.';
export const SPOUSE_PROFILE_PICTURE_LABEL = 'New Profile Picture';
export const SPOUSE_PREVIOUS_PROFILE_LABEL = 'Previous Profile Picture';
export const SPOUSE_TESTIMONY_LABEL = 'Testimony';
export const SPOUSE_LANGUAGES_LABEL = 'Languages';
export const SPOUSE_LANGUAGES_HINT =
  "Select the languages that you can have 'basic conversation' in.";
export const SPOUSE_OTHER_LANGUAGE_LABEL = 'Other Language';
export const SPOUSE_OTHER_SKILL_LABEL = 'Other Skill';
export const SPOUSE_SKILLS_LABEL = 'Skills';
export const SPOUSE_SKILLS_HINT = 'Multi-Selector';
export const SPOUSE_MEDICAL_LABEL = 'Medical Condition / Allergies';
export const SPOUSE_MEDICAL_HINT = 'Please note any medical or allergy information';
export const FILE_DROP_LEAD = 'Drag & drop a file or';
export const FILE_BROWSE = 'browse';

export const SPOUSE_GENDER_OPTIONS = [
  { id: 'male', label: 'Male' },
  { id: 'female', label: 'Female' },
] as const;

export const SPOUSE_LANGUAGE_OPTIONS = LANGUAGE_OPTIONS;
export const SPOUSE_SKILL_OPTIONS = SKILL_OPTIONS;

export const emptySpouseApplication = (): VolunteerSpouseApplication => ({
  spouseJoining: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  previousVolunteer: '',
  lastTermDate: '',
  birthdate: '',
  gender: '',
  passportUpdated: '',
  passportPhotoFileName: '',
  passportNumber: '',
  passportExpiration: '',
  updateProfilePhoto: '',
  profilePhotoFileName: '',
  testimony: '',
  languages: [],
  otherLanguage: '',
  skills: [],
  otherSkills: '',
  medical: '',
});

export function isSpouseDetailsComplete(draft: VolunteerSpouseApplication): boolean {
  if (
    draft.firstName.trim().length === 0 ||
    draft.lastName.trim().length === 0 ||
    draft.email.trim().length === 0 ||
    draft.phone.trim().length === 0 ||
    (draft.previousVolunteer !== 'yes' && draft.previousVolunteer !== 'no') ||
    draft.birthdate.trim().length === 0 ||
    !SPOUSE_GENDER_OPTIONS.some((option) => option.id === draft.gender)
  ) {
    return false;
  }
  return draft.previousVolunteer !== 'yes' || draft.lastTermDate.trim().length > 0;
}

export function isSpousePassportPageComplete(draft: VolunteerSpouseApplication): boolean {
  if (draft.passportUpdated !== 'yes') return true;
  return (
    draft.passportPhotoFileName.trim().length > 0 &&
    draft.passportNumber.trim().length > 0 &&
    draft.passportExpiration.trim().length > 0
  );
}

export function isSpouseProfilePageComplete(draft: VolunteerSpouseApplication): boolean {
  if (draft.updateProfilePhoto === 'no') return true;
  if (draft.updateProfilePhoto !== 'yes') return false;
  return draft.profilePhotoFileName.trim().length > 0;
}

export function isSpouseStoryPageComplete(draft: VolunteerSpouseApplication): boolean {
  if (
    draft.testimony.trim().length === 0 ||
    draft.languages.length === 0 ||
    draft.skills.length === 0
  ) {
    return false;
  }
  if (draft.languages.includes('Other') && draft.otherLanguage.trim().length === 0) {
    return false;
  }
  return !draft.skills.includes('Other') || draft.otherSkills.trim().length > 0;
}

export function isSpouseApplicationComplete(
  draft: VolunteerSpouseApplication,
): boolean {
  if (draft.spouseJoining === 'no') return true;
  if (draft.spouseJoining !== 'yes') return false;
  return (
    isSpouseDetailsComplete(draft) &&
    isSpousePassportPageComplete(draft) &&
    isSpouseProfilePageComplete(draft) &&
    isSpouseStoryPageComplete(draft)
  );
}

export interface PassportOnFile {
  photoFileName: string;
  passportNumber: string;
  expirationDate: string;
}

export type PassportFileStatus = 'expired' | 'valid' | 'unknown';

/** Older drafts stored one name string. Split it when the two fields are still blank. */
export function spouseNameFields(
  draft: VolunteerSpouseApplication & { name?: string },
): Pick<VolunteerSpouseApplication, 'firstName' | 'lastName'> {
  const firstName = draft.firstName?.trim() ?? '';
  const lastName = draft.lastName?.trim() ?? '';
  if (firstName || lastName || !draft.name?.trim()) {
    return { firstName: draft.firstName ?? '', lastName: draft.lastName ?? '' };
  }
  const [first, ...rest] = draft.name.trim().split(/\s+/);
  return { firstName: first ?? '', lastName: rest.join(' ') };
}

export function passportFileStatus(
  expirationDate: string,
  today: Date = new Date(),
): PassportFileStatus {
  const expiration = parseIsoDate(expirationDate);
  if (!expiration) return 'unknown';
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const limit = new Date(start.getFullYear(), start.getMonth() + PASSPORT_VALID_MONTHS, start.getDate());
  return expiration >= limit ? 'valid' : 'expired';
}

export function passportAlertFor(
  expirationDate: string,
  today: Date = new Date(),
): string | null {
  const status = passportFileStatus(expirationDate, today);
  if (status === 'expired') return PASSPORT_EXPIRED_ALERT;
  if (status === 'valid') return PASSPORT_VALID_ALERT;
  return null;
}

/**
 * Passport already stored for this person. A saved spouse passport wins, then the
 * passport collected on this application, then the preview record when one is supplied.
 */
export function resolvePassportOnFile(sources: {
  spouse?: {
    passportPhotoFileName?: string;
    passportNumber?: string;
    passportExpiration?: string;
  } | null;
  application?: {
    photoFileName?: string;
    passportNumber?: string;
    expirationDate?: string;
  } | null;
  previewFallback?: PassportOnFile | null;
}): PassportOnFile | null {
  const spouseExpiration = sources.spouse?.passportExpiration?.trim() ?? '';
  if (spouseExpiration) {
    return {
      photoFileName: sources.spouse?.passportPhotoFileName?.trim() ?? '',
      passportNumber: sources.spouse?.passportNumber?.trim() ?? '',
      expirationDate: spouseExpiration,
    };
  }
  const applicationExpiration = sources.application?.expirationDate?.trim() ?? '';
  if (applicationExpiration) {
    return {
      photoFileName: sources.application?.photoFileName?.trim() ?? '',
      passportNumber: sources.application?.passportNumber?.trim() ?? '',
      expirationDate: applicationExpiration,
    };
  }
  const preview = sources.previewFallback;
  if (preview?.expirationDate.trim()) return preview;
  return null;
}

function parseIsoDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}
