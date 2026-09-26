"use client";
import createGrpc from "@forest/ui/modules/grpc";

export const { GrpcProvider, useGrpc, useGrpcClient, useGrpcQuery } =
  // @ts-expect-error unknown variable
  createGrpc(WebRpcDefinition);
