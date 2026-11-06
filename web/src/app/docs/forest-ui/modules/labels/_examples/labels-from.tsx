"use client";
import { EnumLabelCollection } from "@forest/ui/modules/labels";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

type FixInterval = 1 | 10 | 30 | 60;

const fixIntervalLabels = EnumLabelCollection.from<FixInterval>([
  { label: "10 secs", key: "10_SECS", value: 10 },
  { label: "1 sec", key: "1_SEC", value: 1 },
  { label: "1 min", key: "1_MIN", value: 60 },
  { label: "30 secs", key: "30_SECS", value: 30 },
]);

export default function App() {
  const [fixInterval, setFixInterval] = useState<FixInterval>(1);

  return (
    <Stack spacing={1}>
      <Typography>
        Selected fix interval: {fixIntervalLabels[fixInterval].label}
      </Typography>
      <Select
        fullWidth
        onChange={(event) =>
          setFixInterval(Number(event.target.value) as FixInterval)
        }
        value={fixInterval}
      >
        {fixIntervalLabels.toSorted().map(({ label, value, key }) => (
          <MenuItem key={key} value={value}>
            {label}
          </MenuItem>
        ))}
      </Select>
    </Stack>
  );
}
