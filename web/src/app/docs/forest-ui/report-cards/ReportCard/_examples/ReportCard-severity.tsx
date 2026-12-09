"use client";
import ReportCard, {
  ReportCardSeverity,
} from "@forest/ui/components/ReportCard";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlined";
import ErrorIcon from "@mui/icons-material/ErrorOutlineOutlined";
import InfoIcon from "@mui/icons-material/InfoOutlined";
import PaletteIcon from "@mui/icons-material/Palette";
import WarningIcon from "@mui/icons-material/WarningAmber";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { ReactNode, useState } from "react";

const cards: Record<
  ReportCardSeverity | "none",
  { icon: ReactNode; title: string }
> = {
  none: { icon: <PaletteIcon fontSize="large" />, title: "No severity" },
  success: { icon: <CheckCircleIcon fontSize="large" />, title: "Saved" },
  info: { icon: <InfoIcon fontSize="large" />, title: "Update available" },
  warning: { icon: <WarningIcon fontSize="large" />, title: "Battery low" },
  error: { icon: <ErrorIcon fontSize="large" />, title: "Upload failed" },
};

export default function App() {
  const [severity, setSeverity] = useState<ReportCardSeverity | "none">("none");

  return (
    <Stack spacing={2} sx={{ alignItems: "center", width: "100%" }}>
      <ToggleButtonGroup
        aria-label="Severity"
        exclusive
        onChange={(_, value) => value && setSeverity(value)}
        size="small"
        value={severity}
      >
        {Object.keys(cards).map((key) => (
          <ToggleButton key={key} value={key}>
            {key}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <ReportCard
        icon={cards[severity].icon}
        severity={severity === "none" ? undefined : severity}
        title={cards[severity].title}
      />
    </Stack>
  );
}
