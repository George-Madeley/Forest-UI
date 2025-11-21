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
 * Coordinate cardinal value
 */
export type Cardinal = "N" | "E" | "S" | "W";

/**
 * The available units of measurement for DMS
 */
export type DmsUnits = "°" | "'" | '"';

/**
 * The available units of measurement for DDM
 */
export type DdmUnits = ExplicitExclude<DmsUnits, '"'>;

/**
 * Latitude format in Degrees and Decimal Minutes
 */
export interface DDM {
  /**
   * Coordinates degrees
   */
  degrees: number;
  /**
   * Coordinates minutes
   */
  minutes: number;
  /**
   * Cardinal direction
   */
  cardinal: Cardinal;
}

/**
 * Latitude format in Degrees, Minutes, and Seconds
 */
export interface DMS extends DDM {
  /**
   * Coordinates seconds
   */
  seconds: number;
}

/* ========================================================================== */
/*                                     DDM                                    */
/* ========================================================================== */

/**
 * Converts a decimal coordinate value to Degrees and Decimal Minutes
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
export const serializeDDM = (coordinate: DDM): string => {
  const minutes = coordinate.minutes.toFixed(2).toString().padStart(5, "0");
  return `${coordinate.degrees}°${minutes}'${coordinate.cardinal}`;
};

/**
 * Checks if the given coordinate is of type DDM
 *
 * @param coordinate - The coordinate to check the type of
 * @returns True if DDM, false otherwise
 */
const isDDM = (coordinate: DDM | DMS | number): coordinate is DDM => {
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
  const seconds = Math.round((minutesNotTruncated - minutes) * 60);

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
const isDMS = (coordinate: DDM | DMS | number): coordinate is DMS => {
  return (
    typeof coordinate === "object" &&
    "degrees" in coordinate &&
    "minutes" in coordinate &&
    "cardinal" in coordinate &&
    "seconds" in coordinate
  );
};

/* ========================================================================== */
/*                                   DECIMAL                                  */
/* ========================================================================== */

/**
 * Converts DDM or DMS to decimal coordinate
 *
 * @param coordinate - The coordinate to convert to decimal
 * @returns The decimal coordinate or NN if error
 */
export const toDecimal = (coordinate: DDM | DMS): number => {
  let decimalCoordinate = NaN;
  if (isDMS(coordinate)) {
    const value =
      coordinate.degrees + coordinate.minutes / 60 + coordinate.seconds / 3600;
    decimalCoordinate =
      coordinate.cardinal === "S" || coordinate.cardinal === "W"
        ? -value
        : value;
  } else {
    const value = coordinate.degrees + coordinate.minutes / 60;
    decimalCoordinate =
      coordinate.cardinal === "S" || coordinate.cardinal === "W"
        ? -value
        : value;
  }
  return decimalCoordinate;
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
): DDM | DMS | number => {
  switch (format) {
    case "decimal":
      return coordinate;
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
  coordinate: DMS | DDM | number,
  decimalPlaces = 4
): string => {
  let serializedValue = "";
  if (isDMS(coordinate)) {
    serializedValue = serializeDMS(coordinate);
  } else if (isDDM(coordinate)) {
    serializedValue = serializeDDM(coordinate);
  } else {
    serializedValue = `${coordinate.toFixed(decimalPlaces)}°`;
  }
  return serializedValue;
};
