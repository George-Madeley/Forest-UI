"use client";
import ResponsiveButton from "@forest/ui/components/ResponsiveButton";
import KeyboardCommandKeyIcon from "@mui/icons-material/KeyboardCommandKey";

export default function App() {
  return (
    <ResponsiveButton
      breakpoint="sm"
      icon={<KeyboardCommandKeyIcon />}
      slotProps={{
        tooltip: { placement: "top" },
      }}
      title="Responsive"
    >
      Responsive
    </ResponsiveButton>
  );
}
