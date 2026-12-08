import { useState, type FormEvent, type ReactNode } from 'react';
import { useSaveOnExit } from '../lib/useSaveOnExit';
import type {
  VolunteerApplicationStatus,
  VolunteerTermOfService,
} from '../contract/volunteerApi';
import { StepBack } from '../components/AutoSaveNote';
import { FormCard } from '../components/FormCard';
import {
  emptyTermOfService,
  isTermOfServiceComplete,
  locationChoicesFor,
  locationPreferenceSlots,
  LOCATION_PREFERENCE_LABEL,
  LOCATION_RANK_LABELS,
  NEARBY_AIRPORT_LABEL,
  PREFERENCE_HEADING,
  PREFERENCE_NOTE,
  PREFERRED_DATE_OPTIONS,
  PREFERRED_DATES_LABEL,
  SCHEDULE_NOTE,
  TERM_OF_SERVICE_BANNER,
  TRAVEL_NOTE_BODY,
  TRAVEL_NOTE_FOOTER,
  TRAVEL_NOTE_HEADING,
  withLocationPreference,
} from '../process/termOfService';

export function TermOfServiceScreen({
  me,
  onBack,
  backLabel,
  onSave,
  onNext,
}: {
  me: VolunteerApplicationStatus;
  onBack: () => void;
  backLabel: 'Back' | 'Home';
  onSave: (draft: VolunteerTermOfService) => void;
  onNext: (draft: VolunteerTermOfService) => void;
}) {
  const [draft, setDraft] = useState<VolunteerTermOfService>(() => ({
    ...emptyTermOfService(),
    ...me.termOfService,
    specialRequest: me.termOfService?.specialRequest ?? '',
  }));
  const allowNext = isTermOfServiceComplete(draft);
  useSaveOnExit(draft, onSave);
  const preferenceSlots = locationPreferenceSlots(draft.locationPreferences);

  function patch<K extends keyof VolunteerTermOfService>(
    key: K,
    value: VolunteerTermOfService[K],
  ) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!allowNext) return;
    onNext(draft);
  }

  return (
    <FormCard paper onSubmit={handleSubmit}>
      <StepBack view="term-of-service" label={backLabel} onClick={onBack} />

      <p className="mt-5 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white">
        {TERM_OF_SERVICE_BANNER}
      </p>

      <div className="mt-5">
        <p className="text-sm font-semibold text-crm-heading">
          {LOCATION_PREFERENCE_LABEL} <RequiredMark />
        </p>
        {LOCATION_RANK_LABELS.map((label, index) => (
          <div key={label}>
            <label htmlFor={`term-preference-${index}`} className="block text-sm font-semibold text-crm-heading">
              {label}
            </label>
            <select
              id={`term-preference-${index}`}
              required={index === 0}
              value={preferenceSlots[index]}
              onChange={(event) =>
                patch(
                  'locationPreferences',
                  withLocationPreference(preferenceSlots, index, event.target.value),
                )
              }
              className="mt-2 min-h-11 w-full rounded-lg border border-crm-taupe/35 bg-white px-3 text-base text-crm-text outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
            >
              <option value="" />
              {locationChoicesFor(preferenceSlots, index).map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg bg-crm-white px-3 py-3">
        <div className="rounded-xl border border-amber-400 bg-advise-wash px-3 py-3 text-sm text-advise-amber">
          <p className="font-semibold">{PREFERENCE_HEADING}</p>
          <p className="mt-2 flex gap-2">
            <span aria-hidden="true">⚠️</span>
            <span>{PREFERENCE_NOTE}</span>
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-navy">
        <div className="flex gap-3">
          <span aria-hidden="true" className="mt-0.5 shrink-0">
            ℹ️
          </span>
          <div className="min-w-0 flex-1">
            <p id="term-special-request-note">{SCHEDULE_NOTE}</p>
            <textarea
              id="term-special-request"
              rows={3}
              aria-labelledby="term-special-request-note"
              value={draft.specialRequest ?? ''}
              onChange={(event) => patch('specialRequest', event.target.value)}
              className="mt-2 w-full resize-y rounded-lg border border-crm-taupe/35 bg-white px-3 py-2 text-base text-navy outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
            />
          </div>
        </div>
      </div>

      <FieldBlock
        id="term-preferred-dates"
        label={PREFERRED_DATES_LABEL}
        required
      >
        <select
          id="term-preferred-dates"
          required
          value={draft.preferredDates}
          onChange={(event) => patch('preferredDates', event.target.value)}
          className="mt-2 min-h-11 w-full rounded-lg border border-crm-taupe/35 bg-white px-3 text-base text-crm-text outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
        >
          <option value="" />
          {PREFERRED_DATE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </FieldBlock>

      <FieldBlock
        id="term-airport"
        label={NEARBY_AIRPORT_LABEL}
        required
      >
        <input
          id="term-airport"
          required
          value={draft.nearbyAirport}
          onChange={(event) => patch('nearbyAirport', event.target.value)}
          className="mt-2 min-h-11 w-full rounded-lg border border-crm-taupe/35 bg-white px-3 text-base text-crm-text outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
        />
      </FieldBlock>

      <div className="mt-5 rounded-xl border border-amber-400 bg-advise-wash px-3 py-3 text-sm text-advise-amber">
        <p className="flex gap-2">
          <span aria-hidden="true">⚠️</span>
          <span className="font-semibold">{TRAVEL_NOTE_HEADING}</span>
        </p>
        <p className="mt-2">{TRAVEL_NOTE_BODY}</p>
        <p className="mt-3">{TRAVEL_NOTE_FOOTER}</p>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          type="submit"
          disabled={!allowNext}
          className="min-h-10 rounded-md bg-navy px-8 text-[15px] font-medium text-white hover:bg-navy-dark disabled:cursor-not-allowed disabled:bg-crm-slate"
        >
          Next Step →
        </button>
      </div>
    </FormCard>
  );
}

function RequiredMark() {
  return <span className="text-advise-rose"> *</span>;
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

