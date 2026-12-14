"use client";

import { useThemeProps } from "@mui/material/styles";
import { Component, ErrorInfo, Fragment, ReactNode } from "react";

import ErrorReport, { getErrorStatus } from "../ErrorReport";

/**
 * What a function `fallback` of `ErrorBoundary` receives.
 */
export interface ErrorBoundaryFallbackProps {
  /** The error thrown. */
  error: unknown;
  /** Clears the error and renders the children again, from scratch. */
  reset: () => void;
}

/**
 * Props for the `ErrorBoundary` component.
 */
export interface ErrorBoundaryProps {
  /**
   * The content to guard.
   */
  children?: ReactNode;
  /**
   * What to render instead of the children after they throw: a node, or a
   * function of the error and a `reset`.
   * @default an `ErrorReport` with a "Try again" button
   */
  fallback?: ReactNode | ((props: ErrorBoundaryFallbackProps) => ReactNode);
  /**
   * Whether the default fallback fills the viewport, as when the boundary
   * wraps the whole app.
   * @default false
   */
  fullPage?: boolean;
  /**
   * Called with each error caught, e.g. to report it.
   * @param error - The error thrown.
   * @param info - The component stack.
   */
  onError?: (error: unknown, info: ErrorInfo) => void;
  /**
   * Values that reset the boundary when any of them changes after an error,
   * compared with `Object.is`, e.g. `[pathname]` to recover on navigation.
   * The children remount, so focus inside the fallback returns to the page;
   * move it into the new content if users need to keep their place.
   */
  resetKeys?: readonly unknown[];
}

/**
 * Whether two `resetKeys` lists differ.
 *
 * @param a - The previous keys.
 * @param b - The current keys.
 * @returns `true` when their lengths or any pair of values differ.
 */
function keysChanged(
  a: readonly unknown[] = [],
  b: readonly unknown[] = []
): boolean {
  return a.length !== b.length || a.some((key, i) => !Object.is(key, b[i]));
}

/**
 * State of `ErrorBoundary`.
 */
interface ErrorBoundaryState {
  /** Whether the children threw, since `error` itself may be `undefined`. */
  failed: boolean;
  /** The error thrown. */
  error: unknown;
  /** Changed by `reset` so the children mount afresh. */
  key: number;
}

/**
 * The component name used for theming and registering default props.
 */
export const errorBoundaryName = "ForestErrorBoundary" as const;

/**
 * The error boundary itself, which has to be a class.
 */
class ErrorBoundaryInner extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  /** Starts without an error. */
  state: ErrorBoundaryState = { failed: false, error: undefined, key: 0 };

  /**
   * Records the error thrown by a child.
   *
   * @param error - The error thrown.
   * @returns The state to render the fallback.
   */
  static getDerivedStateFromError(error: unknown): Partial<ErrorBoundaryState> {
    return { failed: true, error };
  }

  /**
   * Passes the error on to `onError`.
   *
   * @param error - The error thrown.
   * @param info - The component stack.
   */
  componentDidCatch(error: unknown, info: ErrorInfo) {
    this.props.onError?.(error, info);
  }

  /**
   * Resets after an error when `resetKeys` changes.
   *
   * @param prevProps - The props of the previous render.
   * @param prevState - The state of the previous render.
   */
  componentDidUpdate(
    prevProps: ErrorBoundaryProps,
    prevState: ErrorBoundaryState
  ) {
    if (
      prevState.failed &&
      this.state.failed &&
      keysChanged(prevProps.resetKeys, this.props.resetKeys)
    ) {
      this.reset();
    }
  }

  /** Clears the error and remounts the children. */
  reset = () =>
    this.setState(({ key }) => ({
      failed: false,
      error: undefined,
      key: key + 1,
    }));

  /**
   * Renders the children, or the fallback after an error.
   *
   * @returns The rendered content.
   */
  render() {
    /** The content, its fallback, and whether it fills the viewport. */
    const { children, fallback, fullPage } = this.props;
    /** Whether the children threw, the error, and their mount key. */
    const { failed, error, key } = this.state;

    // The key remounts the children even when the fallback's root has their type.
    if (!failed) return <Fragment key={key}>{children}</Fragment>;
    if (typeof fallback === "function") {
      return fallback({ error, reset: this.reset });
    }
    return (
      fallback ?? (
        <ErrorReport
          code={getErrorStatus(error)}
          error={error}
          fullPage={fullPage}
          reset={this.reset}
        />
      )
    );
  }
}

/**
 * Catches errors thrown while rendering its children and shows an `ErrorReport`
 * (or `fallback`) instead, for apps without a router error boundary. "Try
 * again" mounts the children afresh. Its default props can be set in the
 * theme, under `ForestErrorBoundary`.
 *
 * @param inProps - The boundary's props.
 * @returns The children, or the fallback after an error.
 */
export default function ErrorBoundary(inProps: ErrorBoundaryProps) {
  /** Props merged with the theme's default props for `ForestErrorBoundary`. */
  const props = useThemeProps({ props: inProps, name: errorBoundaryName });
  return <ErrorBoundaryInner {...props} />;
}
