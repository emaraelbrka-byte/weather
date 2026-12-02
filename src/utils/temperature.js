export function formatTemp(celsius, unit) {
  const value = unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°`;
}

export function formatWind(kmh, unit) {
  if (unit === "F") return `${Math.round(kmh * 0.621)} mph`;
  return `${Math.round(kmh)} km/h`;
}
