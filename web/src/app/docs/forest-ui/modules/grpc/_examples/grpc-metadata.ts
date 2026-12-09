import createGrpc from "@forest/ui/modules/grpc";
import { grpcQueries } from "@forest/ui/modules/grpc/query";

interface AppMetadata {
  authorization?: string;
}

// Giving the metadata type means giving the service's type and the
// expansions' names too, as TypeScript infers all or none of them.
export const grpc = createGrpc<
  AppMetadata,
  // @ts-expect-error unknown variable
  typeof WebRpcDefinition,
  "queries"
  // @ts-expect-error unknown variable
>(WebRpcDefinition, [grpcQueries]);
