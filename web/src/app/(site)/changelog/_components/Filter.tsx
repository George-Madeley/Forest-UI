"use client";

import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

interface FilterProps<T extends string> {
  label: string;
  options: readonly { id: T; label: string }[];
  selected: T[];
  onChange: (selected: T[]) => void;
}

/**
 * A row of chips that each toggle one value of a filter. None selected shows
 * everything.
 */
export default function Filter<T extends string>(props: FilterProps<T>) {
  const toggle = (id: T) =>
    props.onChange(
      props.selected.includes(id)
        ? props.selected.filter((selected) => selected !== id)
        : [...props.selected, id]
    );

  return (
    <Stack
      aria-label={props.label}
      direction="row"
      role="group"
      sx={{ gap: 1, flexWrap: "wrap", alignItems: "center" }}
    >
      <Typography
        color="text.secondary"
        sx={{ minWidth: 48 }}
        variant="subtitle2"
      >
        {props.label}
      </Typography>
      {props.options.map((option) => {
        const selected = props.selected.includes(option.id);
        return (
          <Chip
            aria-pressed={selected}
            color={selected ? "primary" : "default"}
            key={option.id}
            label={option.label}
            onClick={() => toggle(option.id)}
            size="small"
            variant={selected ? "filled" : "outlined"}
          />
        );
      })}
    </Stack>
  );
}
