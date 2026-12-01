"use client";

import { useContext } from "react";

import authenticationContext from "../../contexts/authenticationContext";

/**
 * Returns the sign-in and sign-out actions passed to `AppProvider`.
 *
 * @returns The {@link authenticationContext} value.
 * @throws If `AppProvider` wasn't given `authentication`.
 */
export default function useAuthentication() {
  /** Sign-in and sign-out actions. */
  const ctx = useContext(authenticationContext);

  if (ctx === null)
    throw new Error(
      "`useAuthentication` needs `authentication` to be passed to `AppProvider`"
    );

  return ctx;
}
