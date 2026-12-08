import type { VolunteerApplicationStatus } from '../contract/volunteerApi';
import { applicationDocumentStatus } from '../lib/applicationFormFill';
import type { VolunteerFormView } from '../process/previewAccess';
import { FamilyStatusScreen } from '../screens/FamilyStatusScreen';
import { GeneralInformationScreen } from '../screens/GeneralInformationScreen';
import { GettingStartedScreen } from '../screens/GettingStartedScreen';
import { GuidelinesScreen } from '../screens/GuidelinesScreen';
import { HistorySkillsLanguagesScreen } from '../screens/HistorySkillsLanguagesScreen';
import { InformationNeededScreen } from '../screens/InformationNeededScreen';
import { OtherContactsScreen } from '../screens/OtherContactsScreen';
import { PassportDetailsScreen } from '../screens/PassportDetailsScreen';
import { ProfilePhotoScreen } from '../screens/ProfilePhotoScreen';
import { SpouseApplicationScreen } from '../screens/SpouseApplicationScreen';
import { TermOfServiceScreen } from '../screens/TermOfServiceScreen';

function stay() {}

/** One filled application page, shown as it was submitted. */
export function ApplicationFormPage({
  me,
  view,
  page,
}: {
  me: VolunteerApplicationStatus;
  view: VolunteerFormView;
  page: number;
}) {
  const filled = applicationDocumentStatus(me);

  if (view === 'advice') {
    return (
      <InformationNeededScreen backLabel="Home" onBack={stay} onContinue={stay} />
    );
  }

  if (view === 'getting-started') {
    return (
      <GettingStartedScreen
        me={filled}
        backLabel="Home"
        onBack={stay}
        onPageBack={stay}
        onSave={stay}
        onNext={stay}
      />
    );
  }

  if (view === 'general-information') {
    return (
      <GeneralInformationScreen
        me={filled}
        backLabel="Home"
        onBack={stay}
        onSave={stay}
        onNext={stay}
      />
    );
  }

  if (view === 'passport-details') {
    return (
      <PassportDetailsScreen
        me={filled}
        backLabel="Home"
        onBack={stay}
        onSave={stay}
        onNext={stay}
      />
    );
  }

  if (view === 'profile-photo') {
    return (
      <ProfilePhotoScreen
        me={filled}
        backLabel="Home"
        onBack={stay}
        onSave={stay}
        onNext={stay}
      />
    );
  }

  if (view === 'history-skills-languages') {
    return (
      <HistorySkillsLanguagesScreen
        me={filled}
        backLabel="Home"
        onBack={stay}
        onSave={stay}
        onNext={stay}
        snapshot
        snapshotPage={page as 1 | 2 | 3}
      />
    );
  }

  if (view === 'family-status') {
    return (
      <FamilyStatusScreen
        me={filled}
        backLabel="Home"
        onBack={stay}
        onSave={stay}
        onNext={stay}
      />
    );
  }

  if (view === 'spouse-application') {
    return (
      <SpouseApplicationScreen
        me={filled}
        backLabel="Home"
        onBack={stay}
        onSave={stay}
        onNext={stay}
        snapshot
        snapshotPage={page as 1 | 2 | 3 | 4}
      />
    );
  }

  if (view === 'term-of-service') {
    return (
      <TermOfServiceScreen
        me={filled}
        backLabel="Home"
        onBack={stay}
        onSave={stay}
        onNext={stay}
      />
    );
  }

  if (view === 'other-contacts') {
    return (
      <OtherContactsScreen
        me={filled}
        backLabel="Home"
        onBack={stay}
        onSave={stay}
        onNext={stay}
        snapshot
        snapshotPage={page as 1 | 2 | 3 | 4}
      />
    );
  }

  return (
    <GuidelinesScreen
      me={filled}
      backLabel="Home"
      onBack={stay}
      onSave={stay}
      onSubmit={stay}
      onFinished={stay}
      snapshot
      snapshotPage={page as 1 | 2}
    />
  );
}
