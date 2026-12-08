import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { useSaveOnExit } from '../lib/useSaveOnExit';
import type {
  VolunteerApplicationStatus,
  VolunteerOtherContacts,
} from '../contract/volunteerApi';
import { StepBack } from '../components/AutoSaveNote';
import { FormCard } from '../components/FormCard';
import {
  ACCOUNTABILITY_INFO_SECTION,
  ACCOUNTABLE_AUTOFILL_LINE_1,
  ACCOUNTABLE_AUTOFILL_LINE_2,
  ACCOUNTABLE_EMAIL_LABEL,
  ACCOUNTABLE_NAME_HINT,
  ACCOUNTABLE_NAME_LABEL,
  ACCOUNTABLE_PHONE_LABEL,
  CHURCH_INFO_SECTION,
  CHURCH_NAME_LABEL,
  DECEASED_PARENT_OPTIONS,
  EMAIL_HINT,
  EMERGENCY_EMAIL_LABEL,
  EMERGENCY_FIRST_NAME_LABEL,
  EMERGENCY_INFO_SECTION,
  EMERGENCY_LAST_NAME_LABEL,
  EMERGENCY_PHONE_LABEL,
  EMERGENCY_RELATION_LABEL,
  EMERGENCY_RELATION_OPTIONS,
  emergencyNameFields,
  emptyOtherContacts,
  FIELD_CONTACT_HINT,
  FIELD_CONTACT_LABEL,
  FIELD_CONTACT_NAME_LABEL,
  isChurchContactsComplete,
  isEmergencyContactsComplete,
  isOtherContactsComplete,
  isParentsContactsComplete,
  OTHER_CONTACTS_BANNER,
  PARENT_EMAIL_LABEL,
  PARENT_PHONE_LABEL,
  parentContactOptional,
  PARENTS_ENTRY_NOTE_EMPHASIS,
  PARENTS_ENTRY_NOTE_LEAD,
  PARENTS_INFO_SECTION,
  PARENTS_NAMES_HINT,
  PARENTS_NAMES_LABEL,
  PARENTS_NOT_ALIVE_LABEL,
  PARENTS_WHICH_LABEL,
  pastorNameFields,
  PASTOR_EMAIL_HINT,
  PASTOR_EMAIL_LABEL,
  PASTOR_FIRST_NAME_LABEL,
  PASTOR_LAST_NAME_LABEL,
  PASTOR_NAME_HINT,
  PASTOR_PHONE_LABEL,
  PHONE_HINT,
} from '../process/otherContacts';

type ContactsPage = 1 | 2 | 3 | 4;

export function OtherContactsScreen({
  me,
  onBack,
  backLabel,
  onSave,
  onNext,
  snapshot = false,
  snapshotPage = 1,
}: {
  me: VolunteerApplicationStatus;
  onBack: () => void;
  backLabel: 'Back' | 'Home';
  onSave: (draft: VolunteerOtherContacts) => void;
  onNext: (draft: VolunteerOtherContacts) => void;
  /** Read-only copy of one filled page for the My Info document. */
  snapshot?: boolean;
  snapshotPage?: ContactsPage;
}) {
  const [draft, setDraft] = useState<VolunteerOtherContacts>(() => {
    const base = { ...emptyOtherContacts(), ...me.otherContacts };
    return {
      ...base,
      ...pastorNameFields(base),
      ...emergencyNameFields(base),
      parentsNotAlive: me.otherContacts?.parentsNotAlive ?? false,
      deceasedParents: me.otherContacts?.deceasedParents ?? [],
    };
  });
  const [page, setPage] = useState<ContactsPage>(snapshot ? snapshotPage : 1);
  const allowNext = isOtherContactsComplete(draft);
  useSaveOnExit(draft, onSave);
  useEffect(() => {
    if (snapshot || page === 1) return;
    document.querySelector('.paper-form')?.scrollIntoView({ block: 'start' });
  }, [page, snapshot]);

  function cyclePage(direction: -1 | 1) {
    setPage((current) => {
      const next = current + direction;
      if (next < 1) return 4;
      if (next > 4) return 1;
      return next as ContactsPage;
    });
  }

  function patch<K extends keyof VolunteerOtherContacts>(
    key: K,
    value: VolunteerOtherContacts[K],
  ) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function setParentsNames(value: string) {
    setDraft((current) => ({
      ...current,
      parentsNames: value,
      accountableName:
        current.accountableName.trim().length === 0 ||
        current.accountableName === current.parentsNames
          ? value
          : current.accountableName,
    }));
  }

  function setParentsNotAlive(checked: boolean) {
    setDraft((current) => ({
      ...current,
      parentsNotAlive: checked,
      deceasedParents: checked ? current.deceasedParents : [],
    }));
  }

  function toggleDeceasedParent(option: 'mom' | 'dad') {
    setDraft((current) => ({
      ...current,
      deceasedParents: current.deceasedParents.includes(option)
        ? current.deceasedParents.filter((item) => item !== option)
        : [...current.deceasedParents, option],
    }));
  }

  function toggleRelation(option: string) {
    setDraft((current) => ({
      ...current,
      emergencyRelation: current.emergencyRelation.includes(option)
        ? current.emergencyRelation.filter((item) => item !== option)
        : [...current.emergencyRelation, option],
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!allowNext || page !== 4) return;
    onNext(draft);
  }

  return (
    <FormCard paper onSubmit={handleSubmit}>
      <StepBack
        view="other-contacts"
        label={backLabel}
        onClick={onBack}
        onPageBack={
          page === 1
            ? undefined
            : () => setPage((current) => (current - 1) as ContactsPage)
        }
      />

      <p className="mt-5 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white">
        {OTHER_CONTACTS_BANNER}
      </p>

      {page === 1 ? (
        <>
      <SectionRule>{CHURCH_INFO_SECTION}</SectionRule>
      <TextField
        id="church-name"
        label={CHURCH_NAME_LABEL}
        required
        value={draft.churchName}
        onChange={(value) => patch('churchName', value)}
      />
      <div className="child-field-row">
        <TextField
          id="pastor-first-name"
          label={PASTOR_FIRST_NAME_LABEL}
          required
          autoComplete="given-name"
          value={draft.pastorFirstName}
          onChange={(value) => patch('pastorFirstName', value)}
        />
        <TextField
          id="pastor-last-name"
          label={PASTOR_LAST_NAME_LABEL}
          required
          autoComplete="family-name"
          value={draft.pastorLastName}
          onChange={(value) => patch('pastorLastName', value)}
        />
      </div>
      <p className="text-xs text-crm-slate">{PASTOR_NAME_HINT}</p>
      <EmailField
        id="pastor-email"
        label={PASTOR_EMAIL_LABEL}
        hint={PASTOR_EMAIL_HINT}
        value={draft.pastorEmail}
        onChange={(value) => patch('pastorEmail', value)}
      />
      <PhoneField
        id="pastor-phone"
        label={PASTOR_PHONE_LABEL}
        value={draft.pastorPhone}
        onChange={(value) => patch('pastorPhone', value)}
      />
      <div className="mt-6 flex justify-center">
        <ContinueButton
          disabled={!isChurchContactsComplete(draft)}
          onClick={() => setPage(2)}
        />
      </div>
        </>
      ) : null}

      {page === 2 ? (
        <>
      <SectionRule>{PARENTS_INFO_SECTION}</SectionRule>
      <InfoCallout>
        <p>
          {PARENTS_ENTRY_NOTE_LEAD}
          <br />
          {PARENTS_ENTRY_NOTE_EMPHASIS}
        </p>
      </InfoCallout>
      <TextField
        id="parents-names"
        label={PARENTS_NAMES_LABEL}
        hint={PARENTS_NAMES_HINT}
        required
        value={draft.parentsNames}
        onChange={setParentsNames}
      />
      <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm font-semibold text-crm-heading">
        <input
          type="checkbox"
          checked={draft.parentsNotAlive}
          onChange={(event) => setParentsNotAlive(event.target.checked)}
          className="h-4 w-4 accent-navy"
        />
        {PARENTS_NOT_ALIVE_LABEL}
      </label>
      {draft.parentsNotAlive ? (
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold text-crm-heading">
            {PARENTS_WHICH_LABEL}
          </legend>
          <div className="mt-3 flex flex-col items-start gap-2">
            {DECEASED_PARENT_OPTIONS.map((option) => (
              <label
                key={option.id}
                className="flex cursor-pointer items-center gap-2 text-sm text-crm-heading"
              >
                <input
                  type="checkbox"
                  checked={draft.deceasedParents.includes(option.id)}
                  onChange={() => toggleDeceasedParent(option.id)}
                  className="h-4 w-4 accent-navy"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      <EmailField
        id="parent-email"
        label={PARENT_EMAIL_LABEL}
        required={!parentContactOptional(draft)}
        value={draft.parentEmail}
        onChange={(value) => patch('parentEmail', value)}
      />
      <PhoneField
        id="parent-phone"
        label={PARENT_PHONE_LABEL}
        required={!parentContactOptional(draft)}
        value={draft.parentPhone}
        onChange={(value) => patch('parentPhone', value)}
      />
      <div className="mt-6 flex justify-center">
        <ContinueButton
          disabled={!isParentsContactsComplete(draft)}
          onClick={() => setPage(3)}
        />
      </div>
        </>
      ) : null}

      {page === 3 ? (
        <>
      <SectionRule>{EMERGENCY_INFO_SECTION}</SectionRule>
      <div className="child-field-row">
        <TextField
          id="emergency-first-name"
          label={EMERGENCY_FIRST_NAME_LABEL}
          required
          autoComplete="given-name"
          value={draft.emergencyFirstName}
          onChange={(value) => patch('emergencyFirstName', value)}
        />
        <TextField
          id="emergency-last-name"
          label={EMERGENCY_LAST_NAME_LABEL}
          required
          autoComplete="family-name"
          value={draft.emergencyLastName}
          onChange={(value) => patch('emergencyLastName', value)}
        />
      </div>
      <EmailField
        id="emergency-email"
        label={EMERGENCY_EMAIL_LABEL}
        value={draft.emergencyEmail}
        onChange={(value) => patch('emergencyEmail', value)}
      />
      <PhoneField
        id="emergency-phone"
        label={EMERGENCY_PHONE_LABEL}
        value={draft.emergencyPhone}
        onChange={(value) => patch('emergencyPhone', value)}
      />
      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-crm-heading">
          {EMERGENCY_RELATION_LABEL} <RequiredMark />
        </legend>
        <div className="mt-3 flex flex-col gap-2">
          {EMERGENCY_RELATION_OPTIONS.map((option) => (
            <label
              key={option}
              className="flex min-h-8 cursor-pointer items-center gap-2 text-sm text-crm-heading"
            >
              <input
                type="checkbox"
                checked={draft.emergencyRelation.includes(option)}
                onChange={() => toggleRelation(option)}
                className="h-4 w-4 accent-navy"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 flex justify-center">
        <ContinueButton
          disabled={!isEmergencyContactsComplete(draft)}
          onClick={() => setPage(4)}
        />
      </div>
        </>
      ) : null}

      {page === 4 ? (
        <>
      <SectionRule>{ACCOUNTABILITY_INFO_SECTION}</SectionRule>
      <TextField
        id="accountable-name"
        label={ACCOUNTABLE_NAME_LABEL}
        hint={ACCOUNTABLE_NAME_HINT}
        required
        value={draft.accountableName}
        onChange={(value) => patch('accountableName', value)}
      />
      <InfoCallout>
        <p>{ACCOUNTABLE_AUTOFILL_LINE_1}</p>
        <p>{ACCOUNTABLE_AUTOFILL_LINE_2}</p>
      </InfoCallout>
      <div className="mt-5 rounded-lg bg-crm-white px-3 py-3">
        <EmailField
          id="accountable-email"
          label={ACCOUNTABLE_EMAIL_LABEL}
          className=""
          value={draft.accountableEmail}
          onChange={(value) => patch('accountableEmail', value)}
        />
        <PhoneField
          id="accountable-phone"
          label={ACCOUNTABLE_PHONE_LABEL}
          value={draft.accountablePhone}
          onChange={(value) => patch('accountablePhone', value)}
        />
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-crm-heading">
          {FIELD_CONTACT_LABEL} <RequiredMark />
        </legend>
        <p className="text-xs text-crm-slate">{FIELD_CONTACT_HINT}</p>
        <div className="mt-3 flex flex-col items-start gap-2">
          <RadioChoice
            name="field-contact"
            checked={draft.fieldContact === 'yes'}
            onChange={() => patch('fieldContact', 'yes')}
            label="Yes"
          />
          <RadioChoice
            name="field-contact"
            checked={draft.fieldContact === 'no'}
            onChange={() => patch('fieldContact', 'no')}
            label="No"
          />
        </div>
      </fieldset>

      {draft.fieldContact === 'yes' ? (
        <div className="mt-5 rounded-lg bg-crm-white px-3 py-3">
          <TextField
            id="field-contact-name"
            label={FIELD_CONTACT_NAME_LABEL}
            required
            className=""
            value={draft.fieldContactName}
            onChange={(value) => patch('fieldContactName', value)}
          />
        </div>
      ) : null}

      <div className="mt-6 flex justify-center">
        <button
          type="submit"
          disabled={!allowNext}
          className="min-h-10 rounded-md bg-navy px-8 text-[15px] font-medium text-white hover:bg-navy-dark disabled:cursor-not-allowed disabled:bg-crm-slate"
        >
          Next Step →
        </button>
      </div>
        </>
      ) : null}

      {snapshot ? null : <PreviewPageArrows page={page} onCycle={cyclePage} />}
    </FormCard>
  );
}

function PreviewPageArrows({
  page,
  onCycle,
}: {
  page: ContactsPage;
  onCycle: (direction: -1 | 1) => void;
}) {
  return (
    <div className="mt-8">
      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous contacts page"
          onClick={() => onCycle(-1)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-lg text-white"
        >
          ←
        </button>
        <p className="text-sm font-semibold text-navy">Page {page} / 4</p>
        <button
          type="button"
          aria-label="Next contacts page"
          onClick={() => onCycle(1)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-lg text-white"
        >
          →
        </button>
      </div>
      <p className="mt-1 text-center text-xs font-semibold text-crm-terracotta">
        Temporary page arrows. Remove before production.
      </p>
    </div>
  );
}

function ContinueButton({
  disabled,
  onClick,
}: {
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="min-h-10 rounded-md bg-navy px-8 text-[15px] font-medium text-white hover:bg-navy-dark disabled:cursor-not-allowed disabled:bg-crm-slate"
    >
      Continue
    </button>
  );
}

function RequiredMark() {
  return <span className="text-advise-rose"> *</span>;
}

function SectionRule({ children }: { children: ReactNode }) {
  return (
    <div className="mt-8 flex items-center gap-4 text-xs font-medium text-crm-slate">
      <span className="h-px flex-1 bg-crm-taupe/40" />
      {children}
      <span className="h-px flex-1 bg-crm-taupe/40" />
    </div>
  );
}

function InfoCallout({ children }: { children: ReactNode }) {
  return (
    <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-navy">
      <div className="flex gap-3">
        <span aria-hidden="true" className="mt-0.5 shrink-0">
          ℹ️
        </span>
        <div className="space-y-1">{children}</div>
      </div>
    </div>
  );
}

function FieldBlock({
  id,
  label,
  hint,
  required = false,
  className = 'mt-5',
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-semibold text-crm-heading">
        {label}
        {required ? <RequiredMark /> : null}
      </label>
      {hint ? <p className="text-xs text-crm-slate">{hint}</p> : null}
      {children}
    </div>
  );
}

function TextField({
  id,
  label,
  hint,
  required = false,
  htmlRequired,
  className,
  autoComplete,
  value,
  onChange,
}: {
  id: string;
  label: string;
  hint?: string;
  required?: boolean;
  htmlRequired?: boolean;
  className?: string;
  autoComplete?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <FieldBlock
      id={id}
      label={label}
      hint={hint}
      required={required}
      className={className}
    >
      <input
        id={id}
        required={htmlRequired ?? required}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-11 w-full rounded-lg border border-crm-taupe/35 bg-white px-3 text-base text-crm-text outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
      />
    </FieldBlock>
  );
}

function EmailField({
  id,
  label,
  hint = EMAIL_HINT,
  required = true,
  className,
  value,
  onChange,
}: {
  id: string;
  label: string;
  hint?: string;
  required?: boolean;
  className?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <FieldBlock id={id} label={label} hint={hint} required={required} className={className}>
      <div className="relative mt-2">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-crm-slate"
        >
          <EnvelopeIcon />
        </span>
        <input
          id={id}
          type="email"
          required={required}
          autoComplete="email"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-11 w-full rounded-lg border border-crm-taupe/35 bg-white py-2 pl-10 pr-3 text-base text-crm-text outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
        />
      </div>
    </FieldBlock>
  );
}

function PhoneField({
  id,
  label,
  required = true,
  value,
  onChange,
}: {
  id: string;
  label: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <FieldBlock id={id} label={label} hint={PHONE_HINT} required={required}>
      <div className="relative mt-2">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-lg"
        >
          🇺🇸
        </span>
        <input
          id={id}
          required={required}
          inputMode="numeric"
          autoComplete="tel"
          value={value}
          onChange={(event) => onChange(event.target.value.replace(/[^\d]/g, ''))}
          className="min-h-11 w-full rounded-lg border border-crm-taupe/35 bg-white py-2 pl-12 pr-3 text-base text-crm-text outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
        />
      </div>
    </FieldBlock>
  );
}

function RadioChoice({
  name,
  checked,
  onChange,
  label,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-crm-taupe/40 bg-white px-4 text-sm text-crm-heading">
      <input
        type="radio"
        name={name}
        required
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-navy"
      />
      {label}
    </label>
  );
}

function EnvelopeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 7 9-7" />
    </svg>
  );
}
