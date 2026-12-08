"use client";
import createGrpc, {
  createConnectionErrorMiddleware,
} from "@forest/ui/modules/grpc";
import { PropsWithChildren } from "react";

// @ts-expect-error unknown variable
const { GrpcProvider } = createGrpc(WebRpcDefinition);

// Defined once, so the client is not rebuilt on every render.
const middleware = [
  createConnectionErrorMiddleware("Could not reach the device"),
];

export default function Root({ children }: PropsWithChildren) {
  return (
    <GrpcProvider middleware={middleware} url="192.168.0.1:8082">
      {children}
    </GrpcProvider>
  );
}
