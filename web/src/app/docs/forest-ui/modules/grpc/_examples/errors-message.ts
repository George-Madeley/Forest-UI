import useNoti from "@forest/ui/hooks/useNoti";
import createGrpc, { getGrpcErrorMessage } from "@forest/ui/modules/grpc";
import { grpcQueries } from "@forest/ui/modules/grpc/query";
import { Status } from "nice-grpc-common";

// @ts-expect-error unknown variable
const { useGrpcMutation } = createGrpc(CameraServiceDefinition, [grpcQueries]);

export function useSaveCamera() {
  const { addNoti } = useNoti();

  return useGrpcMutation("saveCamera", {
    onError: (error: unknown) =>
      addNoti(
        getGrpcErrorMessage(error, {
          [Status.NOT_FOUND]: "This camera has been removed.",
          [Status.INVALID_ARGUMENT]: (details: string) =>
            `Not saved: ${details}`,
        }),
        { variant: "error" }
      ),
  });
}
