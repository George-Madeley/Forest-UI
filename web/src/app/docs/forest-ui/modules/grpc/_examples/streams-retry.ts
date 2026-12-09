import { isConnectionError } from "@forest/ui/modules/grpc";

export const retryOptions = {
  // 1s, 2s, 4s, ... up to 30s between attempts
  retryDelay: (attempt: number) => Math.min(1000 * 2 ** (attempt - 1), 30_000),
  maxRetries: 10,
  // Also retry when the device restarts the stream on purpose
  shouldRetry: (error: unknown) =>
    isConnectionError(error) ||
    (error instanceof Error && error.message.includes("ABORTED")),
};
