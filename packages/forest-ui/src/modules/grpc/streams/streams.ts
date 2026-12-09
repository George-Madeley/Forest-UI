"use client";

import { Metadata } from "nice-grpc-common";
import { CallOptions, Client, ServiceDefinition } from "nice-grpc-web";
import {
  MethodRequestOut,
  MethodResponseOut,
} from "nice-grpc-web/lib/utils/methodTypes";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import useStableValue, { stableKey } from "../../../hooks/useStableValue";
import { ExplicitOmit } from "../../../types/utility";
import retryStream, {
  RetryStreamRetryOptions,
  RetryStreamStatus,
} from "../../../utils/retryStream";
import { isConnectionError } from "../errors";
import {
  GrpcCore,
  GrpcExpansion,
  GrpcMetadataOf,
  StreamingServiceMethods,
} from "../factory";

/**
 * The state of a stream opened by `useGrpcStream`:
 * - `connecting`: the call is made and no message has arrived yet
 * - `open`: a message has arrived
 * - `retrying`: the call failed and is made again after `retryDelay`
 * - `closed`: the server ended the stream, or the hook is disabled
 * - `error`: the call failed and is not retried
 */
export type GrpcStreamStatus = RetryStreamStatus;

/**
 * When a failed stream is opened again.
 */
export interface GrpcStreamRetryOptions extends RetryStreamRetryOptions {
  /**
   * Whether an error is retried.
   * @default isConnectionError
   */
  shouldRetry?: (error: unknown) => boolean;
}

/**
 * Options for the `useGrpcStream()` hook.
 */
export interface UseGrpcStreamOptions<
  GrpcMetadata extends Record<string, string | undefined>,
  Response = unknown,
> extends GrpcStreamRetryOptions {
  /**
   * Whether the stream is open. Disabling it closes the stream.
   * @default true
   */
  enabled?: boolean;
  /**
   * Metadata for the call, merged over the provider's. A change of value
   * reopens the stream.
   */
  metadata?: GrpcMetadata;
  /**
   * Called with every message, apart from those skipped by `dedupeMs`.
   * @param message - The message.
   */
  onMessage?: (message: Response) => void;
  /**
   * Skips a message whose `dedupeKey` matches one received less than this many
   * milliseconds earlier. `0` keeps every message.
   * @default 0
   */
  dedupeMs?: number;
  /**
   * Gives the key that `dedupeMs` compares; by default the message's JSON.
   * @param message - The message.
   * @returns The key.
   */
  dedupeKey?: (message: Response) => string;
}

/**
 * The state of a stream opened by `useGrpcStream()`.
 */
export interface UseGrpcStreamResult<Response> {
  /**
   * The last message received since the stream was opened, kept while it
   * retries.
   */
  latest: Response | undefined;
  /**
   * The state of the stream.
   */
  status: GrpcStreamStatus;
  /**
   * The error behind a `retrying` or `error` status.
   */
  error: unknown;
  /**
   * Opens the stream again, including after an error or once it has closed.
   */
  restart: () => void;
}

/**
 * Builds the server-streaming hooks for a service.
 *
 * @param core - The service and the provider's context.
 * @returns `useGrpcStream`.
 */
function createStreamHooks<
  Service extends ServiceDefinition,
  UseGrpcMetadata extends GrpcMetadataOf<UseGrpcMetadata>,
>(core: GrpcCore<Service, UseGrpcMetadata>) {
  /** Reads the provider's value. */
  const { useGrpcContext } = core;
  /**
   * Opens a server-streaming call while the component is mounted, keeping the
   * latest message in state. The call is aborted on unmount, when disabled,
   * and when the request or metadata change by value, then opened again for
   * the new ones. Connection errors are retried (see `shouldRetry`).
   *
   * @param methodName - The name of the server-streaming RPC.
   * @param request - The request message; a new object with the same values
   * does not reopen the stream.
   * @param options - When to open, retry and skip messages.
   * @returns The latest message, the status, the error and `restart`.
   */
  function useGrpcStream<
    Method extends StreamingServiceMethods<Service>,
    Request extends MethodRequestOut<Service[Method]>,
    Response extends MethodResponseOut<Service[Method]>,
  >(
    methodName: Method,
    request: Request,
    options: UseGrpcStreamOptions<UseGrpcMetadata, Response> = {}
  ): UseGrpcStreamResult<Response> {
    /** The nearest provider value. */
    const context = useGrpcContext("useGrpcStream");

    /** The options that reopen the stream when they change. */
    const { enabled = true, maxRetries, dedupeMs = 0 } = options;
    /** The client created by the provider. */
    const client = context.client;
    /** The request and merged metadata, replaced only when their values change. */
    const call = useStableValue({
      request,
      metadata: { ...context.metadata, ...options.metadata },
    });
    /** The latest options, read by the running stream without reopening it. */
    const optionsRef = useRef(options);
    useLayoutEffect(() => {
      optionsRef.current = options;
    });

    /** Bumped by `restart` to reopen the stream. */
    const [run, setRun] = useState(0);
    /** The stream's latest message, status and error. */
    const [state, setState] = useState<
      ExplicitOmit<UseGrpcStreamResult<Response>, "restart">
    >({ latest: undefined, status: "connecting", error: undefined });

    useEffect(() => {
      if (!enabled) return;
      /** Aborts the call and any pending retry. */
      const controller = new AbortController();
      /** When each recent message key was received, for `dedupeMs`. */
      const received = new Map<string, number>();
      /** The client's bound call for the RPC. */
      const method = client[methodName as keyof Client<Service>] as (
        request: Request,
        options: CallOptions
      ) => AsyncIterable<Response>;

      void retryStream({
        /**
         * Makes the call.
         *
         * @param signal - Aborts it.
         * @returns The stream of messages.
         */
        open: (signal) =>
          method(call.request, {
            metadata: new Metadata(call.metadata as Record<string, string>),
            signal,
          }),
        signal: controller.signal,
        maxRetries,
        /**
         * Reads the current `retryDelay`.
         *
         * @param attempt - The retry's number.
         * @param error - The error retried.
         * @returns The delay in milliseconds.
         */
        retryDelay: (attempt, error) => {
          /** The delay, or the function giving it. */
          const { retryDelay = 1000 } = optionsRef.current;
          return typeof retryDelay === "function"
            ? retryDelay(attempt, error)
            : retryDelay;
        },
        /**
         * Reads the current `shouldRetry`.
         *
         * @param error - The error.
         * @returns Whether to retry.
         */
        shouldRetry: (error) =>
          optionsRef.current.shouldRetry?.(error) ?? isConnectionError(error),
        /**
         * Stores the status; the first attempt clears the previous run's state.
         *
         * @param status - The new status.
         * @param error - The error behind it.
         * @param attempt - The retry's number.
         */
        onStatus: (status, error, attempt) =>
          setState((current) =>
            status === "connecting" && attempt === 0
              ? { latest: undefined, status, error }
              : { ...current, status, error }
          ),
        /**
         * Passes the message on unless it repeats a recent one.
         *
         * @param message - The message.
         */
        onItem: (message) => {
          if (dedupeMs > 0) {
            /** When the message was received. */
            const now = Date.now();
            /** The key compared to recent messages. */
            const key = (optionsRef.current.dedupeKey ?? stableKey)(message);
            for (const [recent, time] of received) {
              if (now - time >= dedupeMs) received.delete(recent);
            }
            if (received.has(key)) return;
            received.set(key, now);
          }
          optionsRef.current.onMessage?.(message);
          setState((current) => ({ ...current, latest: message }));
        },
      });
      return () => controller.abort();
    }, [client, methodName, call, enabled, run, maxRetries, dedupeMs]);

    /** Reopens the stream. */
    const restart = useCallback(() => setRun((count) => count + 1), []);

    return {
      ...state,
      status: enabled ? state.status : "closed",
      restart,
    };
  }

  return { useGrpcStream } as const;
}

/**
 * The hooks `grpcStreams` adds to `createGrpc`.
 */
export type GrpcStreamHooks<
  Service extends ServiceDefinition,
  GrpcMetadata extends GrpcMetadataOf<GrpcMetadata>,
> = ReturnType<typeof createStreamHooks<Service, GrpcMetadata>>;

declare module "../factory" {
  /** Registers the expansion's hooks. */
  interface GrpcExpansions<
    Service extends ServiceDefinition,
    GrpcMetadata extends GrpcMetadataOf<GrpcMetadata>,
  > {
    /** `useGrpcStream`, from `grpcStreams`. */
    streams: GrpcStreamHooks<Service, GrpcMetadata>;
  }
}

/**
 * Adds the server-streaming hooks to `createGrpc`: `useGrpcStream` keeps a
 * stream open with its latest message, and retries connection errors.
 *
 * @example
 * const { GrpcProvider, useGrpcStream } = createGrpc(MyServiceDefinition, [grpcStreams]);
 */
export const grpcStreams: GrpcExpansion<"streams"> = {
  name: "streams",
  expand: createStreamHooks,
};
