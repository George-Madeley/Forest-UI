"use client";

import FormCheckbox from "@forest/form/components/FormCheckbox";
import type { FieldSeverity } from "@forest/form/components/FormHelperText";
import FormSelect from "@forest/form/components/FormSelect";
import FormSwitch from "@forest/form/components/FormSwitch";
import FormTextField from "@forest/form/components/FormTextField";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CodeIcon from "@mui/icons-material/Code";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import PaletteIcon from "@mui/icons-material/Palette";
import TouchAppIcon from "@mui/icons-material/TouchApp";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import type { Route } from "next";
import { ComponentType, KeyboardEvent, ReactNode, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import CodeBlock from "~/components/code/CodeBlock";
import NextLink from "~/components/NextLink";

/**
 * The validation demo's values.
 */
interface RadioSettings {
  ssid: string;
  band: number | "";
  enabled: boolean;
  notes: string;
  confirmed: boolean;
}

/**
 * A settings form built from the `Form*` fields: saving it with errors
 * focuses the first one.
 *
 * @returns The form.
 */
function ValidationDemo() {
  const { control, handleSubmit, reset } = useForm<RadioSettings>({
    defaultValues: {
      ssid: "forest-office",
      band: "",
      enabled: true,
      notes: "",
      confirmed: false,
    },
  });
  const [saved, setSaved] = useState(false);
  const ssid = useWatch({ control, name: "ssid" });
  const enabled = useWatch({ control, name: "enabled" });

  return (
    <Stack
      component="form"
      noValidate
      onReset={() => {
        reset();
        setSaved(false);
      }}
      onSubmit={handleSubmit(() => setSaved(true))}
      sx={{ gap: 2, p: { xs: 2, md: 3 } }}
    >
      <FormTextField
        control={control}
        helperText={
          ssid === "forest-office"
            ? "The network's name"
            : "Saving disconnects every client"
        }
        id="form-showcase-ssid"
        info="Clients join the network by this name."
        label="SSID"
        name="ssid"
        rules={{
          required: "Enter the network's name",
          maxLength: { value: 32, message: "Use 32 characters or fewer" },
        }}
        severity={ssid === "forest-office" ? undefined : "warning"}
        size="small"
      />
      <FormSelect
        control={control}
        id="form-showcase-band"
        info="Higher bands are faster but reach less far."
        label="Band"
        name="band"
        options={[
          { label: "2.4 GHz", value: 1 },
          { label: "5 GHz", value: 2 },
          { label: "6 GHz", value: 3 },
        ]}
        rules={{ required: "Choose a band" }}
        size="small"
      />
      <FormSwitch
        control={control}
        helperText={enabled ? "Clients can connect" : "Clients can't connect"}
        id="form-showcase-enabled"
        info="Turns the Wi-Fi radio on or off."
        label="Radio"
        name="enabled"
        severity={enabled ? "success" : "warning"}
      />
      <FormTextField
        control={control}
        helperText="Optional"
        id="form-showcase-notes"
        info="Kept with the device's settings."
        label="Notes"
        labelAlign="start"
        minRows={2}
        multiline
        name="notes"
        size="small"
      />
      <FormCheckbox
        control={control}
        disableLabel
        id="form-showcase-confirmed"
        info={null}
        label="Restart the radio to apply"
        name="confirmed"
        rules={{ required: "Confirm the restart" }}
      />
      <Stack
        direction="row"
        sx={{ alignItems: "center", justifyContent: "flex-end", gap: 1 }}
      >
        {saved && (
          <Typography
            color="success.main"
            role="status"
            sx={{ display: "flex", alignItems: "center", gap: 0.5, mr: 1 }}
            variant="body2"
          >
            <CheckCircleIcon fontSize="small" />
            Saved
          </Typography>
        )}
        <Button type="reset">Reset</Button>
        <Button type="submit" variant="contained">
          Save
        </Button>
      </Stack>
    </Stack>
  );
}

/**
 * The message each severity shows under the fields.
 */
const severityMessages: Record<FieldSeverity | "none", string> = {
  none: "Every field takes a severity, or none.",
  error: "Channel 14 isn't allowed in this region",
  warning: "Changing the channel disconnects every client",
  info: "Channel 6 is the least busy nearby",
  success: "The radio moved to channel 6",
};

/**
 * Fields without react-hook-form, coloured by a severity picked above them.
 *
 * @returns The demo.
 */
function SeverityDemo() {
  const [severity, setSeverity] = useState<FieldSeverity | "none">("warning");
  const [channel, setChannel] = useState("6");
  const [locked, setLocked] = useState(true);
  const fieldSeverity = severity === "none" ? undefined : severity;

  return (
    <Stack sx={{ gap: 3, p: { xs: 2, md: 3 } }}>
      <ToggleButtonGroup
        aria-label="Severity"
        exclusive
        onChange={(_, value: FieldSeverity | "none" | null) =>
          value && setSeverity(value)
        }
        size="small"
        sx={{ flexWrap: "wrap" }}
        value={severity}
      >
        {(["none", "error", "warning", "info", "success"] as const).map(
          (value) => (
            <ToggleButton
              color={value === "none" ? "standard" : value}
              key={value}
              sx={{ textTransform: "none", px: 2 }}
              value={value}
            >
              {value}
            </ToggleButton>
          )
        )}
      </ToggleButtonGroup>
      <FormTextField
        disableController
        helperText={severityMessages[severity]}
        id="form-showcase-channel"
        info="The Wi-Fi channel the radio uses."
        label="Channel"
        name="channel"
        onChange={(event) => setChannel(event.target.value)}
        severity={fieldSeverity}
        size="small"
        value={channel}
      />
      <FormSwitch
        checked={locked}
        disableController
        helperText={severityMessages[severity]}
        id="form-showcase-locked"
        info="Stops the radio choosing its own channel."
        label="Lock channel"
        name="locked"
        onChange={(_, checked) => setLocked(checked)}
        severity={fieldSeverity}
      />
      <Typography color="text.secondary" variant="body2">
        The outline, the label, the info button and the helper text all take the
        severity&apos;s colour. A react-hook-form error sets <code>error</code>{" "}
        by itself.
      </Typography>
    </Stack>
  );
}

const handWiredCode = `<Controller
  control={control}
  name="ssid"
  rules={{ required: "Enter the network's name" }}
  render={({ field, fieldState }) => (
    <InfoLabel
      info="Clients join the network by this name."
      label={<label htmlFor="ssid-input">SSID</label>}
      severity={fieldState.error ? "error" : undefined}
    >
      <TextField
        {...field}
        error={!!fieldState.error}
        fullWidth
        id="ssid-input"
        inputRef={field.ref}
        slotProps={{
          htmlInput: { "aria-describedby": "ssid-helper-text" },
        }}
      />
      <FormHelperText error={!!fieldState.error} id="ssid-helper-text">
        {fieldState.error?.message ?? "The network's name"}
      </FormHelperText>
    </InfoLabel>
  )}
/>`;

const formCode = `<FormTextField
  control={control}
  helperText="The network's name"
  info="Clients join the network by this name."
  label="SSID"
  name="ssid"
  rules={{ required: "Enter the network's name" }}
/>`;

/**
 * The same field wired by hand and as a `FormTextField`.
 *
 * @returns The demo.
 */
function CodeDemo() {
  const [version, setVersion] = useState<"hand" | "form">("form");
  const code = version === "hand" ? handWiredCode : formCode;

  return (
    <Stack sx={{ height: "100%" }}>
      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          px: 2,
          py: 1.5,
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <ToggleButtonGroup
          aria-label="Code"
          exclusive
          onChange={(_, value: "hand" | "form" | null) =>
            value && setVersion(value)
          }
          size="small"
          value={version}
        >
          <ToggleButton sx={{ textTransform: "none" }} value="hand">
            By hand
          </ToggleButton>
          <ToggleButton sx={{ textTransform: "none" }} value="form">
            @forest/form
          </ToggleButton>
        </ToggleButtonGroup>
        <Chip
          color={version === "form" ? "success" : "default"}
          label={`${code.split("\n").length} lines`}
          size="small"
          variant="outlined"
        />
      </Stack>
      <Box sx={{ flex: 1, overflow: "auto", "& > *": { height: "100%" } }}>
        <CodeBlock
          customStyle={{
            margin: 0,
            padding: "16px 20px",
            borderRadius: 0,
            fontSize: 13,
            minHeight: "100%",
          }}
          language="tsx"
        >
          {code}
        </CodeBlock>
      </Box>
    </Stack>
  );
}

interface ShowcaseFeature {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
  /**
   * What to try in the demo.
   */
  hint: string;
  href: Route;
  Demo: ComponentType;
}

const features: ShowcaseFeature[] = [
  {
    id: "validation",
    icon: <FactCheckIcon />,
    title: "Validation",
    description:
      "Rules, error messages and focus come from react-hook-form; the field shows them beside its label and info.",
    hint: "Clear the SSID and press Save: the first field with an error takes focus.",
    href: "/docs/forest-form/controller",
    Demo: ValidationDemo,
  },
  {
    id: "severity",
    icon: <PaletteIcon />,
    title: "Severity",
    description:
      "Mark a field as an error, a warning, a note or a confirmation, and it takes that colour throughout.",
    hint: "Pick a severity to colour the fields.",
    href: "/docs/forest-form/severity",
    Demo: SeverityDemo,
  },
  {
    id: "code",
    icon: <CodeIcon />,
    title: "Less code",
    description:
      "One component replaces the Controller, InfoLabel, input and helper text you would otherwise wire by hand.",
    hint: "Switch between the two to compare them.",
    href: "/docs/forest-form/fields/FormTextField",
    Demo: CodeDemo,
  },
];

/**
 * Home page section introducing Forest Form: pick a feature down the side
 * to read about it and try it.
 */
export default function FormShowcase() {
  const [selectedId, setSelectedId] = useState(features[0].id);
  const selected =
    features.find((feature) => feature.id === selectedId) ?? features[0];
  const { Demo } = selected;

  /**
   * Moves between the tabs with the arrow, Home and End keys, as a tablist
   * should, focusing and selecting the new tab.
   *
   * @param event - The key press on the tablist.
   */
  const handleTabKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const index = features.findIndex((feature) => feature.id === selected.id);
    const next = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: features.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const feature = features[(next + features.length) % features.length];
    setSelectedId(feature.id);
    document.getElementById(`form-showcase-tab-${feature.id}`)?.focus();
  };

  return (
    <Stack component="section" sx={{ gap: { xs: 3, md: 5 } }}>
      <Stack sx={{ gap: 1.5, maxWidth: 640 }}>
        <Chip
          color="primary"
          label="Forest Form"
          size="small"
          sx={{ alignSelf: "flex-start", fontWeight: 600 }}
          variant="outlined"
        />
        <Typography component="h2" sx={{ fontWeight: 700 }} variant="h4">
          Forms without the wiring
        </Typography>
        <Typography color="text.secondary">
          react-hook-form fields for Forest UI. Each one binds itself and brings
          its label, info button, help text and severity, with ids for deep
          links and tests.
        </Typography>
      </Stack>
      <Grid container spacing={{ xs: 2, md: 4 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper
            aria-labelledby={`form-showcase-tab-${selected.id}`}
            elevation={0}
            id="form-showcase-panel"
            role="tabpanel"
            sx={{
              borderRadius: 4,
              borderColor: "divider",
              borderWidth: "1px",
              borderStyle: "solid",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              height: "100%",
            }}
          >
            <Box sx={{ flex: 1, minHeight: { md: 520 } }}>
              <Demo key={selected.id} />
            </Box>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              sx={{
                gap: 1,
                px: 2,
                py: 1.5,
                alignItems: { sm: "center" },
                justifyContent: "space-between",
                borderTop: 1,
                borderColor: "divider",
              }}
            >
              <Stack direction="row" sx={{ gap: 1, alignItems: "center" }}>
                <TouchAppIcon color="action" fontSize="small" />
                <Typography color="text.secondary" variant="body2">
                  {selected.hint}
                </Typography>
              </Stack>
              <Button
                component={NextLink}
                endIcon={<ArrowForwardIcon />}
                href={selected.href}
                size="small"
              >
                {selected.title} guide
              </Button>
            </Stack>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Stack sx={{ gap: 1.5, height: "100%" }}>
            <Stack
              aria-label="Forest Form features"
              aria-orientation="vertical"
              onKeyDown={handleTabKeyDown}
              role="tablist"
              sx={{ gap: 1.5, flex: 1 }}
            >
              {features.map((feature) => {
                const active = feature.id === selected.id;
                return (
                  <ButtonBase
                    aria-controls="form-showcase-panel"
                    aria-selected={active}
                    id={`form-showcase-tab-${feature.id}`}
                    key={feature.id}
                    onClick={() => setSelectedId(feature.id)}
                    role="tab"
                    sx={{
                      display: "block",
                      textAlign: "left",
                      borderRadius: 3,
                      p: 2,
                      border: 1,
                      borderColor: active ? "primary.main" : "divider",
                      bgcolor: "background.paper",
                      boxShadow: active ? 4 : 0,
                      transition: "all 200ms",
                      flex: 1,
                      "&:hover": { borderColor: "primary.main" },
                    }}
                    tabIndex={active ? 0 : -1}
                  >
                    <Stack
                      direction="row"
                      sx={{ gap: 1.5, alignItems: "center" }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          p: 1,
                          borderRadius: 2,
                          color: active
                            ? "primary.contrastText"
                            : "primary.main",
                          bgcolor: active ? "primary.main" : "action.hover",
                        }}
                      >
                        {feature.icon}
                      </Box>
                      <Typography sx={{ fontWeight: 600 }} variant="subtitle1">
                        {feature.title}
                      </Typography>
                    </Stack>
                    <Typography
                      color="text.secondary"
                      sx={{ mt: 1 }}
                      variant="body2"
                    >
                      {feature.description}
                    </Typography>
                  </ButtonBase>
                );
              })}
            </Stack>
            <Button
              component={NextLink}
              endIcon={<ArrowForwardIcon />}
              fullWidth
              href={"/docs/forest-form" satisfies Route}
              sx={{ mt: 1 }}
              variant="contained"
            >
              Explore Forest Form
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}
