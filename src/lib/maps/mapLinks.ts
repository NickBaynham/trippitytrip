export function getGoogleMapsLink(locationName: string, lat?: number, lng?: number): string {
  if (lat && lng) {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locationName)}`;
}

export function getAppleMapsLink(locationName: string, lat?: number, lng?: number): string {
  if (lat && lng) {
    return `http://maps.apple.com/?ll=${lat},${lng}&q=${encodeURIComponent(locationName)}`;
  }
  return `http://maps.apple.com/?q=${encodeURIComponent(locationName)}`;
}
