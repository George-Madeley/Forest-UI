"use client";
import useEventListener from "@forest/ui/hooks/useEventListener";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [key, setKey] = useState("");
  useEventListener("keydown", (e) => {
    setKey(e.key);
  });

  return <Typography>Last key: {key}</Typography>;
}
