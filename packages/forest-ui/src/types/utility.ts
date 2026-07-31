/**
 * Explicitly omit a key from the object interface. Will raise a compiler error
 * if the key is not in the object
 */
export type ExplicitOmit<O extends object, K extends keyof O> = Omit<O, K>;

/**
 * Explicitly pick a key from the object interface. Will raise a compiler error
 * if the key is not in the object
 */
export type ExplicitPick<O extends object, K extends keyof O> = Pick<O, K>;

/**
 * Explicitly exclude a type from the type union. Will raise an compiler error
 * if the type is not in the union
 */
export type ExplicitExclude<T, K extends T> = Exclude<T, K>;

/**
 * Explicitly extract a type from the type union. Will raise an compiler error
 * if the type is not in the union
 */
export type ExplicitExtract<T, K extends T> = Extract<T, K>;

/**
 * Entry type of the `Object.entries()` function
 */
export type Entry<T extends object> = [keyof T, T[keyof T]];
