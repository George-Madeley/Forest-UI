"use client";
import getMesh from "@forest/ui/styles/getMesh";
import Box from "@mui/material/Box";

export default function App() {
  return (
    <Box
      sx={{
        width: "100%",
        height: "250px",
        ...getMesh(
          (theme) => theme.palette.primary.main,
          [
            (theme) => theme.palette.primary.light,
            (theme) => theme.palette.primary.main,
            (theme) => theme.palette.primary.dark,
          ],
          0.35
        ),
      }}
    />
  );
}
