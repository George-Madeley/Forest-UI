declare global {
  interface Number {
    toFixedDown(digits: number): number;
    clamp(min: number, max: number): number;
  }

  interface NumberConstructor {
    withUnits(obj: { val: number; unit: string; fixed?: number }): string;
  }

  interface ObjectConstructor {
    explicitEntries<T extends object>(obj: T): Entry<T>[];
    explicitValues<T extends object>(obj: T): T[keyof T][];
    explicitKeys<T extends object>(obj: T): (keyof T)[];

    merge<A extends object, B extends object>(
      a: A,
      b: B
    ): Partial<Omit<A, keyof B> & B>;
  }

  interface String {
    toTitleCase(): string;
  }
}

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
  const aNoUndefined = Object.fromEntries(
    Object.explicitEntries(a).filter(([, aValue]) => aValue !== undefined) as [
      keyof A,
      A[keyof A],
    ][]
  ) as A;
  const bNoUndefined = Object.fromEntries(
    Object.explicitEntries(b).filter(([, bValue]) => bValue !== undefined) as [
      keyof B,
      B[keyof B],
    ][]
  ) as B;
  const res: Partial<A & B> = {
    ...aNoUndefined,
    ...bNoUndefined,
  };
  return res;
};

// Empty export to allow these functions to accessed globally
export {};
