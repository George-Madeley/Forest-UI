import type { EnumDetails, EnumValue } from "@forest/ui/modules/labels";
import { ReactNode } from "react";

/**
 * An option of a `Form*` field that offers a choice, such as `FormSelect`,
 * `FormRadioGroup` or `FormToggleButtonGroup`. A labels collection's
 * entries (`EnumLabelCollection` from `@forest/ui/modules/labels`) are
 * options.
 */
export interface FormOption<TValue extends EnumValue = EnumValue> {
  /** The value the field takes when the option is chosen. */
  value: TValue;
  /** The option's text. */
  label: ReactNode;
  /** The option's React key. @default `value` */
  key?: string;
  /** Whether the option can't be chosen. */
  disabled?: boolean;
}

/**
 * Options of {@link enumOptions}.
 */
export interface EnumOptionsOptions<TValue extends EnumValue = EnumValue> {
  /**
   * Keeps only the entries it returns `true` for.
   */
  filter?: (detail: EnumDetails<TValue>) => boolean;
}

/**
 * Whether an enum entry is the "not set" entry of a protobuf enum, whose
 * key ends in `UNSPECIFIED`. Pass `(detail) => !isUnspecified(detail)` as
 * a field's `filter` to leave it out.
 *
 * @param detail - The enum entry.
 * @returns True for keys such as `MODE_UNSPECIFIED` or `Unspecified`.
 */
export const isUnspecified = (detail: EnumDetails) =>
  /(^|_)unspecified$/i.test(detail.key);

/**
 * The entries of a labels collection to offer as options: all of them, or
 * those `filter` keeps.
 *
 * @param labels - A labels collection from `getEnumLabel`, or its entries.
 * @param options - Which entries to keep.
 * @param options.filter - Keeps only the entries it returns `true` for.
 * @returns The entries, in the collection's order.
 */
export function enumOptions<TValue extends EnumValue>(
  labels: Iterable<EnumDetails<TValue>>,
  { filter }: EnumOptionsOptions<TValue> = {}
): EnumDetails<TValue>[] {
  /** The entries, in order. */
  const details = Array.from(labels);
  return filter ? details.filter(filter) : details;
}

/**
 * The props a `FormEnum*` field takes its options from.
 */
export interface FormEnumFieldProps<
  TValue extends EnumValue = EnumValue,
> extends EnumOptionsOptions<TValue> {
  /**
   * The enum's labels, e.g. `getEnumLabel(Mode)`. Every entry is offered,
   * including a protobuf enum's `UNSPECIFIED`, unless `filter` leaves it
   * out.
   */
  labels: Iterable<EnumDetails<TValue>>;
}
