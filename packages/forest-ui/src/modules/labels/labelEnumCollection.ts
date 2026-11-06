/**
 * A valid enum value.
 *
 * Enum-like objects may use either numeric or string values.
 */
export type EnumValue = number | string;

/**
 * The generated information for one enum member.
 *
 * @typeParam TValue - The value type used by the enum-like object.
 */
export interface EnumDetails<TValue extends EnumValue = EnumValue> {
  /**
   * The generated human-readable label.
   */
  readonly label: string;

  /**
   * The original enum value.
   */
  readonly value: TValue;

  /**
   * The original enum key.
   */
  readonly key: string;
}

/**
 * Complete label overrides indexed by enum value.
 *
 * Because this type is a `Partial<Record<...>>`, callers may override
 * only the values they need to change. They cannot introduce a new
 * statically typed enum value through this type.
 *
 * Runtime validation is also performed by
 * {@link EnumLabelCollection.withOverrides} so that dynamically created
 * objects cannot add unknown values.
 *
 * @typeParam TValue - The union of valid enum values.
 */
export type Overwrites<TValue extends EnumValue = EnumValue> = Partial<
  Record<TValue, string>
>;

/**
 * A callback used by {@link EnumLabelCollection.forEach}.
 *
 * @typeParam TValue - The enum value type.
 */
export type LabelEnumForEachCallback<TValue extends EnumValue> = (
  detail: EnumDetails<TValue>,
  index: number,
  values: readonly EnumDetails<TValue>[]
) => void;

/**
 * A callback used by {@link EnumLabelCollection.map}.
 *
 * @typeParam TValue - The enum value type.
 * @typeParam TResult - The result produced for each enum detail.
 */
export type LabelEnumMapCallback<TValue extends EnumValue, TResult> = (
  detail: EnumDetails<TValue>,
  index: number,
  values: readonly EnumDetails<TValue>[]
) => TResult;

/**
 * A callback used by {@link EnumLabelCollection.filter}.
 *
 * @typeParam TValue - The enum value type.
 */
export type LabelEnumFilterCallback<TValue extends EnumValue> = (
  detail: EnumDetails<TValue>,
  index: number,
  values: readonly EnumDetails<TValue>[]
) => boolean;

/**
 * A comparator used by {@link EnumLabelCollection.toSorted}.
 *
 * @typeParam TValue - The enum value type.
 */
export type LabelEnumCompareCallback<TValue extends EnumValue> = (
  a: EnumDetails<TValue>,
  b: EnumDetails<TValue>
) => number;

/**
 * A lookup object containing the details for every enum value.
 *
 * Every value in `TValue` is required to have a corresponding
 * {@link EnumDetails} object.
 *
 * @typeParam TValue - The union of valid enum values.
 */
export type EnumLabel<TValue extends EnumValue = EnumValue> = Record<
  TValue,
  EnumDetails<TValue>
>;

/**
 * The public collection API.
 *
 * This type combines the collection instance with an enum-value-indexed
 * record. Therefore, indexing with a valid enum value returns a defined
 * {@link EnumDetails} object rather than `undefined`.
 *
 * @typeParam TValue - The union of valid enum values.
 */
export type IndexedLabelEnumCollection<TValue extends EnumValue> =
  EnumLabel<TValue> & {
    /**
     * The number of enum members in the collection.
     */
    readonly size: number;

    /**
     * The details in their original enum-entry order.
     */
    readonly values: readonly EnumDetails<TValue>[];

    /**
     * Executes a callback once for every enum detail.
     *
     * @param callback - The callback to execute.
     */
    forEach(callback: LabelEnumForEachCallback<TValue>): void;

    /**
     * Creates an array containing the result of invoking a callback
     * for every enum detail.
     *
     * @typeParam TResult - The result type.
     *
     * @param callback - The callback to execute.
     *
     * @returns An array containing the callback results.
     */
    map<TResult>(callback: LabelEnumMapCallback<TValue, TResult>): TResult[];

    /**
     * Creates a new array containing only the enum details accepted
     * by a predicate.
     *
     * @param predicate - The predicate to execute.
     *
     * @returns An array containing the matching enum details.
     */
    filter(predicate: LabelEnumFilterCallback<TValue>): EnumDetails<TValue>[];

    /**
     * Creates a new array containing the enum details in sorted order. The
     * collection itself is left untouched.
     *
     * @param compareFn - The comparator. Defaults to ascending enum value.
     *
     * @returns A sorted array of the enum details.
     */
    toSorted(
      compareFn?: LabelEnumCompareCallback<TValue>
    ): EnumDetails<TValue>[];

    /**
     * Returns a new collection with selected labels replaced.
     *
     * The returned collection contains exactly the same enum keys and values
     * as the original collection. Overrides can change labels only.
     *
     * @param overwrites - Label replacements indexed by enum value.
     *
     * @returns A new collection with the requested label changes.
     *
     * @throws {@link TypeError}
     * Thrown when an override contains an unknown enum value.
     */
    withOverrides(
      overwrites: Overwrites<TValue>
    ): IndexedLabelEnumCollection<TValue>;

    /**
     * Returns an iterator over the enum details.
     *
     * @returns An iterator over the collection values.
     */
    [Symbol.iterator](): Iterator<EnumDetails<TValue>>;
  };

/**
 * An immutable collection of generated enum labels.
 *
 * The collection supports both of the following access patterns:
 *
 * ```ts
 * labels[Status.Active];
 * labels.map(({ value, label }) => ({ value, label }));
 * ```
 *
 * The enum-value lookup is provided by the returned
 * {@link IndexedLabelEnumCollection} type. Valid enum values are guaranteed
 * to return a defined {@link EnumDetails} object.
 *
 * @typeParam TValue - The union of valid enum values.
 */
export default class LabelEnumCollection<
  TValue extends EnumValue,
> implements Iterable<EnumDetails<TValue>> {
  /**
   * The immutable ordered collection of enum details.
   */
  readonly #items: readonly EnumDetails<TValue>[];

  /**
   * Creates an immutable enum-label collection.
   *
   * @param items - The enum details to include in the collection.
   *
   * @throws {@link TypeError}
   * Thrown when duplicate enum values are supplied or when an enum value
   * conflicts with a collection property such as `map` or `filter`.
   */
  constructor(items: readonly EnumDetails<TValue>[]) {
    /**
     * A frozen copy of the supplied enum details.
     */
    const frozenItems: readonly EnumDetails<TValue>[] = Object.freeze(
      items.map((item: EnumDetails<TValue>) =>
        Object.freeze({
          key: item.key,
          value: item.value,
          label: item.label,
        })
      )
    );

    /**
     * The enum values already encountered while validating the collection.
     */
    const seenValues = new Set<string>();

    frozenItems.forEach((item: EnumDetails<TValue>): void => {
      /**
       * The JavaScript property name used for direct lookup.
       */
      const propertyKey = String(item.value);

      if (seenValues.has(propertyKey)) {
        throw new TypeError(
          `Duplicate enum value "${propertyKey}" cannot be represented by an indexed label collection.`
        );
      }

      if (propertyKey in this) {
        throw new TypeError(
          `Enum value "${propertyKey}" conflicts with a property on EnumLabelCollection.`
        );
      }

      seenValues.add(propertyKey);

      Object.defineProperty(this, propertyKey, {
        configurable: false,
        enumerable: true,
        value: item,
        writable: false,
      });
    });

    this.#items = frozenItems;

    Object.freeze(this);
  }

  /**
   * Creates an indexed collection from hand-written enum details.
   *
   * Use this for label sets that are not generated from an enum-like object,
   * such as a fixed list of selectable intervals. Entries keep the order they
   * are given in.
   *
   * @typeParam TValue - The union of valid values.
   *
   * @param items - The enum details to include in the collection.
   *
   * @returns An indexed collection of the given details.
   *
   * @throws {@link TypeError}
   * Thrown when duplicate values are supplied or when a value conflicts with a
   * collection property such as `map` or `filter`.
   */
  static from<TValue extends EnumValue>(
    items: readonly EnumDetails<TValue>[]
  ): IndexedLabelEnumCollection<TValue> {
    return new LabelEnumCollection(items) as IndexedLabelEnumCollection<TValue>;
  }

  /**
   * Gets the number of enum details in the collection.
   */
  get size(): number {
    return this.#items.length;
  }

  /**
   * Gets the immutable ordered collection of enum details.
   */
  get values(): readonly EnumDetails<TValue>[] {
    return this.#items;
  }

  /**
   * Executes a callback once for every enum detail.
   *
   * @param callback - The callback to execute.
   */
  forEach(callback: LabelEnumForEachCallback<TValue>): void {
    this.#items.forEach((detail: EnumDetails<TValue>, index: number): void => {
      callback(detail, index, this.#items);
    });
  }

  /**
   * Creates an array containing the result of invoking a callback
   * for every enum detail.
   *
   * @typeParam TResult - The result type.
   *
   * @param callback - The callback to execute.
   *
   * @returns An array containing the callback results.
   */
  map<TResult>(callback: LabelEnumMapCallback<TValue, TResult>): TResult[] {
    return this.#items.map(
      (detail: EnumDetails<TValue>, index: number): TResult =>
        callback(detail, index, this.#items)
    );
  }

  /**
   * Creates a new array containing only the enum details accepted
   * by a predicate.
   *
   * Filtering returns an array rather than another indexed collection because
   * the filtered result may no longer contain every member of `TValue`.
   *
   * @param predicate - The predicate to execute.
   *
   * @returns An array containing the matching enum details.
   */
  filter(predicate: LabelEnumFilterCallback<TValue>): EnumDetails<TValue>[] {
    return this.#items.filter(
      (detail: EnumDetails<TValue>, index: number): boolean =>
        predicate(detail, index, this.#items)
    );
  }

  /**
   * Creates a new array containing the enum details in sorted order. The
   * collection itself is left untouched.
   *
   * Without a comparator, numeric values sort numerically and all other values
   * sort by their string form.
   *
   * @param compareFn - The comparator. Defaults to ascending enum value.
   *
   * @returns A sorted array of the enum details.
   */
  toSorted(
    compareFn: LabelEnumCompareCallback<TValue> = (a, b) =>
      typeof a.value === "number" && typeof b.value === "number"
        ? a.value - b.value
        : String(a.value).localeCompare(String(b.value))
  ): EnumDetails<TValue>[] {
    return [...this.#items].sort(compareFn);
  }

  /**
   * Creates a new collection with selected labels replaced.
   *
   * This method cannot add or remove enum members. Every original key and
   * value is copied into the returned collection. Only the `label` property
   * may change.
   *
   * Unknown override values are rejected at runtime, including values supplied
   * through a dynamically constructed object that TypeScript cannot inspect
   * through excess-property checking.
   *
   * @param overwrites - Label replacements indexed by enum value.
   *
   * @returns A new collection containing the same enum members.
   *
   * @throws {@link TypeError}
   * Thrown when an override contains an unknown enum value or when an override
   * contains a non-string label.
   */
  withOverrides(
    overwrites: Overwrites<TValue>
  ): IndexedLabelEnumCollection<TValue> {
    /**
     * The keys supplied by the caller as override values.
     */
    const overwriteKeys = Object.keys(overwrites);

    overwriteKeys.forEach((overwriteKey: string): void => {
      /**
       * Whether the override key belongs to an existing collection member.
       */
      const hasExistingValue = this.#items.some(
        (item: EnumDetails<TValue>): boolean =>
          String(item.value) === overwriteKey
      );

      if (!hasExistingValue) {
        throw new TypeError(
          `Cannot override unknown enum value "${overwriteKey}".`
        );
      }

      /**
       * The supplied replacement label.
       */
      const replacement = (overwrites as Record<string, string | undefined>)[
        overwriteKey
      ];

      if (typeof replacement !== "string") {
        throw new TypeError(
          `The override for enum value "${overwriteKey}" must be a string.`
        );
      }
    });

    /**
     * The copied enum details with only selected labels changed.
     */
    const updatedItems: readonly EnumDetails<TValue>[] = this.#items.map(
      (item: EnumDetails<TValue>): EnumDetails<TValue> => {
        /**
         * The override for the current enum value, if one exists.
         */
        const replacement = (overwrites as Record<string, string | undefined>)[
          String(item.value)
        ];

        return replacement === undefined
          ? item
          : {
              key: item.key,
              value: item.value,
              label: replacement,
            };
      }
    );

    /**
     * A new collection preserving the exact original enum value type.
     */
    const collection = new LabelEnumCollection(updatedItems);

    return collection as IndexedLabelEnumCollection<TValue>;
  }

  /**
   * Returns an iterator over the enum details.
   *
   * @returns An iterator over the collection values.
   */
  [Symbol.iterator](): Iterator<EnumDetails<TValue>> {
    return this.#items[Symbol.iterator]();
  }
}
