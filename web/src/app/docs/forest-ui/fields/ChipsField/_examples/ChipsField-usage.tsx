"use client";
import ChipsField from "@forest/ui/components/ChipsField";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [tags, setTags] = useState<string[]>(["alpha", "beta"]);

  return (
    <Box sx={{ width: "100%", maxWidth: "600px" }}>
      <ChipsField
        fullWidth
        helperText="Press Enter or type a comma to add a tag"
        label="Tags"
        onChange={(_event, value) => setTags(value)}
        options={["alpha", "beta", "gamma", "delta"]}
        placeholder="Add a tag"
        value={tags}
      />
      <Typography sx={{ mt: 2 }} variant="body2">
        Tags: {JSON.stringify(tags)}
      </Typography>
    </Box>
  );
}
