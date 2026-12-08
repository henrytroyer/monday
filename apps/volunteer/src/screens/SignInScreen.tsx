import { MockGoogleAuth } from '../components/MockGoogleAuth';
import { GOOGLE_AUTH_NOTE } from '../components/mockGoogleAccounts';
import { GuestAuthLayout } from '../components/GuestAuthLayout';

export function SignInScreen({
  onSignIn,
  onBack,
}: {
  onSignIn: (email: string) => void;
  onBack: () => void;
}) {
  return (
    <GuestAuthLayout onBack={onBack}>
      <h1 className="text-3xl font-semibold tracking-tight text-navy">Sign in</h1>
      <p className="mt-2 text-sm leading-relaxed text-crm-slate">{GOOGLE_AUTH_NOTE}</p>
      <div className="mt-8">
        <MockGoogleAuth requireName={false} onChoose={(account) => onSignIn(account.email)} />
      </div>
      <p className="mt-4 text-xs text-crm-slate">
        Your information is only seen by the i58 team.
      </p>
    </GuestAuthLayout>
  );
}
