const EARTH_RADIUS_KM = 6371.0088
const KM_PER_NAUTICAL_MILE = 1.852

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180
}

export function straightLineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const dLat = toRadians(lat2 - lat1)
  const dLon = toRadians(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(a)))
}

export function straightLineNm(km: number): number {
  return km / KM_PER_NAUTICAL_MILE
}
