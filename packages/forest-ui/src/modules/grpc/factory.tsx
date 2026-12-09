"use client";

import {
  QueryKey,
  useMutation,
  UseMutationOptions,
  useQuery,
  UseQueryOptions,
} from "@tanstack/react-query";
import { Metadata } from "nice-grpc-common";
import {
  AnyMethodDefinition,
  CallOptions,
  Client,
  CompatServiceDefinition,
  NormalizedServiceDefinition,
  ServiceDefinition,
} from "nice-grpc-web";
import {
  fromGrpcWebServiceDefinition,
  isGrpcWebServiceDefinition,
} from "nice-grpc-web/lib/service-definitions/grpc-web";
import {
  fromTsProtoServiceDefinition,
  isTsProtoServiceDefinition,
} from "nice-grpc-web/lib/service-definitions/ts-proto";
import {
  MethodRequestIn,
  MethodRequestOut,
  MethodResponseOut,
} from "nice-grpc-web/lib/utils/methodTypes";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import useStableValue, { stableKey } from "../../hooks/useStableValue";
import { ExplicitOmit } from "../../types/utility";
import { mergeDefined } from "../../utils/collections";
import retryStream, {
  RetryStreamRetryOptions,
  RetryStreamStatus,
} from "../../utils/retryStream";
import { createGrpcClient, GrpcClientOptions } from "./client";
import { isConnectionError } from "./errors";

/**
 * Checks if a given interface is empty (i.e., no attributes or methods)
 */
type IsEmpty<T> = [keyof T] extends [never] ? true : false;

/**
 * Returns a union of keys of all the RPC methods in the service which do not
 * require an argument to be called. i.e., argument type is Empty
 */
type EmptyServiceMethods<
  Service extends NormalizedServiceDefinition<CompatServiceDefinition>,
> = {
  [Method in keyof Service]: Service[Method] extends AnyMethodDefinition
    ? IsEmpty<ReturnType<Service[Method]["requestDeserialize"]>> extends true
      ? Method
      : never
    : never;
}[keyof Service];

/**
 * Returns a union of keys of all the RPC methods in the service which are unary
 * requests.
 */
type UnaryServiceMethods<
  Service extends NormalizedServiceDefinition<CompatServiceDefinition>,
> = {
  [Method in keyof Service]: Service[Method] extends AnyMethodDefinition
    ? Service[Method]["responseStream"] extends false
      ? Method
      : never
    : never;
}[keyof Service];

/**
 * Returns a union of keys of all the RPC methods in the service which are
 * server-streaming requests.
 */
type StreamingServiceMethods<
  Service extends NormalizedServiceDefinition<CompatServiceDefinition>,
> = {
  [Method in keyof Service]: Service[Method] extends AnyMethodDefinition
    ? Service[Method]["responseStream"] extends true
      ? Service[Method]["requestStream"] extends false
        ? Method
        : never
      : never
    : never;
}[keyof Service];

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
 * Wraps the `Response` type in a `Promise<T>` or a `AsyncIterable<T>` depending
 * on the response type of the specified method form specified service.
 */
export type MethodReturnType<
  Service extends NormalizedServiceDefinition<CompatServiceDefinition>,
  Method extends keyof Service,
  Response,
> = Service[Method] extends AnyMethodDefinition
  ? Service[Method]["responseStream"] extends true
    ? AsyncIterable<Response>
    : Promise<Response>
  : never;

/**
 * Options that can be applied globally via the `GrpcProvider` or individually
 * via the `useGrpc()` hook
 */
export interface GrpcProviderOptions<
  Service extends CompatServiceDefinition,
  GrpcMetadata extends Record<string, string | undefined>,
> extends GrpcClientOptions<Service> {
  /**
   * Metadata to pass to the request
   */
  metadata?: GrpcMetadata;
}

/**
 * The gRPC Context
 */
export interface GrpcContext<
  Service extends ServiceDefinition,
  GrpcMetadata extends Record<string, string | undefined>,
> extends GrpcProviderOptions<Service, GrpcMetadata> {
  /**
   * The gRPC Web Client instance
   */
  client: Client<Service>;
}

/**
 * Options for the `useGrpc()` hook. Extends the `UseMutationOptions` allowing
 * you to use the same options as the `useMutation` hook.
 */
export interface UseGrpcOptions<
  Service extends CompatServiceDefinition,
  GrpcMetadata extends Record<string, string | undefined>,
  Request = void,
  Response = unknown,
>
  extends
    ExplicitOmit<
      UseMutationOptions<Response, Error, Request, unknown>,
      "mutationFn"
    >,
    ExplicitOmit<
      GrpcProviderOptions<Service, GrpcMetadata>,
      "defaultCallOptions" | "transport" | "middleware"
    > {}

/**
 * Options for the `useGrpcQuery()` hook. Extends the `UseQueryOptions` allowing
 * you to use the same options as the `useQuery` hook.
 */
export interface UseGrpcQueryOptions<
  Service extends CompatServiceDefinition,
  GrpcMetadata extends Record<string, string | undefined>,
  Response = unknown,
>
  extends
    ExplicitOmit<
      UseQueryOptions<unknown, Error, Response, QueryKey>,
      "queryFn"
    >,
    ExplicitOmit<
      GrpcProviderOptions<Service, GrpcMetadata>,
      "defaultCallOptions" | "transport" | "middleware"
    > {
  /**
   * Is called when either the gRPC or REST request succeeds. Used to
   * perform some additional computation with the response message.
   * @param response - The response message from the gRPC/REST request.
   */
  onSuccess: (response: Response) => void;
  /**
   * Is called when either the gRPC or REST request fails with an error. Used to
   * perform some additional computation with the caught error. The caught error
   * is still thrown _after_ this function is executed.
   * @param error - The error thrown by the fetch-request process.
   */
  onError: (error: unknown) => void;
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
 * Creates a type-safe gRPC context and hook instance for your given gRPC
 * service.
 * @returns The gRPC context provider  and the hook to access the context and
 * make your gRPC mutation
 */
export default function createGrpc<
  UseGrpcMetadata extends {
    [Key in keyof UseGrpcMetadata]: string | undefined;
  },
  CompatService extends CompatServiceDefinition = CompatServiceDefinition,
>(compatService: CompatService) {
  // The provided service may be implement the TsProto service interface, the
  // gRPC Web service interface, the Nice gRPC service interface. This section
  // of code identifies which interface the service implements then converts the
  // services to the Nice gRPC service ensuring that they are a common structure
  /** The normalised Nice gRPC form of `CompatService`. */
  type Service =
    NormalizedServiceDefinition<CompatService> extends ServiceDefinition
      ? NormalizedServiceDefinition<CompatService>
      : never;
  /** `compatService` converted to the Nice gRPC service definition format. */
  let service: Service;
  if (isTsProtoServiceDefinition(compatService)) {
    service = fromTsProtoServiceDefinition(
      compatService
    ) as NormalizedServiceDefinition<CompatService>;
  } else if (isGrpcWebServiceDefinition(compatService)) {
    service = fromGrpcWebServiceDefinition(
      compatService
    ) as NormalizedServiceDefinition<CompatService>;
  } else {
    service = compatService as NormalizedServiceDefinition<CompatService>;
  }

  /**
   * gRPC context to provide
   */
  const grpcContext = createContext<
    GrpcContext<Service, UseGrpcMetadata> | undefined
  >(undefined);

  /**
   * gRPC Context provider. This create an instance of the gRPC web client and
   * provides it to all children components so the `iseGrpc` hook can access the
   * client and make proxy-based gRPC calls
   * @param props - global default options for the `useGrpc` hook
   * @returns The context provider component
   */
  function GrpcProvider(
    props: PropsWithChildren<GrpcProviderOptions<Service, UseGrpcMetadata>>
  ) {
    /** Provider options, destructured so the client and value can be memoised. */
    const { url, metadata, transport, defaultCallOptions, middleware } = props;
    /** Client bound to a channel for `url`; rebuilt only when its options change. */
    const grpcClient: Client<Service> = useMemo(
      () =>
        createGrpcClient(service, {
          url: url ?? "",
          transport,
          defaultCallOptions,
          middleware,
        }),
      [url, transport, defaultCallOptions, middleware]
    );

    /** Context value, stable while the client and metadata are unchanged. */
    const value = useMemo(
      () => ({
        client: grpcClient,
        url,
        metadata,
        transport,
        defaultCallOptions,
        middleware,
      }),
      [grpcClient, url, metadata, transport, defaultCallOptions, middleware]
    );

    return (
      <grpcContext.Provider value={value}>
        {props.children}
      </grpcContext.Provider>
    );
  }

  /**
   * Provides access to the gRPC client stored in the provider.
   * @returns THe client instance held by the `GrpcProvider`
   */
  function useGrpcClient(): Client<Service> {
    /** The nearest provider value; `undefined` outside a `GrpcProvider`. */
    const context = useContext(grpcContext);
    if (context === undefined) {
      throw new Error(
        "`useGrpcClient()` can only be used in child components of the `<GrpcProvider>` component"
      );
    }
    return context.client;
  }

  /**
   * Provides access to the specified gRPC method without the @tanstack/query wrappers
   * @param methodName - The name of the RPC to create the mutation for
   * @param options - Options to pass to the metadata
   * @returns The gRPC RPC Method
   */
  function useGrpcMethod<
    Method extends keyof Service,
    Request extends MethodRequestOut<Service[Method]>,
    Response extends MethodResponseOut<Service[Method]>,
  >(
    methodName: Method,
    options?: Partial<
      ExplicitOmit<
        GrpcProviderOptions<Service, UseGrpcMetadata>,
        "defaultCallOptions" | "transport" | "middleware"
      >
    >
  ) {
    /** The nearest provider value; `undefined` outside a `GrpcProvider`. */
    const context = useContext(grpcContext);

    if (context === undefined) {
      throw new Error(
        "`useGrpcMethod()` can only be used in child components of the `<GrpcProvider>` component"
      );
    }

    /** The client created by the provider. */
    const client = context.client;
    /** Provider metadata, overridden by any metadata passed in `options`. */
    const { metadata: defaultMetadata } = mergeDefined(
      { metadata: context.metadata },
      options ?? {}
    );

    /**
     * Calls the method with the merged default metadata plus any per-call
     * `grpcMetadata`. Returns the client's promise or stream as-is.
     */
    const makeUnary = useCallback(
      (
        request: Request,
        grpcMetadata?: UseGrpcMetadata
      ): MethodReturnType<Service, Method, Response> => {
        /** `methodName` as a client key. */
        const key = methodName as keyof Client<Service>;
        /** The client's bound call for the RPC. */
        const method = client[key];
        /** Default metadata with per-call `grpcMetadata` taking precedence. */
        const metadata = new Metadata({
          ...defaultMetadata,
          ...grpcMetadata,
        } as Record<string, string>);
        /** Promise for a unary RPC, or async iterable for a server stream. */
        const response = method(request, { metadata });
        return response as Response;
      },
      [client, defaultMetadata, methodName]
    );

    return makeUnary;
  }

  /**
   * gRPC hook to access the specified method.
   * @param methodName - The name of the RPC to create the mutation for
   * @param options - Options to pass to the mutation
   * @returns An instance of the `useMutation` hook designed to call the
   * specified RPC method via the gRPC Web Proxy or via a pre-defined HTTP REST
   * endpoint
   */
  function useGrpc<
    Method extends UnaryServiceMethods<Service>,
    Request extends MethodRequestOut<Service[Method]>,
    Response extends MethodResponseOut<Service[Method]>,
  >(
    methodName: Method,
    options?: Partial<
      UseGrpcOptions<
        Service,
        UseGrpcMetadata,
        [Request] | [Request, UseGrpcMetadata],
        Response
      >
    >
  ) {
    /** The nearest provider value; `undefined` outside a `GrpcProvider`. */
    const context = useContext(grpcContext);

    if (context === undefined) {
      throw new Error(
        "`useGrpc()` can only be used in child components of the `<GrpcProvider>` component"
      );
    }

    /** The client created by the provider. */
    const client = context.client;
    /**
     * Provider settings merged with `options`; `metadata` is applied per call
     * and the rest is forwarded to `useMutation`.
     */
    const { metadata: defaultMetadata, ...useMutationOptions } = mergeDefined(
      { metadata: context.metadata },
      options ?? {}
    );

    return useMutation({
      ...useMutationOptions,
      mutationKey: [methodName, ...(useMutationOptions.mutationKey ?? [])],
      /**
       * Calls the RPC with the merged metadata.
       *
       * @param value - The request, optionally followed by per-call metadata.
       * @returns The response message.
       */
      mutationFn: async (
        value: [Request] | [Request, UseGrpcMetadata]
      ): Promise<Response> => {
        /** The request message unpacked from `value`. */
        let request: Request;
        /** Per-call metadata, overriding the defaults; `null` when not passed. */
        let grpcMetadata: UseGrpcMetadata | null = null;
        if (value.length == 2) {
          [request, grpcMetadata] = value;
        } else {
          [request] = value;
        }

        /** `methodName` as a client key. */
        const key = methodName as keyof Client<Service>;
        /** The client's bound call for the RPC. */
        const method = client[key];
        /** Default metadata with per-call `grpcMetadata` taking precedence. */
        const metadata = new Metadata({
          ...defaultMetadata,
          ...grpcMetadata,
        } as Record<string, string>);
        /** The unary response message. */
        const response = await method(request, { metadata });
        return response as Response;
      },
    });
  }

  /**
   * gRPC Query hook to make gRPC on component mount.
   *
   * @note Only allows requests to RPCs where the request type is Empty
   * @param methodName - The name of the RPC to create the query for
   * @param options - Options to pass to the query
   * @returns An instance of the `useQuery` hook designed to call the
   * specified RPC method via the gRPC Web Proxy or via a pre-defined HTTP REST
   * endpoint
   */
  function useGrpcQuery<
    Method extends Extract<
      UnaryServiceMethods<Service>,
      EmptyServiceMethods<Service>
    >,
    Response extends MethodResponseOut<Service[Method]>,
  >(
    methodName: Method,
    options?: Partial<UseGrpcQueryOptions<Service, UseGrpcMetadata, Response>>
  ) {
    /** The nearest provider value; `undefined` outside a `GrpcProvider`. */
    const context = useContext(grpcContext);

    if (context === undefined) {
      throw new Error(
        "`useGrpcQuery()` can only be used in child components of the `<GrpcProvider>` component"
      );
    }

    /** The client created by the provider. */
    const client = context.client;
    /**
     * Provider settings merged with `options`; `metadata` and the callbacks are
     * used by `queryFn` and the rest is forwarded to `useQuery`.
     */
    const {
      metadata: defaultMetadata,
      onSuccess,
      onError,
      ...useQueryOptions
    } = mergeDefined({ metadata: context.metadata }, options ?? {});

    return useQuery({
      ...useQueryOptions,
      queryKey: [methodName, ...(useQueryOptions.queryKey ?? [])],
      /**
       * Calls the RPC with an empty request, notifying `onSuccess`/`onError`.
       *
       * @returns The response message.
       */
      queryFn: async (): Promise<Response> => {
        try {
          /** `methodName` as a client key. */
          const key = methodName as keyof Client<Service>;
          /** The client's bound call for the RPC. */
          const method = client[key];
          /** The merged default metadata; queries take no per-call metadata. */
          const metadata = new Metadata({
            ...defaultMetadata,
          } as Record<string, string>);
          /** The response message to the empty request. */
          const response = (await method(
            {} as MethodRequestIn<
              NormalizedServiceDefinition<Service>[keyof NormalizedServiceDefinition<Service>]
            >,
            { metadata }
          )) as Response;
          if (onSuccess) onSuccess(response);
          return response;
        } catch (err) {
          if (onError) onError(err);
          throw err;
        }
      },
    });
  }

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
    /** The nearest provider value; `undefined` outside a `GrpcProvider`. */
    const context = useContext(grpcContext);
    if (context === undefined) {
      throw new Error(
        "`useGrpcStream()` can only be used in child components of the `<GrpcProvider>` component"
      );
    }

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

  return {
    GrpcProvider,
    useGrpcClient,
    useGrpc,
    useGrpcQuery,
    useGrpcMethod,
    useGrpcStream,
  } as const;
}
