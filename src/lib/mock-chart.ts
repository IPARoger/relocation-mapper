import type { Planet } from "@/components/ChartWheel";

// Mock chart matching the spec example: Jan 13 1976, 7:47 AM NYC
// Note: values are placeholder; real ephemeris calc will replace later.
export const MOCK_PLANETS: Planet[] = [
  { name: "Sun",     glyph: "☉", sign: "Capricorn", degree: "22°28'", longitude: 292.47, house: 12 },
  { name: "Moon",    glyph: "☽", sign: "Gemini",    degree: "8°15'",  longitude: 68.25,  house: 5 },
  { name: "Mercury", glyph: "☿", sign: "Capricorn", degree: "5°02'",  longitude: 275.03, house: 11 },
  { name: "Venus",   glyph: "♀", sign: "Aquarius",  degree: "14°10'", longitude: 314.17, house: 1 },
  { name: "Mars",    glyph: "♂", sign: "Taurus",    degree: "1°44'",  longitude: 31.73,  house: 4 },
  { name: "Jupiter", glyph: "♃", sign: "Aries",     degree: "18°30'", longitude: 18.50,  house: 3 },
  { name: "Saturn",  glyph: "♄", sign: "Cancer",    degree: "27°08'", longitude: 117.13, house: 6 },
  { name: "Uranus",  glyph: "♅", sign: "Scorpio",   degree: "5°55'",  longitude: 215.92, house: 10 },
  { name: "Neptune", glyph: "♆", sign: "Sagittarius", degree: "13°20'", longitude: 253.33, house: 11 },
  { name: "Pluto",   glyph: "♇", sign: "Libra",     degree: "11°46'", longitude: 191.77, house: 9 },
  { name: "Chiron",  glyph: "⚷", sign: "Aries",     degree: "22°02'", longitude: 22.03,  house: 3 },
];

export const MOCK_ASC = 305;

export type FavoriteLocation = {
  id: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
  highlights: string[];
};

export type Client = {
  id: string;
  name: string;
  birthDate: string;       // ISO
  birthTime: string;       // "07:47" or "" if unknown
  birthTimeConfidence: "exact" | "approximate" | "unknown";
  birthTimeNote?: string;  // e.g. "Between 7 and 9am"
  birthTimeSource?: string;
  birthplace: string;
  notes?: string;
  favorites: FavoriteLocation[];
};

export const MOCK_FAVORITES: FavoriteLocation[] = [
  { id: "1", city: "Lisbon", country: "Portugal", lat: 38.72, lon: -9.14,
    highlights: ["Sun in 1st", "Venus trine ASC 2°"] },
  { id: "2", city: "Bali", country: "Indonesia", lat: -8.34, lon: 115.09,
    highlights: ["Moon in 4th", "Sun in 9th"] },
];

export const MOCK_CLIENTS: Client[] = [
  {
    id: "c1",
    name: "Self",
    birthDate: "1976-01-13",
    birthTime: "07:47",
    birthTimeConfidence: "exact",
    birthTimeSource: "Birth certificate",
    birthplace: "New York, NY, USA",
    favorites: MOCK_FAVORITES,
  },
  {
    id: "c2",
    name: "Anna R.",
    birthDate: "1989-06-04",
    birthTime: "08:00",
    birthTimeConfidence: "approximate",
    birthTimeNote: "Between 7 and 9 AM",
    birthTimeSource: "Mother's recollection",
    birthplace: "Stockholm, Sweden",
    favorites: [
      { id: "f1", city: "Lisbon", country: "Portugal", lat: 38.72, lon: -9.14, highlights: ["Sun in 1st"] },
    ],
  },
  {
    id: "c3",
    name: "M. Okafor",
    birthDate: "1972-11-22",
    birthTime: "",
    birthTimeConfidence: "unknown",
    birthplace: "Lagos, Nigeria",
    favorites: [],
  },
];
