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
  Client,
  CompatServiceDefinition,
  NormalizedServiceDefinition,
  ServiceDefinition,
} from "nice-grpc-web";
import type {
  MethodRequestIn,
  MethodRequestOut,
  MethodResponseOut,
} from "nice-grpc-web/lib/utils/methodTypes.js";

import { stableKey } from "../../../hooks/useStableValue";
import { ExplicitOmit } from "../../../types/utility";
import { mergeDefined } from "../../../utils/collections";
import {
  EmptyServiceMethods,
  GrpcCore,
  GrpcExpansion,
  GrpcMetadataOf,
  GrpcProviderOptions,
  UnaryServiceMethods,
} from "../factory";

/**
 * Options for the `useGrpcMutation()` hook. Extends the `UseMutationOptions` allowing
 * you to use the same options as the `useMutation` hook.
 */
export interface UseGrpcMutationOptions<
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
   * Is called when the gRPC request succeeds. Used to
   * perform some additional computation with the response message.
   * @param response - The response message from the gRPC request.
   */
  onSuccess: (response: Response) => void;
  /**
   * Is called when the gRPC request fails with an error. Used to
   * perform some additional computation with the caught error. The caught error
   * is still thrown _after_ this function is executed.
   * @param error - The error thrown by the fetch-request process.
   */
  onError: (error: unknown) => void;
}

/**
 * The request option of `useGrpcQuery`: optional for methods whose request
 * is empty, and required for the others.
 */
export type GrpcQueryRequest<
  Service extends ServiceDefinition,
  Method extends keyof Service,
> =
  Method extends EmptyServiceMethods<Service>
    ? {
        /**
         * The request message. The method's request is empty, so it can be left
         * out.
         */
        request?: MethodRequestIn<Service[Method]>;
      }
    : {
        /**
         * The request message. Its contents are part of the query key, so the
         * query refetches when they change.
         */
        request: MethodRequestIn<Service[Method]>;
      };

/**
 * Builds the TanStack Query hooks for a service.
 *
 * @param core - The service and the provider's context.
 * @returns `useGrpcMutation` and `useGrpcQuery`.
 */
function createQueryHooks<
  Service extends ServiceDefinition,
  UseGrpcMetadata extends GrpcMetadataOf<UseGrpcMetadata>,
>(core: GrpcCore<Service, UseGrpcMetadata>) {
  /** Reads the provider's value. */
  const { useGrpcContext } = core;
  /**
   * gRPC hook to access the specified method.
   * @param methodName - The name of the RPC to create the mutation for
   * @param options - Options to pass to the mutation
   * @returns An instance of the `useMutation` hook designed to call the
   * specified RPC method via the gRPC Web Proxy
   */
  function useGrpcMutation<
    Method extends UnaryServiceMethods<Service>,
    Request extends MethodRequestOut<Service[Method]>,
    Response extends MethodResponseOut<Service[Method]>,
  >(
    methodName: Method,
    options?: Partial<
      UseGrpcMutationOptions<
        Service,
        UseGrpcMetadata,
        [Request] | [Request, UseGrpcMetadata],
        Response
      >
    >
  ) {
    /** The nearest provider value. */
    const context = useGrpcContext("useGrpcMutation");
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
   * Methods whose request is empty need no `request`; any other unary method
   * takes it in the options. The query key is `[methodName]`, then the
   * request's contents when one is given, then `options.queryKey`.
   *
   * @param methodName - The name of the RPC to create the query for
   * @param args - Options to pass to the query, with `request` for methods
   * whose request isn't empty
   * @returns An instance of the `useQuery` hook designed to call the
   * specified RPC method via the gRPC Web Proxy
   *
   * @example
   * const { data: device } = useGrpcQuery("GetDevice", { request: { id } });
   */
  function useGrpcQuery<
    Method extends UnaryServiceMethods<Service>,
    Response extends MethodResponseOut<Service[Method]>,
  >(
    methodName: Method,
    ...args: Method extends EmptyServiceMethods<Service>
      ? [
          options?: Partial<
            UseGrpcQueryOptions<Service, UseGrpcMetadata, Response>
          > &
            GrpcQueryRequest<Service, Method>,
        ]
      : [
          options: Partial<
            UseGrpcQueryOptions<Service, UseGrpcMetadata, Response>
          > &
            GrpcQueryRequest<Service, Method>,
        ]
  ) {
    /** The options, which hold the request when one is needed. */
    const options:
      | (Partial<UseGrpcQueryOptions<Service, UseGrpcMetadata, Response>> & {
          request?: MethodRequestIn<Service[Method]>;
        })
      | undefined = args[0];
    /** The nearest provider value. */
    const context = useGrpcContext("useGrpcQuery");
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
      request,
      ...useQueryOptions
    } = mergeDefined({ metadata: context.metadata }, options ?? {});

    return useQuery({
      ...useQueryOptions,
      queryKey: [
        methodName,
        // A string, as query keys can't hash the bigints of 64-bit fields.
        ...(request === undefined || stableKey(request) === "{}"
          ? []
          : [stableKey(request)]),
        ...(useQueryOptions.queryKey ?? []),
      ],
      /**
       * Calls the RPC with the request, or an empty one, notifying
       * `onSuccess`/`onError`.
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
          /** The response message to the request. */
          const response = (await method(
            (request ?? {}) as MethodRequestIn<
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

  return { useGrpcMutation, useGrpcQuery } as const;
}

/**
 * The hooks `grpcQueries` adds to `createGrpc`.
 */
export type GrpcQueryHooks<
  Service extends ServiceDefinition,
  GrpcMetadata extends GrpcMetadataOf<GrpcMetadata>,
> = ReturnType<typeof createQueryHooks<Service, GrpcMetadata>>;

declare module "../factory" {
  /** Registers the expansion's hooks. */
  interface GrpcExpansions<
    Service extends ServiceDefinition,
    GrpcMetadata extends GrpcMetadataOf<GrpcMetadata>,
  > {
    /** `useGrpcMutation` and `useGrpcQuery`, from `grpcQueries`. */
    queries: GrpcQueryHooks<Service, GrpcMetadata>;
  }
}

/**
 * Adds the TanStack Query hooks to `createGrpc`: `useGrpcMutation`, which calls a
 * unary method as a mutation, and `useGrpcQuery`, which calls a unary method as a
 * query. Needs `@tanstack/react-query` and a
 * `QueryClientProvider`.
 *
 * @example
 * const { GrpcProvider, useGrpcMutation } = createGrpc(MyServiceDefinition, [grpcQueries]);
 */
export const grpcQueries: GrpcExpansion<"queries"> = {
  name: "queries",
  expand: createQueryHooks,
};
