import {
  ClientError,
  ClientMiddleware,
  ClientMiddlewareCall,
  Status,
} from "nice-grpc-common";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  createConnectionErrorMiddleware,
  createRedirectMiddleware,
  defaultGrpcErrorMessages,
  getGrpcErrorMessage,
  isConnectionError,
} from "./errors";

/** The method path of the test calls. */
const PATH = "/test.Greeter/SayHello";

/**
 * Builds a ClientError for the test method.
 *
 * @param code - The status.
 * @param details - The details.
 * @returns The error.
 */
const clientError = (code: Status, details = "") =>
  new ClientError(PATH, code, details);

/**
 * Runs a unary call through a middleware.
 *
 * @param middleware - The middleware under test.
 * @param result - The response, or an error to throw from the server.
 * @returns The response the middleware gives.
 */
async function callThrough(middleware: ClientMiddleware, result: unknown) {
  /** The unary call, whose server returns or throws `result`. */
  const call = {
    method: {
      path: PATH,
      requestStream: false,
      responseStream: false,
      options: {},
    },
    requestStream: false,
    request: {},
    responseStream: false,
    /**
     * Answers the call.
     *
     * @returns The response.
     */
    // eslint-disable-next-line require-yield -- a unary call yields nothing
    async *next() {
      if (result instanceof Error) throw result;
      return result;
    },
  } satisfies ClientMiddlewareCall<object, unknown>;
  /** The middleware's generator. */
  const generator = middleware(call, {});
  return (await generator.next()).value;
}

describe("isConnectionError", () => {
  it.each([
    clientError(Status.UNAVAILABLE),
    clientError(Status.UNKNOWN, "Transport error: TypeError"),
    clientError(
      Status.UNKNOWN,
      "Transport error: NetworkError when attempting to fetch resource."
    ),
    clientError(Status.UNKNOWN, "TypeError: Failed to fetch"),
  ])("is true for %s", (error) => {
    expect(isConnectionError(error)).toBe(true);
  });

  it.each([
    clientError(Status.UNKNOWN, "boom"),
    clientError(Status.INTERNAL, "Transport error"),
    clientError(Status.UNAUTHENTICATED),
    new Error("Failed to fetch"),
    "Failed to fetch",
    undefined,
  ])("is false for %s", (error) => {
    expect(isConnectionError(error)).toBe(false);
  });
});

describe("getGrpcErrorMessage", () => {
  it("gives the default message for the status", () => {
    expect(getGrpcErrorMessage(clientError(Status.PERMISSION_DENIED))).toBe(
      defaultGrpcErrorMessages[Status.PERMISSION_DENIED]
    );
  });

  it("gives connection failures the UNAVAILABLE message", () => {
    expect(
      getGrpcErrorMessage(clientError(Status.UNKNOWN, "Failed to fetch"), {
        [Status.UNAVAILABLE]: "Device offline",
      })
    ).toBe("Device offline");
  });

  it("gives other errors the UNKNOWN message", () => {
    expect(getGrpcErrorMessage(new Error("boom"))).toBe(
      defaultGrpcErrorMessages[Status.UNKNOWN]
    );
  });

  it("passes the details to a message function", () => {
    /** Overrides that quote the details. */
    const messages = {
      /**
       * Quotes the details.
       *
       * @param details - The error's details.
       * @returns The message.
       */
      [Status.INVALID_ARGUMENT]: (details: string) => `Invalid: ${details}`,
      /**
       * Quotes the details.
       *
       * @param details - The error's details.
       * @returns The message.
       */
      [Status.UNKNOWN]: (details: string) => `Unknown: ${details}`,
    };

    expect(
      getGrpcErrorMessage(
        clientError(Status.INVALID_ARGUMENT, "name is empty"),
        messages
      )
    ).toBe("Invalid: name is empty");
    expect(getGrpcErrorMessage(new Error("boom"), messages)).toBe(
      "Unknown: boom"
    );
    expect(getGrpcErrorMessage("text", messages)).toBe("Unknown: text");
  });
});

describe("createRedirectMiddleware", () => {
  afterEach(() => window.history.replaceState(null, "", "/"));

  /**
   * Sends UNAUTHENTICATED calls to the login page.
   *
   * @param code - The status.
   * @returns The page, or null.
   */
  const resolve = (code: Status) =>
    code === Status.UNAUTHENTICATED ? "/login" : null;

  it("passes responses through", async () => {
    /** Navigation spy. */
    const navigate = vi.fn();

    await expect(
      callThrough(createRedirectMiddleware(resolve, navigate), { ok: true })
    ).resolves.toEqual({ ok: true });
    expect(navigate).not.toHaveBeenCalled();
  });

  it("navigates once and still throws", async () => {
    /** Navigation spy. */
    const navigate = vi.fn();
    /** The middleware under test. */
    const middleware = createRedirectMiddleware(resolve, navigate);
    /** The server's error. */
    const error = clientError(Status.UNAUTHENTICATED);

    await expect(callThrough(middleware, error)).rejects.toBe(error);
    await expect(callThrough(middleware, error)).rejects.toBe(error);

    expect(navigate).toHaveBeenCalledOnce();
    expect(navigate).toHaveBeenCalledWith("/login");
  });

  it("navigates again from another page", async () => {
    /** Navigation spy. */
    const navigate = vi.fn();
    /** The middleware under test. */
    const middleware = createRedirectMiddleware(resolve, navigate);
    /** The server's error. */
    const error = clientError(Status.UNAUTHENTICATED);

    await expect(callThrough(middleware, error)).rejects.toBe(error);
    window.history.replaceState(null, "", "/settings");
    await expect(callThrough(middleware, error)).rejects.toBe(error);

    expect(navigate).toHaveBeenCalledTimes(2);
  });

  it("skips when already on the page or none is given", async () => {
    /** Navigation spy. */
    const navigate = vi.fn();
    /** The middleware under test. */
    const middleware = createRedirectMiddleware(resolve, navigate);

    await expect(
      callThrough(middleware, clientError(Status.INTERNAL))
    ).rejects.toThrow();
    await expect(callThrough(middleware, new Error("boom"))).rejects.toThrow();
    window.history.replaceState(null, "", "/login");
    await expect(
      callThrough(middleware, clientError(Status.UNAUTHENTICATED))
    ).rejects.toThrow();

    expect(navigate).not.toHaveBeenCalled();
  });

  it("uses location.assign by default", async () => {
    /** Stub of location.assign, which jsdom does not implement. */
    const assign = vi.fn();
    vi.spyOn(window, "location", "get").mockReturnValue({
      ...window.location,
      pathname: "/",
      assign,
    });

    await expect(
      callThrough(
        createRedirectMiddleware(resolve),
        clientError(Status.UNAUTHENTICATED)
      )
    ).rejects.toThrow();

    expect(assign).toHaveBeenCalledWith("/login");
    vi.restoreAllMocks();
  });
});

describe("createConnectionErrorMiddleware", () => {
  it("rethrows a transport failure as UNAVAILABLE", async () => {
    /** The rethrown error. */
    const error = await callThrough(
      createConnectionErrorMiddleware("Device offline"),
      clientError(Status.UNKNOWN, "Transport error: TypeError")
    ).catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ClientError);
    expect(error).toMatchObject({
      code: Status.UNAVAILABLE,
      details: "Device offline",
      path: PATH,
    });
  });

  it("leaves other errors and responses alone", async () => {
    /** The middleware under test. */
    const middleware = createConnectionErrorMiddleware();
    /** An error that is not a transport failure. */
    const error = clientError(Status.UNAVAILABLE, "Shutting down");

    await expect(callThrough(middleware, error)).rejects.toBe(error);
    await expect(callThrough(middleware, "response")).resolves.toBe("response");
  });
});
