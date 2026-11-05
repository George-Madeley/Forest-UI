/**
 * Removes `undefined` properties from Leaflet options. Leaflet's `setOptions`
 * copies every key, so an `undefined` value would replace the default (e.g. a
 * `tileSize` of `undefined` breaks tile loading).
 * @param options - The options to clean.
 * @returns A copy of `options` without `undefined` properties.
 */
export function definedOptions<T extends object>(options: T): T {
  return Object.fromEntries(
    Object.entries(options).filter(([, value]) => value !== undefined)
  ) as T;
}
