import {
  createConnectionErrorMiddleware,
  createGrpcClient,
} from "@forest/ui/modules/grpc";

// @ts-expect-error unknown variable
export const systemClient = createGrpcClient(SystemServiceDefinition, {
  url: "192.168.0.1:8082",
  middleware: [createConnectionErrorMiddleware()],
});

export async function loader() {
  return await systemClient.getStatus({});
}
