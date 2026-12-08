import { isConnectionError } from "@forest/ui/modules/grpc";

export async function loadStatus(getStatus: () => Promise<unknown>) {
  try {
    return await getStatus();
  } catch (error) {
    if (isConnectionError(error)) return null; // offline: show the last known status
    throw error;
  }
}
