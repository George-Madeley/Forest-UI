import {
  CallOptions,
  ClientError,
  ClientMiddleware,
  ClientMiddlewareCall,
  Status,
} from "nice-grpc-common";

/**
 * The details of an `UNKNOWN` error that nice-grpc-web throws when the request
 * never reached the server: its own prefix, and the messages Firefox and
 * Chromium give a rejected `fetch`.
 */
const TRANSPORT_FAILURE = /Transport error|NetworkError|Failed to fetch/;

/**
 * Checks whether an error means the server could not be reached: an
 * `UNAVAILABLE` status, or the `UNKNOWN` status nice-grpc-web gives a request
 * that failed in the transport (e.g. a rejected `fetch` because the server is
 * down).
 *
 * @param error - The caught error.
 * @returns Whether it is a `ClientError` for a connection failure.
 */
export function isConnectionError(error: unknown): error is ClientError {
  if (!(error instanceof ClientError)) return false;
  return (
    error.code === Status.UNAVAILABLE ||
    (error.code === Status.UNKNOWN && TRANSPORT_FAILURE.test(error.details))
  );
}

/**
 * The message `getGrpcErrorMessage` gives each status unless overridden.
 */
export const defaultGrpcErrorMessages: Readonly<Record<Status, string>> = {
  [Status.OK]: "The request succeeded.",
  [Status.CANCELLED]: "The request was cancelled.",
  [Status.UNKNOWN]: "Something went wrong. Please try again.",
  [Status.INVALID_ARGUMENT]: "Some of the values given are not valid.",
  [Status.DEADLINE_EXCEEDED]: "The server took too long to respond.",
  [Status.NOT_FOUND]: "The requested item could not be found.",
  [Status.ALREADY_EXISTS]: "This item already exists.",
  [Status.PERMISSION_DENIED]: "You do not have permission to do this.",
  [Status.RESOURCE_EXHAUSTED]: "The server is busy. Please try again later.",
  [Status.FAILED_PRECONDITION]: "This cannot be done in the current state.",
  [Status.ABORTED]: "The request was interrupted. Please try again.",
  [Status.OUT_OF_RANGE]: "A value given is out of range.",
  [Status.UNIMPLEMENTED]: "The server does not support this request.",
  [Status.INTERNAL]: "The server ran into a problem.",
  [Status.UNAVAILABLE]: "Could not connect to the server.",
  [Status.DATA_LOSS]: "Data was lost or corrupted.",
  [Status.UNAUTHENTICATED]: "Please log in to continue.",
};

/**
 * Overrides for `getGrpcErrorMessage`, per status: a message, or a function of
 * the error's details (a `ClientError`'s `details`, else the error's message).
 */
export type GrpcErrorMessages = Partial<
  Record<Status, string | ((details: string, error: unknown) => string)>
>;

/**
 * Gives a message to show the user for an error thrown by a gRPC call.
 * Connection failures (see `isConnectionError`) use the `UNAVAILABLE` message,
 * and errors that are not a `ClientError` the `UNKNOWN` one.
 *
 * @param error - The caught error.
 * @param messages - Messages that replace the defaults for some statuses.
 * @returns The message for the error's status.
 */
export function getGrpcErrorMessage(
  error: unknown,
  messages: GrpcErrorMessages = {}
): string {
  /** The status whose message is used. */
  let code = Status.UNKNOWN;
  if (isConnectionError(error)) code = Status.UNAVAILABLE;
  else if (error instanceof ClientError) code = error.code;

  /** The override for the status, if any. */
  const message = messages[code] ?? defaultGrpcErrorMessages[code];
  if (typeof message === "string") return message;

  /** The error's details, as given to a message function. */
  let details = String(error);
  if (error instanceof ClientError) details = error.details;
  else if (error instanceof Error) details = error.message;
  return message(details, error);
}

/**
 * Creates a client middleware that sends the browser to another page when a
 * call (unary or streaming) fails with a status that needs it, such as
 * `UNAUTHENTICATED` to the login page. The error is still thrown to the caller.
 *
 * It does not navigate when `location.pathname` is already the page, nor again
 * to the same page while other calls fail before the navigation completes.
 *
 * @param resolve - Gives the page for a failed call's status and details, or
 * `null` to stay.
 * @param navigate - Goes to the page; `location.assign` by default. Pass the
 * router's navigation to stay in the single-page app.
 * @returns The middleware, to pass to `GrpcProvider` or `createGrpcClient`.
 */
export function createRedirectMiddleware(
  resolve: (code: Status, details: string) => string | null,
  navigate: (path: string) => void = (path) => window.location.assign(path)
): ClientMiddleware {
  /** The last navigation, and the page it was made from. */
  let last: { path: string; from: string } | null = null;

  return async function* redirectMiddleware<Request, Response>(
    call: ClientMiddlewareCall<Request, Response>,
    options: CallOptions
  ) {
    try {
      return yield* call.next(call.request, options);
    } catch (error) {
      if (error instanceof ClientError) {
        /** The page to go to, if any. */
        const path = resolve(error.code, error.details);
        /** The current page. */
        const from = window.location.pathname;
        if (
          path !== null &&
          path !== from &&
          (last?.path !== path || last.from !== from)
        ) {
          last = { path, from };
          navigate(path);
        }
      }
      throw error;
    }
  };
}

/**
 * Creates a client middleware that rethrows a connection failure reported as
 * `UNKNOWN` (see `isConnectionError`) as an `UNAVAILABLE` `ClientError` with a
 * readable message, so callers only need to check for `UNAVAILABLE`.
 *
 * @param details - The details of the rethrown error.
 * @returns The middleware, to pass to `GrpcProvider` or `createGrpcClient`.
 */
export function createConnectionErrorMiddleware(
  details = defaultGrpcErrorMessages[Status.UNAVAILABLE]
): ClientMiddleware {
  return async function* connectionErrorMiddleware<Request, Response>(
    call: ClientMiddlewareCall<Request, Response>,
    options: CallOptions
  ) {
    try {
      return yield* call.next(call.request, options);
    } catch (error) {
      if (isConnectionError(error) && error.code === Status.UNKNOWN) {
        throw new ClientError(call.method.path, Status.UNAVAILABLE, details);
      }
      throw error;
    }
  };
}
