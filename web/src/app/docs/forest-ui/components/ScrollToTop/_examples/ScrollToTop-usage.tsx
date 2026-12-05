"use client";
import ScrollToTop from "@forest/ui/components/ScrollToTop";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useRef } from "react";

export default function App() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <Box sx={{ position: "relative", width: "100%", maxWidth: "600px" }}>
      <Box ref={scrollerRef} sx={{ height: 240, overflow: "auto", p: 2 }}>
        {Array.from({ length: 30 }, (_, index) => (
          <Typography key={index}>Line {index + 1}</Typography>
        ))}
      </Box>
      <ScrollToTop
        sx={{ position: "absolute", bottom: 16, right: 16 }}
        target={scrollerRef}
        threshold={100}
      />
    </Box>
  );
}
