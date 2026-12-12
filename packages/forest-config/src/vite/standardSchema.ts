/**
 * @packageDocumentation
 *
 * The part of the Standard Schema interface (https://standardschema.dev) the
 * env check uses, so it takes zod, valibot or arktype schemas without
 * depending on any of them.
 */

/** A problem a schema found. */
export interface StandardIssue {
  /** What's wrong. */
  readonly message: string;
  /** Where, as keys from the root. */
  readonly path?: readonly (PropertyKey | { readonly key: PropertyKey })[];
}

/** A schema's result: the value, or its issues. */
export type StandardResult<Output> =
  | { readonly value: Output; readonly issues?: undefined }
  | { readonly issues: readonly StandardIssue[] };

/** A schema that implements Standard Schema v1. */
export interface StandardSchema<Output = unknown> {
  /** The Standard Schema interface. */
  readonly "~standard": {
    /** Its version. */
    readonly version: 1;
    /** The library that made it. */
    readonly vendor: string;
    /** Checks a value. */
    readonly validate: (
      value: unknown
    ) => StandardResult<Output> | Promise<StandardResult<Output>>;
  };
}

/**
 * Formats a schema's issues, one per line.
 *
 * @param issues - The issues.
 * @returns e.g. `- VITE_PROXY_PATH: Required`.
 */
export function formatIssues(issues: readonly StandardIssue[]): string {
  return issues
    .map(({ message, path = [] }) => {
      /** The issue's key path. */
      const key = path
        .map((part) => String(typeof part === "object" ? part.key : part))
        .join(".");
      return `- ${key ? `${key}: ` : ""}${message}`;
    })
    .join("\n");
}
