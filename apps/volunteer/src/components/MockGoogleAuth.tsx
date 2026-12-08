import { useState, type FormEvent } from 'react';
import { JANE_MILLER_EMAIL } from '../mock/fixtures';
import { TextField } from './Field';
import { MOCK_GOOGLE_ACCOUNTS } from './mockGoogleAccounts';

export function MockGoogleAuth({
  initialEmail = '',
  requireName = true,
  onChoose,
}: {
  initialEmail?: string;
  requireName?: boolean;
  onChoose: (account: { name: string; email: string }) => void;
}) {
  const [otherOpen, setOtherOpen] = useState(initialEmail.trim().length > 0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState(initialEmail);

  function handleOther(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextEmail = email.trim();
    const nextName = name.trim();
    if (!nextEmail) return;
    if (requireName && !nextName) return;
    onChoose({ name: nextName || nextEmail, email: nextEmail });
  }

  return (
    <div className="rounded-lg border border-[#dadce0] bg-white px-5 py-6 shadow-[0_1px_3px_rgba(60,64,67,0.3),0_4px_8px_rgba(60,64,67,0.15)]">
      <p className="text-center text-[11px] font-semibold uppercase tracking-wide text-crm-slate">
        Preview
      </p>
      <div className="mt-3 flex flex-col items-center text-center">
        <GoogleMark />
        <p className="mt-3 text-xl text-[#202124]">Sign in with Google</p>
        <p className="mt-4 text-base text-[#202124]">Choose an account</p>
        <p className="mt-1 text-sm text-[#5f6368]">to continue to the Volunteer Portal</p>
      </div>
      <ul className="mt-4 flex flex-col">
        {MOCK_GOOGLE_ACCOUNTS.map((account) => (
          <li key={account.email}>
            <button
              type="button"
              onClick={() => onChoose(account)}
              className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left hover:bg-[#f8f9fa]"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${
                  account.email === JANE_MILLER_EMAIL ? 'bg-navy' : 'bg-crm-terracotta'
                }`}
              >
                {account.name.charAt(0)}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-[#202124]">
                  {account.name}
                </span>
                <span className="block truncate text-xs text-[#5f6368]">{account.email}</span>
              </span>
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={() => setOtherOpen(true)}
            className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left hover:bg-[#f8f9fa]"
            aria-expanded={otherOpen}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dadce0] text-[#5f6368]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M15 12c2.2 0 4-1.8 4-4s-1.8-4-4-4-4 1.8-4 4 1.8 4 4 4zm-9-1V8H4v3H1v2h3v3h2v-3h3v-2H6zm9 3c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4z"
                />
              </svg>
            </span>
            <span className="text-sm font-medium text-[#202124]">Use another account</span>
          </button>
        </li>
      </ul>
      {otherOpen ? (
        <form onSubmit={handleOther} className="mt-3 flex flex-col gap-4 border-t border-[#dadce0] pt-4">
          {requireName ? (
            <TextField
              label="Full name"
              id="google-mock-name"
              name="name"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          ) : null}
          <TextField
            label="Email"
            id="google-mock-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button
            type="submit"
            className="min-h-11 rounded-full bg-navy px-4 text-base font-semibold text-white hover:bg-navy-dark"
          >
            Continue
          </button>
        </form>
      ) : null}
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 16 19 12 24 12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.2-3.5 5.7-6.7 7l6.3 5.3C38.2 36.7 44 31.5 44 24c0-1.2-.1-2.3-.4-3.5z"
      />
    </svg>
  );
}
