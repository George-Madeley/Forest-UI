import { Entry } from "./types/utility";

declare global {
  /** Declared `Number.prototype` helpers. Not implemented by this module. */
  interface Number {
    toFixedDown(digits: number): number;
    clamp(min: number, max: number): number;
  }

  /** Declared static `Number` helpers. Not implemented by this module. */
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
 * Capitalises the first character of every whitespace-separated word. The rest
 * of each word is left unchanged, so `"hELLO"` becomes `"HELLO"`.
 *
 * @returns The title-cased string.
 */
String.prototype.toTitleCase = function (): string {
  return this.replace(
    /\w\S*/g,
    (word) => word.charAt(0).toUpperCase() + word.substr(1)
  );
};

/**
 * A wrapper around `Object.entries()` which returns the same value but typed as
 * `Entry<T>`.
 *
 * @param obj - The object to get the entries of.
 * @returns A list of typed key-value pairs of the given object
 */
Object.explicitEntries = function <T extends object>(obj: T): Entry<T>[] {
  return Object.entries(obj) as [keyof T, T[keyof T]][];
};

/**
 * A wrapper around `Object.values()` which returns the same value but types as
 * `T[keyof T][]`
 *
 * @param obj - The object to get the values of.
 * @returns A list of typed values of the given object.
 */
Object.explicitValues = function <T extends object>(obj: T): T[keyof T][] {
  return Object.values(obj) as T[keyof T][];
};

/**
 * A wrapper around `Object.keys()` which returns the same value but types as
 * `(keyof T)[]`
 *
 * @param obj - THe object to get the keys of.
 * @returns A list of typed keys of the given object.
 */
Object.explicitKeys = function <T extends object>(obj: T): (keyof T)[] {
  return Object.keys(obj) as (keyof T)[];
};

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
Object.merge = function <A extends object, B extends object>(
  a: A,
  b: B
): Partial<A & B> {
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
};

// Empty export to allow these functions to accessed globally
export {};
