import useNoti from "@forest/ui/hooks/useNoti";
import createGrpc, { getGrpcErrorMessage } from "@forest/ui/modules/grpc";
import { Status } from "nice-grpc-common";

// @ts-expect-error unknown variable
const { useGrpc } = createGrpc(CameraServiceDefinition);

export function useSaveCamera() {
  const { addNoti } = useNoti();

  return useGrpc("saveCamera", {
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
