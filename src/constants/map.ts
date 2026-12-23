/**
 * From this zoom (about a few suburbs on screen), markers show their text
 * ("Y9–13", "$620"). Further out there are too many: icons only.
 */
export const LABEL_MIN_ZOOM = 14;

/**
 * Rent ("$620") shows from this zoom (a few suburbs on screen), earlier than
 * the school labels: the price is what people scan the map for.
 * Further out (a whole region) there are too many: icons only.
 */
export const RENT_LABEL_MIN_ZOOM = 13;

/** Where the map opens, before we know the user's location */
export const HAMILTON: [number, number] = [-37.787, 175.279];

/** Where the map goes when the user's location can't be used (blocked, failed, outside NZ) */
export const AUCKLAND: [number, number] = [-36.8485, 174.7633];
export const AUCKLAND_ZOOM = 12;

/** Zoom for "my location": a few streets around the user */
export const MY_LOCATION_ZOOM = 15;

/** Wait this long after the map is drawn before the browser asks for location */
export const LOCATE_DELAY_MS = 800;

/** A box around New Zealand: a location outside it isn't used (VPN, abroad) */
export const NZ_BOUNDS = {
  minLat: -47.5,
  maxLat: -34,
  minLng: 166,
  maxLng: 179,
};
