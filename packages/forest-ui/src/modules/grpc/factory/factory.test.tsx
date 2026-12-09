import {
  ClientMiddleware,
  createChannel,
  createClientFactory,
} from "nice-grpc-web";
import { PropsWithChildren } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  client,
  definition,
  grpcWrapper,
  lastMetadata,
  passThrough,
  TestMetadata,
} from "../../../../tests/utils/grpc";
import { renderHook } from "../../../../tests/utils/render";
import { grpcQueries } from "../query";
import { grpcStreams } from "../streams";
import createGrpc from "./factory";

vi.mock("nice-grpc-web", async () =>
  (await import("../../../../tests/utils/grpc")).mockNiceGrpcWeb()
);

/** The mocked client factory. */
const factory = vi.mocked(createClientFactory());

/** The provider and hooks under test, with no expansions. */
const grpc = createGrpc<TestMetadata, typeof definition>(definition);

/** Renders inside `grpc.GrpcProvider`. */
const wrapper = grpcWrapper(grpc.GrpcProvider);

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

  it("adds each expansion's hooks, built on the service and the context", () => {
    /** Watches what the streams expansion is given. */
    const expand = vi.spyOn(grpcStreams, "expand");
    /** The provider and hooks, expanded. */
    const expanded = createGrpc(definition, [grpcQueries, grpcStreams]);

    /** The core given to the expansion. */
    const core = expand.mock.lastCall?.[0];
    expect(core?.service).toHaveProperty(
      "sayHello.path",
      "/test.Greeter/SayHello"
    );
    expect(() => renderHook(() => core?.useGrpcContext("useThing"))).toThrow(
      "`useThing()` can only be used in child components of the `<GrpcProvider>` component"
    );
    expect(Object.keys(expanded).toSorted()).toEqual([
      "GrpcProvider",
      "useGrpcClient",
      "useGrpcMethod",
      "useGrpcMutation",
      "useGrpcQuery",
      "useGrpcStream",
      "useLazyGrpcStream",
    ]);
  });
});

describe("middleware", () => {
  beforeEach(() => {
    factory.create.mockReturnValue(client);
  });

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
});
