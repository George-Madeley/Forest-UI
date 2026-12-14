import type {} from "@mui/material/styles";

import { ErrorBoundaryProps } from "./ErrorBoundary";

/**
 * Theme augmentation for the `ErrorBoundary` component: its default props.
 * It renders only its children or fallback, with no element of its own, so it
 * has no style overrides.
 */
declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    ForestErrorBoundary: Partial<ErrorBoundaryProps>;
  }

  interface Components {
    ForestErrorBoundary?: {
      defaultProps?: ComponentsPropsList["ForestErrorBoundary"];
    };
  }
}
