export function BackButton({
  onClick,
  label,
  className,
}: {
  onClick: () => void;
  /** Shown beside the arrow. Omitted on screens that stay icon-only. */
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label ?? 'Back'}
      className={`flex shrink-0 items-center rounded-full text-crm-heading transition hover:bg-crm-surface ${
        label ? 'h-9 gap-1.5 pr-3.5 pl-3' : '-ml-2 h-11 w-11 justify-center'
      } ${className ?? 'mb-3'}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={label ? 'h-4 w-4 shrink-0' : 'h-6 w-6'}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M14.7 5.3a1 1 0 0 1 0 1.4L9.42 12l5.3 5.3a1 1 0 1 1-1.42 1.4l-6-6a1 1 0 0 1 0-1.4l6-6a1 1 0 0 1 1.42 0z"
        />
      </svg>
      {label ? <span className="text-sm font-semibold leading-none">{label}</span> : null}
    </button>
  );
}
