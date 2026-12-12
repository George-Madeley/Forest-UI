"use client";
import { mergeDefined } from "@forest/ui/utils/collections";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

const defaults = { page: 1, pageSize: 25, sort: "name" };

export default function App() {
  const [pageSize, setPageSize] = useState("");
  const [sort, setSort] = useState("status");
  const options = {
    pageSize: pageSize ? Number(pageSize) : undefined,
    sort: sort || undefined,
  };

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 400 }}>
      <TextField
        helperText="Leave empty for undefined"
        label="pageSize"
        onChange={(event) => setPageSize(event.target.value)}
        type="number"
        value={pageSize}
      />
      <TextField
        helperText="Leave empty for undefined"
        label="sort"
        onChange={(event) => setSort(event.target.value)}
        value={sort}
      />
      <Typography sx={{ fontFamily: "monospace" }}>
        {"{ ...defaults, ...options }"}:{" "}
        {JSON.stringify({ ...defaults, ...options })}
      </Typography>
      <Typography sx={{ fontFamily: "monospace" }}>
        mergeDefined(defaults, options):{" "}
        {JSON.stringify(mergeDefined(defaults, options))}
      </Typography>
    </Stack>
  );
}
