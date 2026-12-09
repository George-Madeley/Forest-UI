"use client";
import getDots from "@forest/ui/styles/getDots";
import Box from "@mui/material/Box";

export default function App() {
  return (
    <Box
      sx={(theme) => ({
        width: "100%",
        height: "250px",
        ...getDots(theme, (theme) => theme.palette.primary.main, 2, 25),
      })}
    />
  );
}
