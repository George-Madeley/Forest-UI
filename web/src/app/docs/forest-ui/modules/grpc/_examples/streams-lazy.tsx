"use client";
import createGrpc, { grpcStreams } from "@forest/ui/modules/grpc";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

// @ts-expect-error unknown variable
const { useLazyGrpcStream } = createGrpc(DeviceServiceDefinition, [
  grpcStreams,
]);

export default function FirmwareUpdate({ deviceId }: { deviceId: string }) {
  const { latest, status, start, stop } = useLazyGrpcStream("updateFirmware");
  const running = status === "connecting" || status === "open";

  return (
    <Stack spacing={1}>
      <Button
        onClick={() => (running ? stop() : start({ deviceId }))}
        variant="outlined"
      >
        {running ? "Cancel update" : "Update firmware"}
      </Button>
      {latest && <Typography>{latest.percent}%</Typography>}
    </Stack>
  );
}
