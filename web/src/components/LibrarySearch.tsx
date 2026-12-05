"use client";

import SearchIcon from "@mui/icons-material/Search";
import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import InputAdornment from "@mui/material/InputAdornment";
import { InputBaseComponentProps } from "@mui/material/InputBase";
import ListItemText from "@mui/material/ListItemText";
import { SxProps } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import { useForkRef } from "@mui/material/utils";
import { useRouter } from "next/navigation";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

import {
  DocsSearchOption,
  docsSearchTags,
  searchDocs,
  tokenizeDocsQuery,
} from "~/utils/docsSearch";

interface LibrarySearchProps {
  /**
   * URL of the library's search index, fetched when the box is first used.
   */
  indexUrl: string;
  sx?: SxProps;
}

/**
 * Input that renders recognised `tag:` prefixes in bold primary colour. The
 * real input text is transparent and a styled copy is drawn behind it.
 */
function TagHighlightInput({
  className,
  ref,
  ...props
}: InputBaseComponentProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const handleRef = useForkRef(ref, inputRef);
  const value = String(props.value ?? "");

  const syncScroll = () => {
    if (overlayRef.current && inputRef.current)
      overlayRef.current.scrollLeft = inputRef.current.scrollLeft;
  };
  useLayoutEffect(syncScroll, [value]);

  return (
    <Box sx={{ position: "relative", display: "flex", flex: 1, minWidth: 0 }}>
      <Box
        aria-hidden
        className={className}
        ref={overlayRef}
        sx={{
          position: "absolute",
          inset: 0,
          width: "100% !important",
          height: "100% !important",
          boxSizing: "border-box",
          overflow: "hidden",
          textOverflow: "clip",
          whiteSpace: "pre",
          pointerEvents: "none",
        }}
      >
        {tokenizeDocsQuery(value).map((segment, index) =>
          segment.isTag ? (
            <Box
              component="span"
              key={index}
              sx={{
                color: "primary.main",
                // Faux bold: real bold widens glyphs and misaligns the caret.
                WebkitTextStroke: "0.04em currentColor",
              }}
            >
              {segment.text}
            </Box>
          ) : (
            segment.text
          )
        )}
      </Box>
      <input
        {...props}
        className={className}
        onScroll={syncScroll}
        ref={handleRef}
        style={
          value
            ? { color: "transparent", caretColor: "currentColor" }
            : undefined
        }
      />
    </Box>
  );
}

export default function LibrarySearch(props: LibrarySearchProps) {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");
  const [options, setOptions] = useState<DocsSearchOption[] | null>(null);
  const loading = useRef(false);

  const loadIndex = useCallback(async () => {
    if (options || loading.current) return;
    loading.current = true;
    try {
      const response = await fetch(props.indexUrl);
      if (response.ok) setOptions(await response.json());
    } finally {
      // Allows a retry on the next focus if the request failed.
      loading.current = false;
    }
  }, [options, props.indexUrl]);

  return (
    <Autocomplete
      autoHighlight
      blurOnSelect
      filterOptions={(options, state) => searchDocs(options, state.inputValue)}
      fullWidth
      getOptionKey={(option) => `${option.kind}:${option.title}:${option.href}`}
      getOptionLabel={(option) => option.title}
      inputValue={inputValue}
      isOptionEqualToValue={(option, value) =>
        option.href === value.href &&
        option.title === value.title &&
        option.kind === value.kind
      }
      loading={!options}
      loadingText="Loading search…"
      noOptionsText={`No results. Filter with ${Object.keys(docsSearchTags)
        .map((tag) => `${tag}:`)
        .join(" ")}`}
      onChange={(_, option) => {
        if (!option) return;
        setInputValue("");
        router.push(option.href);
      }}
      onFocus={loadIndex}
      onInputChange={(_, value, reason) => {
        if (reason !== "selectOption") setInputValue(value);
      }}
      onOpen={loadIndex}
      options={options ?? []}
      renderInput={(params) => (
        <TextField
          {...params}
          fullWidth
          placeholder="Search docs... (e.g. hook: debounce)"
          slotProps={{
            ...params.slotProps,
            htmlInput: {
              ...params.slotProps.htmlInput,
              "aria-label": "Search docs",
            },
            input: {
              ...params.slotProps.input,
              inputComponent: TagHighlightInput,
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        />
      )}
      renderOption={({ key, ...optionProps }, option) => (
        <li key={key} {...optionProps}>
          <ListItemText
            primary={option.title}
            secondary={option.context}
            slotProps={{
              root: {
                sx: {
                  m: 0,
                },
              },
              primary: {
                sx: {
                  color: (theme) => theme.vars?.palette.text.primary,
                  fontFamily: option.kind === "page" ? undefined : "monospace",
                },
              },
              secondary: {
                sx: {
                  fontSize: "12px",
                },
              },
            }}
          />
          <Chip label={option.kind} size="small" variant="outlined" />
        </li>
      )}
      size="small"
      sx={props.sx}
      value={null}
    />
  );
}
