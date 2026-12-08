import { z } from "zod";

/** Options of the number schemas. */
export interface NumberSchemaOptions {
  /** Error shown when the value isn't a number in range. */
  message?: string;
}

/**
 * Builds a schema for a form field holding an unsigned 32-bit integer, such as a protobuf `uint32`. Text fields give
 * strings, so it coerces the value to a number first, then checks it is a whole number from 0 to 4294967295.
 *
 * @param options - The error message.
 * @param options.message - Error shown when the value isn't a uint32.
 * @returns The schema. Its input and output types are `number`, so a form's values stay typed as numbers, though a
 * text field gives a string at runtime. An empty string coerces to 0.
 */
export function toUint32({
  message = "Must be a whole number from 0 to 4294967295",
}: NumberSchemaOptions = {}) {
  return z.coerce
    .number<number>({ error: message })
    .refine((value) => z.uint32().safeParse(value).success, { error: message });
}

/**
 * Builds a schema for a form field holding a signed 32-bit integer, such as a protobuf `int32`. Text fields give
 * strings, so it coerces the value to a number first, then checks it is a whole number from -2147483648 to
 * 2147483647.
 *
 * @param options - The error message.
 * @param options.message - Error shown when the value isn't an int32.
 * @returns The schema. Its input and output types are `number`, as for {@link toUint32}. An empty string coerces to 0.
 */
export function toInt32({
  message = "Must be a whole number from -2147483648 to 2147483647",
}: NumberSchemaOptions = {}) {
  return z.coerce
    .number<number>({ error: message })
    .refine((value) => z.int32().safeParse(value).success, { error: message });
}

/** Messages of {@link optionalWholeNumber}. */
export interface OptionalWholeNumberMessages {
  /** Shown when the value isn't a number. */
  number?: string;
  /** Shown when the value has a fraction. */
  whole?: string;
  /** Shown when the value is below 0. */
  negative?: string;
  /** Shown when the value is above `max`. */
  tooLarge?: string;
}

/**
 * Builds a schema for an optional form field holding a whole number from 0 to `max`. A blank field (`""` or `null`)
 * gives `undefined`, so the field stays unset, e.g. for the server to use its default.
 *
 * @param max - The largest allowed value.
 * @param messages - Error messages to replace the defaults.
 * @returns The schema; its output is a number or `undefined`.
 */
export function optionalWholeNumber(
  max: number,
  messages: OptionalWholeNumberMessages = {}
) {
  return z.preprocess(
    (value) => (value === "" || value === null ? undefined : value),
    z.coerce
      .number<unknown>({ error: messages.number ?? "Must be a number" })
      .int({ error: messages.whole ?? "Must be a whole number" })
      .min(0, { error: messages.negative ?? "Must not be negative" })
      .max(max, { error: messages.tooLarge ?? `Must be at most ${max}` })
      .optional()
  );
}

/** Checks that a value is a `Uint8Array`, such as a protobuf `bytes` field, and types it as one. */
export const uint8ArraySchema = z.custom<Uint8Array<ArrayBufferLike>>(
  (value) => value instanceof Uint8Array,
  { error: "Expected a Uint8Array" }
);

/** Options of {@link jsonString}. */
export interface JsonStringOptions {
  /** Accept a blank string. Defaults to `true`. */
  allowEmpty?: boolean;
  /** Error shown when the text isn't valid JSON. */
  message?: string;
}

/**
 * Builds a schema for a text field that must hold valid JSON, e.g. a plugin's configuration. The output stays a
 * string; parse it when submitting.
 *
 * @param options - Whether to accept a blank string, and the error message.
 * @param options.allowEmpty - Accept a blank string.
 * @param options.message - Error shown when the text isn't valid JSON.
 * @returns The schema.
 */
export function jsonString({
  allowEmpty = true,
  message = "Must be valid JSON",
}: JsonStringOptions = {}) {
  return z.string().refine(
    (text) => {
      if (text.trim() === "") return allowEmpty;
      try {
        JSON.parse(text);
        return true;
      } catch {
        return false;
      }
    },
    { error: message }
  );
}

/** Options of {@link uniqueBy}. */
export interface UniqueByOptions {
  /** Error shown on each duplicate. Defaults to `"Must be unique"`. */
  message?: string;
}

/**
 * Builds a refinement for an array schema that flags items sharing a key, such as two rows of a form with the same
 * name. Keys are trimmed before comparing, and blank keys are ignored. Every duplicate gets an issue, on its key field
 * when `key` is a property name, so each offending row shows the error.
 *
 * @param key - The property holding the key, or a function returning it.
 * @param options - The error message.
 * @param options.message - Error shown on each duplicate.
 * @returns A function to pass to the array schema's `superRefine`.
 */
export function uniqueBy<T>(
  key: (keyof T & string) | ((item: T) => string),
  { message = "Must be unique" }: UniqueByOptions = {}
) {
  return (items: T[], ctx: z.RefinementCtx) => {
    /** Indexes of the items, by trimmed key. */
    const indexes = new Map<string, number[]>();
    for (const [index, item] of items.entries()) {
      /** The item's trimmed key. */
      const value = String(
        typeof key === "function" ? key(item) : item[key]
      ).trim();
      if (value !== "")
        indexes.set(value, [...(indexes.get(value) ?? []), index]);
    }
    for (const duplicates of indexes.values()) {
      if (duplicates.length < 2) continue;
      for (const index of duplicates) {
        ctx.addIssue({
          code: "custom",
          message,
          path: typeof key === "function" ? [index] : [index, key],
        });
      }
    }
  };
}

/**
 * Regular expressions for common form fields. Each matches the whole value; combine one with `.or(z.literal(""))` to
 * also accept a blank field.
 */
export const patterns = {
  /** A host and port, e.g. `"localhost:8080"` or `"10.0.0.5:50051"`. */
  hostPort: /^[^\s/@?#]+:\d{1,5}$/,
  /** An absolute POSIX, Windows drive or UNC path, e.g. `"/var/lib/app"`, `"C:\\data"` or `"\\\\server\\share"`. */
  absolutePath: /^(\/|[A-Za-z]:[\\/]|\\\\)/,
  /** A six-digit hex colour, e.g. `"#1e88e5"`. */
  hexColor: /^#[0-9a-fA-F]{6}$/,
} as const;

/** Keys of `T` that a schema shape is missing. */
type MissingKeys<T, Shape> = Exclude<keyof T, keyof Shape>;

/**
 * Builds object schemas that must cover every key of a type, such as a ts-proto message, optional keys included. A
 * shape that leaves a key out fails to compile, naming the missing keys, so the schema can't fall behind the type
 * when a field is added.
 *
 * @returns A function that takes the shape and returns `z.object(shape)`.
 */
export function zodMessage<T>() {
  return <Shape extends z.ZodRawShape>(
    shape: Shape &
      ([MissingKeys<T, Shape>] extends [never]
        ? unknown
        : {
            /** Never given; it names the keys the shape is missing in the compile error. */
            __missingKeys__: MissingKeys<T, Shape>;
          })
  ) => z.object(shape);
}
