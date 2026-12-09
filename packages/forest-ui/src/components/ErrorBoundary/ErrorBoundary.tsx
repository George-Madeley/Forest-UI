"use client";

import { Component, ErrorInfo, Fragment, ReactNode } from "react";

import ErrorStatus, { getErrorStatus } from "../ErrorStatus";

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
   * @default an `ErrorStatus` with a "Try again" button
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
 * Catches errors thrown while rendering its children and shows an `ErrorStatus`
 * (or `fallback`) instead, for apps without a router error boundary. "Try
 * again" mounts the children afresh.
 */
export default class ErrorBoundary extends Component<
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
        <ErrorStatus
          code={getErrorStatus(error)}
          error={error}
          fullPage={fullPage}
          reset={this.reset}
        />
      )
    );
  }
}
