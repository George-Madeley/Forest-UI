"use client";
import getThinScrollbar from "@forest/ui/styles/getThinScrollbar";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function App() {
  return (
    <Box
      sx={(theme) => ({
        height: 160,
        width: 320,
        overflow: "auto",
        p: 2,
        border: 1,
        borderColor: "divider",
        borderRadius: 1,
        ...getThinScrollbar(theme),
      })}
    >
      {Array.from({ length: 12 }, (_, index) => (
        <Typography key={index}>Log entry {index + 1}</Typography>
      ))}
    </Box>
  );
}
