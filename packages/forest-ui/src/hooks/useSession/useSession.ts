"use client";

import { useContext } from "react";

import sessionContext, { Session } from "../../contexts/sessionContext";

/**
 * Returns the session passed to `AppProvider`.
 *
 * @typeParam TSession - Your session type, if it adds fields to {@link Session}.
 * @returns The session, or `null` when the app hasn't provided one.
 */
export default function useSession<
  TSession extends Session = Session,
>(): TSession | null {
  return useContext(sessionContext) as TSession | null;
}
