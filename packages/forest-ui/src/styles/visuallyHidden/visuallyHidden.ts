import { CSSObject } from "@mui/material/styles";

/**
 * Hides an element visually while keeping it in the accessibility tree, e.g.
 * a label that only screen readers need. Lengths are strings, so `sx` doesn't
 * read `1` as 100%. Unlike `display: none`, screen
 * readers still read the element, and it can still take focus.
 *
 * @example
 * ```tsx
 * <Box component="span" sx={visuallyHidden}>Opens in a new tab</Box>
 * ```
 */
const visuallyHidden: CSSObject = {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
  border: 0,
};

export default visuallyHidden;
