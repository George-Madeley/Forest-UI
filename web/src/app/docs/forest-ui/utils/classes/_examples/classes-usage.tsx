"use client";
import { mergeClasses } from "@forest/ui/utils/classes";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

const cardClasses = { root: "ForestCard-root", title: "ForestCard-title" };

export default function App() {
  const [rootClass, setRootClass] = useState("");
  const [titleClass, setTitleClass] = useState("card-title");
  const classes = mergeClasses(cardClasses, {
    root: rootClass,
    title: titleClass,
  });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 400 }}>
      <TextField
        label="classes.root"
        onChange={(event) => setRootClass(event.target.value)}
        value={rootClass}
      />
      <TextField
        label="classes.title"
        onChange={(event) => setTitleClass(event.target.value)}
        value={titleClass}
      />
      <Typography component="pre" sx={{ fontFamily: "monospace" }}>
        {JSON.stringify(classes, null, 2)}
      </Typography>
    </Stack>
  );
}
