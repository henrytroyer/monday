/**
 * Temporary Greece / Germany look. Remove this file and the arrow controls before production.
 * The arrows never write the account. Greece stays the look until a confirmed location is Germany.
 */

export const PREVIEW_PLACES = ['Greece', 'Germany'] as const;

export type PreviewPlace = (typeof PREVIEW_PLACES)[number];

export function previewPlaceAt(index: number): PreviewPlace {
  const count = PREVIEW_PLACES.length;
  const normalized = ((index % count) + count) % count;
  return PREVIEW_PLACES[normalized] ?? 'Greece';
}

/** Greece unless the confirmed location is already Germany. A preference does not count. */
export function previewPlaceIndexForLocation(location: string): number {
  const text = location.trim();
  if (!text || /not listed/i.test(text)) return 0;
  return /germany/i.test(text) ? 1 : 0;
}

/**
 * Location string used only to preview a look.
 * Greece previews Lesvos when the account is unassigned or already on Germany.
 */
export function locationForPreviewPlace(location: string, place: PreviewPlace): string {
  if (place === 'Germany') return 'Germany';
  const text = location.trim();
  if (!text || /not listed/i.test(text) || /germany/i.test(text)) return 'Lesvos';
  return location;
}
