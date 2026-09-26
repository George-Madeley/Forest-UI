"use client";
import createGrpc from "@forest/ui/modules/grpc";
import { PropsWithChildren } from "react";

// @ts-expect-error unknown variable
const { GrpcProvider } = createGrpc(WebRpcDefinition);

export default function root({ children }: PropsWithChildren) {
  return <GrpcProvider url="192.168.0.1:8082">{children}</GrpcProvider>;
}
