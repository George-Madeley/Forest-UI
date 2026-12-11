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
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { docsLinks } from "~/constants/links";
import {
  DocsSearchOption,
  docsSearchTags,
  searchDocs,
  tokenizeDocsQuery,
} from "~/utils/docsSearch";

interface LibrarySearchProps {
  /**
   * URLs of the search indexes to search, fetched when the box is first
   * used. With more than one, each result names its library.
   */
  indexUrls: string[];
  /**
   * Focuses the box when it mounts.
   */
  autoFocus?: boolean;
  /**
   * Called after a result is chosen and its page opened.
   */
  onNavigate?: () => void;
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

/**
 * Prefixes a result's context with the library it belongs to, unless the
 * context already is the library.
 *
 * @param option - The result.
 * @returns The context to show under the result's title.
 */
function withLibrary(option: DocsSearchOption): string {
  const library = docsLinks.find((link) =>
    option.href.startsWith(`${link.href}/`)
  )?.title;
  if (!library || option.context.toLowerCase() === library.toLowerCase())
    return option.context;
  return `${library} · ${option.context}`;
}

/**
 * Nothing to subscribe to: the platform doesn't change.
 *
 * @returns A no-op unsubscribe.
 */
function subscribeToNothing(): () => void {
  return () => {};
}

export default function LibrarySearch(props: LibrarySearchProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  // "Ctrl K" on the server and other platforms, "⌘K" on Apple ones.
  const shortcut = useSyncExternalStore(
    subscribeToNothing,
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K"),
    () => "Ctrl K"
  );

  useEffect(() => {
    /**
     * Focuses the search box on Ctrl+K or ⌘K, from anywhere on the page.
     *
     * @param event - The key press.
     */
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k") return;
      if (!(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const [inputValue, setInputValue] = useState("");
  const [options, setOptions] = useState<DocsSearchOption[] | null>(null);
  const loading = useRef(false);

  const loadIndex = useCallback(async () => {
    if (options || loading.current) return;
    loading.current = true;
    try {
      const responses = await Promise.all(
        props.indexUrls.map((url) => fetch(url))
      );
      if (responses.every((response) => response.ok)) {
        const indexes: DocsSearchOption[][] = await Promise.all(
          responses.map((response) => response.json())
        );
        setOptions(indexes.flat());
      }
    } finally {
      // Allows a retry on the next focus if the request failed.
      loading.current = false;
    }
  }, [options, props.indexUrls]);
  const multipleLibraries = props.indexUrls.length > 1;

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
        props.onNavigate?.();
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
          autoFocus={props.autoFocus}
          fullWidth
          inputRef={inputRef}
          placeholder="Search docs... (e.g. hook: debounce)"
          slotProps={{
            ...params.slotProps,
            htmlInput: {
              ...params.slotProps.htmlInput,
              "aria-label": "Search docs",
              "aria-keyshortcuts": "Control+K Meta+K",
            },
            input: {
              ...params.slotProps.input,
              inputComponent: TagHighlightInput,
              endAdornment: (
                <>
                  <Box
                    aria-hidden
                    component="kbd"
                    sx={{
                      display: { xs: "none", md: "inline-flex" },
                      px: 0.75,
                      py: 0.25,
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 1,
                      color: "text.secondary",
                      fontFamily: "inherit",
                      fontSize: 12,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {shortcut}
                  </Box>
                  {params.slotProps.input.endAdornment}
                </>
              ),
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
            secondary={multipleLibraries ? withLibrary(option) : option.context}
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
