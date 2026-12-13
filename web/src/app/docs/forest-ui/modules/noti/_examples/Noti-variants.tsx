"use client";
import { NotiAlertProps } from "@forest/ui/components/NotiAlert";
import useNoti from "@forest/ui/hooks/useNoti";
import NotiProvider from "@forest/ui/providers/NotiProvider";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";

declare module "@forest/ui/contexts/notiContext" {
  interface NotiVariantOverrides {
    upload: true;
  }
}

function UploadAlert(props: NotiAlertProps) {
  return (
    <Alert
      icon={<CloudUploadIcon />}
      onClick={props.onClick}
      onClose={() => props.onClose?.(props.notiKey)}
      role="status"
      severity="info"
      sx={{ width: "20rem" }}
      variant="filled"
    >
      {props.message}
    </Alert>
  );
}

export default function App() {
  return (
    <NotiProvider components={{ upload: UploadAlert }}>
      <Child />
    </NotiProvider>
  );
}

function Child() {
  const { addNoti } = useNoti();

  return (
    <Button
      onClick={() => addNoti("Uploading report.pdf", { variant: "upload" })}
    >
      Upload
    </Button>
  );
}
