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
