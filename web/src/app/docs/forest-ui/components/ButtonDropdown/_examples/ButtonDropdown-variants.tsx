"use client";
import ButtonDropdown from "@forest/ui/components/ButtonDropdown";
import PrintIcon from "@mui/icons-material/Print";
import SaveIcon from "@mui/icons-material/Save";
import Stack from "@mui/material/Stack";

const options = [
  { label: "Save", icon: <SaveIcon />, onSelect: () => {} },
  { label: "Print", icon: <PrintIcon />, onSelect: () => {} },
];

export default function App() {
  return (
    <Stack direction="row" spacing={2}>
      <ButtonDropdown options={options} variant="text" />
      <ButtonDropdown options={options} variant="outlined" />
      <ButtonDropdown options={options} variant="contained" />
    </Stack>
  );
}
