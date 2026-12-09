"use client";
import useNoti from "@forest/ui/hooks/useNoti";
import createGrpc, { grpcStreams } from "@forest/ui/modules/grpc";

interface Alert {
  severity: number;
  message: string;
}

// @ts-expect-error unknown variable
const { useGrpcStream } = createGrpc(C2IServiceDefinition, [grpcStreams]);

export function useAlertMonitor(device: { id: string; connected: boolean }) {
  const { addNoti } = useNoti();

  useGrpcStream(
    "listenToAlerts",
    { id: device.id },
    {
      enabled: device.connected,
      dedupeMs: 5000,
      dedupeKey: (alert: Alert) => `${alert.severity}:${alert.message}`,
      onMessage: (alert: Alert) => addNoti(alert.message),
    }
  );
}
