/**
 * Volunteer-facing API contract (v1).
 *
 * Endpoints (types only in this shell; the mock client implements them in-process):
 * - GET /me — identity + short-term application status for a mock email.
 *   Application payload is included here (no separate GET /me/application in v1).
 *
 * This folder must not import staff CRM `src/services/`, `src/pages/`, or `server/`.
 * Step ids are copied locally so `apps/volunteer` can leave this repo later.
 * Step ids match `src/constants/onboardingPipelineSteps.ts` SHORT_TERM_BASE,
 * plus portal-only `guidelines` (not a staff CRM / Monday step).
 */

export const SHORT_TERM_STEP_IDS = [
  'application_received',
  'pastor_reference',
  'in_review',
  'background_check',
  'child_safeguarding',
  'approved',
  'flight_info',
  'invoice',
  'sent_to_field',
  'guidelines',
] as const;

export type ShortTermStepId = (typeof SHORT_TERM_STEP_IDS)[number];

/**
 * Post-submit timeline. Separate from the application form steps.
 * Staff can mark a step received later. Not a Monday field in this preview.
 */
export const ONBOARDING_STEP_IDS = [
  'application_received_post',
  'pastor_reference_sent',
  'pastor_reference_received',
  'background_check_sent',
  'acceptance',
  'safeguarding_certificate',
  'chat_groups',
  'flights',
  'team_training',
  'final_checklist',
] as const;

export type OnboardingStepId = (typeof ONBOARDING_STEP_IDS)[number];

export type VolunteerStepStatus = 'not_started' | 'waiting' | 'received' | 'complete';

export type VolunteerStepAudience = 'volunteer' | 'staff' | 'system';

export interface VolunteerIdentity {
  name: string;
  email: string;
}

export interface VolunteerStep {
  id: ShortTermStepId;
  title: string;
  status: VolunteerStepStatus;
  audience: VolunteerStepAudience;
  /** Volunteer-facing next action, or null when there is nothing for them to do. */
  youDo: string | null;
}

export interface OnboardingStep {
  id: OnboardingStepId;
  title: string;
  status: VolunteerStepStatus;
  /** Partial water, 0–100, while the step is still in process. */
  progress?: number;
}

export type PreparationDocumentId =
  | 'background_check_sent'
  | 'safeguarding_certificate'
  | 'flights';

/** Placeholder answers for a preparation document. Not a Monday field. */
export type PreparationDocumentReview = 'received' | 'accepted' | 'declined';

export interface PreparationDocumentDraft {
  name: string;
  date: string;
  confirmed: '' | 'yes';
  submitted: boolean;
  /** Local certificate file name. Not a Monday field. */
  fileName?: string;
  /** Set by the preview review controls. Not a Monday field. */
  review?: PreparationDocumentReview;
}

export type PreparationDocuments = Partial<
  Record<PreparationDocumentId, PreparationDocumentDraft>
>;

/** Preview-only General Information form. Not a Monday field. */
export interface VolunteerGeneralInformation {
  gender: 'male' | 'female' | '';
  birthdate: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

/** Preview-only Passport Details form. Not a Monday field. Local file name only — no upload. */
export interface VolunteerPassportDetails {
  photoFileName: string;
  passportNumber: string;
  expirationDate: string;
}

/** Preview-only Profile Photo form. Not a Monday field. Local file name only — no upload. */
export interface VolunteerProfilePhoto {
  photoFileName: string;
  /** In-memory preview of a replaced photo. A reload clears it. */
  photoDataUrl?: string;
}

/** Preview-only History / Skills / Languages form. Not a Monday field. */
export interface VolunteerHistorySkillsLanguages {
  medical: string;
  travelledInternationally: 'yes' | 'no' | '';
  heardAbout: string[];
  /** Optional detail written when Other is checked. Not required. */
  friendName: string;
  whyVolunteer: string;
  testimony: string;
  occupation: string;
  skills: string[];
  otherSkills: string;
  leadership: 'yes' | 'no' | '';
  leadershipExperience: string;
  leadershipPositions: string;
  languages: string[];
  otherLanguage: string;
}

/** One child traveling with the volunteer. Preview-only. Not a Monday field. */
export interface VolunteerFamilyChild {
  firstName: string;
  lastName: string;
  age: string;
  gender: string;
  notes: string;
}

/** Preview-only Family Status form. Not a Monday field. */
export interface VolunteerFamilyStatus {
  maritalStatus: 'single' | 'dating' | 'engaged' | 'married' | '';
  childrenComing: 'yes' | 'no' | '';
  children: VolunteerFamilyChild[];
}

/** Preview-only Spouse Application form. Not a Monday field. */
export interface VolunteerSpouseApplication {
  spouseJoining: 'yes' | 'no' | '';
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  previousVolunteer: 'yes' | 'no' | '';
  lastTermDate: string;
  birthdate: string;
  gender: 'male' | 'female' | '';
  passportUpdated: 'yes' | 'no' | '';
  passportPhotoFileName: string;
  passportNumber: string;
  passportExpiration: string;
  updateProfilePhoto: 'yes' | 'no' | '';
  profilePhotoFileName: string;
  testimony: string;
  languages: string[];
  otherLanguage: string;
  skills: string[];
  otherSkills: string;
  medical: string;
}

/** Preview-only Term of Service form. Not a Monday field. */
export interface VolunteerTermOfService {
  /** Ranked choices: top, second, then third. Empty strings keep an unused rank. */
  locationPreferences: string[];
  lengthOfTerm: '3-months' | 'other' | '';
  otherTerm: string;
  preferredDates: string;
  nearbyAirport: string;
  /** Optional note from the schedule box. Older drafts omit it. */
  specialRequest?: string;
}

/** Preview-only Other Contacts form. Not a Monday field. */
export interface VolunteerOtherContacts {
  churchName: string;
  pastorFirstName: string;
  pastorLastName: string;
  pastorEmail: string;
  pastorPhone: string;
  parentsNames: string;
  /** Optional. When true, the volunteer can mark Mom, Dad, or both as not alive. */
  parentsNotAlive: boolean;
  deceasedParents: ('mom' | 'dad')[];
  parentEmail: string;
  parentPhone: string;
  emergencyFirstName: string;
  emergencyLastName: string;
  emergencyEmail: string;
  emergencyPhone: string;
  emergencyRelation: string[];
  accountableName: string;
  accountableEmail: string;
  accountablePhone: string;
  fieldContact: 'yes' | 'no' | '';
  fieldContactName: string;
}

/** Preview-only Guidelines agreement. Not a Monday field. */
export interface VolunteerGuidelines {
  /** True only when both page agreements are on. */
  agreed: boolean;
  personalAgreed: boolean;
  dressAgreed: boolean;
}

export type VolunteerNotificationSource = 'email' | 'portal';

export type VolunteerNotificationKind = 'application' | 'team_note' | 'reminder';

/**
 * A message sent to the volunteer by email or inside the portal.
 * Volunteer-facing copy only — never staff internal notes.
 */
export interface VolunteerNotification {
  id: string;
  source: VolunteerNotificationSource;
  kind: VolunteerNotificationKind;
  title: string;
  body: string;
  /** ISO 8601 timestamp. */
  sentAt: string;
  read: boolean;
  /**
   * Whole days without a reply before this message is flagged.
   * Staff set this when they send the message. Omit when no reply is expected.
   */
  alertAfterDays?: number;
  /** ISO 8601 timestamp of the volunteer's reply. Absent until they respond. */
  respondedAt?: string;
}

export interface VolunteerApplicationStatus extends VolunteerIdentity {
  /** Term label (e.g. "Summer 2026"). */
  term: string;
  /** Confirmed assignment, or stated preference if not yet confirmed. */
  location: string;
  steps: VolunteerStep[];
  /**
   * Set when the volunteer opens the first application step.
   * Not a Monday field. Keeps the progress Home after they leave that step.
   */
  applicationStarted?: boolean;
  /** Saved when the volunteer leaves Getting Started before Next. Not a Monday field. */
  gettingStarted?: {
    fullName: string;
    firstName: string;
    email: string;
    previousVolunteer: 'yes' | 'no' | '';
  };
  /** Set in this preview after Getting Started. Not a Monday field. */
  firstName?: string;
  previousVolunteer?: 'yes' | 'no';
  generalInformation?: VolunteerGeneralInformation;
  passportDetails?: VolunteerPassportDetails;
  profilePhoto?: VolunteerProfilePhoto;
  historySkillsLanguages?: VolunteerHistorySkillsLanguages;
  familyStatus?: VolunteerFamilyStatus;
  spouseApplication?: VolunteerSpouseApplication;
  termOfService?: VolunteerTermOfService;
  otherContacts?: VolunteerOtherContacts;
  guidelines?: VolunteerGuidelines;
  notifications?: VolunteerNotification[];
  /**
   * Set when Guidelines is submitted. Not a Monday field.
   * Keeps the preparation timeline after they leave Home.
   */
  onboardingRevealed?: boolean;
  /** Post-submit timeline statuses. Missing steps stay not started. */
  onboardingSteps?: OnboardingStep[];
  /** In-portal preparation documents. Not a Monday field. A reload clears them. */
  preparationDocuments?: PreparationDocuments;
  /**
   * Ids checked on the Final check-list. Not a Monday field.
   * A reload clears them.
   */
  finalChecklistChecked?: readonly string[];
  /**
   * Assigned team dates from Monday, as YYYY-MM-DD.
   * Not written back to Monday from this portal.
   */
  teamDates?: {
    /** Day the volunteer leaves home. */
    departsHome?: string;
    /** Day the volunteer arrives on the field. */
    arrivesField?: string;
    /** Day the volunteer leaves the field. */
    departsField?: string;
  };
  /**
   * Set when on-field access has opened.
   * Not a Monday field. A reload clears it.
   */
  arrivedInEurope?: boolean;
  /**
   * The Jane Miller preview keeps its sample records after the email is corrected.
   * Not a Monday field.
   */
  keepsPreviewRecord?: boolean;
  /**
   * Vehicle times this volunteer reserved. Not a Monday field.
   * `volunteerId` is the account email so staff can see who reserved.
   * A reload clears it.
   */
  vehicleReservations?: VehicleReservation[];
}

/** A submitted vehicle time. Staff match `volunteerId` to the account. */
export interface VehicleReservation {
  id: string;
  volunteerId: string;
  volunteerName: string;
  vehicleId: string;
  lengthId: string;
  date: string;
  slotId: string;
  startLabel: string;
  endLabel: string;
  submittedAt: string;
}

export type VolunteerApplicationUpdate =
  | VolunteerApplicationStatus
  | ((current: VolunteerApplicationStatus) => VolunteerApplicationStatus);

export type FetchMeResult =
  | { status: 'ok'; me: VolunteerApplicationStatus }
  | { status: 'not_found' };

/**
 * Default volunteer-safe copy for each short-term step.
 * Audience follows the v1 menu: system unless noted as staff.
 */
export const SHORT_TERM_STEP_DEFAULTS: readonly Omit<VolunteerStep, 'status'>[] = [
  {
    id: 'application_received',
    title: 'Getting Started',
    audience: 'volunteer',
    youDo: 'Read what you will need, then continue.',
  },
  {
    id: 'pastor_reference',
    title: 'General Information',
    audience: 'volunteer',
    youDo: 'Complete your volunteer and mailing information.',
  },
  {
    id: 'in_review',
    title: 'Passport Details',
    audience: 'volunteer',
    youDo: 'Add your passport photo, number, and expiration date.',
  },
  {
    id: 'background_check',
    title: 'Profile Photo',
    audience: 'volunteer',
    youDo: 'Add your ID photo for your lanyard.',
  },
  {
    id: 'child_safeguarding',
    title: 'History / Skills / Languages',
    audience: 'volunteer',
    youDo: 'Share your history, skills, and languages.',
  },
  {
    id: 'approved',
    title: 'Family Status',
    audience: 'volunteer',
    youDo: 'Tell us your family status and who is coming with you.',
  },
  {
    id: 'flight_info',
    title: 'Spouse Application',
    audience: 'volunteer',
    youDo: 'Tell us if a spouse is joining you, then complete their details.',
  },
  {
    id: 'invoice',
    title: 'Term of Service',
    audience: 'volunteer',
    youDo: 'Share your location preference, term length, and travel details.',
  },
  {
    id: 'sent_to_field',
    title: 'Other Contacts',
    audience: 'volunteer',
    youDo: 'Add church, parent, emergency, and accountability contacts.',
  },
  {
    id: 'guidelines',
    title: 'Guidelines',
    audience: 'volunteer',
    youDo: 'Read the guidelines and agree to the rules of conduct.',
  },
];

export const ONBOARDING_STEP_DEFAULTS: readonly Omit<OnboardingStep, 'status'>[] = [
  { id: 'application_received_post', title: 'Application received' },
  { id: 'pastor_reference_sent', title: 'Pastor reference sent' },
  { id: 'pastor_reference_received', title: 'Pastor reference received' },
  { id: 'background_check_sent', title: 'Background check' },
  { id: 'acceptance', title: 'Acceptance' },
  { id: 'safeguarding_certificate', title: 'Safeguarding certificate' },
  { id: 'chat_groups', title: 'Chat groups' },
  { id: 'flights', title: 'Flights' },
  { id: 'team_training', title: 'Team Training' },
  { id: 'final_checklist', title: 'Final check-list' },
];

/**
 * Forbidden in v1 — documented only, not implemented.
 *
 * - Client-supplied Monday item or board ids
 * - List or fetch another person
 * - Raw GraphQL / staff `mondayApiProxy`
 * - Any write (POST application, file upload, tick / complete a step)
 * - Staff-only fields (internal notes, pastor Q&A, QBO line items, Match Review)
 */
export const VOLUNTEER_API_FORBIDDEN = [
  'client_supplied_monday_item_or_board_ids',
  'list_or_fetch_another_person',
  'raw_graphql_or_staff_proxy',
  'writes_post_application_files_or_tick_step',
  'staff_only_fields_internal_notes_pastor_qa_qbo_match_review',
] as const;

export type VolunteerApiForbidden = (typeof VOLUNTEER_API_FORBIDDEN)[number];
