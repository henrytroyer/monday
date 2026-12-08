export const MAILING_COUNTRIES = [
  'United States of America',
  'Mexico',
  'Canada',
] as const;

export type MailingCountry = (typeof MAILING_COUNTRIES)[number];

const US_STATES = [
  'Alabama',
  'Alaska',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'Florida',
  'Georgia',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
] as const;

/** Thirty-one states, plus Mexico City as its own federal entity. */
const MEXICO_STATES = [
  'Aguascalientes',
  'Baja California',
  'Baja California Sur',
  'Campeche',
  'Chiapas',
  'Chihuahua',
  'Coahuila',
  'Colima',
  'Durango',
  'Guanajuato',
  'Guerrero',
  'Hidalgo',
  'Jalisco',
  'Mexico City',
  'Michoacán',
  'Morelos',
  'Nayarit',
  'Nuevo León',
  'Oaxaca',
  'Puebla',
  'Querétaro',
  'Quintana Roo',
  'San Luis Potosí',
  'Sinaloa',
  'Sonora',
  'State of Mexico',
  'Tabasco',
  'Tamaulipas',
  'Tlaxcala',
  'Veracruz',
  'Yucatán',
  'Zacatecas',
] as const;

const CANADA_PROVINCES = [
  'Alberta',
  'British Columbia',
  'Manitoba',
  'New Brunswick',
  'Newfoundland and Labrador',
  'Nova Scotia',
  'Ontario',
  'Prince Edward Island',
  'Quebec',
  'Saskatchewan',
] as const;

const REGIONS: Record<MailingCountry, readonly string[]> = {
  'United States of America': US_STATES,
  Mexico: MEXICO_STATES,
  Canada: CANADA_PROVINCES,
};

export function isMailingCountry(country: string): country is MailingCountry {
  return (MAILING_COUNTRIES as readonly string[]).includes(country);
}

/** Regions for the selected country. With no country, every list is available. */
export function regionsForCountry(country: string): readonly string[] {
  if (isMailingCountry(country)) return REGIONS[country];
  return MAILING_COUNTRIES.flatMap((name) => REGIONS[name]);
}

export function isRegionForCountry(country: string, region: string): boolean {
  return regionsForCountry(country).includes(region);
}
