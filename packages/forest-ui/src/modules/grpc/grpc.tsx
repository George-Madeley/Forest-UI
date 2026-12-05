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
  Client,
  CompatServiceDefinition,
  createChannel,
  createClient,
  DefaultCallOptions,
  NormalizedServiceDefinition,
  ServiceDefinition,
} from "nice-grpc-web";
import { Frame, TransportParams } from "nice-grpc-web/lib/client/Transport";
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
  useMemo,
} from "react";

import { ExplicitOmit } from "../../types/utility";
import { mergeDefined } from "../../utils/collections";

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
> {
  /**
   * The URL of the endpoint to make the gRPC request to
   */
  url: string;
  /**
   * Metadata to pass to the request
   */
  metadata?: GrpcMetadata;
  /**
   * The transport to use for the channel. If not specified, the default
   * transport based on fetch will be used. Other supported transports include
   * WebsocketTransport (works only with grpcwebproxy) and NodeHttpTransport
   * (works only in NodeJS).
   * @param params - Transportation data
   * @returns Returned data
   */
  transport?: (params: TransportParams) => AsyncIterable<Frame>;
  /**
   * Default call options per method, or `'*'` for all methods.
   */
  defaultCallOptions?: DefaultCallOptions<NormalizedServiceDefinition<Service>>;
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
      "defaultCallOptions" | "transport"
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
      "defaultCallOptions" | "transport"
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
    const { url, metadata, transport, defaultCallOptions } = props;
    /** Client bound to a channel for `url`; rebuilt only when its options change. */
    const grpcClient: Client<Service> = useMemo(
      () =>
        createClient(
          service,
          createChannel(url ?? "", transport),
          defaultCallOptions
        ),
      [url, transport, defaultCallOptions]
    );

    /** Context value, stable while the client and metadata are unchanged. */
    const value = useMemo(
      () => ({
        client: grpcClient,
        url,
        metadata,
        transport,
        defaultCallOptions,
      }),
      [grpcClient, url, metadata, transport, defaultCallOptions]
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
        "defaultCallOptions" | "transport"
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

  return {
    GrpcProvider,
    useGrpcClient,
    useGrpc,
    useGrpcQuery,
    useGrpcMethod,
  } as const;
}
