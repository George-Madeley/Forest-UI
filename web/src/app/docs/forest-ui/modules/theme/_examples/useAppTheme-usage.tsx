"use client";
import type { AppThemeMode } from "@forest/ui/contexts/appThemeContext";
import useAppTheme from "@forest/ui/hooks/useAppTheme";
import useSsr from "@forest/ui/hooks/useSsr";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";

export default function App() {
  const { themeMode, setThemeMode, isDualTheme, shape } = useAppTheme();
  // The stored mode is only known on the client.
  const isSsr = useSsr();

  return (
    <Stack spacing={2} sx={{ alignItems: "center" }}>
      <Typography>
        Mode: <strong>{isSsr ? "..." : themeMode}</strong>, border radius:{" "}
        <strong>{shape.borderRadius}px</strong>
      </Typography>
      {isDualTheme && (
        <Stack direction="row" spacing={1}>
          <ToggleButtonGroup
            aria-label="Theme mode"
            exclusive
            onChange={(_, value: AppThemeMode | null) =>
              value && setThemeMode(value)
            }
            size="small"
            value={isSsr ? null : themeMode}
          >
            <ToggleButton value="light">Light</ToggleButton>
            <ToggleButton value="dark">Dark</ToggleButton>
          </ToggleButtonGroup>
          <Button onClick={() => setThemeMode(null)} size="small">
            Follow system
          </Button>
        </Stack>
      )}
    </Stack>
  );
}
