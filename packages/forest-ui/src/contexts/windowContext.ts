"use client";

import { createContext } from "react";

/**
 * Holds the window the app renders into (e.g. an iframe), set by `AppProvider`.
 * `undefined` means the global `window` should be used.
 */
const windowContext = createContext<Window | undefined>(undefined);

export default windowContext;
