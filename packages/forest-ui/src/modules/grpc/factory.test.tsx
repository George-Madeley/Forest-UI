import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ClientError, Metadata, Status } from "nice-grpc-common";
import {
  CallOptions,
  ClientMiddleware,
  createChannel,
  createClientFactory,
} from "nice-grpc-web";
import type { TsProtoServiceDefinition } from "nice-grpc-web/lib/service-definitions/ts-proto";
import { PropsWithChildren } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { act, renderHook, waitFor } from "../../../tests/utils/render";
import { createGrpcClient } from "./client";
import createGrpc from "./factory";

// The real module loads its WebSocket transport, which needs the absent `ws`.
vi.mock("nice-grpc-web", () => {
  /** A client factory that records its middleware. */
  const factory = { use: vi.fn(() => factory), create: vi.fn() };
  return {
    createChannel: vi.fn(() => "channel"),
    createClientFactory: vi.fn(() => factory),
  };
});

/** The mocked client factory. */
const factory = vi.mocked(createClientFactory());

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
const definition = {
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
const client = {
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
const grpc = createGrpc<
  { authorization?: string; tenant?: string },
  typeof definition
>(definition);

/**
 * Provides a query client and a GrpcProvider with default metadata.
 *
 * @param props - The children.
 * @returns The children inside both providers.
 */
function wrapper(props: PropsWithChildren) {
  return (
    <QueryClientProvider
      client={
        new QueryClient({ defaultOptions: { queries: { retry: false } } })
      }
    >
      <grpc.GrpcProvider
        metadata={{ authorization: "Bearer token", tenant: "default" }}
        url="https://api.example"
      >
        {props.children}
      </grpc.GrpcProvider>
    </QueryClientProvider>
  );
}

/**
 * Gets the metadata passed to a mocked client method.
 *
 * @param method - The mocked method.
 * @returns The metadata of its last call.
 */
const lastMetadata = (method: ReturnType<typeof vi.fn>) =>
  (method.mock.lastCall?.[1] as { metadata: Metadata }).metadata;

describe("createGrpc", () => {
  beforeEach(() => {
    factory.create.mockReturnValue(client);
  });

  it("builds the client from the URL with the normalised service", () => {
    renderHook(() => grpc.useGrpcClient(), { wrapper });

    expect(createChannel).toHaveBeenCalledWith(
      "https://api.example",
      undefined
    );
    /** The service definition passed to createClient. */
    const service = factory.create.mock.lastCall?.[0] as Record<
      string,
      { path: string; responseStream: boolean }
    >;
    expect(service.sayHello.path).toBe("/test.Greeter/SayHello");
    expect(service.watch.responseStream).toBe(true);
  });

  it("useGrpcClient returns the client and throws outside the provider", () => {
    expect(
      renderHook(() => grpc.useGrpcClient(), { wrapper }).result.current
    ).toBe(client);
    expect(() => renderHook(() => grpc.useGrpcClient())).toThrow(
      /GrpcProvider/
    );
  });

  it("useGrpcMethod merges provider, hook and call metadata, later winning", async () => {
    /** The rendered hook. */
    const { result } = renderHook(
      () => grpc.useGrpcMethod("sayHello", { metadata: { tenant: "hook" } }),
      { wrapper }
    );

    await expect(
      result.current({ name: "Ada" }, { authorization: "Bearer call" })
    ).resolves.toEqual({ message: "Hello Ada" });

    expect(client.sayHello).toHaveBeenCalledWith(
      { name: "Ada" },
      expect.anything()
    );
    expect(lastMetadata(client.sayHello).get("authorization")).toBe(
      "Bearer call"
    );
    expect(lastMetadata(client.sayHello).get("tenant")).toBe("hook");
  });

  it("useGrpc runs the method as a mutation", async () => {
    /** The rendered hook. */
    const { result } = renderHook(() => grpc.useGrpc("sayHello"), { wrapper });

    await act(() => result.current.mutateAsync([{ name: "Grace" }]));

    await waitFor(() =>
      expect(result.current.data).toEqual({ message: "Hello Grace" })
    );
    expect(lastMetadata(client.sayHello).get("tenant")).toBe("default");
  });

  it("useGrpc passes per-call metadata", async () => {
    /** The rendered hook. */
    const { result } = renderHook(() => grpc.useGrpc("sayHello"), { wrapper });

    await act(() =>
      result.current.mutateAsync([{ name: "Linus" }, { tenant: "call" }])
    );

    expect(lastMetadata(client.sayHello).get("tenant")).toBe("call");
  });

  it("useGrpcQuery fetches with an empty request and reports success", async () => {
    /** Success callback. */
    const onSuccess = vi.fn();
    /** The rendered hook. */
    const { result } = renderHook(
      () => grpc.useGrpcQuery("getStatus", { onSuccess }),
      { wrapper }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual({ ok: true });
    expect(client.getStatus).toHaveBeenCalledWith({}, expect.anything());
    expect(onSuccess).toHaveBeenCalledWith({ ok: true });
  });

  it("useGrpcQuery reports errors", async () => {
    client.getStatus.mockRejectedValueOnce(new Error("unavailable"));
    /** Error callback. */
    const onError = vi.fn();
    /** The rendered hook. */
    const { result } = renderHook(
      () => grpc.useGrpcQuery("getStatus", { onError }),
      { wrapper }
    );

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(onError).toHaveBeenCalledWith(new Error("unavailable"));
  });
});

/**
 * A middleware that passes every call on.
 *
 * @param call - The call.
 * @param options - Its options.
 * @returns The response.
 */
const passThrough: ClientMiddleware = async function* (call, options) {
  return yield* call.next(call.request, options);
};

describe("middleware", () => {
  it("GrpcProvider applies its middleware in order", () => {
    /** A second middleware. */
    const second: ClientMiddleware = async function* (call, options) {
      return yield* call.next(call.request, options);
    };
    /** Middleware list, stable across renders. */
    const middleware = [passThrough, second];

    renderHook(() => grpc.useGrpcClient(), {
      /**
       * Provides the middleware.
       *
       * @param props - The children.
       * @returns The provider.
       */
      wrapper: (props: PropsWithChildren) => (
        <grpc.GrpcProvider middleware={middleware} url="https://api.example">
          {props.children}
        </grpc.GrpcProvider>
      ),
    });

    expect(factory.use.mock.calls).toEqual([[passThrough], [second]]);
  });

  it("createGrpcClient builds with the URL, transport and middleware", () => {
    /** A transport stub. */
    const transport = vi.fn();
    /** Default call options. */
    const defaultCallOptions = {
      "*": { signal: new AbortController().signal },
    };
    factory.create.mockReturnValue(client);

    expect(
      createGrpcClient(definition, {
        url: "https://device.local",
        transport,
        middleware: [passThrough],
        defaultCallOptions,
      })
    ).toBe(client);
    expect(createChannel).toHaveBeenCalledWith(
      "https://device.local",
      transport
    );
    expect(factory.use).toHaveBeenCalledWith(passThrough);
    expect(factory.create).toHaveBeenCalledWith(
      definition,
      "channel",
      defaultCallOptions
    );
  });

  it("createGrpcClient works without middleware", () => {
    createGrpcClient(definition, { url: "https://device.local" });

    expect(factory.use).not.toHaveBeenCalled();
  });
});

/**
 * Streams messages, then stays open until the call is aborted.
 *
 * @param signal - The call's signal.
 * @param messages - The messages to send.
 * @yields Each message.
 */
async function* openStream(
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
async function* endedStream(...messages: string[]) {
  for (const message of messages) yield { message };
}

/**
 * A stream that fails before any message.
 *
 * @param error - The error to throw.
 * @returns The stream.
 */
// eslint-disable-next-line require-yield -- fails before yielding
async function* failedStream(error: unknown): AsyncGenerator<{
  message: string;
}> {
  throw error;
}

/** The error a stream gets when the server is down. */
const unavailable = new ClientError(
  "/test.Greeter/Watch",
  Status.UNAVAILABLE,
  "down"
);

describe("useGrpcStream", () => {
  beforeEach(() => {
    factory.create.mockReturnValue(client);
    client.watch.mockImplementation((_, options) =>
      openStream(options.signal, "a", "b")
    );
  });

  it("keeps the latest message and calls onMessage", async () => {
    /** Message callback. */
    const onMessage = vi.fn();
    /** The rendered hook. */
    const { result } = renderHook(
      () =>
        grpc.useGrpcStream(
          "watch",
          { name: "cam" },
          { onMessage, metadata: { tenant: "hook" } }
        ),
      { wrapper }
    );

    expect(result.current.status).toBe("connecting");
    await waitFor(() =>
      expect(result.current.latest).toEqual({ message: "b" })
    );
    expect(result.current.status).toBe("open");
    expect(onMessage).toHaveBeenCalledTimes(2);
    expect(client.watch).toHaveBeenCalledWith(
      { name: "cam" },
      expect.anything()
    );
    /** The call's metadata. */
    const metadata = client.watch.mock.lastCall?.[1].metadata;
    expect(metadata?.get("tenant")).toBe("hook");
    expect(metadata?.get("authorization")).toBe("Bearer token");
  });

  it("is closed when the server ends the stream", async () => {
    client.watch.mockImplementation(() => endedStream("a"));
    /** The rendered hook. */
    const { result } = renderHook(
      () => grpc.useGrpcStream("watch", { name: "cam" }),
      { wrapper }
    );

    await waitFor(() => expect(result.current.status).toBe("closed"));
    expect(result.current.latest).toEqual({ message: "a" });
  });

  it("retries connection errors", async () => {
    client.watch
      .mockImplementationOnce(() => failedStream(unavailable))
      .mockImplementationOnce(() => endedStream("a"));
    /** Gives each retry's delay. */
    const retryDelay = vi.fn(() => 0);
    /** Statuses seen, in order. */
    const statuses: string[] = [];
    /** The rendered hook. */
    const { result } = renderHook(
      () => {
        /** The hook's state. */
        const stream = grpc.useGrpcStream(
          "watch",
          { name: "cam" },
          { retryDelay }
        );
        if (statuses.at(-1) !== stream.status) statuses.push(stream.status);
        return stream;
      },
      { wrapper }
    );

    await waitFor(() => expect(result.current.status).toBe("closed"));
    expect(statuses).toContain("retrying");
    expect(retryDelay).toHaveBeenCalledWith(1, unavailable);
    expect(client.watch).toHaveBeenCalledTimes(2);
  });

  it("does not retry other errors", async () => {
    /** An error that is not a connection failure. */
    const error = new ClientError("/test.Greeter/Watch", Status.INTERNAL, "x");
    client.watch.mockImplementation(() => failedStream(error));
    /** The rendered hook. */
    const { result } = renderHook(
      () => grpc.useGrpcStream("watch", { name: "cam" }),
      { wrapper }
    );

    await waitFor(() => expect(result.current.status).toBe("error"));
    expect(result.current.error).toBe(error);
    expect(client.watch).toHaveBeenCalledOnce();
  });

  it("stops after maxRetries, or as shouldRetry says", async () => {
    client.watch.mockImplementation(() => failedStream(unavailable));
    /** The rendered hook. */
    const { result } = renderHook(
      () =>
        grpc.useGrpcStream(
          "watch",
          { name: "cam" },
          { maxRetries: 2, retryDelay: 0 }
        ),
      { wrapper }
    );

    await waitFor(() => expect(result.current.status).toBe("error"));
    expect(client.watch).toHaveBeenCalledTimes(3);

    client.watch.mockClear();
    /** The hook with retries turned off. */
    const noRetry = renderHook(
      () =>
        grpc.useGrpcStream(
          "watch",
          { name: "cam" },
          {
            /**
             * Retries nothing.
             *
             * @returns False.
             */
            shouldRetry: () => false,
          }
        ),
      { wrapper }
    );
    await waitFor(() => expect(noRetry.result.current.status).toBe("error"));
    expect(client.watch).toHaveBeenCalledOnce();
  });

  it("waits retryDelay before retrying, and stops waiting on unmount", async () => {
    vi.useFakeTimers();
    client.watch.mockImplementation(() => failedStream(unavailable));
    /** The rendered hook. */
    const { result, unmount } = renderHook(
      () => grpc.useGrpcStream("watch", { name: "cam" }),
      { wrapper }
    );

    await act(() => vi.advanceTimersByTimeAsync(0));
    expect(result.current.status).toBe("retrying");
    await act(() => vi.advanceTimersByTimeAsync(999));
    expect(client.watch).toHaveBeenCalledOnce();
    await act(() => vi.advanceTimersByTimeAsync(1));
    expect(client.watch).toHaveBeenCalledTimes(2);

    unmount();
    await vi.advanceTimersByTimeAsync(5000);
    expect(client.watch).toHaveBeenCalledTimes(2);
    vi.useRealTimers();
  });

  it("skips repeated messages within dedupeMs", async () => {
    client.watch.mockImplementation(() => endedStream("a", "a", "b", "B", "c"));
    /** Message callback. */
    const onMessage = vi.fn();
    /** The rendered hook. */
    const { result } = renderHook(
      () =>
        grpc.useGrpcStream(
          "watch",
          { name: "cam" },
          {
            onMessage,
            dedupeMs: 60_000,
            /**
             * Compares messages case-insensitively.
             *
             * @param message - The message.
             * @returns The key.
             */
            dedupeKey: (message) => message.message.toLowerCase(),
          }
        ),
      { wrapper }
    );

    await waitFor(() => expect(result.current.status).toBe("closed"));
    expect(onMessage.mock.calls).toEqual([
      [{ message: "a" }],
      [{ message: "b" }],
      [{ message: "c" }],
    ]);
  });

  it("forgets messages older than dedupeMs", async () => {
    /** The clock, moved on between messages. */
    const now = vi.spyOn(Date, "now").mockReturnValue(0);
    client.watch.mockImplementation(async function* () {
      yield { message: "a" };
      now.mockReturnValue(1000);
      yield { message: "a" };
    });
    /** Message callback. */
    const onMessage = vi.fn();
    /** The rendered hook. */
    const { result } = renderHook(
      () =>
        grpc.useGrpcStream(
          "watch",
          { name: "cam" },
          { onMessage, dedupeMs: 1000 }
        ),
      { wrapper }
    );

    await waitFor(() => expect(result.current.status).toBe("closed"));
    expect(onMessage).toHaveBeenCalledTimes(2);
  });

  it("aborts on unmount", async () => {
    /** The rendered hook. */
    const { result, unmount } = renderHook(
      () => grpc.useGrpcStream("watch", { name: "cam" }),
      { wrapper }
    );
    await waitFor(() => expect(result.current.status).toBe("open"));

    unmount();

    expect(client.watch.mock.lastCall?.[1].signal?.aborted).toBe(true);
  });

  it("reopens only when the request changes by value", async () => {
    /** The rendered hook. */
    const { result, rerender } = renderHook(
      (props: { name: string }) => grpc.useGrpcStream("watch", { ...props }),
      { wrapper, initialProps: { name: "cam" } }
    );
    await waitFor(() => expect(result.current.status).toBe("open"));

    rerender({ name: "cam" });
    expect(client.watch).toHaveBeenCalledOnce();

    rerender({ name: "door" });
    await waitFor(() => expect(client.watch).toHaveBeenCalledTimes(2));
    expect(client.watch.mock.calls[0][1].signal?.aborted).toBe(true);
    expect(client.watch.mock.lastCall?.[0]).toEqual({ name: "door" });
  });

  it("restart reopens a closed stream", async () => {
    client.watch.mockImplementation(() => endedStream("a"));
    /** The rendered hook. */
    const { result } = renderHook(
      () => grpc.useGrpcStream("watch", { name: "cam" }),
      { wrapper }
    );
    await waitFor(() => expect(result.current.status).toBe("closed"));

    act(() => result.current.restart());

    await waitFor(() => expect(client.watch).toHaveBeenCalledTimes(2));
  });

  it("does not open while disabled", () => {
    /** The rendered hook. */
    const { result } = renderHook(
      () => grpc.useGrpcStream("watch", { name: "cam" }, { enabled: false }),
      { wrapper }
    );

    expect(result.current.status).toBe("closed");
    expect(client.watch).not.toHaveBeenCalled();
  });

  it("throws outside the provider", () => {
    expect(() =>
      renderHook(() => grpc.useGrpcStream("watch", { name: "cam" }))
    ).toThrow(/GrpcProvider/);
  });

  it("only accepts server-streaming methods", () => {
    expect(() =>
      renderHook(() =>
        // @ts-expect-error -- sayHello is unary
        grpc.useGrpcStream("sayHello", { name: "cam" })
      )
    ).toThrow(/GrpcProvider/);
  });
});
