"use client";

import type { ExplicitOmit } from "@forest/ui/types/utility";
import { mergeClasses } from "@forest/ui/utils/classes";
import MuiFormHelperText, {
  FormHelperTextProps as MuiFormHelperTextProps,
} from "@mui/material/FormHelperText";
import { styled, useThemeProps } from "@mui/material/styles";

import formHelperTextClasses, {
  FormHelperTextClasses,
  formHelperTextName,
  severityClassKeys,
} from "./formHelperTextClasses";

/**
 * How a field's message reads: as a problem to fix (`error`), a caution
 * (`warning`), a note (`info`) or a confirmation (`success`). The field, its
 * label and its helper text take the severity's palette colour.
 */
export type FieldSeverity = "error" | "warning" | "info" | "success";

/**
 * Helper text props. Other props go to MUI's `FormHelperText`.
 */
export interface FormHelperTextProps extends ExplicitOmit<
  MuiFormHelperTextProps,
  "classes" | "error"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<FormHelperTextClasses>;
  /**
   * Colours the text with the severity's palette colour. `error` also marks
   * it as MUI's error state.
   */
  severity?: FieldSeverity;
  /**
   * Indents the text to line up with the text of an outlined or filled
   * field, as MUI does for a `TextField`'s helper text.
   * @default false
   */
  contained?: boolean;
}

/**
 * Themed root element of the `FormHelperText` component.
 */
const FormHelperTextRoot = styled(MuiFormHelperText, {
  name: formHelperTextName,
  slot: "root",
})(({ theme }) => ({
  [`&.${formHelperTextClasses.contained}`]: {
    marginLeft: theme.spacing(1.75),
    marginRight: theme.spacing(1.75),
  },
  ...Object.fromEntries(
    Object.entries(severityClassKeys).map(([severity, classKey]) => [
      `&.${formHelperTextClasses[classKey]}`,
      { color: (theme.vars ?? theme).palette[severity as FieldSeverity].main },
    ])
  ),
}));

/**
 * MUI's `FormHelperText` with a `severity`: the message under a field, in
 * the colour of an error, a warning, a note or a confirmation.
 */
function FormHelperText(inProps: FormHelperTextProps) {
  /** Props merged with theme default props for `formHelperTextName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: formHelperTextName,
  });
  /** The helper text's own props; the rest go to MUI's `FormHelperText`. */
  const {
    classes: classesProp,
    className,
    contained = false,
    severity,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(formHelperTextClasses, classesProp);

  return (
    <FormHelperTextRoot
      {...rootProps}
      className={[
        classes.root,
        severity && classes[severityClassKeys[severity]],
        contained && classes.contained,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      error={severity === "error"}
    />
  );
}

export default FormHelperText;
