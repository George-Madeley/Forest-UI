"use client";

import { createContext } from "react";

/**
 * The signed-in user.
 */
export interface SessionUser {
  /** Unique id of the user. */
  id?: string | null;
  /** Display name. */
  name?: string | null;
  /** URL of the user's avatar image. */
  image?: string | null;
  /** Email address. */
  email?: string | null;
}

/**
 * The current session, passed to `AppProvider` as `session`. Extend it to add
 * your own fields, and read them with `useSession<MySession>()`.
 */
export interface Session {
  /** The signed-in user, or none when signed out. */
  user?: SessionUser | null;
}

/**
 * Holds the current session, set by `AppProvider`. `null` when the app hasn't
 * provided one.
 */
const sessionContext = createContext<Session | null>(null);

export default sessionContext;
