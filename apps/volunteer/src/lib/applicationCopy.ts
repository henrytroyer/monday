import type { VolunteerApplicationStatus } from '../contract/volunteerApi';
import {
  CHILD_AGE_LABEL,
  CHILD_FIRST_NAME_LABEL,
  CHILD_GENDER_LABEL,
  CHILD_LAST_NAME_LABEL,
  CHILD_NOTES_LABEL,
  CHILDREN_COMING_LABEL,
  FAMILY_STATUS_BANNER,
  MARITAL_STATUS_LABEL,
  MARITAL_STATUS_OPTIONS,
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
  EMAIL_LABEL,
  FIRST_NAME_LABEL,
  FULL_NAME_LABEL,
  PREVIOUS_VOLUNTEER_LABEL,
} from '../process/gettingStarted';
import { AGREEMENT_LABEL } from '../process/guidelines';
import {
  HEAR_ABOUT_LABEL,
  HEAR_ABOUT_OPTIONS,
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
  HISTORY_BANNER,
} from '../process/historySkillsLanguages';
import {
  ACCOUNTABLE_EMAIL_LABEL,
  ACCOUNTABLE_NAME_LABEL,
  ACCOUNTABLE_PHONE_LABEL,
  ACCOUNTABILITY_INFO_SECTION,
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
  PASSPORT_EXPIRATION_LABEL,
  PASSPORT_NUMBER_LABEL,
  PASSPORT_PHOTO_LABEL,
} from '../process/passportDetails';
import { ID_PHOTO_LABEL, PROFILE_PHOTO_BANNER } from '../process/profilePhoto';
import {
  SPOUSE_APPLICATION_BANNER,
  SPOUSE_BIRTHDATE_LABEL,
  SPOUSE_EMAIL_LABEL,
  SPOUSE_FIRST_NAME_LABEL,
  SPOUSE_GENDER_LABEL,
  SPOUSE_JOINING_LABEL,
  SPOUSE_LAST_NAME_LABEL,
  SPOUSE_LAST_TERM_LABEL,
  SPOUSE_MEDICAL_LABEL,
  SPOUSE_PASSPORT_EXPIRATION_LABEL,
  SPOUSE_PASSPORT_NUMBER_LABEL,
  SPOUSE_PHONE_LABEL,
  SPOUSE_PREVIOUS_LABEL,
} from '../process/spouseApplication';
import {
  LOCATION_PREFERENCE_LABEL,
  LOCATION_RANK_LABELS,
  NEARBY_AIRPORT_LABEL,
  PREFERRED_DATES_LABEL,
  TERM_OF_SERVICE_BANNER,
} from '../process/termOfService';
import { formatPhone, formatStoredDate, previewApplicationDrafts } from './myInfo';
import { printHtmlDocument, recordDownloadName } from './preparationDocumentPdf';

export const APPLICATION_COPY_TITLE = 'Volunteer application';

export type ApplicationLine = {
  label: string;
  value: string;
};

export type ApplicationSection = {
  title: string;
  lines: ApplicationLine[];
};

export function applicationCopy(me: VolunteerApplicationStatus): {
  name: string;
  sections: ApplicationSection[];
} {
  const drafts = previewApplicationDrafts(me);
  const general = drafts.general;
  const passport = drafts.passport;
  const history = drafts.history;
  const family = drafts.family;
  const spouse = drafts.spouse;
  const term = drafts.term;
  const contacts = drafts.contacts;
  const guidelines = drafts.guidelines;
  const spouseJoining =
    spouse?.spouseJoining || (family?.maritalStatus === 'single' ? 'no' : '');

  const sections: ApplicationSection[] = [
    {
      title: 'Getting Started',
      lines: [
        line(FULL_NAME_LABEL, drafts.gettingStarted.fullName),
        line(FIRST_NAME_LABEL, drafts.gettingStarted.firstName),
        line(EMAIL_LABEL, drafts.gettingStarted.email),
        line(PREVIOUS_VOLUNTEER_LABEL, yesNo(drafts.gettingStarted.previousVolunteer)),
      ],
    },
    {
      title: VOLUNTEER_INFO_BANNER,
      lines: [
        line(GENDER_LABEL, titled(general?.gender ?? '')),
        line(BIRTHDATE_LABEL, date(general?.birthdate ?? '')),
        line(PHONE_LABEL, phone(general?.phone ?? '')),
      ],
    },
    {
      title: MAILING_ADDRESS_BANNER,
      lines: [
        line(STREET_LABEL, general?.street ?? ''),
        line(CITY_LABEL, general?.city ?? ''),
        line(STATE_LABEL, general?.state ?? ''),
        line(POSTAL_LABEL, general?.postalCode ?? ''),
        line(COUNTRY_LABEL, general?.country ?? ''),
      ],
    },
    {
      title: PASSPORT_DETAILS_BANNER,
      lines: [
        line(PASSPORT_PHOTO_LABEL, passport?.photoFileName ?? ''),
        line(PASSPORT_NUMBER_LABEL, passport?.passportNumber ?? ''),
        line(PASSPORT_EXPIRATION_LABEL, date(passport?.expirationDate ?? '')),
      ],
    },
    {
      title: PROFILE_PHOTO_BANNER,
      lines: [line(ID_PHOTO_LABEL, drafts.profilePhoto?.photoFileName ?? '')],
    },
    {
      title: HISTORY_BANNER,
      lines: [
        line(MEDICAL_LABEL, history?.medical ?? ''),
        line(TRAVEL_LABEL, yesNo(history?.travelledInternationally ?? '')),
        line(HEAR_ABOUT_LABEL, heardAbout(history?.heardAbout ?? [])),
        line(WHY_VOLUNTEER_LABEL, history?.whyVolunteer ?? ''),
        line(TESTIMONY_LABEL, history?.testimony ?? ''),
      ],
    },
    {
      title: SKILLS_BANNER,
      lines: [
        line(OCCUPATION_LABEL, history?.occupation ?? ''),
        line(YOUR_SKILLS_LABEL, join(history?.skills ?? [])),
        line(OTHER_SKILLS_LABEL, history?.otherSkills ?? ''),
        line(LEADERSHIP_LABEL, yesNo(history?.leadership ?? '')),
        ...(history?.leadership === 'yes'
          ? [
              line(LEADERSHIP_DURATION_LABEL, history.leadershipExperience),
              line(LEADERSHIP_POSITIONS_LABEL, history.leadershipPositions),
            ]
          : []),
      ],
    },
    {
      title: LANGUAGES_BANNER,
      lines: [
        line(LANGUAGES_LABEL, join(history?.languages ?? [])),
        line(OTHER_LANGUAGE_LABEL, history?.otherLanguage ?? ''),
      ],
    },
    {
      title: FAMILY_STATUS_BANNER,
      lines: [
        line(MARITAL_STATUS_LABEL, marital(family?.maritalStatus ?? '')),
        line(CHILDREN_COMING_LABEL, yesNo(family?.childrenComing ?? '')),
        ...(family?.childrenComing === 'yes'
          ? family.children.flatMap((child, index) => [
              line(`${CHILD_FIRST_NAME_LABEL} ${index + 1}`, child.firstName),
              line(`${CHILD_LAST_NAME_LABEL} ${index + 1}`, child.lastName),
              line(`${CHILD_AGE_LABEL} ${index + 1}`, child.age),
              line(`${CHILD_GENDER_LABEL} ${index + 1}`, child.gender),
              line(`${CHILD_NOTES_LABEL} ${index + 1}`, child.notes),
            ])
          : []),
      ],
    },
    {
      title: SPOUSE_APPLICATION_BANNER,
      lines: [
        line(SPOUSE_JOINING_LABEL, yesNo(spouseJoining)),
        ...(spouseJoining === 'yes' && spouse
          ? [
              line(SPOUSE_FIRST_NAME_LABEL, spouse.firstName),
              line(SPOUSE_LAST_NAME_LABEL, spouse.lastName),
              line(SPOUSE_EMAIL_LABEL, spouse.email),
              line(SPOUSE_PHONE_LABEL, phone(spouse.phone)),
              line(SPOUSE_PREVIOUS_LABEL, yesNo(spouse.previousVolunteer)),
              ...(spouse.previousVolunteer === 'yes'
                ? [line(SPOUSE_LAST_TERM_LABEL, date(spouse.lastTermDate))]
                : []),
              line(SPOUSE_BIRTHDATE_LABEL, date(spouse.birthdate)),
              line(SPOUSE_GENDER_LABEL, titled(spouse.gender)),
              line(SPOUSE_PASSPORT_NUMBER_LABEL, spouse.passportNumber),
              line(SPOUSE_PASSPORT_EXPIRATION_LABEL, date(spouse.passportExpiration)),
              line(SPOUSE_MEDICAL_LABEL, spouse.medical),
            ]
          : []),
      ],
    },
    {
      title: TERM_OF_SERVICE_BANNER,
      lines: [
        ...LOCATION_RANK_LABELS.map((label, index) =>
          line(`${LOCATION_PREFERENCE_LABEL} — ${label}`, term?.locationPreferences[index] ?? ''),
        ),
        line(PREFERRED_DATES_LABEL, term?.preferredDates ?? ''),
        line(NEARBY_AIRPORT_LABEL, term?.nearbyAirport ?? ''),
        line('Questions or special requests', term?.specialRequest ?? ''),
      ],
    },
    {
      title: CHURCH_INFO_SECTION,
      lines: [
        line(CHURCH_NAME_LABEL, contacts?.churchName ?? ''),
        line(PASTOR_FIRST_NAME_LABEL, contacts?.pastorFirstName ?? ''),
        line(PASTOR_LAST_NAME_LABEL, contacts?.pastorLastName ?? ''),
        line(PASTOR_EMAIL_LABEL, contacts?.pastorEmail ?? ''),
        line(PASTOR_PHONE_LABEL, phone(contacts?.pastorPhone ?? '')),
      ],
    },
    {
      title: PARENTS_INFO_SECTION,
      lines: [
        line(PARENTS_NAMES_LABEL, contacts?.parentsNames ?? ''),
        line(PARENTS_NOT_ALIVE_LABEL, contacts?.parentsNotAlive ? 'Yes' : ''),
        line(PARENT_EMAIL_LABEL, contacts?.parentEmail ?? ''),
        line(PARENT_PHONE_LABEL, phone(contacts?.parentPhone ?? '')),
      ],
    },
    {
      title: EMERGENCY_INFO_SECTION,
      lines: [
        line(EMERGENCY_FIRST_NAME_LABEL, contacts?.emergencyFirstName ?? ''),
        line(EMERGENCY_LAST_NAME_LABEL, contacts?.emergencyLastName ?? ''),
        line(EMERGENCY_EMAIL_LABEL, contacts?.emergencyEmail ?? ''),
        line(EMERGENCY_PHONE_LABEL, phone(contacts?.emergencyPhone ?? '')),
        line(EMERGENCY_RELATION_LABEL, join(contacts?.emergencyRelation ?? [])),
      ],
    },
    {
      title: ACCOUNTABILITY_INFO_SECTION,
      lines: [
        line(ACCOUNTABLE_NAME_LABEL, contacts?.accountableName ?? ''),
        line(ACCOUNTABLE_EMAIL_LABEL, contacts?.accountableEmail ?? ''),
        line(ACCOUNTABLE_PHONE_LABEL, phone(contacts?.accountablePhone ?? '')),
        line(FIELD_CONTACT_LABEL, yesNo(contacts?.fieldContact ?? '')),
        ...(contacts?.fieldContact === 'yes'
          ? [line(FIELD_CONTACT_NAME_LABEL, contacts.fieldContactName)]
          : []),
      ],
    },
    {
      title: 'Guidelines',
      lines: [
        line(AGREEMENT_LABEL, guidelines?.agreed ? 'Yes' : ''),
      ],
    },
  ];

  return { name: me.name.trim() || 'Volunteer', sections };
}

export function applicationCopyHtml(me: VolunteerApplicationStatus): string {
  const copy = applicationCopy(me);
  const sections = copy.sections
    .map((section) => {
      const rows = section.lines
        .map(
          (item) =>
            `<div class="row"><span class="label">${escapeHtml(item.label)}</span><span class="value">${escapeHtml(item.value)}</span></div>`,
        )
        .join('');
      return `<h2>${escapeHtml(section.title)}</h2>${rows}`;
    })
    .join('');
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<title>${escapeHtml(APPLICATION_COPY_TITLE)}</title>
<style>
  @page { margin: 0.5in; }
  body { margin: 0; font-family: Helvetica, Arial, sans-serif; color: #111; background: #fff; }
  h1 { margin: 0; text-align: center; font-size: 22px; letter-spacing: 0.08em; text-transform: uppercase; }
  .who { margin: 6px 0 18px; text-align: center; font-size: 14px; }
  h2 { margin: 18px 0 8px; padding: 4px 8px; border: 1px solid #111; background: #d9e4f0; text-align: center; font-size: 13px; letter-spacing: 0.06em; text-transform: uppercase; }
  .row { display: flex; align-items: baseline; gap: 12px; margin: 0 0 8px; }
  .label { flex: 0 0 46%; font-size: 13px; }
  .value { flex: 1; min-height: 1.1em; border-bottom: 1px solid #111; font-size: 13px; }
</style>
</head>
<body>
  <h1>${escapeHtml(APPLICATION_COPY_TITLE)}</h1>
  <p class="who">${escapeHtml(copy.name)}</p>
  ${sections}
</body>
</html>`;
}

export function printApplicationCopy(me: VolunteerApplicationStatus): void {
  printHtmlDocument(applicationCopyHtml(me));
}

export function downloadApplicationCopy(me: VolunteerApplicationStatus): void {
  const html = applicationCopyHtml(me);
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = recordDownloadName(me.name, APPLICATION_COPY_TITLE, 'html');
  link.click();
  URL.revokeObjectURL(url);
}

function line(label: string, value: string): ApplicationLine {
  return { label, value: value.trim() };
}

function yesNo(value: string): string {
  if (value === 'yes') return 'Yes';
  if (value === 'no') return 'No';
  return '';
}

function titled(value: string): string {
  if (value === 'female') return 'Female';
  if (value === 'male') return 'Male';
  return '';
}

function marital(value: string): string {
  return MARITAL_STATUS_OPTIONS.find((option) => option.id === value)?.label ?? '';
}

function heardAbout(ids: readonly string[]): string {
  return ids
    .map((id) => HEAR_ABOUT_OPTIONS.find((option) => option.id === id)?.label ?? id)
    .filter(Boolean)
    .join(', ');
}

function join(values: readonly string[]): string {
  return values.map((value) => value.trim()).filter(Boolean).join(', ');
}

function date(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  const formatted = formatStoredDate(trimmed);
  return formatted === 'Not on file' ? trimmed : formatted;
}

function phone(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return formatPhone(trimmed);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
