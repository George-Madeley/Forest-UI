"use client";
import createGrpc, {
  grpcStreams,
  GrpcStreamStatus,
} from "@forest/ui/modules/grpc";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

// @ts-expect-error unknown variable
const { useGrpcStream } = createGrpc(WebServiceDefinition, [grpcStreams]);

const statusColor: Record<
  GrpcStreamStatus,
  "default" | "success" | "warning" | "error"
> = {
  connecting: "default",
  open: "success",
  retrying: "warning",
  closed: "default",
  error: "error",
};

export default function LiveBitrate({ cameraId }: { cameraId: number }) {
  const { latest, status, restart } = useGrpcStream("streamBitrates", {
    cameraId,
  });

  return (
    <Stack direction="row" spacing={1}>
      <Chip color={statusColor[status as GrpcStreamStatus]} label={status} />
      {latest && <Chip label={`${latest.kbps} kbps`} />}
      {status === "error" && <Chip label="Retry" onClick={restart} />}
    </Stack>
  );
}
