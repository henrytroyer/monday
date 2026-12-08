import { useCallback, useState } from 'react';
import type { VolunteerApplicationStatus } from '../contract/volunteerApi';
import {
  APPLICATION_COPY_TITLE,
  applicationCopy,
  downloadApplicationCopy,
  printApplicationCopy,
} from '../lib/applicationCopy';
import { ApplicationDocumentDialog } from './ApplicationDocumentDialog';

export function ApplicationDocument({ me }: { me: VolunteerApplicationStatus }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const copy = applicationCopy(me);

  return (
    <li className="flex flex-col bg-white shadow-sm">
      <div className="border-b border-black bg-[#d9e4f0] px-4 py-2 text-center text-xs font-semibold tracking-[0.06em] text-black uppercase">
        {APPLICATION_COPY_TITLE}
      </div>
      <div className="flex flex-1 flex-col px-4 py-4">
        <p className="text-lg font-bold leading-tight text-[#1c1c1c]">{copy.name}</p>
        <p className="mt-1 text-sm text-[#5c5c5c]">Filled application</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex min-h-9 items-center border border-black bg-white px-3 text-sm font-bold text-black hover:bg-[#f4f4f4]"
          >
            Open
          </button>
          <button
            type="button"
            onClick={() => printApplicationCopy(me)}
            className="inline-flex min-h-9 items-center border border-black bg-white px-3 text-sm font-bold text-black hover:bg-[#f4f4f4]"
          >
            Print
          </button>
          <button
            type="button"
            onClick={() => downloadApplicationCopy(me)}
            className="inline-flex min-h-9 items-center border border-black bg-white px-3 text-sm font-bold text-black hover:bg-[#f4f4f4]"
          >
            Download
          </button>
        </div>
      </div>
      {open ? (
        <ApplicationDocumentDialog me={me} onClose={close} />
      ) : null}
    </li>
  );
}
