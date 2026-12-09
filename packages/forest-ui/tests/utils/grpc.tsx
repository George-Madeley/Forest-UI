import { ClientError, Metadata, Status } from "nice-grpc-common";
import type { CallOptions, ClientMiddleware } from "nice-grpc-web";
import type { TsProtoServiceDefinition } from "nice-grpc-web/lib/service-definitions/ts-proto";
import { ComponentType, PropsWithChildren } from "react";
import { vi } from "vitest";

/**
 * Mocks `nice-grpc-web` with a client factory that returns itself from `use`.
 * The real module loads its WebSocket transport, which needs the absent `ws`.
 * Use it as `vi.mock("nice-grpc-web", async () => (await import(...)).mockNiceGrpcWeb())`.
 *
 * @returns The mocked module.
 */
export function mockNiceGrpcWeb(): Record<string, unknown> {
  /** A client factory that records its middleware. */
  const factory = { use: vi.fn(() => factory), create: vi.fn() };
  return {
    createChannel: vi.fn(() => "channel"),
    createClientFactory: vi.fn(() => factory),
  };
}

/**
 * A ts-proto message type whose messages are plain objects.
 *
 * @returns The message type.
 */
const messageType = <T extends object>() => ({
  /**
   * Encodes nothing; the transport is mocked.
   *
   * @returns A writer with an empty buffer.
   */
  encode: () => ({
    /**
     * Returns the encoded bytes.
     *
     * @returns An empty buffer.
     */
    finish: () => new Uint8Array(),
  }),
  /**
   * Decodes to an empty message; the transport is mocked.
   *
   * @returns The empty message.
   */
  decode: () => ({}) as T,
  /**
   * Builds a message from a partial one.
   *
   * @param partial - The partial message.
   * @returns The message.
   */
  fromPartial: (partial: Partial<T>) => partial as T,
});

/** A ts-proto service definition with unary, empty-request and stream methods. */
export const definition = {
  name: "Greeter",
  fullName: "test.Greeter",
  methods: {
    sayHello: {
      name: "SayHello",
      requestType: messageType<{ name: string }>(),
      requestStream: false,
      responseType: messageType<{ message: string }>(),
      responseStream: false,
      options: {},
    },
    getStatus: {
      name: "GetStatus",
      requestType: messageType<Record<never, never>>(),
      requestStream: false,
      responseType: messageType<{ ok: boolean }>(),
      responseStream: false,
      options: {},
    },
    watch: {
      name: "Watch",
      requestType: messageType<{ name: string }>(),
      requestStream: false,
      responseType: messageType<{ message: string }>(),
      responseStream: true,
      options: {},
    },
  },
} as const satisfies TsProtoServiceDefinition;

/** The mocked client's methods. */
export const client = {
  sayHello: vi.fn(async (request: { name: string }) => ({
    message: `Hello ${request.name}`,
  })),
  getStatus: vi.fn(async () => ({ ok: true })),
  watch:
    vi.fn<
      (
        request: { name: string },
        options: CallOptions
      ) => AsyncIterable<{ message: string }>
    >(),
};

/** The hooks and provider under test. */

/** The metadata the tests' `createGrpc` calls accept. */
export interface TestMetadata {
  /** The default authorization. */
  authorization?: string;
  /** The tenant. */
  tenant?: string;
}

/**
 * Gets the metadata passed to a mocked client method.
 *
 * @param method - The mocked method.
 * @returns The metadata of its last call.
 */
export const lastMetadata = (method: ReturnType<typeof vi.fn>) =>
  (method.mock.lastCall?.[1] as { metadata: Metadata }).metadata;

/**
 * A middleware that passes every call on.
 *
 * @param call - The call.
 * @param options - Its options.
 * @returns The response.
 */
export const passThrough: ClientMiddleware = async function* (call, options) {
  return yield* call.next(call.request, options);
};

/**
 * Streams messages, then stays open until the call is aborted.
 *
 * @param signal - The call's signal.
 * @param messages - The messages to send.
 * @yields Each message.
 */
export async function* openStream(
  signal: AbortSignal | undefined,
  ...messages: string[]
) {
  for (const message of messages) yield { message };
  await new Promise((_, reject) =>
    signal?.addEventListener("abort", () => reject(new Error("aborted")))
  );
}

/**
 * Streams messages, then ends.
 *
 * @param messages - The messages to send.
 * @yields Each message.
 */
export async function* endedStream(...messages: string[]) {
  for (const message of messages) yield { message };
}

/**
 * A stream that fails before any message.
 *
 * @param error - The error to throw.
 * @returns The stream.
 */
// eslint-disable-next-line require-yield -- fails before yielding
export async function* failedStream(error: unknown): AsyncGenerator<{
  message: string;
}> {
  throw error;
}

/** The error a stream gets when the server is down. */
export const unavailable = new ClientError(
  "/test.Greeter/Watch",
  Status.UNAVAILABLE,
  "down"
);

/**
 * Creates a test wrapper that renders a gRPC provider with default metadata.
 *
 * @param GrpcProvider - The provider from `createGrpc`.
 * @returns The wrapper.
 */
export function grpcWrapper(
  GrpcProvider: ComponentType<
    PropsWithChildren<{ metadata?: TestMetadata; url: string }>
  >
) {
  /**
   * Renders the children in the provider.
   *
   * @param props - The children.
   * @returns The provider.
   */
  return function Wrapper(props: PropsWithChildren) {
    return (
      <GrpcProvider
        metadata={{ authorization: "Bearer token", tenant: "default" }}
        url="https://api.example"
      >
        {props.children}
      </GrpcProvider>
    );
  };
}
