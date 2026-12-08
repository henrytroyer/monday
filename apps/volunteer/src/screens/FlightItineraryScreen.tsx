import { useState } from 'react';
import type { VolunteerApplicationStatus } from '../contract/volunteerApi';
import { BackButton } from '../components/BackButton';
import { ItineraryForm } from '../components/ItineraryForm';
import { ItineraryBanner } from '../components/TravelCopies';
import { PreviewPlaceArrows } from '../components/PreviewPlaceArrows';
import { itinerariesForPlace } from '../lib/flightItinerary';
import { previewPlaceAt } from '../lib/previewPlace';
import { myInfoFlightsFrom, myInfoFor } from '../lib/myInfo';
import { staffUploadWaitingLine } from '../lib/preparationDocuments';
import { downloadItinerary, itineraryLines } from '../lib/recordCopy';

export function FlightItineraryScreen({
  me,
  uploaded,
  onBack,
  previewPlaceIndex,
  onPreviewPlaceStep,
}: {
  me: VolunteerApplicationStatus;
  uploaded: boolean;
  onBack: () => void;
  previewPlaceIndex: number;
  onPreviewPlaceStep: (delta: -1 | 1) => void;
}) {
  const waiting = staffUploadWaitingLine('flights', uploaded);
  const [shareNote, setShareNote] = useState('');
  const place = previewPlaceAt(previewPlaceIndex);
  const info = myInfoFor(me);
  const address = info.address.filter((line) => line !== 'Not on file');
  const primary = itinerariesForPlace(me.name, place)[0];

  async function shareItinerary() {
    if (!primary) return;
    const flights = myInfoFlightsFrom(primary);
    const text = itineraryLines(flights).join('\n');
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'Flight itinerary', text });
        setShareNote('');
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setShareNote('Itinerary copied');
    } catch {
      downloadItinerary(flights);
    }
  }

  function download() {
    if (!primary) return;
    downloadItinerary(myInfoFlightsFrom(primary));
  }

  return (
    <>
    <div className="relative left-1/2 flex min-h-[calc(100%+4rem)] w-screen -translate-x-1/2 -mt-8 -mb-8 flex-col bg-white">
      <header className="relative">
        <ItineraryBanner place={place} edge />
        <BackButton
          onClick={onBack}
          label="Back"
          className="absolute top-4 left-4 z-10 mb-0 bg-white text-navy shadow-md hover:bg-white"
        />
        {waiting ? null : (
          <div className="absolute inset-x-0 bottom-4 z-10 flex flex-wrap items-center justify-center gap-3 px-4">
            <button
              type="button"
              onClick={() => void shareItinerary()}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-md"
            >
              Share itinerary
            </button>
            <button
              type="button"
              onClick={download}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-md"
            >
              Download itinerary
            </button>
            {shareNote ? (
              <p className="w-full text-center text-xs font-semibold text-white drop-shadow">
                {shareNote}
              </p>
            ) : null}
          </div>
        )}
      </header>
      {waiting ? (
        <p className="bg-white px-5 pt-6 text-sm text-neutral-600 sm:px-8">{waiting}</p>
      ) : null}
      {primary ? (
        <ItineraryForm
          passenger={info.name}
          email={info.email}
          address={address}
          itinerary={primary}
        />
      ) : null}
    </div>
    <PreviewPlaceArrows place={place} onStep={onPreviewPlaceStep} />
    </>
  );
}
