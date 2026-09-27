"use client";
import getMesh from "@forest/ui/styles/getMesh";
import Box from "@mui/material/Box";

export default function App() {
  return (
    <Box
      sx={(theme) => ({
        width: "100%",
        height: "250px",
        backgroundColor: (theme.vars ?? theme).palette.primary.main,
        ...getMesh(
          theme,
          [
            (theme) => theme.palette.primary.light,
            (theme) => theme.palette.primary.main,
            (theme) => theme.palette.primary.dark,
          ],
          0.35
        ),
      })}
    />
  );
}
