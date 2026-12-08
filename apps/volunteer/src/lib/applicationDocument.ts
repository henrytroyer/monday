import { JANE_MILLER_EMAIL } from '../mock/fixtures';
import {
  EMAIL_HINT,
  FIRST_NAME_HINT,
  FIRST_NAME_LABEL,
  FULL_NAME_HINT,
  FULL_NAME_LABEL,
  GETTING_STARTED_BANNER,
  PREVIOUS_NO_EXAMPLE,
  PREVIOUS_NO_NOTE,
  PREVIOUS_VOLUNTEER_LABEL,
  PREVIOUS_YES_NOTE,
} from '../process/gettingStarted';
import {
  CHILD_AGE_LABEL,
  CHILD_FIRST_NAME_LABEL,
  CHILD_GENDER_LABEL,
  CHILD_LAST_NAME_LABEL,
  CHILD_NOTES_LABEL,
  CHILDREN_18_HEADING,
  CHILDREN_18_NOTE,
  CHILDREN_COMING_LABEL,
  FAMILY_MEMBERS_LABEL,
  FAMILY_STATUS_BANNER,
  MARITAL_STATUS_LABEL,
} from '../process/familyStatus';
import {
  BIRTHDATE_LABEL,
  CITY_LABEL,
  COUNTRY_LABEL,
  GENDER_LABEL,
  MAILING_ADDRESS_BANNER,
  PHONE_LABEL,
  POSTAL_LABEL,
  STATE_LABEL,
  STREET_LABEL,
  VOLUNTEER_INFO_BANNER,
} from '../process/generalInformation';
import {
  AGREEMENT_LABEL,
  AGREEMENT_NOTE,
  AGREEMENT_SECTION,
  DRESS_CODE_BRACELET_NOTE,
  DRESS_CODE_GENERAL_BULLETS,
  DRESS_CODE_GENERAL_HEADING,
  DRESS_CODE_HEADING,
  DRESS_CODE_LADIES_BULLETS,
  DRESS_CODE_LADIES_HEADING,
  DRESS_CODE_MEN_BULLETS,
  DRESS_CODE_MEN_HEADING,
  GUIDELINES_BANNER,
  PERSONAL_CONDUCT_BULLETS,
  PERSONAL_CONDUCT_HEADING,
} from '../process/guidelines';
import {
  HEAR_ABOUT_LABEL,
  HEAR_ABOUT_OPTIONS,
  HISTORY_BANNER,
  LANGUAGES_BANNER,
  LANGUAGES_LABEL,
  LEADERSHIP_DURATION_LABEL,
  LEADERSHIP_LABEL,
  LEADERSHIP_POSITIONS_LABEL,
  MEDICAL_LABEL,
  OCCUPATION_LABEL,
  OTHER_LANGUAGE_LABEL,
  OTHER_SKILLS_LABEL,
  SKILLS_BANNER,
  TESTIMONY_LABEL,
  TRAVEL_LABEL,
  WHY_VOLUNTEER_LABEL,
  YOUR_SKILLS_LABEL,
} from '../process/historySkillsLanguages';
import {
  CONTACT_INFO_ITEMS,
  CONTACT_INFO_SUBHEAD,
  CONTACT_INFO_TITLE,
  INFORMATION_NEEDED_HEADING,
  PASSPORT_PHOTO_TITLE,
  PASSPORT_TIPS,
  PASSPORT_TIPS_HEADING,
  PROFILE_PHOTO_TITLE,
  PROFILE_REQUIREMENTS,
  PROFILE_REQUIREMENTS_HEADING,
} from '../process/informationNeeded';
import {
  ACCOUNTABILITY_INFO_SECTION,
  ACCOUNTABLE_EMAIL_LABEL,
  ACCOUNTABLE_NAME_LABEL,
  ACCOUNTABLE_PHONE_LABEL,
  CHURCH_INFO_SECTION,
  CHURCH_NAME_LABEL,
  EMERGENCY_EMAIL_LABEL,
  EMERGENCY_FIRST_NAME_LABEL,
  EMERGENCY_INFO_SECTION,
  EMERGENCY_LAST_NAME_LABEL,
  EMERGENCY_PHONE_LABEL,
  EMERGENCY_RELATION_LABEL,
  FIELD_CONTACT_LABEL,
  FIELD_CONTACT_NAME_LABEL,
  OTHER_CONTACTS_BANNER,
  PARENT_EMAIL_LABEL,
  PARENT_PHONE_LABEL,
  PARENTS_INFO_SECTION,
  PARENTS_NAMES_LABEL,
  PARENTS_NOT_ALIVE_LABEL,
  PASTOR_EMAIL_LABEL,
  PASTOR_FIRST_NAME_LABEL,
  PASTOR_LAST_NAME_LABEL,
  PASTOR_PHONE_LABEL,
} from '../process/otherContacts';
import {
  PASSPORT_DETAILS_BANNER,
  PASSPORT_EXAMPLE_SRC,
  PASSPORT_EXPIRATION_LABEL,
  PASSPORT_NUMBER_LABEL,
  PASSPORT_PHOTO_LABEL,
} from '../process/passportDetails';
import {
  ID_PHOTO_EXAMPLE_SRC,
  ID_PHOTO_LABEL,
  ID_PHOTO_REQUIREMENTS,
  ID_PHOTO_REQUIREMENTS_HEADING,
  PROFILE_PHOTO_BANNER,
} from '../process/profilePhoto';
import {
  PASSPORT_SECTION,
  PROFILE_SECTION,
  SPOUSE_APPLICATION_BANNER,
  SPOUSE_BIRTHDATE_LABEL,
  SPOUSE_EMAIL_LABEL,
  SPOUSE_FIRST_NAME_LABEL,
  SPOUSE_GENDER_LABEL,
  SPOUSE_INFO_HEADING,
  SPOUSE_INFO_LINE_1,
  SPOUSE_INFO_LINE_2,
  SPOUSE_JOINING_LABEL,
  SPOUSE_LANGUAGES_LABEL,
  SPOUSE_LAST_NAME_LABEL,
  SPOUSE_LAST_TERM_LABEL,
  SPOUSE_MEDICAL_LABEL,
  SPOUSE_OTHER_LANGUAGE_LABEL,
  SPOUSE_OTHER_SKILL_LABEL,
  SPOUSE_PASSPORT_EXPIRATION_LABEL,
  SPOUSE_PASSPORT_NUMBER_LABEL,
  SPOUSE_PASSPORT_PHOTO_LABEL,
  SPOUSE_PASSPORT_UPDATED_LABEL,
  SPOUSE_PHONE_LABEL,
  SPOUSE_PREVIOUS_LABEL,
  SPOUSE_PREVIOUS_PROFILE_LABEL,
  SPOUSE_PROFILE_PICTURE_LABEL,
  SPOUSE_PROFILE_TIP_ACCESS,
  SPOUSE_PROFILE_TIP_LEAD,
  SPOUSE_PROFILE_TIP_NOTE,
  SPOUSE_SKILLS_LABEL,
  SPOUSE_TESTIMONY_LABEL,
  SPOUSE_UPDATE_PHOTO_LABEL,
} from '../process/spouseApplication';
import {
  LOCATION_PREFERENCE_LABEL,
  LOCATION_RANK_LABELS,
  NEARBY_AIRPORT_LABEL,
  PREFERENCE_HEADING,
  PREFERENCE_NOTE,
  PREFERRED_DATES_LABEL,
  SCHEDULE_NOTE,
  TERM_OF_SERVICE_BANNER,
  TRAVEL_NOTE_BODY,
  TRAVEL_NOTE_FOOTER,
  TRAVEL_NOTE_HEADING,
} from '../process/termOfService';

export const APPLICATION_DOCUMENT_PHOTO = '/brand/application-step-camp.jpg';

export type ApplicationDocumentLine = {
  label: string;
  value: string;
  image?: string;
};

export type ApplicationDocumentSection = {
  title: string;
  lines: ApplicationDocumentLine[];
  paragraphs: string[];
};

export type ApplicationDocumentPage = {
  sections: ApplicationDocumentSection[];
};

const ON_FILE = 'On file';

function section(
  title: string,
  lines: ApplicationDocumentLine[] = [],
  paragraphs: string[] = [],
): ApplicationDocumentSection {
  return { title, lines, paragraphs };
}

function field(label: string, value: string, image?: string): ApplicationDocumentLine {
  return image ? { label, value, image } : { label, value };
}

function requirementText(
  parts: readonly { text: string; bold?: boolean }[],
): string {
  return parts.map((part) => part.text).join('');
}

/** A filled Jane Miller application used only by the document popup. */
export function applicationDocumentPages(): ApplicationDocumentPage[] {
  return [
    {
      sections: [
        section(INFORMATION_NEEDED_HEADING),
        section(CONTACT_INFO_TITLE, [], [CONTACT_INFO_SUBHEAD, ...CONTACT_INFO_ITEMS]),
        section(PASSPORT_PHOTO_TITLE, [], [PASSPORT_TIPS_HEADING, ...PASSPORT_TIPS]),
        section(PROFILE_PHOTO_TITLE, [], [
          PROFILE_REQUIREMENTS_HEADING,
          ...PROFILE_REQUIREMENTS.map(
            (item) => `${item.before}${item.bold}${item.after}`,
          ),
        ]),
      ],
    },
    {
      sections: [
        section(GETTING_STARTED_BANNER, [
          field(FULL_NAME_LABEL, 'Jane Miller'),
          field(FULL_NAME_HINT, 'Legal first and last name'),
          field(FIRST_NAME_LABEL, 'Jane'),
          field(FIRST_NAME_HINT, 'Used for communications'),
          field('Your Email', JANE_MILLER_EMAIL),
          field(EMAIL_HINT, 'Verified'),
          field(PREVIOUS_VOLUNTEER_LABEL, 'No'),
        ], [PREVIOUS_YES_NOTE, PREVIOUS_NO_NOTE, PREVIOUS_NO_EXAMPLE]),
      ],
    },
    {
      sections: [
        section(VOLUNTEER_INFO_BANNER, [
          field(GENDER_LABEL, 'Female'),
          field(BIRTHDATE_LABEL, 'April 14, 1998'),
          field(PHONE_LABEL, '(555) 014-2086'),
        ]),
        section(MAILING_ADDRESS_BANNER, [
          field(STREET_LABEL, '428 Oak Street'),
          field(CITY_LABEL, 'Charlotte'),
          field(STATE_LABEL, 'NC'),
          field(POSTAL_LABEL, '28202'),
          field(COUNTRY_LABEL, 'United States'),
        ]),
      ],
    },
    {
      sections: [
        section(PASSPORT_DETAILS_BANNER, [
          field(PASSPORT_PHOTO_LABEL, ON_FILE, PASSPORT_EXAMPLE_SRC),
          field(PASSPORT_NUMBER_LABEL, '548219307'),
          field(PASSPORT_EXPIRATION_LABEL, 'August 12, 2031'),
        ], [PASSPORT_TIPS_HEADING, ...PASSPORT_TIPS]),
      ],
    },
    {
      sections: [
        section(PROFILE_PHOTO_BANNER, [
          field(ID_PHOTO_LABEL, ON_FILE, ID_PHOTO_EXAMPLE_SRC),
        ], [
          ID_PHOTO_REQUIREMENTS_HEADING,
          ...ID_PHOTO_REQUIREMENTS.map((item) => requirementText(item.parts)),
        ]),
      ],
    },
    {
      sections: [
        section(HISTORY_BANNER, [
          field(MEDICAL_LABEL, 'Mild asthma; carries an inhaler.'),
          field(TRAVEL_LABEL, 'Yes'),
          field(HEAR_ABOUT_LABEL, HEAR_ABOUT_OPTIONS[0].label),
          field(
            WHY_VOLUNTEER_LABEL,
            'I want to serve displaced families alongside my church and put the gifts God has given me to work.',
          ),
          field(
            TESTIMONY_LABEL,
            'I trusted Christ at sixteen through my home church. I am a member of Grace Fellowship and teach in the children’s class.',
          ),
        ]),
      ],
    },
    {
      sections: [
        section(SKILLS_BANNER, [
          field(OCCUPATION_LABEL, 'Elementary teacher'),
          field(YOUR_SKILLS_LABEL, 'Childcare, Teaching'),
          field(OTHER_SKILLS_LABEL, 'First aid'),
          field(LEADERSHIP_LABEL, 'Yes'),
          field(LEADERSHIP_DURATION_LABEL, '3 years'),
          field(
            LEADERSHIP_POSITIONS_LABEL,
            'Sunday school lead and summer children’s program coordinator.',
          ),
        ]),
      ],
    },
    {
      sections: [
        section(LANGUAGES_BANNER, [
          field(LANGUAGES_LABEL, 'English, Greek'),
          field(OTHER_LANGUAGE_LABEL, 'German'),
        ]),
      ],
    },
    {
      sections: [
        section(FAMILY_STATUS_BANNER, [
          field(MARITAL_STATUS_LABEL, 'Married'),
          field(CHILDREN_COMING_LABEL, 'Yes'),
          field(FAMILY_MEMBERS_LABEL, 'Emma Miller'),
          field(CHILD_FIRST_NAME_LABEL, 'Emma'),
          field(CHILD_LAST_NAME_LABEL, 'Miller'),
          field(CHILD_AGE_LABEL, '8'),
          field(CHILD_GENDER_LABEL, 'Female'),
          field(CHILD_NOTES_LABEL, 'Travels with both parents.'),
        ], [`${CHILDREN_18_HEADING} ${CHILDREN_18_NOTE}`]),
      ],
    },
    {
      sections: [
        section(SPOUSE_APPLICATION_BANNER, [
          field(SPOUSE_JOINING_LABEL, 'Yes'),
        ]),
        section(SPOUSE_INFO_HEADING, [
          field(SPOUSE_FIRST_NAME_LABEL, 'Daniel'),
          field(SPOUSE_LAST_NAME_LABEL, 'Miller'),
          field(SPOUSE_EMAIL_LABEL, 'daniel.miller@example.com'),
          field(SPOUSE_PHONE_LABEL, '(555) 014-2094'),
          field(SPOUSE_PREVIOUS_LABEL, 'Yes'),
          field(SPOUSE_LAST_TERM_LABEL, 'June 2022'),
          field(SPOUSE_BIRTHDATE_LABEL, 'September 2, 1996'),
          field(SPOUSE_GENDER_LABEL, 'Male'),
          field(SPOUSE_MEDICAL_LABEL, 'No known allergies.'),
        ], [SPOUSE_INFO_LINE_1, SPOUSE_INFO_LINE_2]),
      ],
    },
    {
      sections: [
        section(PASSPORT_SECTION, [
          field(SPOUSE_PASSPORT_UPDATED_LABEL, 'Yes'),
          field(SPOUSE_PASSPORT_PHOTO_LABEL, ON_FILE, PASSPORT_EXAMPLE_SRC),
          field(SPOUSE_PASSPORT_NUMBER_LABEL, '672104885'),
          field(SPOUSE_PASSPORT_EXPIRATION_LABEL, 'March 3, 2030'),
        ]),
      ],
    },
    {
      sections: [
        section(PROFILE_SECTION, [
          field(SPOUSE_UPDATE_PHOTO_LABEL, 'Yes'),
          field(SPOUSE_PROFILE_PICTURE_LABEL, ON_FILE, ID_PHOTO_EXAMPLE_SRC),
          field(SPOUSE_PREVIOUS_PROFILE_LABEL, ON_FILE, ID_PHOTO_EXAMPLE_SRC),
        ], [SPOUSE_PROFILE_TIP_LEAD, SPOUSE_PROFILE_TIP_NOTE, SPOUSE_PROFILE_TIP_ACCESS]),
      ],
    },
    {
      sections: [
        section(SPOUSE_APPLICATION_BANNER, [
          field(
            SPOUSE_TESTIMONY_LABEL,
            'I became a Christian in college and serve with the men’s group at Grace Fellowship.',
          ),
          field(SPOUSE_LANGUAGES_LABEL, 'English'),
          field(SPOUSE_OTHER_LANGUAGE_LABEL, 'None beyond the list'),
          field(SPOUSE_SKILLS_LABEL, 'Construction, Cooking'),
          field(SPOUSE_OTHER_SKILL_LABEL, 'Vehicle maintenance'),
        ]),
      ],
    },
    {
      sections: [
        section(TERM_OF_SERVICE_BANNER, [
          field(LOCATION_PREFERENCE_LABEL, 'Lesvos Greece, Athens/Malakasa Greece, Germany'),
          field(LOCATION_RANK_LABELS[0], 'Lesvos Greece'),
          field(LOCATION_RANK_LABELS[1], 'Athens/Malakasa Greece'),
          field(LOCATION_RANK_LABELS[2], 'Germany'),
          field(PREFERRED_DATES_LABEL, 'Summer 2026'),
          field(NEARBY_AIRPORT_LABEL, 'CLT — Charlotte Douglas'),
          field('Questions or special requests', 'Prefer to room with my spouse and our daughter.'),
        ], [
          PREFERENCE_HEADING,
          PREFERENCE_NOTE,
          SCHEDULE_NOTE,
          TRAVEL_NOTE_HEADING,
          TRAVEL_NOTE_BODY,
          TRAVEL_NOTE_FOOTER,
        ]),
      ],
    },
    {
      sections: [
        section(OTHER_CONTACTS_BANNER),
        section(CHURCH_INFO_SECTION, [
          field(CHURCH_NAME_LABEL, 'Grace Fellowship'),
          field(PASTOR_FIRST_NAME_LABEL, 'James'),
          field(PASTOR_LAST_NAME_LABEL, 'Whitaker'),
          field(PASTOR_EMAIL_LABEL, 'pastor@gracefellowship.example'),
          field(PASTOR_PHONE_LABEL, '(555) 014-4410'),
        ]),
      ],
    },
    {
      sections: [
        section(PARENTS_INFO_SECTION, [
          field(PARENTS_NAMES_LABEL, 'Frank and Mary'),
          field(PARENTS_NOT_ALIVE_LABEL, 'No'),
          field(PARENT_EMAIL_LABEL, 'frank.mary@example.com'),
          field(PARENT_PHONE_LABEL, '(555) 014-1180'),
        ]),
      ],
    },
    {
      sections: [
        section(EMERGENCY_INFO_SECTION, [
          field(EMERGENCY_FIRST_NAME_LABEL, 'Ruth'),
          field(EMERGENCY_LAST_NAME_LABEL, 'Allen'),
          field(EMERGENCY_EMAIL_LABEL, 'ruth.allen@example.com'),
          field(EMERGENCY_PHONE_LABEL, '(555) 014-7731'),
          field(EMERGENCY_RELATION_LABEL, 'Sibling'),
        ]),
      ],
    },
    {
      sections: [
        section(ACCOUNTABILITY_INFO_SECTION, [
          field(ACCOUNTABLE_NAME_LABEL, 'Ruth Allen'),
          field(ACCOUNTABLE_EMAIL_LABEL, 'ruth.allen@example.com'),
          field(ACCOUNTABLE_PHONE_LABEL, '(555) 014-7731'),
          field(FIELD_CONTACT_LABEL, 'Yes'),
          field(FIELD_CONTACT_NAME_LABEL, 'Elena Papadopoulos'),
        ]),
      ],
    },
    {
      sections: [
        section(GUIDELINES_BANNER),
        section(PERSONAL_CONDUCT_HEADING, [], [...PERSONAL_CONDUCT_BULLETS]),
        section(DRESS_CODE_GENERAL_HEADING, [], [...DRESS_CODE_GENERAL_BULLETS]),
        section(AGREEMENT_SECTION, [field(AGREEMENT_LABEL, 'Yes')], [AGREEMENT_NOTE]),
      ],
    },
    {
      sections: [
        section(DRESS_CODE_HEADING),
        section(DRESS_CODE_LADIES_HEADING, [], [...DRESS_CODE_LADIES_BULLETS]),
        section(DRESS_CODE_MEN_HEADING, [], [...DRESS_CODE_MEN_BULLETS]),
        section('Bracelets', [], [DRESS_CODE_BRACELET_NOTE]),
        section(AGREEMENT_SECTION, [field(AGREEMENT_LABEL, 'Yes')], [AGREEMENT_NOTE]),
      ],
    },
  ];
}
