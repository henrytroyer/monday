/**
 * Temporary destination look. Remove before production. The arrows never write the account.
 */
export function PreviewPlaceArrows({
  place,
  onStep,
  raised = false,
  onPhoto = false,
}: {
  place: string;
  onStep: (delta: -1 | 1) => void;
  /** Sit above the homepage stepper when both temporary controls are on screen. */
  raised?: boolean;
  /** Sit on the greeting photo instead of over the page content. */
  onPhoto?: boolean;
}) {
  return (
    <div
      className={`left-1/2 z-[60] w-[min(24rem,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl bg-white px-3 py-2 text-center shadow-lg ring-1 ring-navy/15 ${
        onPhoto ? 'absolute bottom-4' : raised ? 'fixed bottom-32' : 'fixed bottom-4'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          aria-label="Previous destination"
          onClick={() => onStep(-1)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-lg text-white"
        >
          ←
        </button>
        <p className="text-sm font-semibold text-navy">{place}</p>
        <button
          type="button"
          aria-label="Next destination"
          onClick={() => onStep(1)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-lg text-white"
        >
          →
        </button>
      </div>
      <p className="mt-1 text-xs font-semibold text-crm-terracotta">Remove before production</p>
    </div>
  );
}
