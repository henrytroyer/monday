import { useState, type FormEvent } from 'react';
import { useSaveOnExit } from '../lib/useSaveOnExit';
import type {
  VolunteerApplicationStatus,
  VolunteerFamilyChild,
  VolunteerFamilyStatus,
} from '../contract/volunteerApi';
import { StepBack } from '../components/AutoSaveNote';
import { FormCard } from '../components/FormCard';
import {
  CHILD_AGE_LABEL,
  CHILD_AGE_OPTIONS,
  CHILD_FIRST_NAME_LABEL,
  CHILD_GENDER_LABEL,
  CHILD_GENDER_OPTIONS,
  CHILD_LAST_NAME_LABEL,
  CHILD_NOTES_LABEL,
  CHILDREN_18_HEADING,
  CHILDREN_18_NOTE,
  CHILDREN_COMING_LABEL,
  emptyFamilyChild,
  emptyFamilyStatus,
  FAMILY_MEMBERS_LABEL,
  FAMILY_STATUS_BANNER,
  isFamilyStatusComplete,
  MARITAL_STATUS_LABEL,
  MARITAL_STATUS_OPTIONS,
} from '../process/familyStatus';

export function FamilyStatusScreen({
  me,
  onBack,
  backLabel,
  onSave,
  onNext,
}: {
  me: VolunteerApplicationStatus;
  onBack: () => void;
  backLabel: 'Back' | 'Home';
  onSave: (draft: VolunteerFamilyStatus) => void;
  onNext: (draft: VolunteerFamilyStatus) => void;
}) {
  const [draft, setDraft] = useState<VolunteerFamilyStatus>(() => ({
    ...emptyFamilyStatus(),
    ...me.familyStatus,
    children: me.familyStatus?.children ?? [],
  }));
  const allowNext = isFamilyStatusComplete(draft);
  useSaveOnExit(draft, onSave);
  const requireFamilyMembers = draft.childrenComing === 'yes';

  function patch<K extends keyof VolunteerFamilyStatus>(
    key: K,
    value: VolunteerFamilyStatus[K],
  ) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function addChild() {
    setDraft((current) => ({
      ...current,
      children: [...(current.children ?? []), emptyFamilyChild()],
    }));
  }

  function removeChild(index: number) {
    setDraft((current) => ({
      ...current,
      children: (current.children ?? []).filter((_, item) => item !== index),
    }));
  }

  function patchChild(index: number, key: keyof VolunteerFamilyChild, value: string) {
    setDraft((current) => ({
      ...current,
      children: (current.children ?? []).map((child, item) =>
        item === index ? { ...child, [key]: value } : child,
      ),
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!allowNext) return;
    onNext(draft);
  }

  return (
    <FormCard paper onSubmit={handleSubmit}>
      <StepBack view="family-status" label={backLabel} onClick={onBack} />

      <p className="mt-5 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white">
        {FAMILY_STATUS_BANNER}
      </p>
      <hr className="mt-3 border-crm-taupe/40" />

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-crm-heading">
          {MARITAL_STATUS_LABEL} <RequiredMark />
        </legend>
        <div className="mt-3 flex flex-col items-start gap-2">
          {MARITAL_STATUS_OPTIONS.map((option) => (
            <label
              key={option.id}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-crm-taupe/40 bg-white px-4 text-sm text-crm-heading"
            >
              <input
                type="radio"
                name="family-marital"
                required
                checked={draft.maritalStatus === option.id}
                onChange={() => patch('maritalStatus', option.id)}
                className="h-4 w-4 accent-navy"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 rounded-lg bg-crm-white px-3 py-3">
        <fieldset>
          <legend className="text-sm font-semibold text-crm-heading">
            {CHILDREN_COMING_LABEL} <RequiredMark />
          </legend>
          <div className="mt-3 flex flex-col items-start gap-2">
            {(['yes', 'no'] as const).map((option) => (
              <label
                key={option}
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-crm-taupe/40 bg-white px-4 text-sm text-crm-heading"
              >
                <input
                  type="radio"
                  name="family-children"
                  required
                  checked={draft.childrenComing === option}
                  onChange={() => patch('childrenComing', option)}
                  className="h-4 w-4 accent-navy"
                />
                {option === 'yes' ? 'Yes' : 'No'}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-4 flex gap-3 rounded-xl border border-amber-400 bg-advise-wash px-3 py-3 text-sm text-advise-amber">
        <span aria-hidden="true" className="mt-0.5 shrink-0">
          ⚠️
        </span>
        <div>
          <p className="font-semibold">{CHILDREN_18_HEADING}</p>
          <p className="mt-1">{CHILDREN_18_NOTE}</p>
        </div>
      </div>

      <div className="mt-5">
        <p className="text-sm font-bold text-[#111]">
          {FAMILY_MEMBERS_LABEL}
          {requireFamilyMembers ? <RequiredMark /> : null}
        </p>
        {(draft.children ?? []).map((child, index) => (
          <div key={index} className="mt-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-crm-heading">Child {index + 1}</p>
              <button
                type="button"
                onClick={() => removeChild(index)}
                className="text-sm font-semibold text-crm-heading underline"
              >
                Remove
              </button>
            </div>
            <div className="child-field-row">
              <LineField
                id={`family-child-${index}-first`}
                label={CHILD_FIRST_NAME_LABEL}
                required={requireFamilyMembers}
                value={child.firstName}
                onChange={(value) => patchChild(index, 'firstName', value)}
              />
              <LineField
                id={`family-child-${index}-last`}
                label={CHILD_LAST_NAME_LABEL}
                required={requireFamilyMembers}
                value={child.lastName}
                onChange={(value) => patchChild(index, 'lastName', value)}
              />
            </div>
            <div className="child-field-row">
              <ChoiceField
                id={`family-child-${index}-age`}
                label={CHILD_AGE_LABEL}
                required={requireFamilyMembers}
                value={child.age}
                options={CHILD_AGE_OPTIONS}
                onChange={(value) => patchChild(index, 'age', value)}
              />
              <ChoiceField
                id={`family-child-${index}-gender`}
                label={CHILD_GENDER_LABEL}
                required={requireFamilyMembers}
                value={child.gender}
                options={[...CHILD_GENDER_OPTIONS]}
                onChange={(value) => patchChild(index, 'gender', value)}
              />
            </div>
            <div className="mt-3">
              <label
                htmlFor={`family-child-${index}-notes`}
                className="block text-sm font-semibold text-crm-heading"
              >
                {CHILD_NOTES_LABEL}
              </label>
              <textarea
                id={`family-child-${index}-notes`}
                rows={2}
                value={child.notes}
                onChange={(event) => patchChild(index, 'notes', event.target.value)}
                className="lines-2 mt-2 w-full resize-y rounded-lg border border-crm-taupe/35 bg-white px-3 py-2 text-base text-crm-text outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
              />
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={addChild}
          aria-label="Add a child"
          className="mt-4 inline-flex h-9 w-9 items-center justify-center border border-[#111] bg-white text-xl leading-none text-[#111]"
        >
          +
        </button>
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

function ChoiceField({
  id,
  label,
  value,
  options,
  onChange,
  required,
}: {
  id: string;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  required: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-crm-heading">
        {label}
        {required ? <RequiredMark /> : null}
      </label>
      <select
        id={id}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-11 w-full rounded-lg border border-crm-taupe/35 bg-white px-3 text-base text-crm-text outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
      >
        <option value="" />
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function LineField({
  id,
  label,
  value,
  onChange,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-crm-heading">
        {label}
        {required ? <RequiredMark /> : null}
      </label>
      <input
        id={id}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-11 w-full rounded-lg border border-crm-taupe/35 bg-white px-3 text-base text-crm-text outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
      />
    </div>
  );
}
