import type { VolunteerOtherContacts } from '../contract/volunteerApi';

export const OTHER_CONTACTS_BANNER = 'Other Contacts';
export const CHURCH_INFO_SECTION = 'Church Info';
export const CHURCH_NAME_LABEL = 'Church Name';
export const PASTOR_FIRST_NAME_LABEL = "Pastor's first name";
export const PASTOR_LAST_NAME_LABEL = "Pastor's last name";
export const PASTOR_NAME_HINT = 'We may contact this person for reference information';
export const PASTOR_EMAIL_LABEL = "Pastor's Email";
export const PASTOR_EMAIL_HINT = 'Verify Accuracy';
export const PASTOR_PHONE_LABEL = "Pastor's Phone";
export const PHONE_HINT = 'Enter without dashes and slashes';

export const PARENTS_INFO_SECTION = 'Parents Info';
export const PARENTS_ENTRY_NOTE_LEAD = 'Please enter as: Frank and Mary';
export const PARENTS_ENTRY_NOTE_EMPHASIS = '*without last names';
export const PARENTS_NAMES_LABEL = 'Parents Names';
export const PARENTS_NAMES_HINT =
  'Please be advised, we may contact this person for reference information';
export const PARENTS_NOT_ALIVE_LABEL = "Select if parent(s) aren't alive";
export const PARENTS_WHICH_LABEL = "Which parent(s) aren't alive?";
export const DECEASED_PARENT_OPTIONS = [
  { id: 'mom', label: 'Mom' },
  { id: 'dad', label: 'Dad' },
] as const;
export const PARENT_EMAIL_LABEL = "Parent's Email";
export const PARENT_PHONE_LABEL = "Parent's Phone Number";

export const EMERGENCY_INFO_SECTION = 'Emergency Contact Info';
export const EMERGENCY_FIRST_NAME_LABEL = 'First name';
export const EMERGENCY_LAST_NAME_LABEL = 'Last name';
export const EMERGENCY_EMAIL_LABEL = 'Emergency Contact Email Address';
export const EMERGENCY_PHONE_LABEL = 'Emergency Contact Phone Number';
export const EMERGENCY_RELATION_LABEL = 'Emergency Contact Relation';

export const ACCOUNTABILITY_INFO_SECTION = 'Accountability Info';
export const ACCOUNTABLE_NAME_LABEL = 'Name of Person You Are Accountable To';
export const ACCOUNTABLE_NAME_HINT =
  'Please be advised, we may contact this person for reference information';
export const ACCOUNTABLE_AUTOFILL_LINE_1 =
  'This is auto-filled from Parents names.';
export const ACCOUNTABLE_AUTOFILL_LINE_2 =
  'Please update if you are accountable to someone else';
export const ACCOUNTABLE_EMAIL_LABEL =
  'Name of Person You Are Accountable To Email Address';
export const ACCOUNTABLE_PHONE_LABEL =
  'Name of Person You Are Accountable To Phone Number';
export const FIELD_CONTACT_LABEL =
  'Were you in direct contact with anyone on the field?';
export const FIELD_CONTACT_HINT =
  'Please do not include any communication with stateside coordinators. (info@i58global.org)';
export const FIELD_CONTACT_NAME_LABEL = 'Name of person you are in contact with';
export const EMAIL_HINT = 'Verify Accuracy';

export const EMERGENCY_RELATION_OPTIONS = [
  'Friend',
  'Other Family Member',
  'Parent',
  'Sibling',
  'Volunteer',
] as const;

export const emptyOtherContacts = (): VolunteerOtherContacts => ({
  churchName: '',
  pastorFirstName: '',
  pastorLastName: '',
  pastorEmail: '',
  pastorPhone: '',
  parentsNames: '',
  parentsNotAlive: false,
  deceasedParents: [],
  parentEmail: '',
  parentPhone: '',
  emergencyFirstName: '',
  emergencyLastName: '',
  emergencyEmail: '',
  emergencyPhone: '',
  emergencyRelation: [],
  accountableName: '',
  accountableEmail: '',
  accountablePhone: '',
  fieldContact: '',
  fieldContactName: '',
});

type LegacyContacts = VolunteerOtherContacts & {
  pastorName?: string;
  emergencyName?: string;
};

/** Older drafts stored one pastor name. Split it when the two fields are still blank. */
export function pastorNameFields(
  draft: LegacyContacts,
): Pick<VolunteerOtherContacts, 'pastorFirstName' | 'pastorLastName'> {
  const firstName = draft.pastorFirstName?.trim() ?? '';
  const lastName = draft.pastorLastName?.trim() ?? '';
  if (firstName || lastName || !draft.pastorName?.trim()) {
    return {
      pastorFirstName: draft.pastorFirstName ?? '',
      pastorLastName: draft.pastorLastName ?? '',
    };
  }
  const split = splitPersonName(draft.pastorName);
  return { pastorFirstName: split.firstName, pastorLastName: split.lastName };
}

/** Older drafts stored one emergency name. Split it when the two fields are still blank. */
export function emergencyNameFields(
  draft: LegacyContacts,
): Pick<VolunteerOtherContacts, 'emergencyFirstName' | 'emergencyLastName'> {
  const firstName = draft.emergencyFirstName?.trim() ?? '';
  const lastName = draft.emergencyLastName?.trim() ?? '';
  if (firstName || lastName || !draft.emergencyName?.trim()) {
    return {
      emergencyFirstName: draft.emergencyFirstName ?? '',
      emergencyLastName: draft.emergencyLastName ?? '',
    };
  }
  const split = splitPersonName(draft.emergencyName);
  return { emergencyFirstName: split.firstName, emergencyLastName: split.lastName };
}

export function joinedPersonName(first: string, last: string, legacy?: string): string {
  const joined = [first, last]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(' ');
  return joined || legacy?.trim() || '';
}

/** Email and phone stay optional only when both parents are marked not alive. */
export function parentContactOptional(draft: VolunteerOtherContacts): boolean {
  return (
    draft.parentsNotAlive &&
    draft.deceasedParents.includes('mom') &&
    draft.deceasedParents.includes('dad')
  );
}

function splitPersonName(value: string): { firstName: string; lastName: string } {
  const [first, ...rest] = value.trim().split(/\s+/);
  return { firstName: first ?? '', lastName: rest.join(' ') };
}

export function isChurchContactsComplete(draft: VolunteerOtherContacts): boolean {
  return (
    draft.churchName.trim().length > 0 &&
    draft.pastorFirstName.trim().length > 0 &&
    draft.pastorLastName.trim().length > 0 &&
    draft.pastorEmail.trim().length > 0 &&
    draft.pastorPhone.trim().length > 0
  );
}

export function isParentsContactsComplete(draft: VolunteerOtherContacts): boolean {
  if (draft.parentsNames.trim().length === 0) return false;
  if (parentContactOptional(draft)) return true;
  return draft.parentEmail.trim().length > 0 && draft.parentPhone.trim().length > 0;
}

export function isEmergencyContactsComplete(draft: VolunteerOtherContacts): boolean {
  return (
    draft.emergencyFirstName.trim().length > 0 &&
    draft.emergencyLastName.trim().length > 0 &&
    draft.emergencyEmail.trim().length > 0 &&
    draft.emergencyPhone.trim().length > 0 &&
    draft.emergencyRelation.length > 0
  );
}

export function isAccountabilityContactsComplete(draft: VolunteerOtherContacts): boolean {
  if (
    draft.accountableName.trim().length === 0 ||
    draft.accountableEmail.trim().length === 0 ||
    draft.accountablePhone.trim().length === 0 ||
    (draft.fieldContact !== 'yes' && draft.fieldContact !== 'no')
  ) {
    return false;
  }
  return draft.fieldContact !== 'yes' || draft.fieldContactName.trim().length > 0;
}

export function isOtherContactsComplete(draft: VolunteerOtherContacts): boolean {
  return (
    isChurchContactsComplete(draft) &&
    isParentsContactsComplete(draft) &&
    isEmergencyContactsComplete(draft) &&
    isAccountabilityContactsComplete(draft)
  );
}
