import { Entry } from "../../types/utility";

declare global {
  /** Instance helpers added to `Number.prototype` by this module. */
  interface Number {
    toFixedDown(digits: number): number;
    clamp(min: number, max: number): number;
  }

  /** Static helpers added to `Number` by this module. */
  interface NumberConstructor {
    withUnits(obj: {
      /** The numeric value to format. */
      val: number;
      /** Unit label to show with the value. */
      unit: string;
      /** Number of decimal places to show. */
      fixed?: number;
    }): string;
  }

  /** Typed static helpers added to `Object` by this module. */
  interface ObjectConstructor {
    explicitEntries<T extends object>(obj: T): Entry<T>[];
    explicitValues<T extends object>(obj: T): T[keyof T][];
    explicitKeys<T extends object>(obj: T): (keyof T)[];

    merge<A extends object, B extends object>(
      a: A,
      b: B
    ): Partial<Omit<A, keyof B> & B>;
  }

  /** Instance helpers added to `String.prototype` by this module. */
  interface String {
    toTitleCase(): string;
  }
}

/**
 * Adds a non-enumerable property, so the helpers don't show up in `for...in`
 * loops over strings, numbers or objects.
 *
 * @param target - The object to extend.
 * @param key - The property name.
 * @param value - The property value.
 */
function define<T extends object, K extends keyof T>(
  target: T,
  key: K,
  value: T[K]
) {
  Object.defineProperty(target, key, {
    value,
    writable: true,
    configurable: true,
    enumerable: false,
  });
}

/**
 * Capitalises the first character of every whitespace-separated word. The rest
 * of each word is left unchanged, so `"hELLO"` becomes `"HELLO"`.
 *
 * @returns The title-cased string.
 */
define(String.prototype, "toTitleCase", function (this: string): string {
  return this.replace(
    /\w\S*/g,
    (word) => word.charAt(0).toUpperCase() + word.substr(1)
  );
});

/**
 * A wrapper around `Object.entries()` which returns the same value but typed as
 * `Entry<T>`.
 *
 * @param obj - The object to get the entries of.
 * @returns A list of typed key-value pairs of the given object
 */
define(Object, "explicitEntries", function <
  T extends object,
>(obj: T): Entry<T>[] {
  return Object.entries(obj) as [keyof T, T[keyof T]][];
});

/**
 * A wrapper around `Object.values()` which returns the same value but types as
 * `T[keyof T][]`
 *
 * @param obj - The object to get the values of.
 * @returns A list of typed values of the given object.
 */
define(Object, "explicitValues", function <
  T extends object,
>(obj: T): T[keyof T][] {
  return Object.values(obj) as T[keyof T][];
});

/**
 * A wrapper around `Object.keys()` which returns the same value but types as
 * `(keyof T)[]`
 *
 * @param obj - THe object to get the keys of.
 * @returns A list of typed keys of the given object.
 */
define(Object, "explicitKeys", function <
  T extends object,
>(obj: T): (keyof T)[] {
  return Object.keys(obj) as (keyof T)[];
});

/**
 * Merges two objects of the same type together. This can be done with the
 * spread operator but the spread operator only works when the attributes of
 * either object are not explicitly defined. This works by overriding an
 * undefined attribute in `a` with its counterpart in `b`.
 *
 * @param a - initial object
 * @param b - overriding object
 *
 * @returns the combined object
 */
define(Object, "merge", function <
  A extends object,
  B extends object,
>(a: A, b: B): Partial<A & B> {
  /** `a` without its `undefined` properties, so they cannot hide values from `b`. */
  const aNoUndefined = Object.fromEntries(
    Object.explicitEntries(a).filter(([, aValue]) => aValue !== undefined) as [
      keyof A,
      A[keyof A],
    ][]
  ) as A;
  /** `b` without its `undefined` properties, so they cannot erase values from `a`. */
  const bNoUndefined = Object.fromEntries(
    Object.explicitEntries(b).filter(([, bValue]) => bValue !== undefined) as [
      keyof B,
      B[keyof B],
    ][]
  ) as B;
  /** Defined properties of `a`, overridden by the defined properties of `b`. */
  const res: Partial<A & B> = {
    ...aNoUndefined,
    ...bNoUndefined,
  };
  return res;
});

/**
 * Truncates the number towards zero to `digits` decimal places, unlike
 * `toFixed`, which rounds.
 *
 * @param digits - Number of decimal places to keep.
 * @returns The truncated number.
 */
define(
  Number.prototype,
  "toFixedDown",
  function (this: number, digits: number): number {
    /** Scale that moves the kept decimal places left of the point. */
    const factor = 10 ** digits;
    // toPrecision absorbs float error such as 0.29 * 100 = 28.999999999999996
    return Math.trunc(Number((Number(this) * factor).toPrecision(15))) / factor;
  }
);

/**
 * Restricts the number to the inclusive range `[min, max]`.
 *
 * @param min - Lower bound.
 * @param max - Upper bound.
 * @returns `min` if the number is below it, `max` if above it, otherwise the
 * number.
 */
define(
  Number.prototype,
  "clamp",
  function (this: number, min: number, max: number): number {
    return Math.min(Math.max(Number(this), min), max);
  }
);

/**
 * Formats a value followed by its unit, separated by a space.
 *
 * @param obj - The value to format.
 * @param obj.val - The numeric value.
 * @param obj.unit - Unit label shown after the value.
 * @param obj.fixed - Number of decimal places; omit to keep the value as is.
 * @returns The formatted string, e.g. `"12.50 km"`.
 */
define(Number, "withUnits", function ({ val, unit, fixed }): string {
  return `${fixed === undefined ? val : val.toFixed(fixed)} ${unit}`;
});

// Empty export to allow these functions to accessed globally
export {};
