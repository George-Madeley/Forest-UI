/**
 * Opt-in prototype helpers, installed by `import "@forest/ui/overrides"`.
 *
 * @deprecated Import the functions from `@forest/ui` instead: `toTitleCase`, `clamp`, `toFixedDown`,
 * `withUnits`, `explicitEntries`, `explicitValues`, `explicitKeys` and `mergeDefined`.
 * @packageDocumentation
 */
import { Entry } from "../../types/utility";
import {
  explicitEntries,
  explicitKeys,
  explicitValues,
  mergeDefined,
} from "../collections";
import { clamp, toFixedDown, withUnits } from "../numbers";
import { toTitleCase } from "../strings";

declare global {
  /** Instance helpers added to `Number.prototype` by `@forest/ui/overrides`. */
  interface Number {
    /**
     * Truncates towards zero to `digits` decimal places.
     *
     * @deprecated Use `toFixedDown(value, digits)` from `@forest/ui`.
     */
    toFixedDown(digits: number): number;
    /**
     * Restricts the number to `[min, max]`.
     *
     * @deprecated Use `clamp(value, min, max)` from `@forest/ui`.
     */
    clamp(min: number, max: number): number;
  }

  /** Static helpers added to `Number` by `@forest/ui/overrides`. */
  interface NumberConstructor {
    /**
     * Formats a value followed by its unit.
     *
     * @deprecated Use `withUnits` from `@forest/ui`.
     */
    withUnits(obj: {
      /** The numeric value to format. */
      val: number;
      /** Unit label to show with the value. */
      unit: string;
      /** Number of decimal places to show. */
      fixed?: number;
    }): string;
  }

  /** Typed static helpers added to `Object` by `@forest/ui/overrides`. */
  interface ObjectConstructor {
    /**
     * `Object.entries()`, typed.
     *
     * @deprecated Use `explicitEntries` from `@forest/ui`.
     */
    explicitEntries<T extends object>(obj: T): Entry<T>[];
    /**
     * `Object.values()`, typed.
     *
     * @deprecated Use `explicitValues` from `@forest/ui`.
     */
    explicitValues<T extends object>(obj: T): T[keyof T][];
    /**
     * `Object.keys()`, typed.
     *
     * @deprecated Use `explicitKeys` from `@forest/ui`.
     */
    explicitKeys<T extends object>(obj: T): (keyof T)[];
    /**
     * Merges `b` into `a`, ignoring `undefined` values.
     *
     * @deprecated Use `mergeDefined` from `@forest/ui`.
     */
    merge<A extends object, B extends object>(
      a: A,
      b: B
    ): Partial<Omit<A, keyof B> & B>;
  }

  /** Instance helpers added to `String.prototype` by `@forest/ui/overrides`. */
  interface String {
    /**
     * Capitalises the first character of every word.
     *
     * @deprecated Use `toTitleCase(str)` from `@forest/ui`.
     */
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

define(String.prototype, "toTitleCase", function (this: string) {
  return toTitleCase(String(this));
});
define(Object, "explicitEntries", explicitEntries);
define(Object, "explicitValues", explicitValues);
define(Object, "explicitKeys", explicitKeys);
define(Object, "merge", mergeDefined);
define(Number.prototype, "toFixedDown", function (this: number, digits) {
  return toFixedDown(Number(this), digits);
});
define(Number.prototype, "clamp", function (this: number, min, max) {
  return clamp(Number(this), min, max);
});
define(Number, "withUnits", withUnits);
