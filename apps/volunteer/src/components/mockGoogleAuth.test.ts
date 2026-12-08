import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { JANE_MILLER_EMAIL } from '../mock/fixtures';
import { GOOGLE_AUTH_NOTE, MOCK_GOOGLE_ACCOUNTS } from './mockGoogleAccounts.ts';

describe('mock Google authentication', () => {
  it('says sign up and sign in go through Google', () => {
    assert.equal(
      GOOGLE_AUTH_NOTE,
      'Sign up and sign in will be handled through Google Authentication.',
    );
  });

  it('includes the known preview account', () => {
    assert.ok(MOCK_GOOGLE_ACCOUNTS.some((account) => account.email === JANE_MILLER_EMAIL));
  });
});
