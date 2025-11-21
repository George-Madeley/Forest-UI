import "../overrides";

import { Metadata } from "nice-grpc-common";
import {
  Client,
  CompatServiceDefinition,
  createChannel,
  createClient,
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
  MethodRequestOut,
  MethodResponseOut,
} from "nice-grpc-web/lib/utils/methodTypes";
import { createContext, PropsWithChildren, useContext, useState } from "react";

import { useMutation, UseMutationOptions } from "@tanstack/react-query";

import { decodeProtoMessage, encodeProtoMessageJson } from "../utils/base64";

/**
 * Options that can be applied globally via the `GrpcProvider` or individually
 * via the `useGrpc()` hook
 */
export interface GrpcProviderOptions {
  /**
   * Whether to use the gRPC Web Proxy
   */
  useProxy?: boolean;
  /**
   * If using proxy, the URL of the proxy endpoint to make the gRPC request to
   */
  proxyUrl?: string;
  /**
   * If not using proxy, the URL of the API endpoint to make the HTTP request to
   */
  apiUrl?: string;
  /**
   * Metadata to pass to the request
   */
  metadata?: Record<string, string | undefined>;
}

/**
 * The gRPC Context
 */
export interface GrpcContext<Service extends ServiceDefinition>
  extends GrpcProviderOptions {
  /**
   * The gRPC Web Client instance
   */
  client: Client<Service>;
}

/**
 * Options for the `useGrpc()` hook. Extends the `UseMutationOptions` allowing
 * you to use the same options as the `useMutation` hook.
 */
export interface UseGrpcOptions<Request = void, Response = unknown>
  extends ExplicitOmit<
      UseMutationOptions<Response, Error, Request, unknown>,
      "mutationFn"
    >,
    GrpcProviderOptions {}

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
  CompatService extends CompatServiceDefinition,
>(compatService: CompatService) {
  // The provided service may be implement the TsProto service interface, the
  // gRPC Web service interface, the Nice gRPC service interface. This section
  // of code identifies which interface the service implements then converts the
  // services to the Nice gRPC service ensuring that they are a common structure
  type Service =
    NormalizedServiceDefinition<CompatService> extends ServiceDefinition
      ? NormalizedServiceDefinition<CompatService>
      : never;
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
  const grpcContext = createContext<GrpcContext<Service> | undefined>(
    undefined
  );

  /**
   * gRPC Context provider. This create an instance of the gRPC web client and
   * provides it to all children components so the `iseGrpc` hook can access the
   * client and make proxy-based gRPC calls
   * @param props - global default options for the `useGrpc` hook
   * @returns The context provider component
   */
  function GrpcProvider(props: PropsWithChildren<GrpcProviderOptions>) {
    const { children, proxyUrl, ...grpcProviderOptions } = props;

    // eslint-disable-next-line react/hook-use-state
    const [grpcClient] = useState<Client<Service>>(
      createClient(service, createChannel(proxyUrl ?? ""))
    );

    return (
      <grpcContext.Provider
        value={{
          client: grpcClient,
          ...grpcProviderOptions,
        }}
      >
        {children}
      </grpcContext.Provider>
    );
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
    Method extends keyof Service,
    Request extends MethodRequestOut<Service[Method]>,
    Response extends MethodResponseOut<Service[Method]>,
  >(
    methodName: Method,
    options?: Partial<
      UseGrpcOptions<[Request] | [Request, UseGrpcMetadata], Response>
    >
  ) {
    const context = useContext(grpcContext);

    if (context === undefined) {
      throw new Error(
        "`useGrpc()` can only be used in child components of the `<GrpcProvider>` component"
      );
    }

    const client = context.client;
    const {
      useProxy,
      apiUrl,
      metadata: defaultMetadata,
      ...useMutationOptions
    } = Object.merge(context, options ?? {});

    if (!useProxy && apiUrl === undefined) {
      throw new Error(
        "You cannot set `useProxy` to false if `grpcApi` is undefined"
      );
    }

    return useMutation({
      ...useMutationOptions,
      mutationKey: [methodName, ...(useMutationOptions.mutationKey ?? [])],
      mutationFn: async (
        value: [Request] | [Request, UseGrpcMetadata]
      ): Promise<Response> => {
        let request: Request;
        let grpcMetadata: UseGrpcMetadata | null = null;
        if (value.length == 2) {
          [request, grpcMetadata] = value;
        } else {
          [request] = value;
        }

        if (useProxy) {
          const key = methodName as keyof Client<Service>;
          const method = client[key];
          const metadata = new Metadata({
            ...defaultMetadata,
            ...grpcMetadata,
          } as Record<string, string>);
          const response = await method(request, { metadata });
          return response as Response;
        } else if (apiUrl) {
          const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
              ...defaultMetadata,
              ...grpcMetadata,
              "Content-Type": "application/json",
            },
            body: encodeProtoMessageJson(request),
          });
          const parsed = await response.json();
          return decodeProtoMessage<Response>(parsed);
        } else {
          throw new Error(
            "You must either use the gRPC Web Proxy or provide an API URL if you wish to make gRPC requests"
          );
        }
      },
    });
  }

  return {
    GrpcProvider,
    useGrpc,
  } as const;
}
