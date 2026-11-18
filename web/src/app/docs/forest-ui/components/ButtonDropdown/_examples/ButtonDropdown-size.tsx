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
    <Stack spacing={2}>
      <ButtonDropdown options={options} size="medium" variant="outlined" />
      <ButtonDropdown options={options} size="small" variant="outlined" />
      <ButtonDropdown
        options={options}
        size={{ xs: "small", sm: "medium" }}
        variant="outlined"
      />
    </Stack>
  );
}
