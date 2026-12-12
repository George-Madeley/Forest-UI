"use client";

import { Metadata } from "nice-grpc-common";
import {
  AnyMethodDefinition,
  Client,
  CompatServiceDefinition,
  NormalizedServiceDefinition,
  ServiceDefinition,
} from "nice-grpc-web";
import {
  fromGrpcWebServiceDefinition,
  isGrpcWebServiceDefinition,
} from "nice-grpc-web/lib/service-definitions/grpc-web.js";
import {
  fromTsProtoServiceDefinition,
  isTsProtoServiceDefinition,
} from "nice-grpc-web/lib/service-definitions/ts-proto.js";
import type {
  MethodRequestOut,
  MethodResponseOut,
} from "nice-grpc-web/lib/utils/methodTypes.js";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
} from "react";

import { ExplicitOmit } from "../../../types/utility";
import { mergeDefined } from "../../../utils/collections";
import { createGrpcClient, GrpcClientOptions } from "../client";

/**
 * Checks if a given interface is empty (i.e., no attributes or methods)
 */
type IsEmpty<T> = [keyof T] extends [never] ? true : false;

/**
 * Returns a union of keys of all the RPC methods in the service which do not
 * require an argument to be called. i.e., argument type is Empty
 */
export type EmptyServiceMethods<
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
export type UnaryServiceMethods<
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
export type StreamingServiceMethods<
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
 * The constraint on a metadata type: every key, declared or optional, holds a
 * string. Unlike `Record<string, string | undefined>`, interfaces meet it.
 */
export type GrpcMetadataOf<GrpcMetadata> = {
  [Key in keyof GrpcMetadata]: string | undefined;
};

/**
 * Options that can be applied globally via the `GrpcProvider` or individually
 * via the options of each hook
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
 * What `createGrpc` gives each expansion to build its hooks on.
 */
export interface GrpcCore<
  Service extends ServiceDefinition,
  GrpcMetadata extends GrpcMetadataOf<GrpcMetadata>,
> {
  /** The service, normalised to a nice-grpc definition. */
  service: Service;
  /**
   * Reads the nearest `GrpcProvider`'s value.
   * @param hookName - Named in the error thrown outside a provider.
   * @returns The provider's client and options.
   * @throws When called outside a `GrpcProvider`.
   */
  useGrpcContext: (hookName: string) => GrpcContext<Service, GrpcMetadata>;
}

/* eslint-disable @typescript-eslint/no-empty-object-type, @typescript-eslint/no-unused-vars -- augmented by each expansion */
/**
 * The hooks each expansion adds to `createGrpc`'s result, keyed by the
 * expansion's name. Expansions add their entry by augmenting this interface,
 * so the hooks are typed for each service:
 *
 * ```ts
 * declare module "@forest/ui/modules/grpc" {
 *   interface GrpcExpansions<Service, GrpcMetadata> {
 *     myHooks: MyHooks<Service, GrpcMetadata>;
 *   }
 * }
 * ```
 */
export interface GrpcExpansions<
  Service extends ServiceDefinition,
  GrpcMetadata extends GrpcMetadataOf<GrpcMetadata>,
> {}
/* eslint-enable @typescript-eslint/no-empty-object-type, @typescript-eslint/no-unused-vars */

/**
 * The name of every expansion registered in `GrpcExpansions`.
 */
export type GrpcExpansionName = keyof GrpcExpansions<
  ServiceDefinition,
  Record<string, string | undefined>
>;

/**
 * Adds hooks to the result of `createGrpc`, such as `grpcQueries` from
 * `@forest/ui/modules/grpc/query` and `grpcStreams` from
 * `@forest/ui/modules/grpc/streams`.
 */
export interface GrpcExpansion<Name extends GrpcExpansionName> {
  /** The expansion's key in `GrpcExpansions`. */
  name: Name;
  /**
   * Builds the expansion's hooks for a service.
   * @param core - The service and the provider's context.
   * @returns The hooks.
   */
  expand: <
    Service extends ServiceDefinition,
    GrpcMetadata extends GrpcMetadataOf<GrpcMetadata>,
  >(
    core: GrpcCore<Service, GrpcMetadata>
  ) => GrpcExpansions<Service, GrpcMetadata>[Name];
}

/**
 * Merges a union into an intersection.
 */
type UnionToIntersection<Union> = (
  Union extends unknown ? (value: Union) => void : never
) extends (value: infer Intersection) => void
  ? Intersection
  : never;

/**
 * Creates a type-safe gRPC context, provider and hooks for your given gRPC
 * service. Pass expansions to add more hooks: `grpcQueries` for TanStack Query
 * hooks, `grpcStreams` for server streams.
 *
 * When you give the metadata type, TypeScript can't infer the rest, so give
 * the service's type and the expansions' names too:
 * `createGrpc<Metadata, typeof Definition, "queries">(Definition, [grpcQueries])`.
 *
 * @param compatService - The service definition (ts-proto, grpc-web or
 * nice-grpc).
 * @param expansions - Add their hooks to the result.
 * @returns The provider and the hooks to use the client.
 */
export default function createGrpc<
  UseGrpcMetadata extends GrpcMetadataOf<UseGrpcMetadata>,
  CompatService extends CompatServiceDefinition = CompatServiceDefinition,
  Name extends GrpcExpansionName = never,
>(
  compatService: CompatService,
  expansions: readonly GrpcExpansion<Name>[] = []
) {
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
   * Reads the provider's value.
   *
   * @param hookName - Named in the error thrown outside a provider.
   * @returns The provider's client and options.
   */
  function useGrpcContext(
    hookName: string
  ): GrpcContext<Service, UseGrpcMetadata> {
    /** The nearest provider value; `undefined` outside a `GrpcProvider`. */
    const context = useContext(grpcContext);
    if (context === undefined) {
      throw new Error(
        `\`${hookName}()\` can only be used in child components of the \`<GrpcProvider>\` component`
      );
    }
    return context;
  }

  /**
   * gRPC Context provider. This create an instance of the gRPC web client and
   * provides it to all children components so the hooks can access the client
   * and make proxy-based gRPC calls
   * @param props - global default options for the hooks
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
    return useGrpcContext("useGrpcClient").client;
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
    /** The nearest provider value. */
    const context = useGrpcContext("useGrpcMethod");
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

  /** The hooks every service gets. */
  const core = { GrpcProvider, useGrpcClient, useGrpcMethod } as const;
  /** What the expansions build on. */
  const grpcCore: GrpcCore<Service, UseGrpcMetadata> = {
    service,
    useGrpcContext,
  };

  return Object.assign(
    {},
    core,
    ...expansions.map((expansion) => expansion.expand(grpcCore))
  ) as typeof core &
    UnionToIntersection<GrpcExpansions<Service, UseGrpcMetadata>[Name]>;
}
