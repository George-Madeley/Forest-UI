import createLabelFactory from "@forest/ui/modules/labels";

/** A protobuf-style enum of a radio's bands. */
export const Band = {
  BAND_UNSPECIFIED: 0,
  BAND_LOW: 1,
  BAND_HIGH: 2,
  BAND_AUTO: 3,
} as const;

/** A band. */
export type Band = (typeof Band)[keyof typeof Band];

/** The bands' labels: "Band Low", "Band High" and so on. */
export const bandLabels = createLabelFactory().getEnumLabel(Band);
