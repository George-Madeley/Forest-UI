"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import { PropsWithChildren, Ref } from "react";

import { FieldSeverity } from "../FormHelperText";
import { severityClassKeys } from "../FormHelperText/formHelperTextClasses";
import formGutterClasses, {
  FormGutterClasses,
  formGutterName,
} from "./formGutterClasses";

/**
 * Form gutter props.
 */
export interface FormGutterProps {
  /**
   * Shows the bar, e.g. while a field's value differs from its default.
   * @default false
   */
  active?: boolean;
  /**
   * Colours the bar with the severity's palette colour; without one it is
   * the secondary text colour.
   */
  severity?: FieldSeverity;
  /**
   * The side of the content the bar is on.
   * @default "left"
   */
  position?: "left" | "right";
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<FormGutterClasses>;
  /**
   * Class added to the root.
   */
  className?: string;
  /**
   * System prop for styling the root element.
   */
  sx?: SxProps<Theme>;
  /**
   * Ref to the root element.
   */
  ref?: Ref<HTMLDivElement>;
}

/**
 * Themed root element of the `FormGutter` component.
 */
const FormGutterRoot = styled("div", {
  name: formGutterName,
  slot: "root",
})(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  [`&.${formGutterClasses.positionRight}`]: { flexDirection: "row-reverse" },
  ...Object.fromEntries(
    Object.entries(severityClassKeys).map(([severity, classKey]) => [
      `&.${formGutterClasses[classKey]} > .${formGutterClasses.bar}`,
      {
        backgroundColor: (theme.vars ?? theme).palette[
          severity as FieldSeverity
        ].main,
      },
    ])
  ),
  [`&.${formGutterClasses.active} > .${formGutterClasses.bar}`]: {
    opacity: 1,
  },
}));

/**
 * The bar, as tall as the content.
 */
const FormGutterBar = styled("span", {
  name: formGutterName,
  slot: "bar",
})(({ theme }) => ({
  flex: "none",
  width: 4,
  borderRadius: 2,
  backgroundColor: (theme.vars ?? theme).palette.text.secondary,
  opacity: 0,
  transition: theme.transitions.create(["opacity", "background-color"]),
}));

/**
 * The wrapper around the content, in the space the bar leaves.
 */
const FormGutterContent = styled("div", {
  name: formGutterName,
  slot: "content",
})({ flex: 1, minWidth: 0 });

/**
 * A bar beside its content, as tall as it, that marks it, e.g. a field
 * whose value changed or has an error. Every field with `showDirty` sits in
 * one; use it to mark content of your own the same way.
 *
 * @example
 * ```tsx
 * <FormGutter active={isDirty} severity={error ? "error" : undefined}>
 *   <MyField />
 * </FormGutter>
 * ```
 */
function FormGutter(inProps: PropsWithChildren<FormGutterProps>) {
  /** Props merged with theme default props for `formGutterName`. */
  const themedProps = useThemeProps({ props: inProps, name: formGutterName });
  /** The gutter's props. */
  const {
    active = false,
    children,
    classes: classesProp,
    className,
    position = "left",
    ref,
    severity,
    sx,
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(formGutterClasses, classesProp);

  return (
    <FormGutterRoot
      className={[
        classes.root,
        active && classes.active,
        position === "right" ? classes.positionRight : classes.positionLeft,
        severity && classes[severityClassKeys[severity]],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      ref={ref}
      sx={sx}
    >
      <FormGutterBar aria-hidden className={classes.bar} />
      <FormGutterContent className={classes.content}>
        {children}
      </FormGutterContent>
    </FormGutterRoot>
  );
}

export default FormGutter;
