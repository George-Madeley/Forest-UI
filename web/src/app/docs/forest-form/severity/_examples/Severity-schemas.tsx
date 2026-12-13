"use client";
import FormTextField from "@forest/form/components/FormTextField";
import useFormSeverity from "@forest/form/hooks/useFormSeverity";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";
import { z } from "zod";

interface AccessPointForm {
  apName: string;
  apChannel: string;
}

const schemas = {
  warning: z.object({
    apChannel: z
      .string()
      .refine(
        (channel) => Number(channel) <= 11,
        "Channels above 11 aren't allowed in the US"
      ),
  }),
  info: z.object({
    apName: z
      .string()
      .refine((name) => name !== "Access point", "This is the default name"),
  }),
};

export default function App() {
  const { control } = useForm<AccessPointForm>({
    defaultValues: { apName: "Access point", apChannel: "6" },
  });
  useFormSeverity({ control, schemas });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormTextField
        control={control}
        helperText="Shown in the device list"
        info="The name other devices see."
        label="Name"
        name="apName"
        size="small"
      />
      <FormTextField
        control={control}
        helperText="1 to 13"
        info="The channel the access point transmits on."
        label="Channel"
        name="apChannel"
        size="small"
      />
    </Stack>
  );
}
