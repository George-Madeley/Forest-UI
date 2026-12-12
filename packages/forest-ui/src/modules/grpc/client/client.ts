import {
  Client,
  ClientFactory,
  ClientMiddleware,
  CompatServiceDefinition,
  createChannel,
  createClientFactory,
  DefaultCallOptions,
  NormalizedServiceDefinition,
} from "nice-grpc-web";
import type {
  Frame,
  TransportParams,
} from "nice-grpc-web/lib/client/Transport.js";

/**
 * Options for `createGrpcClient`, and the client options of `GrpcProvider`.
 */
export interface GrpcClientOptions<Service extends CompatServiceDefinition> {
  /**
   * The URL of the endpoint to make the gRPC request to
   */
  url: string;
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
  /**
   * Client middleware that every call, unary or streaming, passes through.
   * The first in the list is the outermost: it sees the call first and its
   * errors last.
   */
  middleware?: readonly ClientMiddleware[];
}

/**
 * Creates a nice-grpc-web client for a service outside React, with the same
 * options as `GrpcProvider`, for calls made from loaders, workers or plain
 * functions.
 *
 * @param definition - The service definition (ts-proto, grpc-web or nice-grpc).
 * @param options - The URL, transport, default call options and middleware.
 * @returns The client.
 */
export function createGrpcClient<Service extends CompatServiceDefinition>(
  definition: Service,
  options: GrpcClientOptions<Service>
): Client<Service> {
  /** A factory with every middleware applied. */
  const factory = (options.middleware ?? []).reduce<ClientFactory>(
    (current, middleware) => current.use(middleware),
    createClientFactory()
  );
  return factory.create(
    definition,
    createChannel(options.url, options.transport),
    options.defaultCallOptions
  );
}
