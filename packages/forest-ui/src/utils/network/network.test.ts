import { afterEach, describe, expect, it, vi } from "vitest";

import { isLocalhost, isPrivateNetwork } from "./network";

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
