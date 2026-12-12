/**
 * Adds a component's `classes` prop to its utility classes, slot by slot, as
 * MUI components do: each slot keeps its utility class, followed by the
 * consumer's class for that slot, if any.
 *
 * @typeParam T - The component's classes, e.g. `PageContainerClasses`.
 * @param utilityClasses - The component's utility classes.
 * @param classes - The consumer's classes, from the `classes` prop.
 * @returns The classes to put on each slot.
 *
 * @example
 * ```tsx
 * const classes = mergeClasses(pageContainerClasses, props.classes);
 * <div className={classes.root} />; // "ForestPageContainer-root page"
 * ```
 */
export function mergeClasses<T extends object>(
  utilityClasses: T,
  classes?: Partial<T>
): T {
  if (!classes) return utilityClasses;
  /** The merged classes, starting from a copy of the utility classes. */
  const merged = { ...utilityClasses };
  for (const key of Object.keys(classes) as (keyof T)[]) {
    /** The consumer's class for this slot. */
    const extra = classes[key];
    if (typeof extra === "string" && extra) {
      merged[key] = [utilityClasses[key], extra]
        .filter(Boolean)
        .join(" ") as T[keyof T];
    }
  }
  return merged;
}
