import createGrpc from "@forest-ui/modules/grpc";

export const { GrpcProvider, useGrpc, useGrpcClient, useGrpcQuery } =
  createGrpc(WebRpcDefinition);
