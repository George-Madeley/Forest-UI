"use client";
import useSsr from "@forest/ui/hooks/useSsr";
import Typography from "@mui/material/Typography";

export default function App() {
  const ssr = useSsr();

  return (
    <Typography>
      {ssr
        ? "Rendering on the server..."
        : `Your browser's language is ${navigator.language}`}
    </Typography>
  );
}
