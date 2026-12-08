import { BackButton } from './BackButton';
import {
  applicationStepName,
  applicationStepProgressLabel,
  type VolunteerFormView,
} from '../process/previewAccess';

/** Shown before a volunteer starts typing, and under each application step counter. */
export const AUTO_SAVE_NOTE = 'Your progress auto saves';

export function PersistNote({
  tone = 'slate',
  className = '',
}: {
  tone?: 'slate' | 'onGradient';
  className?: string;
}) {
  const toneClass =
    tone === 'onGradient'
      ? 'text-white/90'
      : 'text-crm-slate';
  return (
    <p className={`text-sm leading-snug ${toneClass} ${className}`.trim()}>{AUTO_SAVE_NOTE}</p>
  );
}

/** Home leaves the step. Back, when shown, returns to the previous page inside it. */
export function StepBack({
  onClick,
  label,
  view,
  onPageBack,
}: {
  onClick: () => void;
  label?: string;
  /** Application page. Shows the step name and Step x / y, with the auto-save note beneath. */
  view?: VolunteerFormView;
  /** Previous page of this step. Omit on the first page so only Home remains. */
  onPageBack?: () => void;
}) {
  return (
    <div className="mb-3 flex items-start justify-between gap-x-3 gap-y-2">
      <div className="flex min-w-0 flex-wrap items-center gap-3">
        {onPageBack ? (
          <BackButton onClick={onPageBack} label="Back" className="mb-0" />
        ) : null}
        <BackButton onClick={onClick} label={label} className="mb-0" />
        {view ? null : <PersistNote className="min-w-0" />}
      </div>
      {view ? (
        <div className="flex min-w-0 flex-col items-end gap-1.5">
          <p className="inline-flex shrink-0 items-center gap-2 border border-black bg-[#d9e4f0] px-3 py-1 text-xs font-semibold tracking-wide text-black uppercase">
            <span>{applicationStepName(view)}</span>
            <span>{applicationStepProgressLabel(view)}</span>
          </p>
          <PersistNote className="text-right" />
        </div>
      ) : null}
    </div>
  );
}
