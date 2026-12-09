import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createClientFactory } from "nice-grpc-web";
import { PropsWithChildren } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  client,
  definition,
  grpcWrapper,
  lastMetadata,
  TestMetadata,
} from "../../../../tests/utils/grpc";
import { act, renderHook, waitFor } from "../../../../tests/utils/render";
import createGrpc from "../factory";
import { grpcQueries } from "./query";

vi.mock("nice-grpc-web", async () =>
  (await import("../../../../tests/utils/grpc")).mockNiceGrpcWeb()
);

/** The mocked client factory. */
const factory = vi.mocked(createClientFactory());

/** The provider and query hooks under test. */
const grpc = createGrpc<TestMetadata, typeof definition, "queries">(
  definition,
  [grpcQueries]
);

/** Renders inside `grpc.GrpcProvider`. */
const GrpcWrapper = grpcWrapper(grpc.GrpcProvider);

/**
 * Provides a query client and the gRPC provider.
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
      <GrpcWrapper>{props.children}</GrpcWrapper>
    </QueryClientProvider>
  );
}

describe("grpcQueries", () => {
  beforeEach(() => {
    factory.create.mockReturnValue(client);
  });

  it("useGrpcMutation runs the method as a mutation", async () => {
    /** The rendered hook. */
    const { result } = renderHook(() => grpc.useGrpcMutation("sayHello"), {
      wrapper,
    });

    await act(() => result.current.mutateAsync([{ name: "Grace" }]));

    await waitFor(() =>
      expect(result.current.data).toEqual({ message: "Hello Grace" })
    );
    expect(lastMetadata(client.sayHello).get("tenant")).toBe("default");
  });

  it("useGrpcMutation passes per-call metadata", async () => {
    /** The rendered hook. */
    const { result } = renderHook(() => grpc.useGrpcMutation("sayHello"), {
      wrapper,
    });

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

  it("throws outside the provider", () => {
    expect(() => renderHook(() => grpc.useGrpcMutation("sayHello"))).toThrow(
      /`useGrpcMutation\(\)`.*GrpcProvider/
    );
    expect(() => renderHook(() => grpc.useGrpcQuery("getStatus"))).toThrow(
      /`useGrpcQuery\(\)`.*GrpcProvider/
    );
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
