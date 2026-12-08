import type { VolunteerTermOfService } from '../contract/volunteerApi';

export const TERM_OF_SERVICE_BANNER = 'Term of Service';
export const LOCATION_PREFERENCE_LABEL = 'i58 Location Preference';
export const LOCATION_RANK_LABELS = [
  'Top preference',
  'Second preference',
  'Third preference',
] as const;
export const PREFERENCE_HEADING = 'PREFERENCE';
export const PREFERENCE_NOTE =
  'PLEASE NOTE that this is a location PREFERENCE only. While i58 will try their best to accommodate your preference, it is important that all i58 volunteers be flexible and willing to serve wherever needed most.';
export const SCHEDULE_NOTE =
  'As of July 2023, i58 will send teams every 6 weeks (instead of every 4 weeks) for a duration of 3 months. If there are any questions or special requests, please inform us:';
export const PREFERRED_DATES_LABEL = 'Preferred Dates';
export const NEARBY_AIRPORT_LABEL =
  'Preferred nearby airport for international departure/arrival';
export const TRAVEL_NOTE_HEADING = 'Important Note:';
export const TRAVEL_NOTE_BODY =
  'Most teams will have a stateside orientation in Lancaster, PA. From there, you will travel to a nearby airport with your team and fly to your location of service. You will have the option of booking your return ticket to that airport or another airport near your home. i58 works with a Travel Agency to book all your travel. The Travel Agency will be in contact with you 4-6 weeks before departure in order to arrange flights.';
export const TRAVEL_NOTE_FOOTER =
  'More information will be provided after application and acceptance.';

/** Preview option list — source form choices were not in the screenshots. */
export const LOCATION_PREFERENCE_OPTIONS = [
  'Lesvos Greece',
  'Athens/Malakasa Greece',
  'Germany',
] as const;

/** Preview option list — source form choices were not in the screenshots. */
export const PREFERRED_DATE_OPTIONS = [
  'Summer 2026',
  'Fall 2026',
  'Winter 2026-27',
  'Spring 2027',
] as const;

export const emptyTermOfService = (): VolunteerTermOfService => ({
  locationPreferences: ['', '', ''],
  lengthOfTerm: '',
  otherTerm: '',
  preferredDates: '',
  nearbyAirport: '',
  specialRequest: '',
});

/** Top, second, and third preference, with blanks where a rank is unused. */
export function locationPreferenceSlots(
  selected: readonly string[],
): [string, string, string] {
  return [
    selected[0]?.trim() ?? '',
    selected[1]?.trim() ?? '',
    selected[2]?.trim() ?? '',
  ];
}

/** Locations still available for one rank. A place already chosen elsewhere is omitted. */
export function locationChoicesFor(
  slots: readonly string[],
  index: number,
): readonly string[] {
  const taken = new Set(
    slots.filter((place, slot) => slot !== index && place.trim().length > 0),
  );
  return LOCATION_PREFERENCE_OPTIONS.filter((place) => !taken.has(place));
}

/** Writes one rank and clears that location from any other rank. */
export function withLocationPreference(
  slots: readonly string[],
  index: number,
  value: string,
): string[] {
  const next = [...locationPreferenceSlots(slots)];
  next[index] = value.trim();
  if (next[index]) {
    for (let slot = 0; slot < next.length; slot += 1) {
      if (slot !== index && next[slot] === next[index]) next[slot] = '';
    }
  }
  return next;
}

export function isTermOfServiceComplete(draft: VolunteerTermOfService): boolean {
  const slots = locationPreferenceSlots(draft.locationPreferences);
  if (slots[0].length === 0) return false;
  const chosen = slots.filter((place) => place.length > 0);
  if (new Set(chosen).size !== chosen.length) return false;
  return (
    draft.preferredDates.trim().length > 0 &&
    draft.nearbyAirport.trim().length > 0
  );
}
