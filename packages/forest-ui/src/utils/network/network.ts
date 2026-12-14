/**
 * Gets the hostname to check: the given one without IPv6 brackets, in lower case, or else the page's.
 *
 * @param hostname - The hostname, if given.
 * @returns The normalised hostname, or `undefined` on the server when none is given.
 */
function resolveHostname(hostname: string | undefined): string | undefined {
  /** The hostname to normalise. */
  const raw =
    hostname ??
    (typeof window === "undefined" ? undefined : window.location.hostname);
  return raw?.toLowerCase().replace(/^\[(.*)\]$/, "$1");
}

/**
 * Parses a dotted-decimal IPv4 address.
 *
 * @param hostname - The hostname to parse.
 * @returns The four octets, or `undefined` if it isn't an IPv4 address.
 */
function parseIpv4(hostname: string): number[] | undefined {
  /** The octets as text. */
  const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(hostname);
  /** The octets as numbers. */
  const octets = match?.slice(1).map(Number);
  return octets?.every((octet) => octet <= 255) ? octets : undefined;
}

/**
 * Checks whether a hostname is this machine: `localhost` or a name under it, an address in `127.0.0.0/8`, or `::1`.
 *
 * @param hostname - The hostname to check, as in `URL.hostname`. Defaults to the page's.
 * @returns `true` for a loopback host; `false` otherwise, and on the server when no hostname is given.
 */
export function isLocalhost(hostname?: string): boolean {
  /** The hostname to check. */
  const host = resolveHostname(hostname);
  if (host === undefined) return false;
  return (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host === "::1" ||
    parseIpv4(host)?.[0] === 127
  );
}

/**
 * Checks whether a hostname is on the local network rather than the internet: a loopback host (see
 * {@link isLocalhost}), a private IPv4 address (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), a link-local
 * address (`169.254.0.0/16`, `fe80::/10`), a unique local IPv6 address (`fc00::/7`), or an mDNS name ending in
 * `.local`. Use it, e.g., to tell a device's web interface opened on the LAN from one reached through a remote proxy.
 *
 * @param hostname - The hostname to check, as in `URL.hostname`. Defaults to the page's.
 * @returns `true` for a local-network host; `false` otherwise, and on the server when no hostname is given.
 */
export function isPrivateNetwork(hostname?: string): boolean {
  /** The hostname to check. */
  const host = resolveHostname(hostname);
  if (host === undefined) return false;
  if (isLocalhost(host) || host.endsWith(".local")) return true;
  /** The IPv4 octets, if the host is an IPv4 address. */
  const ipv4 = parseIpv4(host);
  if (ipv4) {
    /** The first two octets. */
    const [a, b] = ipv4;
    return (
      a === 10 ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 169 && b === 254)
    );
  }
  return host.includes(":") && /^(f[cd]|fe[89ab])[0-9a-f]{0,2}:/.test(host);
}

/** One IPv4 octet, 0-255, without leading zeros. */
const octetPattern = "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)";

/** A whole dotted-decimal IPv4 address. */
const ipv4Pattern = new RegExp(`^${octetPattern}(?:\\.${octetPattern}){3}$`);

/**
 * Checks whether a string is an IPv4 address in dotted-decimal form: four
 * numbers from 0 to 255, separated by dots, without leading zeros (other than
 * a lone `0`) or whitespace.
 *
 * @param value - The string to check.
 * @returns `true` for an IPv4 address such as `192.168.0.1`.
 *
 * @example
 * ```ts
 * isIpv4("192.168.0.1"); // true
 * isIpv4("192.168.0.01"); // false
 * isIpv4("256.0.0.1"); // false
 * ```
 */
export function isIpv4(value: string): boolean {
  return ipv4Pattern.test(value);
}

/** One IPv6 group: 1-4 hex digits. */
const ipv6GroupPattern = /^[0-9a-f]{1,4}$/i;

/**
 * Counts the 16-bit groups in one side of an IPv6 address, split at `::`.
 *
 * @param part - The groups, separated by single colons; may be empty.
 * @param allowIpv4Tail - Whether the last group may be an IPv4 address, worth two groups.
 * @returns The number of groups, or `undefined` if one isn't valid.
 */
function countIpv6Groups(
  part: string,
  allowIpv4Tail: boolean
): number | undefined {
  if (part === "") return 0;
  /** The groups of this side. */
  const groups = part.split(":");
  /** The last group, which may be an IPv4 address. */
  const last = groups[groups.length - 1];
  if (allowIpv4Tail && isIpv4(last)) {
    return groups.slice(0, -1).every((group) => ipv6GroupPattern.test(group))
      ? groups.length + 1
      : undefined;
  }
  return groups.every((group) => ipv6GroupPattern.test(group))
    ? groups.length
    : undefined;
}

/**
 * Checks whether a string is an IPv6 address in one of the text forms of RFC 4291: eight groups of 1 to 4 hex digits
 * in either case, separated by colons; `::` once in place of one or more groups of zeros; and an optional IPv4
 * address for the last 32 bits, as in `::ffff:192.0.2.1`. Zone IDs (`fe80::1%eth0`), brackets, prefixes and
 * whitespace make it invalid.
 *
 * @param value - The string to check.
 * @returns `true` for an IPv6 address such as `2001:db8::1`.
 *
 * @example
 * ```ts
 * isIpv6("2001:db8::1"); // true
 * isIpv6("::ffff:192.0.2.1"); // true
 * isIpv6("2001:db8::1::2"); // false: `::` twice
 * ```
 */
export function isIpv6(value: string): boolean {
  /** The groups before and after `::`, if any. */
  const halves = value.split("::");
  if (halves.length > 2) return false;
  if (halves.length === 1) return countIpv6Groups(value, true) === 8;
  /** The groups before `::`. */
  const head = countIpv6Groups(halves[0], false);
  /** The groups after `::`. */
  const tail = countIpv6Groups(halves[1], true);
  return head !== undefined && tail !== undefined && head + tail <= 7;
}

/** The IP version a CIDR block's address is checked against. */
export type IpVersion = 4 | 6;

/**
 * Checks whether a string is an IP block in CIDR notation: an address (see {@link isIpv4}, or {@link isIpv6} with
 * `version` 6), a `/` and a prefix length, without leading zeros, from 0 to 32 for IPv4 or 0 to 128 for IPv6.
 *
 * @param value - The string to check.
 * @param version - The IP version of the address; 4 by default.
 * @returns `true` for a CIDR block such as `192.168.0.0/24`, or `2001:db8::/32` with `version` 6.
 *
 * @example
 * ```ts
 * isCidr("10.0.0.0/8"); // true
 * isCidr("10.0.0.0"); // false
 * isCidr("10.0.0.0/33"); // false
 * isCidr("2001:db8::/32", 6); // true
 * isCidr("2001:db8::/129", 6); // false
 * ```
 */
export function isCidr(value: string, version: IpVersion = 4): boolean {
  if (version === 6) {
    /** The address and the prefix length. */
    const match = /^(.*)\/(12[0-8]|1[01]\d|[1-9]?\d)$/.exec(value);
    return match !== null && isIpv6(match[1]);
  }
  /** The address and the prefix length. */
  const match = /^(.*)\/(3[0-2]|[12]?\d)$/.exec(value);
  return match !== null && isIpv4(match[1]);
}

/** A MAC address: six pairs of hex digits and the same separator throughout. */
const macAddressPattern = /^[0-9a-f]{2}([:-])[0-9a-f]{2}(?:\1[0-9a-f]{2}){4}$/i;

/**
 * Checks whether a string is a MAC address: six pairs of hex digits in either case, separated by `:` or `-`, the
 * same one throughout. Pass `separator` to accept only that one.
 *
 * @param value - The string to check.
 * @param separator - The only separator accepted. Defaults to either.
 * @returns `true` for a MAC address such as `00:1A:2B:3C:4D:5E`.
 *
 * @example
 * ```ts
 * isMacAddress("00:1a:2b:3c:4d:5e"); // true
 * isMacAddress("00-1A-2B-3C-4D-5E", ":"); // false: wrong separator
 * isMacAddress("00:1A-2B:3C:4D:5E"); // false: mixed separators
 * ```
 */
export function isMacAddress(value: string, separator?: ":" | "-"): boolean {
  /** The first separator, if the value matches. */
  const match = macAddressPattern.exec(value);
  return match !== null && (separator === undefined || match[1] === separator);
}
