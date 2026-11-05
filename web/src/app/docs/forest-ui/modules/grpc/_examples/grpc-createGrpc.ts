/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import createGrpc from "@forest/ui/modules/grpc";

const { GrpcProvider, useGrpc, useGrpcClient, useGrpcQuery } =
  // @ts-expect-error unknown variable
  createGrpc(WebRpcDefinition);
