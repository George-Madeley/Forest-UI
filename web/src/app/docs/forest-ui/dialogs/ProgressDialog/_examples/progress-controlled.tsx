"use client";

import ProgressDialog from "@forest/ui/components/ProgressDialog";

export function SyncDialog({
  syncing,
  percent,
  onStop,
}: {
  syncing: boolean;
  percent?: number;
  onStop: () => void;
}) {
  return (
    <ProgressDialog
      msg="Syncing recordings from the device"
      onCancel={onStop}
      open={syncing}
      title="Syncing"
      value={percent}
    />
  );
}
