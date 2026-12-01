import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Metadata } from "nice-grpc-common";
import { createChannel, createClient } from "nice-grpc-web";
import type { TsProtoServiceDefinition } from "nice-grpc-web/lib/service-definitions/ts-proto";
import { PropsWithChildren } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { act, renderHook, waitFor } from "../../../tests/utils/render";
import createGrpc from "./grpc";

// The real module loads its WebSocket transport, which needs the absent `ws`.
vi.mock("nice-grpc-web", () => ({
  createChannel: vi.fn(() => "channel"),
  createClient: vi.fn(),
}));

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
  watch: vi.fn(),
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
    vi.mocked(createClient).mockReturnValue(client as never);
  });

  it("builds the client from the URL with the normalised service", () => {
    renderHook(() => grpc.useGrpcClient(), { wrapper });

    expect(createChannel).toHaveBeenCalledWith(
      "https://api.example",
      undefined
    );
    /** The service definition passed to createClient. */
    const service = vi.mocked(createClient).mock.lastCall?.[0] as Record<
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
