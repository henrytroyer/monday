import type {
  VolunteerApplicationStatus,
  VolunteerFamilyStatus,
  VolunteerGeneralInformation,
  VolunteerGuidelines,
  VolunteerHistorySkillsLanguages,
  VolunteerOtherContacts,
  VolunteerPassportDetails,
  VolunteerProfilePhoto,
  VolunteerSpouseApplication,
  VolunteerTermOfService,
} from '../contract/volunteerApi';
import type { GettingStartedDraft } from '../process/gettingStarted';

const SAMPLE_GENERAL: VolunteerGeneralInformation = {
  gender: 'female',
  birthdate: '1998-04-14',
  phone: '5550142086',
  street: '428 Oak Street',
  city: 'Charlotte',
  state: 'North Carolina',
  postalCode: '28202',
  country: 'United States of America',
};

const SAMPLE_PASSPORT: VolunteerPassportDetails = {
  photoFileName: 'passport-specimen.png',
  passportNumber: '548219307',
  expirationDate: '2031-08-12',
};

const SAMPLE_PROFILE: VolunteerProfilePhoto = {
  photoFileName: 'id-photo-example.png',
};

const SAMPLE_HISTORY: VolunteerHistorySkillsLanguages = {
  medical: 'Mild asthma; carries an inhaler.',
  travelledInternationally: 'yes',
  heardAbout: ['church'],
  friendName: '',
  whyVolunteer:
    'I want to serve displaced families alongside my church and put the gifts God has given me to work.',
  testimony:
    'I trusted Christ at sixteen through my home church. I am a member of Grace Fellowship and teach in the children’s class.',
  occupation: 'Elementary teacher',
  skills: ['Childcare', 'Teaching'],
  otherSkills: 'First aid',
  leadership: 'yes',
  leadershipExperience: '3 or more years',
  leadershipPositions: 'Sunday school lead and summer children’s program coordinator.',
  languages: ['English', 'Greek'],
  otherLanguage: 'German',
};

const SAMPLE_FAMILY: VolunteerFamilyStatus = {
  maritalStatus: 'married',
  childrenComing: 'yes',
  children: [
    {
      firstName: 'Emma',
      lastName: 'Miller',
      age: '8',
      gender: 'Female',
      notes: 'Travels with both parents.',
    },
  ],
};

const SAMPLE_SPOUSE: VolunteerSpouseApplication = {
  spouseJoining: 'yes',
  firstName: 'Daniel',
  lastName: 'Miller',
  email: 'daniel.miller@example.com',
  phone: '5550142094',
  previousVolunteer: 'yes',
  lastTermDate: '2022-06-01',
  birthdate: '1996-09-02',
  gender: 'male',
  passportUpdated: 'yes',
  passportPhotoFileName: 'passport-specimen.png',
  passportNumber: '672104885',
  passportExpiration: '2030-03-03',
  updateProfilePhoto: 'yes',
  profilePhotoFileName: 'id-photo-example.png',
  testimony:
    'I became a Christian in college and serve with the men’s group at Grace Fellowship.',
  languages: ['English', 'Other'],
  otherLanguage: 'None beyond the list',
  skills: ['Construction', 'Cooking', 'Other'],
  otherSkills: 'Vehicle maintenance',
  medical: 'No known allergies.',
};

const SAMPLE_TERM: VolunteerTermOfService = {
  locationPreferences: ['Lesvos Greece', 'Athens/Malakasa Greece', 'Germany'],
  lengthOfTerm: '',
  otherTerm: '',
  preferredDates: 'Summer 2026',
  nearbyAirport: 'CLT — Charlotte Douglas',
  specialRequest: 'Prefer to room with my spouse and our daughter.',
};

const SAMPLE_CONTACTS: VolunteerOtherContacts = {
  churchName: 'Grace Fellowship',
  pastorFirstName: 'James',
  pastorLastName: 'Whitaker',
  pastorEmail: 'pastor@gracefellowship.example',
  pastorPhone: '5550144410',
  parentsNames: 'Frank and Mary',
  parentsNotAlive: false,
  deceasedParents: [],
  parentEmail: 'frank.mary@example.com',
  parentPhone: '5550141180',
  emergencyFirstName: 'Ruth',
  emergencyLastName: 'Allen',
  emergencyEmail: 'ruth.allen@example.com',
  emergencyPhone: '5550147731',
  emergencyRelation: ['Sibling'],
  accountableName: 'Ruth Allen',
  accountableEmail: 'ruth.allen@example.com',
  accountablePhone: '5550147731',
  fieldContact: 'yes',
  fieldContactName: 'Elena Papadopoulos',
};

const SAMPLE_GUIDELINES: VolunteerGuidelines = {
  agreed: true,
  personalAgreed: true,
  dressAgreed: true,
};

function sampleGettingStarted(me: VolunteerApplicationStatus): GettingStartedDraft {
  const first = me.firstName?.trim() || me.name.trim().split(/\s+/)[0] || '';
  return {
    fullName: me.name.trim(),
    firstName: first,
    email: me.email.trim(),
    previousVolunteer: 'no',
  };
}

function textStarted(values: Array<string | undefined>): boolean {
  return values.some((value) => (value ?? '').trim().length > 0);
}

/** Saved answers when the volunteer has started a form, otherwise Jane’s filled sample. */
export function applicationDocumentStatus(
  me: VolunteerApplicationStatus,
): VolunteerApplicationStatus {
  const general = me.generalInformation;
  const passport = me.passportDetails;
  const history = me.historySkillsLanguages;
  const family = me.familyStatus;
  const spouse = me.spouseApplication;
  const term = me.termOfService;
  const contacts = me.otherContacts;
  const guidelines = me.guidelines;

  return {
    ...me,
    previousVolunteer: me.previousVolunteer ?? 'no',
    gettingStarted: me.gettingStarted ?? sampleGettingStarted(me),
    generalInformation: textStarted([
      general?.gender,
      general?.birthdate,
      general?.phone,
      general?.street,
    ])
      ? general
      : SAMPLE_GENERAL,
    passportDetails: textStarted([
      passport?.photoFileName,
      passport?.passportNumber,
      passport?.expirationDate,
    ])
      ? passport
      : SAMPLE_PASSPORT,
    profilePhoto: textStarted([me.profilePhoto?.photoFileName])
      ? me.profilePhoto
      : SAMPLE_PROFILE,
    historySkillsLanguages: textStarted([
      history?.medical,
      history?.whyVolunteer,
      history?.occupation,
      ...(history?.skills ?? []),
    ])
      ? history
      : SAMPLE_HISTORY,
    familyStatus: textStarted([family?.maritalStatus, family?.childrenComing])
      ? family
      : SAMPLE_FAMILY,
    spouseApplication: textStarted([spouse?.spouseJoining, spouse?.firstName])
      ? spouse
      : SAMPLE_SPOUSE,
    termOfService: textStarted([
      ...(term?.locationPreferences ?? []),
      term?.preferredDates,
      term?.nearbyAirport,
    ])
      ? term
      : SAMPLE_TERM,
    otherContacts: textStarted([
      contacts?.churchName,
      contacts?.parentsNames,
      contacts?.emergencyFirstName,
      contacts?.accountableName,
    ])
      ? contacts
      : SAMPLE_CONTACTS,
    guidelines:
      guidelines?.personalAgreed || guidelines?.dressAgreed || guidelines?.agreed
        ? guidelines
        : SAMPLE_GUIDELINES,
  };
}
