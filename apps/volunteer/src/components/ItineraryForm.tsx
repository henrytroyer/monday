import type { FlightItinerary } from '../lib/flightItinerary';
import { itineraryDisplayDate } from '../lib/flightItinerary';

const CABIN = 'Economy';
const SEAT_STATUS = 'Confirmed';
const GATE = '—';
const AIRCRAFT = '—';

export function ItineraryForm({
  passenger,
  email,
  address,
  itinerary,
}: {
  passenger: string;
  email: string;
  address: string[];
  itinerary: FlightItinerary;
}) {
  return (
    <article className="bg-white pb-6 text-navy">
      <ItineraryPassenger
        passenger={passenger}
        email={email}
        reservation={itinerary.recordLocator}
        address={address}
      />

      {itinerary.directions.map((direction, index) => {
        const first = direction.legs[0];
        const last = direction.legs.at(-1);
        const heading = index === 0 ? 'Departure information' : 'Return flight';
        return (
          <section key={direction.id} className="mt-4 px-5 pb-2 sm:px-8">
            <h2 className="text-sm font-semibold tracking-[0.16em] text-neutral-500 uppercase">
              {heading}
            </h2>
            <div className="mt-3 grid grid-cols-3 items-center border-b border-neutral-400 pb-2 text-sm text-neutral-500">
              <span className="truncate">{first ? first.fromCity : ''}</span>
              <span className="flex justify-center">
                <ArrowIcon />
              </span>
              <span className="truncate text-right">{last ? last.toCity : ''}</span>
            </div>
            <div className="mt-6 flex flex-col gap-6">
              {direction.legs.map((leg) => (
                <FlightCard
                  key={`${leg.flight}-${leg.date}`}
                  flight={leg.flight}
                  from={`${leg.fromCity} (${leg.fromCode})`}
                  to={`${leg.toCity} (${leg.toCode})`}
                  departDate={itineraryDisplayDate(leg.date)}
                  arriveDate={itineraryDisplayDate(leg.date, leg.nextDay)}
                  confirmation={itinerary.recordLocator}
                />
              ))}
            </div>
          </section>
        );
      })}
    </article>
  );
}

export function ItineraryPassenger({
  passenger,
  email,
  reservation,
  address,
}: {
  passenger: string;
  email: string;
  reservation: string;
  address: string[];
}) {
  return (
    <section className="px-5 pt-4 pb-3 sm:px-8">
      <h2 className="text-xs font-semibold tracking-[0.16em] text-neutral-500 uppercase">
        Passenger information
      </h2>
      <div className="mt-2 grid grid-cols-4 gap-x-4">
        <Info label="Name of Traveller" value={passenger} />
        <Info label="Email" value={email || '—'} />
        <Info label="Reservation ID" value={reservation} />
        <div className="min-w-0">
          <p className="text-sm font-bold text-navy">Address</p>
          {address.length > 0 ? (
            address.map((line) => (
              <p key={line} className="text-sm text-neutral-600">
                {line}
              </p>
            ))
          ) : (
            <p className="text-sm text-neutral-600">—</p>
          )}
        </div>
      </div>
    </section>
  );
}

function FlightCard({
  flight,
  from,
  to,
  departDate,
  arriveDate,
  confirmation,
}: {
  flight: string;
  from: string;
  to: string;
  departDate: string;
  arriveDate: string;
  confirmation: string;
}) {
  return (
    <div className="flex overflow-hidden border border-neutral-200">
      <div className="flex w-36 shrink-0 flex-col gap-4 bg-[#fbf6e4] px-4 py-4 sm:w-44">
        <Info label="Flight No." value={flight} />
        <Info label="Class" value={CABIN} />
        <Info label="Status" value={SEAT_STATUS} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="grid grid-cols-2 gap-4 px-4 py-4">
          <Info label="Departure" value={from} />
          <Info label="Departure Date" value={departDate} />
          <Info label="Arrival" value={to} />
          <Info label="Arrival Date" value={arriveDate} />
        </div>
        <div className="grid grid-cols-3 gap-3 border-t border-neutral-200 px-4 py-4">
          <Info label="Gate" value={GATE} />
          <Info label="Aircraft" value={AIRCRAFT} />
          <Info label="Confirmation No." value={confirmation} />
        </div>
      </div>
    </div>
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

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden>
      <path
        fill="currentColor"
        d="M4 11h12.2l-4.6-4.6L13 5l7 7-7 7-1.4-1.4L16.2 13H4z"
      />
    </svg>
  );
}
