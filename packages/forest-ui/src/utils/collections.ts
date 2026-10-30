/** String keys of `P`, excluding number and symbol keys. */
type PropertiesOf<P> = Extract<keyof P, string>;

/**
 * Maps `obj` to a new object. The `mapper` function receives an entry array of key and value and
 * is allowed to manipulate both. It can also return `null` to omit a property from the result.
 */
export function mapProperties<P, L extends PropertyKey, U>(
  obj: P,
  mapper: <K extends PropertiesOf<P>>(old: [K, P[K]]) => [L, U] | null
): Record<L, U>;
export function mapProperties<U, V>(
  obj: Record<string, U>,
  mapper: (old: [string, U]) => [string, V] | null
): Record<string, V> {
  return Object.fromEntries(
    Object.entries(obj).flatMap((entry) => {
      /** The mapped entry, or `null` to omit it. */
      const mapped = mapper(entry);
      return mapped ? [mapped] : [];
    })
  );
}
