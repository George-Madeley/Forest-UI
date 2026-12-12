"use client";
import OtpField from "@forest/ui/components/OtpField";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [code, setCode] = useState("");
  const [submitted, setSubmitted] = useState<string>();

  return (
    <Stack spacing={2}>
      <OtpField
        helperText="Enter the 6-digit code we sent you"
        label="Verification code"
        onChange={(_, value) => setCode(value)}
        onComplete={setSubmitted}
        value={code}
      />
      <Typography>
        {submitted ? `Submitted ${submitted}` : "Not submitted yet"}
      </Typography>
    </Stack>
  );
}
