import { Entry } from "../../types/utility";

/** String keys of `P`, excluding number and symbol keys. */
type PropertiesOf<P> = Extract<keyof P, string>;

/**
 * Maps `obj` to a new object. The `mapper` function receives an entry array of key and value and
 * is allowed to manipulate both. It can also return `null` to omit a property from the result.
 *
 * @param obj - The object whose own enumerable string-keyed properties are mapped.
 * @param mapper - Returns the new `[key, value]` entry, or `null` to omit the property.
 * @returns A new object built from the mapped entries.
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

/**
 * `Object.entries()`, typed as the entries of `T` instead of `[string, any]`.
 *
 * @param obj - The object to get the entries of.
 * @returns The object's own enumerable string-keyed `[key, value]` pairs.
 */
export function explicitEntries<T extends object>(obj: T): Entry<T>[] {
  return Object.entries(obj) as Entry<T>[];
}

/**
 * `Object.values()`, typed as the values of `T`.
 *
 * @param obj - The object to get the values of.
 * @returns The object's own enumerable string-keyed values.
 */
export function explicitValues<T extends object>(obj: T): T[keyof T][] {
  return Object.values(obj) as T[keyof T][];
}

/**
 * `Object.keys()`, typed as the keys of `T` instead of `string`.
 *
 * @param obj - The object to get the keys of.
 * @returns The object's own enumerable string keys.
 */
export function explicitKeys<T extends object>(obj: T): (keyof T)[] {
  return Object.keys(obj) as (keyof T)[];
}

/**
 * Merges `b` into `a`, ignoring `undefined` on both sides. Unlike `{ ...a, ...b }`, a property that
 * `b` sets to `undefined` doesn't erase the value from `a`. Neither argument is modified.
 *
 * @param a - The base object.
 * @param b - The object whose defined properties override `a`'s.
 * @returns The defined properties of `a`, overridden by the defined properties of `b`.
 */
export function mergeDefined<A extends object, B extends object>(
  a: A,
  b: B
): Partial<Omit<A, keyof B> & B> {
  return { ...withoutUndefined(a), ...withoutUndefined(b) } as Partial<
    Omit<A, keyof B> & B
  >;
}

/**
 * Copies `obj` without its `undefined` properties.
 *
 * @param obj - The object to copy.
 * @returns A shallow copy without the properties whose value is `undefined`.
 */
function withoutUndefined<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== undefined)
  ) as Partial<T>;
}
