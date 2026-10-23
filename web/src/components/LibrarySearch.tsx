"use client";

import SearchIcon from "@mui/icons-material/Search";
import Autocomplete from "@mui/material/Autocomplete";
import InputAdornment from "@mui/material/InputAdornment";
import { SxProps } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";

export interface LibrarySearchOption {
  title: string;
  href: Route;
  section: string;
}

interface LibrarySearchProps {
  options: LibrarySearchOption[];
  sx?: SxProps;
}

export default function LibrarySearch(props: LibrarySearchProps) {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");

  return (
    <Autocomplete
      autoHighlight
      blurOnSelect
      fullWidth
      getOptionLabel={(option) => option.title}
      groupBy={(option) => option.section}
      inputValue={inputValue}
      isOptionEqualToValue={(option, value) => option.href === value.href}
      onChange={(_, option) => {
        if (!option) return;
        setInputValue("");
        router.push(option.href);
      }}
      onInputChange={(_, value, reason) => {
        if (reason !== "selectOption") setInputValue(value);
      }}
      options={props.options}
      renderInput={(params) => (
        <TextField
          {...params}
          fullWidth
          placeholder="Search docs..."
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps.input,
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        />
      )}
      size="small"
      sx={props.sx}
      value={null}
    />
  );
}
