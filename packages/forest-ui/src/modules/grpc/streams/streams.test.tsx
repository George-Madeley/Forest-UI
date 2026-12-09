import { ClientError, Status } from "nice-grpc-common";
import { createClientFactory } from "nice-grpc-web";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  client,
  definition,
  endedStream,
  failedStream,
  grpcWrapper,
  openStream,
  TestMetadata,
  unavailable,
} from "../../../../tests/utils/grpc";
import { act, renderHook, waitFor } from "../../../../tests/utils/render";
import createGrpc from "../factory";
import { grpcStreams } from "./streams";

vi.mock("nice-grpc-web", async () =>
  (await import("../../../../tests/utils/grpc")).mockNiceGrpcWeb()
);

/** The mocked client factory. */
const factory = vi.mocked(createClientFactory());

/** The provider and stream hooks under test. */
const grpc = createGrpc<TestMetadata, typeof definition, "streams">(
  definition,
  [grpcStreams]
);

/** Renders inside `grpc.GrpcProvider`. */
const wrapper = grpcWrapper(grpc.GrpcProvider);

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

describe("useLazyGrpcStream", () => {
  beforeEach(() => {
    factory.create.mockReturnValue(client);
    client.watch.mockImplementation((_, options) =>
      openStream(options.signal, "a", "b")
    );
  });

  it("is idle and makes no call until started", () => {
    /** The rendered hook. */
    const { result } = renderHook(() => grpc.useLazyGrpcStream("watch"), {
      wrapper,
    });

    expect(result.current.status).toBe("idle");
    expect(result.current.latest).toBeUndefined();
    expect(client.watch).not.toHaveBeenCalled();
  });

  it("opens on start with the merged metadata, and calls onMessage", async () => {
    /** Message callback. */
    const onMessage = vi.fn();
    /** The rendered hook. */
    const { result } = renderHook(
      () =>
        grpc.useLazyGrpcStream("watch", {
          onMessage,
          metadata: { tenant: "hook" },
        }),
      { wrapper }
    );

    act(() => result.current.start({ name: "cam" }, { authorization: "call" }));

    await waitFor(() =>
      expect(result.current.latest).toEqual({ message: "b" })
    );
    expect(result.current.status).toBe("open");
    expect(onMessage).toHaveBeenCalledTimes(2);
    expect(client.watch.mock.lastCall?.[0]).toEqual({ name: "cam" });
    /** The call's metadata. */
    const metadata = client.watch.mock.lastCall?.[1].metadata;
    expect(metadata?.get("tenant")).toBe("hook");
    expect(metadata?.get("authorization")).toBe("call");
  });

  it("stop aborts the call and closes the stream", async () => {
    /** The rendered hook. */
    const { result } = renderHook(() => grpc.useLazyGrpcStream("watch"), {
      wrapper,
    });

    act(() => result.current.start({ name: "cam" }));
    await waitFor(() => expect(result.current.status).toBe("open"));
    act(() => result.current.stop());

    expect(result.current.status).toBe("closed");
    expect(client.watch.mock.lastCall?.[1].signal?.aborted).toBe(true);
  });

  it("start aborts the open call and reopens, even for the same request", async () => {
    /** The rendered hook. */
    const { result } = renderHook(() => grpc.useLazyGrpcStream("watch"), {
      wrapper,
    });

    act(() => result.current.start({ name: "cam" }));
    await waitFor(() => expect(result.current.status).toBe("open"));
    act(() => result.current.start({ name: "cam" }));

    await waitFor(() => expect(client.watch).toHaveBeenCalledTimes(2));
    expect(client.watch.mock.calls[0][1].signal?.aborted).toBe(true);
  });

  it("retries connection errors and reports other errors", async () => {
    /** An error that is not a connection failure. */
    const error = new ClientError("/test.Greeter/Watch", Status.INTERNAL, "x");
    client.watch
      .mockImplementationOnce(() => failedStream(unavailable))
      .mockImplementationOnce(() => failedStream(error));
    /** The rendered hook. */
    const { result } = renderHook(
      () => grpc.useLazyGrpcStream("watch", { retryDelay: 0 }),
      { wrapper }
    );

    act(() => result.current.start({ name: "cam" }));

    await waitFor(() => expect(result.current.status).toBe("error"));
    expect(result.current.error).toBe(error);
    expect(client.watch).toHaveBeenCalledTimes(2);
  });

  it("aborts on unmount", async () => {
    /** The rendered hook. */
    const { result, unmount } = renderHook(
      () => grpc.useLazyGrpcStream("watch"),
      { wrapper }
    );

    act(() => result.current.start({ name: "cam" }));
    await waitFor(() => expect(result.current.status).toBe("open"));
    unmount();

    expect(client.watch.mock.lastCall?.[1].signal?.aborted).toBe(true);
  });

  it("throws outside the provider", () => {
    expect(() => renderHook(() => grpc.useLazyGrpcStream("watch"))).toThrow(
      /`useLazyGrpcStream\(\)`.*GrpcProvider/
    );
  });

  it("only accepts server-streaming methods", () => {
    expect(() =>
      renderHook(() =>
        // @ts-expect-error -- sayHello is unary
        grpc.useLazyGrpcStream("sayHello")
      )
    ).toThrow(/GrpcProvider/);
  });
});
