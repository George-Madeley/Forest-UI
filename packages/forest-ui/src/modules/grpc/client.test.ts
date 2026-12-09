import {
  ClientMiddleware,
  createChannel,
  createClientFactory,
} from "nice-grpc-web";
import { describe, expect, it, vi } from "vitest";

import { createGrpcClient } from "./client";

/** A client factory that returns itself from `use`, recording the middleware. */
const factory = vi.hoisted(() => {
  /** The factory. */
  const value = {
    use: vi.fn((): unknown => value),
    create: vi.fn(() => "client"),
  };
  return value;
});

// The real module loads its WebSocket transport, which needs the absent `ws`.
vi.mock("nice-grpc-web", () => ({
  createChannel: vi.fn(() => "channel"),
  createClientFactory: vi.fn(() => factory),
}));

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

/** A second middleware. */
const second: ClientMiddleware = async function* (call, options) {
  return yield* call.next(call.request, options);
};

/** A service definition; the factory is mocked, so its shape is irrelevant. */
const definition = { name: "Greeter", fullName: "test.Greeter", methods: {} };

describe("createGrpcClient", () => {
  it("creates the client on a channel for the URL", () => {
    expect(createGrpcClient(definition, { url: "https://device.local" })).toBe(
      "client"
    );
    expect(createClientFactory).toHaveBeenCalledOnce();
    expect(createChannel).toHaveBeenCalledWith(
      "https://device.local",
      undefined
    );
    expect(factory.use).not.toHaveBeenCalled();
    expect(factory.create).toHaveBeenCalledWith(
      definition,
      "channel",
      undefined
    );
  });

  it("passes the transport and default call options", () => {
    /** A transport stub. */
    const transport = vi.fn();
    /** Default call options. */
    const defaultCallOptions = {
      "*": { signal: new AbortController().signal },
    };

    createGrpcClient(definition, {
      url: "https://device.local",
      transport,
      defaultCallOptions,
    });

    expect(createChannel).toHaveBeenCalledWith(
      "https://device.local",
      transport
    );
    expect(factory.create).toHaveBeenCalledWith(
      definition,
      "channel",
      defaultCallOptions
    );
  });

  it("applies the middleware in order before creating the client", () => {
    createGrpcClient(definition, {
      url: "https://device.local",
      middleware: [passThrough, second],
    });

    expect(factory.use.mock.calls).toEqual([[passThrough], [second]]);
    expect(factory.create).toHaveBeenCalledOnce();
    expect(factory.use.mock.invocationCallOrder[1]).toBeLessThan(
      factory.create.mock.invocationCallOrder[0]
    );
  });
});
