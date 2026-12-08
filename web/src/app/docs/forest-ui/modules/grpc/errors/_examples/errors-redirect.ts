import { createRedirectMiddleware } from "@forest/ui/modules/grpc";
import { Status } from "nice-grpc-common";

export const redirectMiddleware = createRedirectMiddleware((code, details) => {
  switch (code) {
    case Status.UNAUTHENTICATED:
      return "/auth/login";
    case Status.PERMISSION_DENIED:
      return "/forbidden";
    case Status.FAILED_PRECONDITION:
      return details === "setup_required" ? "/auth/setup" : null;
    default:
      return null;
  }
});
