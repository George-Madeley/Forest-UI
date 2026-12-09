/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import createGrpc, { grpcStreams } from "@forest/ui/modules/grpc";
import { grpcQueries } from "@forest/ui/modules/grpc/query";

const {
  GrpcProvider,
  useGrpcClient,
  useGrpcMethod,
  // From grpcQueries
  useGrpcMutation,
  useGrpcQuery,
  // From grpcStreams
  useGrpcStream,
  useLazyGrpcStream,
  // @ts-expect-error unknown variable
} = createGrpc(WebRpcDefinition, [grpcQueries, grpcStreams]);
