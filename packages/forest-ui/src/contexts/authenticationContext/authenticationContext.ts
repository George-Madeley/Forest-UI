"use client";

import { createContext } from "react";

/**
 * Signs the user in and out, passed to `AppProvider` as `authentication`.
 */
export interface Authentication {
  /** Starts signing in, e.g. by redirecting to a sign-in page. */
  signIn: () => void;
  /** Signs the user out. */
  signOut: () => void;
}

/**
 * Holds the sign-in and sign-out actions, set by `AppProvider`. `null` when the
 * app hasn't provided them.
 */
const authenticationContext = createContext<Authentication | null>(null);

export default authenticationContext;
