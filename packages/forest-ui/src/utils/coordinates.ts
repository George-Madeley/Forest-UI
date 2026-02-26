/**
 * The coordinate direction
 */
export type Direction = "lat" | "lng";

/**
 * Coordinate format
 */
export const coordinateFormat = ["decimal", "DDM", "DMS"] as const;
export type CoordinateFormat = (typeof coordinateFormat)[number];

/**
 * Latitude cardinals
 */
export type LatitudeCardinal = "N" | "S";

/**
 * Longitude cardinals
 */
export type LongitudeCardinal = "E" | "W";

/**
 * Coordinate cardinal value
 */
export type Cardinal = LatitudeCardinal | LongitudeCardinal;

/**
 * Coordinate format in Decimals
 */
export interface Decimal {
  /**
   * Coordinates degrees
   */
  degrees: number;
  /**
   * Cardinal direction
   */
  cardinal: Cardinal;
}

/**
 * Coordinate format in Degrees and Decimal Minutes
 */
export interface DDM extends Decimal {
  /**
   * Coordinates minutes
   */
  minutes: number;
}

/**
 * Coordinate format in Degrees, Minutes, and Seconds
 */
export interface DMS extends DDM {
  /**
   * Coordinates seconds
   */
  seconds: number;
}

/**
 * Mapping from format name -> corresponding TypeScript type.
 * Add new formats here to automatically update CoordinateFormatType.
 */
export interface CoordinateFormatMap {
  decimal: Decimal;
  DDM: DDM;
  DMS: DMS;
}

/**
 * Given a format string, resolve the corresponding coordinate type.
 */
export type CoordinateFormatType<T extends CoordinateFormat = "decimal"> =
  CoordinateFormatMap[T];

/**
 * Check if a given cardinal corresponds to a negative direction
 *
 * @param cardinal - THe cardinal to check
 * @returns True if the cardinal corresponds to a negative direction, false
 * otherwise
 */
export const isCardinalNegative = (cardinal: Cardinal) =>
  cardinal === "S" || cardinal === "W";

/* ========================================================================== */
/*                                   DECIMAL                                  */
/* ========================================================================== */

/**
 * Converts number to decimal coordinate format
 *
 * @param coordinate - the value to convert
 * @param direction - Whether the coordinate is latitude or longitude
 * @returns The decimal format of the coordinate
 */
export const toDecimal = (
  coordinate: number,
  direction: Direction
): Decimal => {
  const degrees = Math.abs(coordinate);
  const posCardinal: Cardinal = direction === "lat" ? "N" : "E";
  const negCardinal: Cardinal = direction === "lat" ? "S" : "W";
  return {
    degrees,
    cardinal: coordinate >= 0 ? posCardinal : negCardinal,
  };
};

/**
 * Serialize the decimal format
 *
 * @param coordinate - The decimal coordinate to serialize
 * @param decimalPlaces - The number of decimal places
 * @returns The serialized coordinate
 */
export const serializeDecimal = (coordinate: Decimal, decimalPlaces = 4) =>
  `${coordinate.degrees.toFixed(decimalPlaces)} ${coordinate.cardinal}`;

/**
 * Check of the given coordinate is of type Decimal
 *
 * @param coordinate - The coordinate to check the type of
 * @returns True if Decimal, false otherwise
 */
export const isDecimal = (
  coordinate: Decimal | DDM | DMS
): coordinate is Decimal => {
  return (
    typeof coordinate === "object" &&
    "degrees" in coordinate &&
    "cardinal" in coordinate
  );
};

/* ========================================================================== */
/*                                     DDM                                    */
/* ========================================================================== */

/**
 * Converts a number to Degrees and Decimal Minutes
 *
 * @param coordinate - The converted DMS coordinate
 * @param direction - Whether the coordinate is latitude or longitude
 * @returns
 */
export const toDDM = (coordinate: number, direction: Direction): DDM => {
  const absolute = Math.abs(coordinate);
  const degrees = Math.floor(absolute);
  const minutes = (absolute - degrees) * 60;

  const posCardinal: Cardinal = direction === "lat" ? "N" : "E";
  const negCardinal: Cardinal = direction === "lat" ? "S" : "W";

  return {
    degrees,
    minutes,
    cardinal: coordinate >= 0 ? posCardinal : negCardinal,
  };
};

/**
 * Serialize the given DDM value.
 *
 * Minutes fixed to two decimal places
 *
 * @param coordinate - The DDM coordinate to serialize
 * @returns The serialize DDM value
 */
export const serializeDDM = (coordinate: DDM, decimalPlaces = 4): string => {
  const minutes = coordinate.minutes
    .toFixed(decimalPlaces)
    .toString()
    .padStart(5, "0");
  return `${coordinate.degrees}°${minutes}'${coordinate.cardinal}`;
};

/**
 * Checks if the given coordinate is of type DDM
 *
 * @param coordinate - The coordinate to check the type of
 * @returns True if DDM, false otherwise
 */
export const isDDM = (coordinate: Decimal | DDM | DMS): coordinate is DDM => {
  return (
    typeof coordinate === "object" &&
    "degrees" in coordinate &&
    "minutes" in coordinate &&
    "cardinal" in coordinate
  );
};

/* ========================================================================== */
/*                                     DMS                                    */
/* ========================================================================== */

/**
 * Converts a decimal coordinate value to Degrees, Minutes, and Seconds
 *
 * @param coordinate - The converted DMS coordinate
 * @param direction - Whether the coordinate is latitude or longitude
 * @returns
 */
export const toDMS = (coordinate: number, direction: Direction): DMS => {
  const absolute = Math.abs(coordinate);
  const degrees = Math.floor(absolute);
  const minutesNotTruncated = (absolute - degrees) * 60;
  const minutes = Math.floor(minutesNotTruncated);
  const seconds = Math.floor((minutesNotTruncated - minutes) * 60);

  const posCardinal: Cardinal = direction === "lat" ? "N" : "E";
  const negCardinal: Cardinal = direction === "lat" ? "S" : "W";

  return {
    degrees,
    minutes,
    seconds,
    cardinal: coordinate >= 0 ? posCardinal : negCardinal,
  };
};

/**
 * Serialize the given DMS value
 *
 * @param coordinate - The DMS coordinate to serialize
 * @returns The serialize DMS value
 */
export const serializeDMS = (coordinate: DMS): string => {
  const minutes = coordinate.minutes.toString().padStart(2, "0");
  const seconds = coordinate.seconds.toFixed().padStart(2, "0");
  return `${coordinate.degrees}°${minutes}'${seconds}"${coordinate.cardinal}`;
};

/**
 * Checks if the given coordinate is of type DMS
 *
 * @param coordinate - The coordinate to check the type of
 * @returns True if DMS, false otherwise
 */
export const isDMS = (coordinate: Decimal | DDM | DMS): coordinate is DMS => {
  return (
    typeof coordinate === "object" &&
    "degrees" in coordinate &&
    "minutes" in coordinate &&
    "cardinal" in coordinate &&
    "seconds" in coordinate
  );
};

/* ========================================================================== */
/*                                  ABSTRACT                                  */
/* ========================================================================== */

/**
 * Converts Decimal, DDM, or DMS to number
 *
 * @param coordinate - The coordinate to convert to a number
 * @returns The number of NaN if error
 */
export const toNumber = (coordinate: Decimal | DDM | DMS): number => {
  let value = NaN;
  if (isDMS(coordinate)) {
    value =
      coordinate.degrees + coordinate.minutes / 60 + coordinate.seconds / 3600;
  } else if (isDDM(coordinate)) {
    value = coordinate.degrees + coordinate.minutes / 60;
  } else {
    value = coordinate.degrees;
  }
  return isCardinalNegative(coordinate.cardinal) ? value * -1 : value;
};

/**
 * Converts the coordinate to the specified format
 *
 * @param coordinate - The coordinate to convert
 * @param direction - Whether the coordinate is latitude or longitude
 * @param format - The coordinate format
 */
export const format = (
  coordinate: number,
  direction: Direction,
  format: CoordinateFormat
): DDM | DMS | Decimal => {
  switch (format) {
    case "decimal":
      return toDecimal(coordinate, direction);
      break;
    case "DDM":
      return toDDM(coordinate, direction);
      break;
    case "DMS":
      return toDMS(coordinate, direction);
      break;
  }
};

/**
 * Serialized the given coordinate
 *
 * @param coordinate - The coordinate to serialize
 * @param decimalPlaces - Number of decimal places for decimal format
 * @returns The serialized coordinate
 */
export const serialize = (
  coordinate: Decimal | DMS | DDM,
  decimalPlaces = 4
): string => {
  let serializedValue = "";
  if (isDMS(coordinate)) {
    serializedValue = serializeDMS(coordinate);
  } else if (isDDM(coordinate)) {
    serializedValue = serializeDDM(coordinate, decimalPlaces);
  } else {
    serializedValue = serializeDecimal(coordinate, decimalPlaces);
  }
  return serializedValue;
};
