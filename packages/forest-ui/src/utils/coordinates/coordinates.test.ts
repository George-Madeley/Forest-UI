import { describe, expect, it } from "vitest";

import {
  Ddm,
  Decimal,
  Dms,
  format,
  geographicCenter,
  getCoordinateCardinal,
  isCardinalNegative,
  isDdm,
  isDecimal,
  isDms,
  isSignedIntegerText,
  isUnsignedDecimalText,
  isUnsignedIntegerText,
  serialize,
  serializeDdm,
  serializeDecimal,
  serializeDms,
  toDdm,
  toDdmDegreesDisplayString,
  toDecimal,
  toDecimalDisplayString,
  toDms,
  toDmsDegreesDisplayString,
  toNumber,
} from "./coordinates";

/** A decimal coordinate in the southern hemisphere. */
const decimal: Decimal = { degrees: 12.5, cardinal: "S" };
/** A DDM coordinate in the western hemisphere. */
const ddm: Ddm = { degrees: 12, minutes: 30, cardinal: "W" };
/** A DMS coordinate in the northern hemisphere. */
const dms: Dms = { degrees: 12, minutes: 30, seconds: 15, cardinal: "N" };

describe("cardinals", () => {
  it.each([
    ["N", false],
    ["E", false],
    ["S", true],
    ["W", true],
  ] as const)("isCardinalNegative(%s) is %s", (cardinal, expected) => {
    expect(isCardinalNegative(cardinal)).toBe(expected);
  });

  it.each([
    ["lat", false, "N"],
    ["lat", true, "S"],
    ["lng", false, "E"],
    ["lng", true, "W"],
  ] as const)(
    "getCoordinateCardinal(%s, %s) is %s",
    (direction, negative, cardinal) => {
      expect(getCoordinateCardinal(direction, negative)).toBe(cardinal);
    }
  );
});

describe("toDecimal", () => {
  it("keeps the magnitude and moves the sign into the cardinal", () => {
    expect(toDecimal(-12.5, "lat")).toEqual({ degrees: 12.5, cardinal: "S" });
    expect(toDecimal(12.5, "lng")).toEqual({ degrees: 12.5, cardinal: "E" });
  });

  it("treats zero as north or east", () => {
    expect(toDecimal(0, "lat").cardinal).toBe("N");
    expect(toDecimal(0, "lng").cardinal).toBe("E");
  });
});

describe("toDdm", () => {
  it("splits whole degrees and decimal minutes", () => {
    expect(toDdm(-12.5, "lng")).toEqual({
      degrees: 12,
      minutes: 30,
      cardinal: "W",
    });
  });
});

describe("toDms", () => {
  it("splits whole degrees, whole minutes and seconds", () => {
    /** 12° 30' 15" north. */
    const result = toDms(12.504166666666666, "lat");

    expect(result.degrees).toBe(12);
    expect(result.minutes).toBe(30);
    expect(result.seconds).toBeCloseTo(15);
    expect(result.cardinal).toBe("N");
  });
});

describe("serializeDecimal", () => {
  it("fixes the degrees to four decimal places by default", () => {
    expect(serializeDecimal(decimal)).toBe("12.5000 S");
  });

  it("uses the given number of decimal places", () => {
    expect(serializeDecimal(decimal, 1)).toBe("12.5 S");
  });
});

describe("serializeDdm", () => {
  it("pads the minutes to two integer digits", () => {
    expect(serializeDdm({ degrees: 1, minutes: 5.25, cardinal: "N" })).toBe(
      "1°05.2500'N"
    );
  });

  it("carries minutes that round up to 60 into the degrees", () => {
    expect(
      serializeDdm({ degrees: 1, minutes: 59.99999, cardinal: "N" }, 2)
    ).toBe("2°00.00'N");
  });

  it("omits the decimal point with zero decimal places", () => {
    expect(serializeDdm({ degrees: 1, minutes: 5.4, cardinal: "N" }, 0)).toBe(
      "1°05'N"
    );
  });
});

describe("serializeDms", () => {
  it("pads minutes and seconds and rounds the seconds", () => {
    expect(
      serializeDms({ degrees: 1, minutes: 2, seconds: 3.4, cardinal: "E" })
    ).toBe(`1°02'03"E`);
  });

  it("carries seconds into minutes and minutes into degrees", () => {
    expect(
      serializeDms({ degrees: 1, minutes: 59, seconds: 59.6, cardinal: "E" })
    ).toBe(`2°00'00"E`);
  });

  it("absorbs floating-point error from toDms", () => {
    expect(serializeDms(toDms(0.3, "lat"))).toBe(`0°18'00"N`);
  });
});

describe("type guards", () => {
  it("recognise each format", () => {
    expect(isDms(dms)).toBe(true);
    expect(isDdm(ddm)).toBe(true);
    expect(isDecimal(decimal)).toBe(true);
  });

  it("reject formats missing a field", () => {
    expect(isDms(ddm)).toBe(false);
    expect(isDdm(decimal)).toBe(false);
  });

  it("accept richer formats, since DMS extends DDM extends Decimal", () => {
    expect(isDdm(dms)).toBe(true);
    expect(isDecimal(dms)).toBe(true);
  });
});

describe("toNumber", () => {
  it("converts each format to a signed value", () => {
    expect(toNumber(decimal)).toBe(-12.5);
    expect(toNumber(ddm)).toBe(-12.5);
    expect(toNumber(dms)).toBeCloseTo(12.504166666666666);
  });

  it.each([-45.123456, 0, 179.999])(
    "round-trips %f through every format",
    (value) => {
      expect(toNumber(toDecimal(value, "lng"))).toBeCloseTo(value, 10);
      expect(toNumber(toDdm(value, "lng"))).toBeCloseTo(value, 10);
      expect(toNumber(toDms(value, "lng"))).toBeCloseTo(value, 10);
    }
  );
});

describe("format and serialize", () => {
  it("format converts to the requested format", () => {
    expect(format(-12.5, "lat", "decimal")).toEqual(toDecimal(-12.5, "lat"));
    expect(format(-12.5, "lat", "DDM")).toEqual(toDdm(-12.5, "lat"));
    expect(format(-12.5, "lat", "DMS")).toEqual(toDms(-12.5, "lat"));
  });

  it("serialize picks the serializer from the coordinate's shape", () => {
    expect(serialize(decimal)).toBe(serializeDecimal(decimal));
    expect(serialize(ddm)).toBe(serializeDdm(ddm));
    expect(serialize(dms)).toBe(serializeDms(dms));
  });
});

describe("display strings", () => {
  it("prefix a minus for south and west", () => {
    expect(toDecimalDisplayString(decimal)).toBe("-12.5");
    expect(toDdmDegreesDisplayString(ddm)).toBe("-12");
    expect(toDmsDegreesDisplayString(dms)).toBe("12");
  });

  it("drop the fraction of the degrees for DDM and DMS", () => {
    expect(toDdmDegreesDisplayString({ ...ddm, degrees: 12.9 })).toBe("-12");
    expect(toDmsDegreesDisplayString({ ...dms, degrees: 12.9 })).toBe("12");
  });
});

describe("text validators", () => {
  it.each([
    ["", true, true, true],
    ["123", true, true, true],
    ["-12", false, true, false],
    ["-", false, true, false],
    ["1.5", false, false, true],
    [".5", false, false, true],
    ["1.2.3", false, false, false],
    ["1a", false, false, false],
  ])(
    "%j: unsigned int %s, signed int %s, unsigned decimal %s",
    (text, unsignedInt, signedInt, unsignedDecimal) => {
      expect(isUnsignedIntegerText(text)).toBe(unsignedInt);
      expect(isSignedIntegerText(text)).toBe(signedInt);
      expect(isUnsignedDecimalText(text)).toBe(unsignedDecimal);
    }
  );
});

describe("geographicCenter", () => {
  it("returns null for empty or mismatched input", () => {
    expect(geographicCenter([], [])).toBeNull();
    expect(geographicCenter([1, 2], [1])).toBeNull();
  });

  it("returns a single point unchanged", () => {
    /** Centre of one point. */
    const center = geographicCenter([51.5], [-0.1]);

    expect(center?.latitude).toBeCloseTo(51.5);
    expect(center?.longitude).toBeCloseTo(-0.1);
  });

  it("centres points either side of the antimeridian on it", () => {
    /** Centre of two points 2° apart across the antimeridian. */
    const center = geographicCenter([0, 0], [179, -179]);

    expect(center?.latitude).toBeCloseTo(0);
    expect(Math.abs(center?.longitude ?? 0)).toBeCloseTo(180);
  });
});
