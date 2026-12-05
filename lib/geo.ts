export type LatLng = [number, number]

export const STORE_LOCATION: LatLng = [35.5317, 35.7898] // Latakia
const BASE_FEE = 1 // fixed part
const PER_KM = 10 // price per km


// distance 
const EARTH_RADIUS_KM = 6371
const toRad = (deg: number) => (deg * Math.PI) / 180

export function distanceKm([lat1, lng1]: LatLng, [lat2, lng2]: LatLng) {
  const c =
    Math.sin(toRad(lat1)) * Math.sin(toRad(lat2)) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.cos(toRad(lng1 - lng2))
  return Math.acos(Math.min(1, Math.max(-1, c))) * EARTH_RADIUS_KM
}

export function deliveryFee(km: number) {
  return Math.round((BASE_FEE + km * PER_KM) * 100) / 100
}