import { useState } from 'react';
import type { VolunteerApplicationStatus } from '../contract/volunteerApi';
import { BackButton } from '../components/BackButton';
import { downloadPdfFile, recordDownloadName } from '../lib/preparationDocumentPdf';
import { staffUploadWaitingLine } from '../lib/preparationDocuments';
import { TRAINING_HEADER_SRC, teamTrainingDetails, trainingDetailLines } from '../lib/teamTraining';

export function TeamTrainingScreen({
  me,
  uploaded,
  onBack,
}: {
  me: VolunteerApplicationStatus;
  uploaded: boolean;
  onBack: () => void;
}) {
  const waiting = staffUploadWaitingLine('training', uploaded);
  const [shareNote, setShareNote] = useState('');
  const details = teamTrainingDetails();
  const lines = trainingDetailLines(details);

  async function shareTraining() {
    const text = lines.join('\n');
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'Training details', text });
        setShareNote('');
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setShareNote('Training details copied');
    } catch {
      download();
    }
  }

  function download() {
    downloadPdfFile(recordDownloadName(me.name, 'Training details', 'pdf'), lines);
  }

  return (
    <div className="relative left-1/2 flex min-h-[calc(100dvh-8.75rem)] w-screen -translate-x-1/2 -mt-8 -mb-8 flex-col bg-white">
      <header className="relative">
        <TrainingBanner />
        <BackButton
          onClick={onBack}
          label="Back"
          className="absolute top-4 left-4 z-10 mb-0 bg-white text-navy shadow-md hover:bg-white"
        />
        {waiting ? null : (
          <div className="absolute inset-x-0 bottom-4 z-10 flex flex-wrap items-center justify-center gap-3 px-4">
            <button
              type="button"
              onClick={() => void shareTraining()}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-md"
            >
              Share training
            </button>
            <button
              type="button"
              onClick={download}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-md"
            >
              Download training
            </button>
            {shareNote ? (
              <p className="w-full text-center text-xs font-semibold text-white drop-shadow">
                {shareNote}
              </p>
            ) : null}
          </div>
        )}
      </header>
      <article className="bg-white pb-10 text-navy">
        <section className="px-5 pt-4 pb-3 sm:px-8">
          <h2 className="text-xs font-semibold tracking-[0.16em] text-neutral-500 uppercase">
            Training information
          </h2>
          {waiting ? (
            <p className="mt-3 text-sm text-neutral-600">{waiting}</p>
          ) : (
            <div className="mt-2 grid grid-cols-4 gap-x-4">
              <Info label="When" value={details.dates} />
              <Info label="Length" value={details.length} />
              <Info label="Where" value={details.place} />
              <Info label="Included" value={details.lodging} />
            </div>
          )}
        </section>
      </article>
    </div>
  );
}

function TrainingBanner() {
  return (
    <span className="relative block h-64 w-full overflow-hidden sm:h-80">
      <img
        src={TRAINING_HEADER_SRC}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
      />
      <span className="absolute inset-0 bg-black/20" aria-hidden />
      <span className="relative flex h-full flex-col items-center justify-center px-2 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
        <span className="-mb-3 font-script text-5xl leading-none sm:-mb-5 sm:text-6xl">Training</span>
        <span className="text-2xl font-light tracking-[0.22em] sm:text-5xl">DETAILS</span>
      </span>
    </span>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-sm font-bold text-navy sm:text-base">{label}</p>
      <p className="text-sm text-neutral-600">{value}</p>
    </div>
  );
}
