/**
 * Type union of all the serializable types
 */
export type Serializable =
  | string
  | object
  | number
  | boolean
  | bigint
  | null
  | undefined;

/**
 * Serializable types that `JSON.stringify` can store, i.e. {@link Serializable}
 * without `bigint`. Used by the storage hooks.
 */
export type JsonSerializable = Exclude<Serializable, bigint>;

/**
 * Widens `true` and `false` to `boolean`, leaving every other type as it is.
 * Hooks use it so that a boolean initial value doesn't fix the state to that
 * literal.
 *
 * @typeParam T - The type to widen.
 */
export type WidenBoolean<T> = T extends boolean ? boolean : T;
