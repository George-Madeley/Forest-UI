import "../overrides";

/**
 * Overwrite interface
 */
interface Overwrites {
  /**
   * The string to search for
   */
  search: string | RegExp;
  /**
   * The string to replace the `search` string with
   */
  replacement: string | ((substring: string) => string);
}

export type EnumType<V extends number | string = number | string> = Record<
  string,
  V
>;

export interface EnumDetails<T extends EnumType = EnumType> {
  label: string;
  value: T[keyof T];
  key: keyof T;
}

/**
 * Enum Label type. Can be index by and enums key or value. Returns the enums
 * key, value, and formatted label.
 */
export type EnumLabel<T extends EnumType = EnumType> = Record<
  T[keyof T],
  EnumDetails<T>
>;

/**
 * Options for the `convertToLabel` function
 */
interface ConvertToLabelOptions {
  /**
   * strings(s) to remove from `value`
   */
  remove?: (string | RegExp)[];
  /**
   * list of search strings and their replacements
   */
  overwrites?: Overwrites[];
  /**
   * Additional Units
   */
  additionalUnits?: Record<string, string>;
  /**
   * word separator
   */
  separator?: string;
}

/**
 * Creates the functions to format strings.
 * @param overwrites - Define any formatting overwrites. This is useful
 * from acronyms that need to be capitalized.
 * @param units - Define a list of units to watch for. If any passed in string
 * is suffixed with a unit define in this record, it will be extracted and
 * returned
 * @returns Three functions for formatting:
 * - `toLabel` for general formatting of a given string.
 * - `getEnumLabel` formats an enum-object returning a new object contains each
 *    key-value key, value, and formatted label. Can be index my the enum value
 * - `getEnumLabelsByGroup` return a list of enum details of a given enum
 *    filtered by a specified grouping defined by `group` and `map`
 */
export default function createFormatLabel(
  defaultOptions: {
    overwrites?: Overwrites[];
    units?: Record<string, string>;
  } = {}
) {
  /**
   * Converts the given string `value` to a label into title-case.
   *
   * @param value - The string to turn into a label
   * @param options - formatting options for the label
   * @returns the label
   */
  const toLabel = (
    value: string,
    options: ConvertToLabelOptions = {}
  ): { label: string; unit: string } => {
    const { overwrites = [], separator = " ", remove = [] } = options;

    let label: string = value;

    remove.forEach((search) => (label = label.replace(search, "")));

    label = label
      .replace(/([a-z\d])([A-Z])/g, "$1" + separator + "$2")
      .replace(/([a-z])([A-Z\d])/g, "$1" + separator + "$2")
      .replace(/([A-Z]+)([A-Z][a-z\d]+)/g, "$1" + separator + "$2")
      .toLowerCase();

    label = label
      .toLowerCase()
      .replace(/^[-_]*(.)/, (_, c) => c.toUpperCase())
      .replace(/[-_]+(.)/g, (_, c) => " " + c.toUpperCase());

    const split = label.split(" ");
    let unit = split[split.length - 1];
    const additionalUnits = options.additionalUnits ?? {};
    const combinedUnits = { ...defaultOptions.units, ...additionalUnits };
    if (Object.keys(combinedUnits).includes(unit.toLowerCase())) {
      split.pop();
      label = split.join(" ");
      unit = combinedUnits[unit.toLowerCase()];
    } else {
      unit = "";
    }

    label = label.toTitleCase();

    [...(defaultOptions.overwrites ?? []), ...overwrites].forEach(
      ({ search, replacement }: Overwrites) => {
        if (typeof replacement === "function")
          label = label.replace(search, replacement);
        else label = label.replace(search, replacement);
      }
    );

    return { label, unit };
  };

  /**
   * Creates an object where each values is an object consisting of a label and
   * value for the given key.
   *
   * @param object - The object to get the labels from
   */
  const getEnumLabel = <T extends EnumType>(
    object: T,
    options?: ConvertToLabelOptions
  ): EnumLabel<T> =>
    Object.explicitEntries(object).reduce(
      (acc: EnumLabel<T>, [key, value]: Entry<T>): EnumLabel<T> => {
        const { label, unit } = toLabel(String(key), options);
        return {
          ...acc,
          [value]: {
            label: label + " " + unit,
            key,
            value,
          },
        };
      },
      {} as EnumLabel<T>
    );

  /**
   * Return a list of enum details of a given enum filtered by a specified
   * grouping defined by `group` and `map`.
   *
   * @param object - The object to get the enum details from
   * @param group - The group to filter by
   * @param map - The map defining the group relationship
   * @param options - Label conversion options
   * @returns The enum details of the given enum filtered by the specified group
   */
  const getEnumLabelsByGroup = <G extends EnumType, T extends EnumType>(
    object: T,
    group: G[keyof G],
    map: Map<T[keyof T], G[keyof G]>,
    options: ConvertToLabelOptions = {}
  ): EnumDetails<T>[] => {
    const tLabels = getEnumLabel(object, options);
    const enumDetails: EnumDetails<T>[] = [];

    map.forEach((g: G[keyof G], t: T[keyof T]) => {
      if (g === group) {
        enumDetails.push(tLabels[t]);
      }
    });
    return enumDetails;
  };

  return {
    toLabel,
    getEnumLabel,
    getEnumLabelsByGroup,
  } as const;
}
