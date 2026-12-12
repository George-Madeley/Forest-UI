"use client";

import PlateButton from "@forest/ui/components/PlateButton";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import FormControlLabel from "@mui/material/FormControlLabel";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Slider from "@mui/material/Slider";
import Stack from "@mui/material/Stack";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Switch from "@mui/material/Switch";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useId, useMemo, useState } from "react";

import CodeBlock from "~/components/code/CodeBlock";

type Mode = "light" | "dark";

type Schemes = "both" | Mode;

const schemeOptions: { value: Schemes; label: string }[] = [
  { value: "both", label: "Light and dark" },
  { value: "light", label: "Light only" },
  { value: "dark", label: "Dark only" },
];

const fontOptions = [
  { label: "Roboto", value: '"Roboto", "Helvetica", "Arial", sans-serif' },
  { label: "System UI", value: 'system-ui, "Segoe UI", sans-serif' },
  { label: "Serif", value: 'Georgia, "Times New Roman", serif' },
  { label: "Monospace", value: 'ui-monospace, "SFMono-Regular", monospace' },
];

/** MUI's defaults, left out of the generated code. */
const defaults = {
  primary: "#1976d2",
  secondary: "#9c27b0",
  borderRadius: 4,
  spacing: 8,
  fontFamily: fontOptions[0].value,
};

interface ThemeSettings {
  primary: string;
  secondary: string;
  schemes: Schemes;
  defaultScheme: Mode;
  borderRadius: number;
  spacing: number;
  fontFamily: string;
}

/**
 * Writes the `createTheme` call for the settings, with only what differs
 * from MUI's defaults.
 *
 * @param settings - The builder's settings.
 * @returns The TypeScript source of the theme.
 */
function themeCode(settings: ThemeSettings): string {
  const palette = `{ palette: { primary: { main: "${settings.primary}" }, secondary: { main: "${settings.secondary}" } } }`;
  const modes: Mode[] =
    settings.schemes === "both" ? ["light", "dark"] : [settings.schemes];
  const defaultScheme =
    settings.schemes === "both" ? settings.defaultScheme : settings.schemes;
  const lines = [
    `  cssVariables: { colorSchemeSelector: "data-forest-color-scheme" },`,
    `  colorSchemes: {`,
    ...modes.map((mode) => `    ${mode}: ${palette},`),
    `  },`,
  ];
  if (defaultScheme === "dark") lines.push(`  defaultColorScheme: "dark",`);
  if (settings.borderRadius !== defaults.borderRadius)
    lines.push(`  shape: { borderRadius: ${settings.borderRadius} },`);
  if (settings.spacing !== defaults.spacing)
    lines.push(`  spacing: ${settings.spacing},`);
  if (settings.fontFamily !== defaults.fontFamily)
    lines.push(`  typography: { fontFamily: '${settings.fontFamily}' },`);
  return [
    `import { createTheme } from "@mui/material/styles";`,
    ``,
    `export const theme = createTheme({`,
    ...lines,
    `});`,
  ].join("\n");
}

/**
 * Builds a theme from a few settings, previews it on MUI and Forest-UI
 * components, and shows the code that creates it.
 */
export default function ThemeBuilder() {
  const id = useId();
  const [settings, setSettings] = useState<ThemeSettings>({
    primary: defaults.primary,
    secondary: defaults.secondary,
    schemes: "both",
    defaultScheme: "light",
    borderRadius: defaults.borderRadius,
    spacing: defaults.spacing,
    fontFamily: defaults.fontFamily,
  });
  const update = (changes: Partial<ThemeSettings>) =>
    setSettings((current) => ({ ...current, ...changes }));
  const previewMode =
    settings.schemes === "both" ? settings.defaultScheme : settings.schemes;

  // Without `cssVariables` the preview theme stays out of the site's CSS
  // variables, which a nested CSS variables theme would overwrite.
  const previewTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: previewMode,
          primary: { main: settings.primary },
          secondary: { main: settings.secondary },
        },
        shape: { borderRadius: settings.borderRadius },
        spacing: settings.spacing,
        typography: { fontFamily: settings.fontFamily },
      }),
    [previewMode, settings]
  );

  return (
    <Stack spacing={2} sx={{ my: 2 }}>
      <Paper sx={{ p: 2 }} variant="outlined">
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          }}
        >
          <TextField
            label="Primary colour"
            onChange={(event) => update({ primary: event.target.value })}
            size="small"
            type="color"
            value={settings.primary}
          />
          <TextField
            label="Secondary colour"
            onChange={(event) => update({ secondary: event.target.value })}
            size="small"
            type="color"
            value={settings.secondary}
          />
          <TextField
            label="Colour schemes"
            onChange={(event) =>
              update({
                schemes:
                  schemeOptions.find(
                    (option) => option.value === event.target.value
                  )?.value ?? "both",
              })
            }
            select
            size="small"
            value={settings.schemes}
          >
            {schemeOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Font family"
            onChange={(event) => update({ fontFamily: event.target.value })}
            select
            size="small"
            value={settings.fontFamily}
          >
            {fontOptions.map((option) => (
              <MenuItem key={option.label} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
          <div>
            <Typography gutterBottom id={`${id}-radius`} variant="body2">
              Border radius: {settings.borderRadius}px
            </Typography>
            <Slider
              aria-labelledby={`${id}-radius`}
              max={24}
              min={0}
              onChange={(_, value) => update({ borderRadius: value })}
              size="small"
              value={settings.borderRadius}
            />
          </div>
          <div>
            <Typography gutterBottom id={`${id}-spacing`} variant="body2">
              Spacing unit: {settings.spacing}px
            </Typography>
            <Slider
              aria-labelledby={`${id}-spacing`}
              max={12}
              min={4}
              onChange={(_, value) => update({ spacing: value })}
              size="small"
              value={settings.spacing}
            />
          </div>
          {settings.schemes === "both" && (
            <Stack spacing={0.5}>
              <Typography id={`${id}-default`} variant="body2">
                Default scheme
              </Typography>
              <ToggleButtonGroup
                aria-labelledby={`${id}-default`}
                exclusive
                onChange={(_, value: Mode | null) =>
                  value && update({ defaultScheme: value })
                }
                size="small"
                value={settings.defaultScheme}
              >
                <ToggleButton value="light">Light</ToggleButton>
                <ToggleButton value="dark">Dark</ToggleButton>
              </ToggleButtonGroup>
            </Stack>
          )}
        </Box>
      </Paper>
      <ThemeProvider theme={previewTheme}>
        <Box
          aria-label="Theme preview"
          component="section"
          sx={{
            bgcolor: "background.default",
            border: 1,
            borderColor: "divider",
            borderRadius: 1,
            color: "text.primary",
            p: 2,
          }}
        >
          <Stack spacing={2}>
            <Typography component="h3" variant="h6">
              Preview
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              sx={{ alignItems: "center", flexWrap: "wrap" }}
              useFlexGap
            >
              <Button variant="contained">Primary</Button>
              <Button color="secondary" variant="outlined">
                Secondary
              </Button>
              <Chip color="primary" label="Chip" />
              <FormControlLabel
                control={<Switch defaultChecked />}
                label="Switch"
              />
            </Stack>
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "center", flexWrap: "wrap" }}
              useFlexGap
            >
              <TextField label="Name" size="small" />
              <PlateButton seed={1} sx={{ width: 160 }}>
                Devices
              </PlateButton>
            </Stack>
          </Stack>
        </Box>
      </ThemeProvider>
      <CodeBlock language="typescript">{themeCode(settings)}</CodeBlock>
    </Stack>
  );
}
