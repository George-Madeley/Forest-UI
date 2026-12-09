import createGrpc, {
  GrpcCore,
  GrpcExpansion,
  GrpcMetadataOf,
} from "@forest/ui/modules/grpc";
import { ServiceDefinition } from "nice-grpc-web";

function createUrlHooks<
  Service extends ServiceDefinition,
  Metadata extends GrpcMetadataOf<Metadata>,
>(core: GrpcCore<Service, Metadata>) {
  function useGrpcUrl() {
    return core.useGrpcContext("useGrpcUrl").url;
  }
  return { useGrpcUrl };
}

declare module "@forest/ui/modules/grpc" {
  interface GrpcExpansions<
    Service extends ServiceDefinition,
    GrpcMetadata extends GrpcMetadataOf<GrpcMetadata>,
  > {
    url: ReturnType<typeof createUrlHooks<Service, GrpcMetadata>>;
  }
}

export const grpcUrl: GrpcExpansion<"url"> = {
  name: "url",
  expand: createUrlHooks,
};

// @ts-expect-error unknown variable
export const { useGrpcUrl } = createGrpc(WebRpcDefinition, [grpcUrl]);
