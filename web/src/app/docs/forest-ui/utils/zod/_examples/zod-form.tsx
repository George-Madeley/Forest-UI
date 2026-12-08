"use client";
import { jsonString, patterns, toUint32 } from "@forest/ui/utils/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  port: toUint32({ message: "Enter a port from 0 to 4294967295" }),
  address: z
    .string()
    .regex(patterns.hostPort, "Must be host:port")
    .or(z.literal("")),
  color: z.string().regex(patterns.hexColor, "Must be a colour like #1e88e5"),
  config: jsonString(),
});

type Settings = z.infer<typeof schema>;

export default function App() {
  const [saved, setSaved] = useState<Settings | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Settings>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      port: 8080,
      address: "localhost:50051",
      color: "#1e88e5",
      config: '{ "debug": true }',
    },
  });

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit(setSaved)}
      spacing={2}
      sx={{ width: "100%", maxWidth: "600px" }}
    >
      <TextField
        error={!!errors.port}
        helperText={errors.port?.message}
        label="Port"
        size="small"
        {...register("port")}
      />
      <TextField
        error={!!errors.address}
        helperText={errors.address?.message ?? "Optional"}
        label="Plugin address"
        size="small"
        {...register("address")}
      />
      <TextField
        error={!!errors.color}
        helperText={errors.color?.message}
        label="Theme colour"
        size="small"
        {...register("color")}
      />
      <TextField
        error={!!errors.config}
        helperText={errors.config?.message}
        label="Plugin configuration (JSON)"
        minRows={2}
        multiline
        size="small"
        slotProps={{ input: { sx: { fontFamily: "monospace" } } }}
        {...register("config")}
      />
      <Button
        sx={{ alignSelf: "flex-start" }}
        type="submit"
        variant="contained"
      >
        Save
      </Button>
      {saved && (
        <Typography
          component="pre"
          sx={{ fontFamily: "monospace", fontSize: "0.8rem", m: 0 }}
        >
          {JSON.stringify(saved, null, 2)}
        </Typography>
      )}
    </Stack>
  );
}
