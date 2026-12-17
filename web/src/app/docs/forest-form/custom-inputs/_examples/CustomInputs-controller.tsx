"use client";
import FormController from "@forest/form/components/FormController";
import Stack from "@mui/material/Stack";
import { ComponentProps } from "react";
import { useForm } from "react-hook-form";

// Stands in for a third-party input: it calls onChange with the colour, not
// an event, and takes no error or colour props.
function HexColorInput({
  onChange,
  ...props
}: Omit<ComponentProps<"input">, "onChange" | "type"> & {
  onChange: (hex: string) => void;
}) {
  return (
    <input
      {...props}
      onChange={(event) => onChange(event.target.value)}
      style={{ blockSize: 40, inlineSize: 64 }}
      type="color"
    />
  );
}

interface ThemeForm {
  accent: string;
}

export default function App() {
  const { control } = useForm<ThemeForm>({
    defaultValues: { accent: "#1976d2" },
  });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormController
        control={control}
        helperText="Buttons and links use it"
        info="Pick a colour with enough contrast against white."
        label="Accent"
        name="accent"
        render={({ field, ids, describedBy, error, disabled }) => (
          <HexColorInput
            aria-describedby={describedBy}
            aria-invalid={error}
            disabled={disabled}
            id={ids.inputId}
            name={field.name}
            onBlur={() => field.onBlur()}
            onChange={(hex) => field.onChange(hex)}
            ref={field.ref}
            value={field.value}
          />
        )}
        rules={{
          validate: (hex) => hex !== "#ffffff" || "White hides the buttons",
        }}
      />
    </Stack>
  );
}
