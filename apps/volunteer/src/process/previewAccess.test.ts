import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { JANE_MILLER, previewStatusForNewAccount } from '../mock/fixtures.ts';
import {
  applicationStepBackLabel,
  applicationStepName,
  applicationStepProgressLabel,
  PREVIEW_OPEN_ANY_STEP,
  canOpenProcessStep,
  previewViewForStep,
  type VolunteerFormView,
} from './previewAccess.ts';

describe('preview process-step access', () => {
  it('maps volunteer form steps to screens', () => {
    assert.equal(previewViewForStep('application_received'), 'advice');
    assert.equal(previewViewForStep('pastor_reference'), 'general-information');
    assert.equal(previewViewForStep('in_review'), 'passport-details');
    assert.equal(previewViewForStep('background_check'), 'profile-photo');
    assert.equal(previewViewForStep('child_safeguarding'), 'history-skills-languages');
    assert.equal(previewViewForStep('approved'), 'family-status');
    assert.equal(previewViewForStep('flight_info'), 'spouse-application');
    assert.equal(previewViewForStep('invoice'), 'term-of-service');
    assert.equal(previewViewForStep('sent_to_field'), 'other-contacts');
    assert.equal(previewViewForStep('guidelines'), 'guidelines');
  });

  it('labels every application page Home, with Back added beside it on later pages of a step', () => {
    const views: VolunteerFormView[] = [
      'advice',
      'getting-started',
      'general-information',
      'passport-details',
      'profile-photo',
      'history-skills-languages',
      'family-status',
      'spouse-application',
      'term-of-service',
      'other-contacts',
      'guidelines',
    ];
    for (const view of views) {
      assert.equal(applicationStepBackLabel(view), 'Home');
    }
  });

  it('labels every application page as Step x / y', () => {
    assert.equal(applicationStepProgressLabel('advice'), 'Step 1 / 10');
    assert.equal(applicationStepProgressLabel('getting-started'), 'Step 1 / 10');
    assert.equal(applicationStepProgressLabel('general-information'), 'Step 2 / 10');
    assert.equal(applicationStepProgressLabel('passport-details'), 'Step 3 / 10');
    assert.equal(applicationStepProgressLabel('profile-photo'), 'Step 4 / 10');
    assert.equal(applicationStepProgressLabel('history-skills-languages'), 'Step 5 / 10');
    assert.equal(applicationStepProgressLabel('family-status'), 'Step 6 / 10');
    assert.equal(applicationStepProgressLabel('spouse-application'), 'Step 7 / 10');
    assert.equal(applicationStepProgressLabel('term-of-service'), 'Step 8 / 10');
    assert.equal(applicationStepProgressLabel('other-contacts'), 'Step 9 / 10');
    assert.equal(applicationStepProgressLabel('guidelines'), 'Step 10 / 10');
  });

  it('names the step beside the counter and keeps both Getting Started pages on step 1', () => {
    assert.equal(applicationStepName('advice'), 'Getting Started');
    assert.equal(applicationStepName('getting-started'), 'Getting Started');
    assert.equal(applicationStepName('general-information'), 'General Information');
    assert.equal(applicationStepName('passport-details'), 'Passport Details');
    assert.equal(applicationStepName('profile-photo'), 'Profile Photo');
    assert.equal(applicationStepName('history-skills-languages'), 'History / Skills / Languages');
    assert.equal(applicationStepName('family-status'), 'Family Status');
    assert.equal(applicationStepName('spouse-application'), 'Spouse Application');
    assert.equal(applicationStepName('term-of-service'), 'Term of Service');
    assert.equal(applicationStepName('other-contacts'), 'Other Contacts');
    assert.equal(applicationStepName('guidelines'), 'Guidelines');
  });

  it('opens only Getting Started on a new application', () => {
    const steps = previewStatusForNewAccount({
      name: 'Sam Rivera',
      email: 'sam@example.com',
    }).steps;
    assert.equal(canOpenProcessStep('application_received', steps, false), true);
    assert.equal(canOpenProcessStep('pastor_reference', steps, false), false);
    assert.equal(canOpenProcessStep('in_review', steps, false), false);
    assert.equal(canOpenProcessStep('guidelines', steps, false), false);
  });

  it('opens the next step only after the previous one is finished', () => {
    const steps = JANE_MILLER.steps;
    assert.equal(canOpenProcessStep('application_received', steps, false), true);
    assert.equal(canOpenProcessStep('pastor_reference', steps, false), true);
    assert.equal(canOpenProcessStep('in_review', steps, false), true);
    assert.equal(canOpenProcessStep('background_check', steps, false), true);
    assert.equal(canOpenProcessStep('child_safeguarding', steps, false), false);
    assert.equal(canOpenProcessStep('approved', steps, false), false);
    assert.equal(canOpenProcessStep('flight_info', steps, false), false);
    assert.equal(canOpenProcessStep('invoice', steps, false), false);
    assert.equal(canOpenProcessStep('sent_to_field', steps, false), false);
    assert.equal(canOpenProcessStep('guidelines', steps, false), false);
  });

  it('opens every form step while the mock flag is on', () => {
    assert.equal(PREVIEW_OPEN_ANY_STEP, true);
    const steps = previewStatusForNewAccount({
      name: 'Sam Rivera',
      email: 'sam@example.com',
    }).steps;
    assert.equal(canOpenProcessStep('application_received', steps), true);
    assert.equal(canOpenProcessStep('pastor_reference', steps), true);
    assert.equal(canOpenProcessStep('guidelines', steps), true);
  });
});
