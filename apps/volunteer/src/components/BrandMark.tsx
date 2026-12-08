import { I58_MARK, volunteerPortalLabel } from '../lib/nav';

export function BrandMark({
  name,
  large = false,
}: {
  name?: string | null;
  large?: boolean;
}) {
  return (
    <span className="inline-flex min-w-0 items-center gap-3">
      <img
        src={I58_MARK}
        alt=""
        className={
          large
            ? 'h-14 w-auto shrink-0 object-contain object-center sm:h-20'
            : '-translate-y-2 h-12 w-auto shrink-0 object-contain object-center sm:h-16'
        }
      />
      <span
        className={`min-w-0 font-semibold leading-tight tracking-tight text-navy ${
          large ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
        }`}
      >
        {volunteerPortalLabel(name)}
      </span>
    </span>
  );
}
