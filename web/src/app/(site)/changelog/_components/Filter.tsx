"use client";

import InfoLabel from "@forest/ui/components/InfoLabel";
import Checkbox from "@mui/material/Checkbox";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { useId } from "react";

interface FilterProps<T extends string> {
  label: string;
  /** What the filter matches on, shown by the label's info button. */
  info: string;
  /** Shown when nothing is selected, e.g. "All scopes". */
  placeholder: string;
  options: readonly { id: T; label: string }[];
  selected: T[];
  onChange: (selected: T[]) => void;
}

/**
 * A multiple select of the values of a filter. None selected shows everything.
 */
export default function Filter<T extends string>(props: FilterProps<T>) {
  const labelId = useId();

  return (
    <InfoLabel
      info={props.info}
      label={<span id={labelId}>{props.label}</span>}
    >
      <Select
        displayEmpty
        fullWidth
        labelId={labelId}
        multiple
        onChange={(event) => {
          const { value } = event.target;
          const ids = typeof value === "string" ? value.split(",") : value;
          props.onChange(
            props.options
              .filter((option) => ids.includes(option.id))
              .map((option) => option.id)
          );
        }}
        renderValue={(selected) =>
          selected.length
            ? props.options
                .filter((option) => selected.includes(option.id))
                .map((option) => option.label)
                .join(", ")
            : props.placeholder
        }
        size="small"
        value={props.selected}
      >
        {props.options.map((option) => (
          <MenuItem dense key={option.id} value={option.id}>
            <Checkbox
              checked={props.selected.includes(option.id)}
              disableRipple
              size="small"
              slotProps={{ input: { "aria-hidden": true } }}
              sx={{ p: 0, mr: 1 }}
              tabIndex={-1}
            />
            <ListItemText primary={option.label} />
          </MenuItem>
        ))}
      </Select>
    </InfoLabel>
  );
}
