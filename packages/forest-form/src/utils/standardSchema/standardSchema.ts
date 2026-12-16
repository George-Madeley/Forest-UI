/**
 * A schema of any library that implements Standard Schema
 * (https://standardschema.dev): Zod 3.24 and later, Valibot, ArkType and
 * others. Typed here, so `@forest/form` depends on none of them.
 */
export interface StandardSchema<Input = unknown, Output = Input> {
  /** The library's implementation. */
  readonly "~standard": StandardSchemaProps<Input, Output>;
}

/**
 * The `~standard` property of a {@link StandardSchema}.
 */
export interface StandardSchemaProps<Input = unknown, Output = Input> {
  /** The version of the spec. */
  readonly version: 1;
  /** The library's name. */
  readonly vendor: string;
  /** Checks a value. */
  readonly validate: (
    value: unknown
  ) => StandardSchemaResult<Output> | Promise<StandardSchemaResult<Output>>;
  /** The schema's input and output types, for inference only. */
  readonly types?: {
    /** The type the schema takes. */
    readonly input: Input;
    /** The type the schema returns. */
    readonly output: Output;
  };
}

/**
 * What a {@link StandardSchema} returns: the value, or the issues found.
 */
export type StandardSchemaResult<Output> =
  | { readonly value: Output; readonly issues?: undefined }
  | { readonly issues: readonly StandardSchemaIssue[] };

/**
 * A problem a {@link StandardSchema} found.
 */
export interface StandardSchemaIssue {
  /** What is wrong. */
  readonly message: string;
  /** Where: the keys from the value's root. */
  readonly path?: readonly (
    | PropertyKey
    | {
        /** The key. */
        readonly key: PropertyKey;
      }
  )[];
}

/**
 * The dotted field name of an issue's path, as react-hook-form names
 * fields.
 *
 * @param path - The issue's path.
 * @returns The field name; `""` for the value's root.
 */
export function issueFieldName(path: StandardSchemaIssue["path"]): string {
  return (path ?? [])
    .map((segment) =>
      String(typeof segment === "object" ? segment.key : segment)
    )
    .join(".");
}

/**
 * Checks a value against a schema, and gives the first issue of each field.
 *
 * @param schema - The schema.
 * @param value - The value to check.
 * @returns The first message of each field with an issue, by field name.
 */
export async function validateStandardSchema(
  schema: StandardSchema,
  value: unknown
): Promise<Map<string, string>> {
  /** The schema's verdict. */
  const result = await schema["~standard"].validate(value);
  /** The first message of each field. */
  const messages = new Map<string, string>();
  result.issues?.forEach(({ message, path }) => {
    /** The field's name. */
    const name = issueFieldName(path);
    if (!messages.has(name)) messages.set(name, message);
  });
  return messages;
}
