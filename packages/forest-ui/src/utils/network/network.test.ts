import { afterEach, describe, expect, it, vi } from "vitest";

import {
  isCidr,
  isIpv4,
  isIpv6,
  isLocalhost,
  isMacAddress,
  isPrivateNetwork,
} from "./network";

/** Loopback hosts. */
const loopback = [
  "localhost",
  "LOCALHOST",
  "app.localhost",
  "127.0.0.1",
  "127.10.20.30",
  "::1",
  "[::1]",
];

/** Local-network hosts that aren't loopback. */
const lan = [
  "10.0.0.1",
  "172.16.0.1",
  "172.31.255.255",
  "192.168.1.20",
  "169.254.10.1",
  "fe80::1",
  "[fd12:3456::1]",
  "fc00::1",
  "camera.local",
];

/** Internet hosts and lookalikes. */
const internet = [
  "example.com",
  "8.8.8.8",
  "172.15.0.1",
  "172.32.0.1",
  "192.169.0.1",
  "11.0.0.1",
  "128.0.0.1",
  "256.168.1.1",
  "192.168.1",
  "2001:db8::1",
  "localhost.example.com",
  "local",
];

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("isLocalhost", () => {
  it.each(loopback)("is true for %s", (host) => {
    expect(isLocalhost(host)).toBe(true);
  });

  it.each([...lan, ...internet])("is false for %s", (host) => {
    expect(isLocalhost(host)).toBe(false);
  });

  it("checks the page's hostname by default", () => {
    expect(window.location.hostname).toBe("localhost");
    expect(isLocalhost()).toBe(true);
  });

  it("is false on the server without a hostname", () => {
    vi.stubGlobal("window", undefined);
    expect(isLocalhost()).toBe(false);
  });
});

describe("isPrivateNetwork", () => {
  it.each([...loopback, ...lan])("is true for %s", (host) => {
    expect(isPrivateNetwork(host)).toBe(true);
  });

  it.each(internet)("is false for %s", (host) => {
    expect(isPrivateNetwork(host)).toBe(false);
  });

  it("checks the page's hostname by default", () => {
    expect(window.location.hostname).toBe("localhost");
    expect(isPrivateNetwork()).toBe(true);
  });

  it("is false on the server without a hostname", () => {
    vi.stubGlobal("window", undefined);
    expect(isPrivateNetwork()).toBe(false);
  });
});

/** Valid IPv4 addresses. */
const ipv4 = [
  "0.0.0.0",
  "192.168.0.1",
  "10.0.0.255",
  "255.255.255.255",
  "1.2.3.4",
];

/** Strings that aren't IPv4 addresses. */
const notIpv4 = [
  "",
  "192.168.0",
  "192.168.0.1.5",
  "256.0.0.1",
  "192.168.0.01",
  "00.0.0.0",
  " 192.168.0.1",
  "192.168.0.1 ",
  "192.168.0.1\n",
  "192. 168.0.1",
  "192.168..1",
  "192.168.0.",
  "a.b.c.d",
  "-1.0.0.0",
  "192.168.0.1/24",
  "::1",
];

describe("isIpv4", () => {
  it.each(ipv4)("is true for %s", (value) => {
    expect(isIpv4(value)).toBe(true);
  });

  it.each(notIpv4)("is false for %j", (value) => {
    expect(isIpv4(value)).toBe(false);
  });
});

describe("isCidr", () => {
  it.each([
    "0.0.0.0/0",
    "10.0.0.0/8",
    "192.168.0.0/24",
    "192.168.0.1/32",
    "172.16.0.0/12",
  ])("is true for %s", (value) => {
    expect(isCidr(value)).toBe(true);
  });

  it.each([
    "",
    "192.168.0.0",
    "192.168.0.0/",
    "192.168.0.0/33",
    "192.168.0.0/024",
    "192.168.0.0/00",
    "192.168.0.0/-1",
    "192.168.0.0/24/8",
    "192.168.0.0 /24",
    "192.168.0.0/24 ",
    "256.168.0.0/24",
    "192.168.00.0/24",
    "/24",
  ])("is false for %j", (value) => {
    expect(isCidr(value)).toBe(false);
  });
});

describe("isCidr with IPv6", () => {
  it.each([
    "::/0",
    "2001:db8::/32",
    "2001:db8::1/128",
    "fe80::/10",
    "::ffff:192.0.2.0/120",
    "2001:DB8::/99",
  ])("is true for %s", (value) => {
    expect(isCidr(value, 6)).toBe(true);
  });

  it.each([
    "",
    "2001:db8::",
    "2001:db8::/",
    "2001:db8::/129",
    "2001:db8::/032",
    "2001:db8::/00",
    "2001:db8::/32/8",
    "2001:db8::/32 ",
    "2001:db8::1::/32",
    "10.0.0.0/8",
    "/32",
  ])("is false for %j", (value) => {
    expect(isCidr(value, 6)).toBe(false);
  });

  it("checks IPv4 when the version is 4", () => {
    expect(isCidr("10.0.0.0/8", 4)).toBe(true);
    expect(isCidr("2001:db8::/32", 4)).toBe(false);
    expect(isCidr("2001:db8::/32")).toBe(false);
  });
});

/** Valid IPv6 addresses. */
const ipv6 = [
  "2001:0db8:0000:0000:0000:ff00:0042:8329",
  "2001:db8:0:0:0:ff00:42:8329",
  "2001:db8::ff00:42:8329",
  "2001:DB8::FF00:42:8329",
  "2001:Db8::1",
  "::",
  "::1",
  "1::",
  "fe80::1",
  "1:2:3:4:5:6:7::",
  "::2:3:4:5:6:7:8",
  "1::8",
  "1:2:3:4:5:6::8",
  "::ffff:192.0.2.1",
  "::192.0.2.1",
  "64:ff9b::192.0.2.33",
  "1:2:3:4:5:6:192.0.2.1",
  "1:2:3:4:5::192.0.2.1",
  "0:0:0:0:0:0:0:0",
];

/** Strings that aren't IPv6 addresses. */
const notIpv6 = [
  "",
  ":",
  ":::",
  "1:2:3:4:5:6:7",
  "1:2:3:4:5:6:7:8:9",
  "1:2:3:4:5:6:7:8::",
  "::1:2:3:4:5:6:7:8",
  "1::2::3",
  "1:::2",
  ":1:2:3:4:5:6:7",
  "1:2:3:4:5:6:7:",
  ":1::",
  "::1:",
  "12345::",
  "g::1",
  "fe80::1%eth0",
  "[::1]",
  " ::1",
  "::1 ",
  "::1/128",
  "1:2:3:4:5:6:7:192.0.2.1",
  "1:2:3:4:5:6::192.0.2.1",
  "192.0.2.1::",
  "::192.0.2.1:1",
  "::256.0.0.1",
  "::192.0.2",
  "192.168.0.1",
];

describe("isIpv6", () => {
  it.each(ipv6)("is true for %s", (value) => {
    expect(isIpv6(value)).toBe(true);
  });

  it.each(notIpv6)("is false for %j", (value) => {
    expect(isIpv6(value)).toBe(false);
  });
});

describe("isMacAddress", () => {
  it.each([
    "00:1A:2B:3C:4D:5E",
    "00:1a:2b:3c:4d:5e",
    "00-1A-2B-3C-4D-5E",
    "ff:ff:ff:ff:ff:ff",
  ])("is true for %s", (value) => {
    expect(isMacAddress(value)).toBe(true);
  });

  it.each([
    "",
    "00:1A:2B:3C:4D",
    "00:1A:2B:3C:4D:5E:6F",
    "00:1A-2B:3C:4D:5E",
    "00-1A-2B-3C-4D:5E",
    "001A2B3C4D5E",
    "001A.2B3C.4D5E",
    "0:1A:2B:3C:4D:5E",
    "00:1A:2B:3C:4D:5G",
    "00 1A 2B 3C 4D 5E",
    " 00:1A:2B:3C:4D:5E",
    "00:1A:2B:3C:4D:5E\n",
  ])("is false for %j", (value) => {
    expect(isMacAddress(value)).toBe(false);
  });

  it("accepts only the given separator", () => {
    expect(isMacAddress("00:1A:2B:3C:4D:5E", ":")).toBe(true);
    expect(isMacAddress("00-1A-2B-3C-4D-5E", ":")).toBe(false);
    expect(isMacAddress("00-1A-2B-3C-4D-5E", "-")).toBe(true);
    expect(isMacAddress("00:1A:2B:3C:4D:5E", "-")).toBe(false);
  });
});
