/**
 * The coordinate direction.
 */
export type Direction = "lat" | "lng";

/**
 * Supported coordinate display formats.
 */
export const coordinateFormat = ["decimal", "DDM", "DMS"] as const;
/**
 * A valid coordinate display format.
 */
export type CoordinateFormat = (typeof coordinateFormat)[number];

/**
 * Latitude cardinal directions.
 */
export type LatitudeCardinal = "N" | "S";

/**
 * Longitude cardinal directions.
 */
export type LongitudeCardinal = "E" | "W";

/**
 * A valid coordinate cardinal direction.
 */
export type Cardinal = LatitudeCardinal | LongitudeCardinal;

/**
 * Decimal coordinate value.
 */
export interface Decimal {
  /**
   * Absolute degree value.
   */
  degrees: number;
  /**
   * Cardinal direction.
   */
  cardinal: Cardinal;
}

/**
 * Degrees and decimal minutes coordinate value.
 */
export interface Ddm extends Decimal {
  /**
   * Decimal minutes value.
   */
  minutes: number;
}

/**
 * Degrees, minutes, and seconds coordinate value.
 */
export interface Dms extends Ddm {
  /**
   * Seconds value.
   */
  seconds: number;
}

/**
 * Maps the coordinate format name to its value type.
 */
export interface CoordinateFormatMap {
  /** Decimal degrees. */
  decimal: Decimal;
  /** Degrees and decimal minutes. */
  DDM: Ddm;
  /** Degrees, minutes, and seconds. */
  DMS: Dms;
}

/**
 * Resolves a coordinate input type from a format name.
 */
export type CoordinateFormatType<T extends CoordinateFormat = "decimal"> =
  CoordinateFormatMap[T];

/**
 * Returns true when the cardinal value implies a negative direction.
 *
 * @param cardinal - The cardinal to inspect.
 * @returns True when the cardinal is `S` or `W`, otherwise false.
 */
export const isCardinalNegative = (cardinal: Cardinal) =>
  cardinal === "S" || cardinal === "W";

/**
 * Returns the correct cardinal based on the direction and sign.
 *
 * @param direction - The coordinate direction.
 * @param isNegative - True for a negative value.
 * @returns The cardinal value for the given sign and direction.
 */
export const getCoordinateCardinal = (
  direction: Direction,
  isNegative: boolean
): Cardinal => {
  if (direction === "lat") {
    return isNegative ? "S" : "N";
  }
  return isNegative ? "W" : "E";
};

/**
 * Converts a decimal value to the coordinate format used by the UI.
 *
 * @param coordinate - The raw coordinate value.
 * @param direction - The relative direction of the coordinate.
 * @returns A decimal coordinate object with the appropriate cardinal.
 */
export const toDecimal = (
  coordinate: number,
  direction: Direction
): Decimal => {
  /** Magnitude in decimal degrees; the sign is carried by the cardinal. */
  const degrees = Math.abs(coordinate);
  /** Cardinal used for zero and positive values (north or east). */
  const posCardinal: Cardinal = direction === "lat" ? "N" : "E";
  /** Cardinal used for negative values (south or west). */
  const negCardinal: Cardinal = direction === "lat" ? "S" : "W";

  return {
    degrees,
    cardinal: coordinate >= 0 ? posCardinal : negCardinal,
  };
};

/**
 * Serializes a decimal coordinate.
 *
 * @param coordinate - The decimal coordinate to serialize.
 * @param decimalPlaces - The number of decimal places to keep.
 * @returns The serialized decimal string.
 */
export const serializeDecimal = (coordinate: Decimal, decimalPlaces = 4) =>
  `${coordinate.degrees.toFixed(decimalPlaces)} ${coordinate.cardinal}`;

/**
 * Determines if the given value is a Decimal coordinate.
 *
 * @param coordinate - The coordinate value to inspect.
 * @returns True when the coordinate is a Decimal, otherwise false.
 */
export const isDecimal = (
  coordinate: Decimal | Ddm | Dms
): coordinate is Decimal => {
  return (
    typeof coordinate === "object" &&
    "degrees" in coordinate &&
    "cardinal" in coordinate
  );
};

/**
 * Converts a decimal value to DDM format.
 *
 * @param coordinate - The decimal coordinate value.
 * @param direction - The direction of the coordinate.
 * @returns A DDM coordinate.
 */
export const toDdm = (coordinate: number, direction: Direction): Ddm => {
  /** Unsigned value in decimal degrees; the sign is carried by the cardinal. */
  const absolute = Math.abs(coordinate);
  /** Whole-degree part of the value. */
  const degrees = Math.floor(absolute);
  /** Fractional degrees converted to decimal minutes (0 to <60). */
  const minutes = (absolute - degrees) * 60;

  /** Cardinal used for zero and positive values (north or east). */
  const posCardinal: Cardinal = direction === "lat" ? "N" : "E";
  /** Cardinal used for negative values (south or west). */
  const negCardinal: Cardinal = direction === "lat" ? "S" : "W";

  return {
    degrees,
    minutes,
    cardinal: coordinate >= 0 ? posCardinal : negCardinal,
  };
};

/**
 * Serializes a DDM coordinate.
 *
 * @param coordinate - The DDM coordinate to serialize.
 * @param decimalPlaces - Number of decimal places to show for minutes.
 * @returns The serialized DDM value.
 */
export const serializeDdm = (coordinate: Ddm, decimalPlaces = 4): string => {
  /** Minutes rounded to `decimalPlaces`; may reach 60 and need carrying. */
  const roundedMinutes = Number(coordinate.minutes.toFixed(decimalPlaces));
  /** Whether rounding produced 60 minutes, which carries into the degrees. */
  const carry = roundedMinutes >= 60;
  /** Two integer digits, plus the point and `decimalPlaces` decimals if any. */
  const width = decimalPlaces > 0 ? 3 + decimalPlaces : 2;
  /** Minutes fixed to `decimalPlaces` and zero-padded to two integer digits. */
  const minutes = (carry ? 0 : roundedMinutes)
    .toFixed(decimalPlaces)
    .padStart(width, "0");
  /** Degrees, incremented when the minutes carried. */
  const degrees = coordinate.degrees + (carry ? 1 : 0);

  return `${degrees}°${minutes}'${coordinate.cardinal}`;
};

/**
 * Determines if the given value is a DDM coordinate.
 *
 * @param coordinate - The coordinate value to inspect.
 * @returns True when the coordinate is a DDM, otherwise false.
 */
export const isDdm = (coordinate: Decimal | Ddm | Dms): coordinate is Ddm => {
  return (
    typeof coordinate === "object" &&
    "degrees" in coordinate &&
    "minutes" in coordinate &&
    "cardinal" in coordinate
  );
};

/**
 * Converts a decimal value to DMS format.
 *
 * @param coordinate - The decimal coordinate value.
 * @param direction - The direction of the coordinate.
 * @returns A DMS coordinate.
 */
export const toDms = (coordinate: number, direction: Direction): Dms => {
  /** Unsigned value in decimal degrees; the sign is carried by the cardinal. */
  const absolute = Math.abs(coordinate);
  /** Whole-degree part of the value. */
  const degrees = Math.floor(absolute);
  /** Fractional degrees as decimal minutes, kept to derive the seconds. */
  const minutesNotTruncated = (absolute - degrees) * 60;
  /** Whole-minute part of the value. */
  const minutes = Math.floor(minutesNotTruncated);
  /** Leftover fraction of a minute as seconds, fraction kept. */
  const seconds = (minutesNotTruncated - minutes) * 60;

  /** Cardinal used for zero and positive values (north or east). */
  const posCardinal: Cardinal = direction === "lat" ? "N" : "E";
  /** Cardinal used for negative values (south or west). */
  const negCardinal: Cardinal = direction === "lat" ? "S" : "W";

  return {
    degrees,
    minutes,
    seconds,
    cardinal: coordinate >= 0 ? posCardinal : negCardinal,
  };
};

/**
 * Serializes a DMS coordinate.
 *
 * @param coordinate - The DMS coordinate to serialize.
 * @returns The serialized DMS value.
 */
export const serializeDms = (coordinate: Dms): string => {
  /** Seconds rounded to an integer; 60 carries into the minutes. */
  let seconds = Math.round(coordinate.seconds);
  /** Whole minutes; 60 carries into the degrees. */
  let minutes = coordinate.minutes;
  /** Whole degrees after any carry. */
  let degrees = coordinate.degrees;
  if (seconds >= 60) {
    seconds -= 60;
    minutes += 1;
  }
  if (minutes >= 60) {
    minutes -= 60;
    degrees += 1;
  }
  return `${degrees}°${String(minutes).padStart(2, "0")}'${String(seconds).padStart(2, "0")}"${coordinate.cardinal}`;
};

/**
 * Determines if the given value is a DMS coordinate.
 *
 * @param coordinate - The coordinate value to inspect.
 * @returns True when the coordinate is a DMS, otherwise false.
 */
export const isDms = (coordinate: Decimal | Ddm | Dms): coordinate is Dms => {
  return (
    typeof coordinate === "object" &&
    "degrees" in coordinate &&
    "minutes" in coordinate &&
    "cardinal" in coordinate &&
    "seconds" in coordinate
  );
};

/**
 * Converts a coordinate object to a numeric value.
 *
 * @param coordinate - The coordinate object to convert.
 * @returns The numeric value, or NaN if the object cannot be converted.
 */
export const toNumber = (coordinate: Decimal | Ddm | Dms): number => {
  /** Unsigned value in decimal degrees, before the cardinal sign is applied. */
  let value = NaN;

  if (isDms(coordinate)) {
    value =
      coordinate.degrees + coordinate.minutes / 60 + coordinate.seconds / 3600;
  } else if (isDdm(coordinate)) {
    value = coordinate.degrees + coordinate.minutes / 60;
  } else {
    value = coordinate.degrees;
  }

  return isCardinalNegative(coordinate.cardinal) ? value * -1 : value;
};

/**
 * Converts a numeric coordinate value to the desired format.
 *
 * @param coordinate - The raw numeric coordinate.
 * @param direction - The coordinate direction.
 * @param format - The target coordinate format.
 * @returns The converted coordinate object.
 */
export const format = (
  coordinate: number,
  direction: Direction,
  format: CoordinateFormat
): Ddm | Dms | Decimal => {
  switch (format) {
    case "decimal":
      return toDecimal(coordinate, direction);
    case "DDM":
      return toDdm(coordinate, direction);
    case "DMS":
      return toDms(coordinate, direction);
    default:
      return toDecimal(coordinate, direction);
  }
};

/**
 * Serializes a coordinate object to a readable string.
 *
 * @param coordinate - The coordinate object to serialize.
 * @param decimalPlaces - Number of decimal places to use for decimal format.
 * @returns The serialized coordinate string.
 */
export const serialize = (
  coordinate: Decimal | Dms | Ddm,
  decimalPlaces = 4
): string => {
  /** Output string for whichever format the coordinate matches. */
  let serializedValue = "";

  if (isDms(coordinate)) {
    serializedValue = serializeDms(coordinate);
  } else if (isDdm(coordinate)) {
    serializedValue = serializeDdm(coordinate, decimalPlaces);
  } else {
    serializedValue = serializeDecimal(coordinate, decimalPlaces);
  }

  return serializedValue;
};

/**
 * Returns the display string used by the decimal field while the user edits.
 *
 * @param value - The decimal value.
 * @returns The signed numeric display text for the field.
 */
export const toDecimalDisplayString = (value: Decimal): string => {
  /** Sign prefix for south/west cardinals so the field shows a signed number. */
  const minus = isCardinalNegative(value.cardinal) ? "-" : "";
  return `${minus}${String(value.degrees)}`;
};

/**
 * Returns the display string used by the degree input while the user edits.
 *
 * @param value - The DMS value.
 * @returns The signed degrees display text.
 */
export const toDmsDegreesDisplayString = (value: Dms): string => {
  /** Sign prefix for south/west cardinals so the field shows a signed number. */
  const minus = isCardinalNegative(value.cardinal) ? "-" : "";
  return `${minus}${String(Math.floor(value.degrees))}`;
};

/**
 * Returns the display string used by the DDM degree input while the user edits.
 *
 * @param value - The DDM value.
 * @returns The signed degrees display text.
 */
export const toDdmDegreesDisplayString = (value: Ddm): string => {
  /** Sign prefix for south/west cardinals so the field shows a signed number. */
  const minus = isCardinalNegative(value.cardinal) ? "-" : "";
  return `${minus}${String(Math.floor(value.degrees))}`;
};

/**
 * Checks whether a numeric text value is a valid unsigned integer.
 *
 * @param value - The raw text value.
 * @returns True when the text contains only digits.
 */
export const isUnsignedIntegerText = (value: string): boolean =>
  /^\d*$/.test(value);

/**
 * Checks whether a numeric text value is a valid signed integer.
 *
 * @param value - The raw text value.
 * @returns True when the text contains only a leading optional minus and digits.
 */
export const isSignedIntegerText = (value: string): boolean =>
  /^-?\d*$/.test(value);

/**
 * Checks whether a numeric text value is a valid unsigned decimal.
 *
 * @param value - The raw text value.
 * @returns True when the text contains only digits and optional dot decimal characters.
 */
export const isUnsignedDecimalText = (value: string): boolean =>
  /^\d*\.?\d*$/.test(value);

/**
 * Computes the geographic centre (centroid) of a set of points. Averages them
 * as 3D unit vectors, so points either side of the antimeridian (e.g. +179°
 * and -179°) are centred correctly.
 *
 * @param latitudes - Latitudes in degrees (-90 to 90).
 * @param longitudes - Longitudes in degrees (-180 to 180), in the same order.
 * @returns The centre in degrees, or `null` if the arrays are empty or differ
 * in length.
 */
export function geographicCenter(
  latitudes: number[],
  longitudes: number[]
): { latitude: number; longitude: number } | null {
  if (latitudes.length !== longitudes.length || latitudes.length === 0)
    return null;

  /** Sum of the points as unit vectors. */
  const sum = latitudes.reduce(
    (acc, latDeg, i) => {
      /** Latitude in radians. */
      const lat = (latDeg * Math.PI) / 180;
      /** Longitude in radians. */
      const lng = (longitudes[i] * Math.PI) / 180;
      return {
        x: acc.x + Math.cos(lat) * Math.cos(lng),
        y: acc.y + Math.cos(lat) * Math.sin(lng),
        z: acc.z + Math.sin(lat),
      };
    },
    { x: 0, y: 0, z: 0 }
  );

  return {
    latitude: (Math.atan2(sum.z, Math.hypot(sum.x, sum.y)) * 180) / Math.PI,
    longitude: (Math.atan2(sum.y, sum.x) * 180) / Math.PI,
  };
}
