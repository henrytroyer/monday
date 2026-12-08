import type {
  VolunteerFamilyChild,
  VolunteerFamilyStatus,
} from '../contract/volunteerApi';

export const FAMILY_STATUS_BANNER = 'Family Status';
export const MARITAL_STATUS_LABEL = 'Marital Status';
export const CHILDREN_COMING_LABEL =
  'Do you have children that will be coming with you?';
export const CHILDREN_18_HEADING = 'Children 18yrs+';
export const CHILDREN_18_NOTE =
  'Any children over 18 years old must fill out their own application';
export const FAMILY_MEMBERS_LABEL =
  'List all family members who will be coming with you:';
export const CHILD_FIRST_NAME_LABEL = 'First name';
export const CHILD_LAST_NAME_LABEL = 'Last name';
export const CHILD_AGE_LABEL = 'Age';
export const CHILD_GENDER_LABEL = 'Gender';
export const CHILD_NOTES_LABEL =
  "Anything else you'd like us to know about your child:";
export const CHILD_AGE_OPTIONS = Array.from({ length: 19 }, (_, age) => String(age));
export const CHILD_GENDER_OPTIONS = ['Male', 'Female'] as const;

export const MARITAL_STATUS_OPTIONS = [
  { id: 'single', label: 'Single' },
  { id: 'dating', label: 'Dating' },
  { id: 'engaged', label: 'Engaged' },
  { id: 'married', label: 'Married' },
] as const;

export const emptyFamilyChild = (): VolunteerFamilyChild => ({
  firstName: '',
  lastName: '',
  age: '',
  gender: '',
  notes: '',
});

export const emptyFamilyStatus = (): VolunteerFamilyStatus => ({
  maritalStatus: '',
  childrenComing: '',
  children: [],
});

export function isFamilyChildComplete(child: VolunteerFamilyChild): boolean {
  return (
    child.firstName.trim().length > 0 &&
    child.lastName.trim().length > 0 &&
    child.age.trim().length > 0 &&
    child.gender.trim().length > 0
  );
}

export function isFamilyStatusComplete(draft: VolunteerFamilyStatus): boolean {
  const maritalOk = MARITAL_STATUS_OPTIONS.some(
    (option) => option.id === draft.maritalStatus,
  );
  if (!maritalOk) return false;
  if (draft.childrenComing !== 'yes' && draft.childrenComing !== 'no') {
    return false;
  }
  const children = draft.children ?? [];
  if (
    draft.childrenComing === 'yes' &&
    (children.length === 0 || !children.every(isFamilyChildComplete))
  ) {
    return false;
  }
  return true;
}
