import { describe, expect, it } from "vitest";

import {
  clamp,
  formatBitrate,
  formatBytes,
  toFixedDown,
  withUnits,
} from "./numbers";

describe("toFixedDown", () => {
  it("truncates instead of rounding", () => {
    expect(toFixedDown(1.239, 2)).toBe(1.23);
  });

  it("truncates negative numbers towards zero", () => {
    expect(toFixedDown(-1.239, 2)).toBe(-1.23);
  });

  it("absorbs floating-point error", () => {
    expect(toFixedDown(0.29, 2)).toBe(0.29);
  });

  it("drops the fraction with zero digits", () => {
    expect(toFixedDown(9.99, 0)).toBe(9);
  });
});

describe("clamp", () => {
  it.each([
    [-5, 0],
    [5, 5],
    [15, 10],
    [0, 0],
    [10, 10],
  ])("clamps %d to %d in [0, 10]", (value, expected) => {
    expect(clamp(value, 0, 10)).toBe(expected);
  });
});

describe("withUnits", () => {
  it("joins the value and unit with a space", () => {
    expect(withUnits({ val: 12.5, unit: "km" })).toBe("12.5 km");
  });

  it("fixes the decimal places when given", () => {
    expect(withUnits({ val: 12.5, unit: "km", fixed: 2 })).toBe("12.50 km");
  });
});

describe("formatBytes", () => {
  it.each([
    [0, "0 B"],
    [999, "999 B"],
    [1000, "1 kB"],
    [1500000, "1.5 MB"],
    [2e9, "2 GB"],
    [3e12, "3 TB"],
    [4e15, "4 PB"],
    [5e18, "5000 PB"],
  ])("formats %d as %s", (bytes, expected) => {
    expect(formatBytes(bytes)).toBe(expected);
  });

  it("uses powers of 1024 and IEC units when binary", () => {
    expect(formatBytes(1023, { binary: true })).toBe("1023 B");
    expect(formatBytes(1024, { binary: true })).toBe("1 KiB");
    expect(formatBytes(1572864, { binary: true })).toBe("1.5 MiB");
  });

  it("rounds to the given decimal places and drops trailing zeros", () => {
    expect(formatBytes(1234567, { decimals: 2 })).toBe("1.23 MB");
    expect(formatBytes(1234567, { decimals: 0 })).toBe("1 MB");
    expect(formatBytes(1200000, { decimals: 3 })).toBe("1.2 MB");
  });

  it("keeps the sign of negative sizes", () => {
    expect(formatBytes(-1500)).toBe("-1.5 kB");
  });
});

describe("formatBitrate", () => {
  it.each([
    [0, "0 bps"],
    [999, "999 bps"],
    [64000, "64 kbps"],
    [2500000, "2.5 Mbps"],
    [1e9, "1 Gbps"],
  ])("formats %d as %s", (bitrate, expected) => {
    expect(formatBitrate(bitrate)).toBe(expected);
  });

  it("rounds to the given decimal places", () => {
    expect(formatBitrate(2345678, { decimals: 2 })).toBe("2.35 Mbps");
  });
});
