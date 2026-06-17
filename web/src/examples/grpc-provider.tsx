import createGrpc from "@forest/ui/modules/grpc";
import Outlet from "react-router";

const { GrpcProvider } = createGrpc(WebRpcDefinition);

export default function root() {
  return (
    <GrpcProvider url="192.168.0.1:8082">
      <Outlet />
    </GrpcProvider>
  );
}
