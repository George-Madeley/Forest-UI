"use client";
import InfoLabel from "@forest/ui/components/InfoLabel";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

export default function App() {
  const copy = (
    <IconButton
      aria-label="Copy the API key"
      onClick={() => navigator.clipboard?.writeText("ak_live_42")}
      size="small"
    >
      <ContentCopyIcon fontSize="small" />
    </IconButton>
  );

  return (
    <Stack spacing={2} sx={{ width: "100%" }}>
      <InfoLabel
        actions={copy}
        info="Send it in the Authorization header."
        label="API key"
        size="medium"
      >
        <TextField
          fullWidth
          size="small"
          slotProps={{ htmlInput: { "aria-label": "API key", readOnly: true } }}
          value="ak_live_42"
        />
      </InfoLabel>
      <InfoLabel
        actions={copy}
        info="Send it in the Authorization header."
        label="API key"
        size="small"
      >
        <TextField
          fullWidth
          size="small"
          slotProps={{ htmlInput: { "aria-label": "API key", readOnly: true } }}
          value="ak_live_42"
        />
      </InfoLabel>
    </Stack>
  );
}
