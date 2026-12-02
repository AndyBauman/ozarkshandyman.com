/** Park Central Square, downtown Springfield. */
const ORIGIN = { lat: 37.209, lng: -93.2923 };

/**
 * Road-adjusted drive minutes from downtown Springfield.
 * Haversine miles × 1.25 (× 1.4 inside 3 miles), then 28 mph in town
 * and 42 mph past 8 straight-line miles. Computed, not a traffic study.
 */
export function driveMinutes(lat: number, lng: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat - ORIGIN.lat);
  const dLng = toRad(lng - ORIGIN.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(ORIGIN.lat)) * Math.cos(toRad(lat)) * Math.sin(dLng / 2) ** 2;
  const miles = 3958.8 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  if (miles < 0.6) return 0;
  const road = miles < 3 ? miles * 1.4 : miles * 1.25;
  const mph = miles < 8 ? 28 : 42;
  return Math.max(5, Math.round((road / mph) * 60));
}
