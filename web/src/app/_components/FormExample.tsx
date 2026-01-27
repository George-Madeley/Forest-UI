"use client";
import "react-international-phone/style.css";

import Card, { CardProps } from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import PasswordField from "@forest-ui/components/PasswordField";
import InfoLabel from "@forest-ui/components/InfoLabel";
import PhoneField from "@forest-ui/components/PhoneField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function FormExample(props: CardProps) {
  const [password, setPassword] = useState<string>("F0rest!U1");
  const [phone, setPhone] = useState<string>("");

  return (
    <Card {...props}>
      <CardContent>
        <Stack gap={2}>
          <Typography variant="h5">Form</Typography>
          <InfoLabel
            info="Password field"
            label="Password"
            size="small"
            slotProps={{
              alert: {
                variant: "filled",
              },
            }}
          >
            <PasswordField
              initialVisibility
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              fullWidth
              showStrength
            />
          </InfoLabel>
          <InfoLabel
            info="Phone field"
            label="Phone Number"
            size="small"
            slotProps={{
              alert: {
                variant: "filled",
              },
            }}
          >
            <PhoneField
              fullWidth
              value={phone}
              onChange={(value) => setPhone(value)}
            />
          </InfoLabel>
        </Stack>
      </CardContent>
    </Card>
  );
}
