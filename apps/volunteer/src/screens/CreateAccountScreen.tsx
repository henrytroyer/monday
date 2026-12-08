import { MockGoogleAuth } from '../components/MockGoogleAuth';
import { GOOGLE_AUTH_NOTE } from '../components/mockGoogleAccounts';
import { GuestAuthLayout } from '../components/GuestAuthLayout';

export function CreateAccountScreen({
  initialEmail = '',
  onCreate,
  onBack,
}: {
  initialEmail?: string;
  onCreate: (input: { name: string; email: string }) => void;
  onBack: () => void;
}) {
  return (
    <GuestAuthLayout onBack={onBack}>
      <h1 className="text-3xl font-semibold tracking-tight text-navy">
        Create account
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-crm-slate">{GOOGLE_AUTH_NOTE}</p>
      <p className="mt-2 text-sm text-crm-slate">
        Preview only. This does not create a Monday contact.
      </p>
      <div className="mt-8">
        <MockGoogleAuth initialEmail={initialEmail} onChoose={onCreate} />
      </div>
      <p className="mt-4 text-xs text-crm-slate">
        Your information is only seen by the i58 team.
      </p>
    </GuestAuthLayout>
  );
}
