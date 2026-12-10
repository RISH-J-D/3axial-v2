export interface CountryCoordinatePreset {
  city: string;
  country: string;
  lon: number;
  lat: number;
  at: [number, number];
  aliases?: string[];
}

export const COUNTRY_COORDINATE_PRESETS: CountryCoordinatePreset[] = [
  { city: 'California', country: 'United States', lon: -118.24, lat: 34.05, at: [-146, 18], aliases: ['usa', 'us', 'los angeles', 'san francisco'] },
  { city: 'Denver', country: 'United States', lon: -104.99, lat: 39.74, at: [-128, 64] },
  { city: 'Chicago', country: 'United States', lon: -87.63, lat: 41.88, at: [-97, 66] },
  { city: 'Toronto', country: 'Canada', lon: -79.38, lat: 43.65, at: [-66, 64], aliases: ['canada', 'vancouver', 'montreal'] },
  { city: 'New York', country: 'United States', lon: -74.0, lat: 40.71, at: [-48, 26], aliases: ['austin', 'texas', 'houston'] },
  { city: 'Sydney', country: 'Australia', lon: 151.21, lat: -33.87, at: [165, -15], aliases: ['australia', 'melbourne', 'brisbane', 'perth'] },
  { city: 'London', country: 'United Kingdom', lon: -0.13, lat: 51.51, at: [-24, 58], aliases: ['uk', 'united kingdom', 'england', 'britain', 'manchester'] },
  { city: 'Dublin', country: 'Ireland', lon: -6.26, lat: 53.35, at: [-32, 50], aliases: ['ireland'] },
  { city: 'Paris', country: 'France', lon: 2.35, lat: 48.86, at: [-18, 42], aliases: ['france'] },
  { city: 'Berlin', country: 'Germany', lon: 13.4, lat: 52.52, at: [14, 62], aliases: ['germany', 'munich', 'frankfurt', 'hamburg'] },
  { city: 'Amsterdam', country: 'Netherlands', lon: 4.9, lat: 52.37, at: [0, 62], aliases: ['netherlands', 'holland'] },
  { city: 'Zurich', country: 'Switzerland', lon: 8.54, lat: 47.37, at: [6, 42], aliases: ['switzerland'] },
  { city: 'Madrid', country: 'Spain', lon: -3.7, lat: 40.42, at: [-22, 34], aliases: ['spain', 'barcelona'] },
  { city: 'Rome', country: 'Italy', lon: 12.5, lat: 41.9, at: [14, 34], aliases: ['italy', 'milan'] },
  { city: 'Oslo', country: 'Norway', lon: 10.75, lat: 59.91, at: [4, 70], aliases: ['norway'] },
  { city: 'Stockholm', country: 'Sweden', lon: 18.07, lat: 59.33, at: [24, 68], aliases: ['sweden'] },
  { city: 'Warsaw', country: 'Poland', lon: 21.01, lat: 52.23, at: [26, 56], aliases: ['poland'] },
  { city: 'Istanbul', country: 'Turkey', lon: 28.98, lat: 41.01, at: [34, 42], aliases: ['turkey', 'turkiye'] },
  { city: 'Dubai', country: 'United Arab Emirates', lon: 55.27, lat: 25.2, at: [52, 22], aliases: ['uae', 'united arab emirates', 'abu dhabi'] },
  { city: 'Riyadh', country: 'Saudi Arabia', lon: 46.68, lat: 24.71, at: [36, 18], aliases: ['saudi arabia', 'ksa', 'jeddah'] },
  { city: 'Doha', country: 'Qatar', lon: 51.53, lat: 25.29, at: [48, 14], aliases: ['qatar'] },
  { city: 'Cairo', country: 'Egypt', lon: 31.24, lat: 30.04, at: [24, 24], aliases: ['egypt'] },
  { city: 'Johannesburg', country: 'South Africa', lon: 28.05, lat: -26.2, at: [38, -32], aliases: ['south africa', 'cape town'] },
  { city: 'Lagos', country: 'Nigeria', lon: 3.38, lat: 6.52, at: [-8, 2], aliases: ['nigeria'] },
  { city: 'Nairobi', country: 'Kenya', lon: 36.82, lat: -1.29, at: [46, -4], aliases: ['kenya'] },
  { city: 'Mumbai', country: 'India', lon: 72.88, lat: 19.08, at: [64, 22], aliases: ['india', 'delhi', 'chennai', 'hyderabad'] },
  { city: 'Singapore', country: 'Singapore', lon: 103.82, lat: 1.35, at: [106, -8], aliases: ['singapore'] },
  { city: 'Kuala Lumpur', country: 'Malaysia', lon: 101.69, lat: 3.14, at: [96, 10], aliases: ['malaysia'] },
  { city: 'Bangkok', country: 'Thailand', lon: 100.5, lat: 13.76, at: [98, 20], aliases: ['thailand'] },
  { city: 'Jakarta', country: 'Indonesia', lon: 106.85, lat: -6.21, at: [112, -16], aliases: ['indonesia'] },
  { city: 'Ho Chi Minh City', country: 'Vietnam', lon: 106.63, lat: 10.82, at: [114, 12], aliases: ['vietnam', 'hanoi'] },
  { city: 'Manila', country: 'Philippines', lon: 120.98, lat: 14.6, at: [130, 14], aliases: ['philippines'] },
  { city: 'Tokyo', country: 'Japan', lon: 139.69, lat: 35.69, at: [152, 36], aliases: ['japan', 'osaka'] },
  { city: 'Seoul', country: 'South Korea', lon: 126.98, lat: 37.57, at: [136, 44], aliases: ['south korea', 'korea'] },
  { city: 'Shanghai', country: 'China', lon: 121.47, lat: 31.23, at: [128, 32], aliases: ['china', 'beijing', 'shenzhen'] },
  { city: 'Auckland', country: 'New Zealand', lon: 174.76, lat: -36.85, at: [176, -44], aliases: ['new zealand', 'wellington'] },
  { city: 'Mexico City', country: 'Mexico', lon: -99.13, lat: 19.43, at: [-112, 12], aliases: ['mexico'] },
  { city: 'São Paulo', country: 'Brazil', lon: -46.63, lat: -23.55, at: [-32, -26], aliases: ['brazil', 'rio de janeiro'] },
  { city: 'Santiago', country: 'Chile', lon: -70.67, lat: -33.45, at: [-84, -36], aliases: ['chile'] },
  { city: 'Buenos Aires', country: 'Argentina', lon: -58.38, lat: -34.6, at: [-44, -40], aliases: ['argentina'] },
  { city: 'Bogotá', country: 'Colombia', lon: -74.07, lat: 4.71, at: [-86, 4], aliases: ['colombia'] },
];

/**
 * Resolves a country/city string to a preset coordinate pair, or computes a clean fallback.
 */
export function resolveMapCoordinates(
  city: string,
  country: string,
  fallbackIndex = 0
): { lon: number; lat: number; at: [number, number] } {
  const cLower = city.trim().toLowerCase();
  const coLower = country.trim().toLowerCase();

  // 1. Exact city match
  const byCity = COUNTRY_COORDINATE_PRESETS.find((p) => p.city.toLowerCase() === cLower && cLower.length > 0);
  if (byCity) return { lon: byCity.lon, lat: byCity.lat, at: [...byCity.at] as [number, number] };

  // 2. Exact country match
  const byCountry = COUNTRY_COORDINATE_PRESETS.find((p) => p.country.toLowerCase() === coLower && coLower.length > 0);
  if (byCountry) return { lon: byCountry.lon, lat: byCountry.lat, at: [...byCountry.at] as [number, number] };

  // 3. Alias or partial match across city/country
  const combined = `${cLower} ${coLower}`.trim();
  const byAlias = COUNTRY_COORDINATE_PRESETS.find(
    (p) =>
      p.aliases?.some((a) => combined.includes(a)) ||
      (coLower.length >= 3 && p.country.toLowerCase().includes(coLower)) ||
      (cLower.length >= 3 && p.city.toLowerCase().includes(cLower))
  );
  if (byAlias) return { lon: byAlias.lon, lat: byAlias.lat, at: [...byAlias.at] as [number, number] };

  // 4. Deterministic spread fallback if an unknown custom region is typed
  const lon = ((fallbackIndex * 47) % 240) - 120;
  const lat = ((fallbackIndex * 29) % 80) - 30;
  return { lon, lat, at: [Math.max(-165, Math.min(165, lon + 14)), Math.max(-55, Math.min(72, lat + 8))] };
}
