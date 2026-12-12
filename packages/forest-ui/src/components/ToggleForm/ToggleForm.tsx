"use client";

import Collapse, { CollapseProps } from "@mui/material/Collapse";
import Stack, { StackProps } from "@mui/material/Stack";
import { styled, useThemeProps } from "@mui/material/styles";
import { forwardRef, ReactNode } from "react";

import { mergeClasses } from "../../utils/classes";
import toggleFormClasses, {
  ToggleFormClasses,
  toggleFormName,
} from "./toggleFormClasses";

/**
 * The visual variant of `ToggleForm`.
 *
 * - `"standard"` — no border is rendered around the component (default).
 * - `"outlined"` — the component is wrapped in a border, which is only shown
 *   while the form is open.
 * - `"sectioned"` — the content is shown behind an indented left rule, so each
 *   level of nested sectioned forms adds a rule.
 */
export type ToggleFormVariant = "standard" | "outlined" | "sectioned";

/**
 * Slot overrides accepted by `ToggleForm`.
 */
export interface ToggleFormSlots {
  /**
   * The component used to render the collapsible content area.
   * @default Collapse
   */
  collapse?: React.ElementType;
}

/**
 * Props forwarded to each `ToggleForm` slot.
 */
export interface ToggleFormSlotProps {
  /**
   * Props forwarded to the `collapse` slot.
   */
  collapse?: Partial<CollapseProps>;
}

/**
 * Toggle Form props.
 */
export interface ToggleFormProps extends StackProps {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<ToggleFormClasses>;
  /**
   * If true, the sub-form will be open.
   */
  open: boolean;
  /**
   * The component to show in the header.
   */
  header: ReactNode;
  /**
   * Indents the content, and adds space below the form while it is open so
   * stacked nested forms stay apart. Ignored for the content indent of the
   * `"sectioned"` variant, which always indents.
   */
  nested?: boolean;
  /**
   * The visual variant of the component.
   * @default "standard"
   */
  variant?: ToggleFormVariant;
  /**
   * Components used to render each slot of `ToggleForm`.
   */
  slots?: ToggleFormSlots;
  /**
   * Props forwarded to each slot of `ToggleForm`.
   */
  slotProps?: ToggleFormSlotProps;
}

/**
 * Owner state used to style the themed `ToggleForm` slots.
 */
interface ToggleFormOwnerState extends ToggleFormProps {
  /**
   * Resolved variant, defaulted when not explicitly provided.
   */
  variant: ToggleFormVariant;
}

/**
 * Styled root `Stack` for `ToggleForm`.
 *
 * Implements the `"outlined"` variant and the nested spacing. Consumers can
 * register their own variants through `theme.components.ForestToggleForm.variants`.
 */
const ToggleFormRoot = styled(Stack, {
  name: toggleFormName,
  slot: "root",
  /**
   * Applies theme style overrides for the root and the active variant.
   *
   * @param props - Props of the styled component, including `ownerState`.
   * @param styles - Style overrides registered for this component.
   * @returns Root and variant override styles.
   */
  overridesResolver: (props, styles) => [
    styles.root,
    styles[(props.ownerState as ToggleFormOwnerState).variant],
  ],
})<{ ownerState: ToggleFormOwnerState }>(({ ownerState, theme }) => ({
  ...(ownerState.variant === "outlined" && {
    borderStyle: "solid",
    borderRadius: "4px",
    borderWidth: ownerState.open ? "1px" : "0px",
    borderColor: (theme.vars ?? theme).palette.divider,
  }),
  marginBottom: theme.spacing(ownerState.nested && ownerState.open ? 2 : 0),
}));

/**
 * Styled `Collapse` used as the content slot for `ToggleForm`.
 */
const ToggleFormCollapse = styled(Collapse, {
  name: toggleFormName,
  slot: "collapse",
})<{ ownerState: ToggleFormOwnerState }>(() => ({}));

/**
 * Styled `Stack` wrapping the children inside the collapse area.
 */
const ToggleFormContent = styled(Stack, {
  name: toggleFormName,
  slot: "content",
})<{ ownerState: ToggleFormOwnerState }>(({ theme, ownerState }) =>
  ownerState.variant === "sectioned"
    ? {
        borderLeft: `2px solid ${(theme.vars ?? theme).palette.divider}`,
        marginLeft: theme.spacing(1),
        paddingLeft: theme.spacing(2),
      }
    : {
        paddingLeft: theme.spacing(ownerState.nested ? 2 : 0),
        paddingRight: theme.spacing(ownerState.nested ? 2 : 0),
      }
);

/**
 * Toggle Form is a collapsible stack of components that can be controlled via
 * the `open` prop. Built on top of `Stack`, `ToggleForm` allows the developer
 * to hide the children elements based on the entered value of the `header`
 * node. Used for when the developer wants to hide related form items behind
 * a toggle on/off input element.
 *
 * @param inProps - The component props.
 * @returns The toggle form element.
 */
export const ToggleForm = forwardRef<HTMLDivElement, ToggleFormProps>(
  function ToggleForm(inProps, ref) {
    /** Props merged with theme default props for `toggleFormName`. */
    const props = useThemeProps({
      props: inProps,
      name: toggleFormName,
    });

    /** ToggleForm-only props; `stackProps` is forwarded to the root `Stack`. */
    const {
      header,
      open,
      // Styling only; kept off the DOM.
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      nested,
      variant = "standard",
      slots,
      slotProps,
      children,
      spacing,
      className,
      classes: classesProp,
      ...stackProps
    } = props;
    /** The utility classes, with the consumer's `classes` added. */
    const classes = mergeClasses(toggleFormClasses, classesProp);

    /** Styling state passed to the styled slots, with `variant` defaulted. */
    const ownerState: ToggleFormOwnerState = { ...props, variant };

    /** Collapse component, using the `collapse` slot override when provided. */
    const CollapseSlot = slots?.collapse ?? ToggleFormCollapse;

    return (
      <ToggleFormRoot
        {...stackProps}
        className={[classes.root, classes[variant], className]
          .filter(Boolean)
          .join(" ")}
        ownerState={ownerState}
        ref={ref}
        spacing={spacing}
      >
        {header}
        <CollapseSlot
          {...slotProps?.collapse}
          className={[classes.collapse, slotProps?.collapse?.className]
            .filter(Boolean)
            .join(" ")}
          in={open}
          ownerState={ownerState}
          timeout="auto"
          unmountOnExit
        >
          <ToggleFormContent
            className={classes.content}
            ownerState={ownerState}
            spacing={spacing}
          >
            {children}
          </ToggleFormContent>
        </CollapseSlot>
      </ToggleFormRoot>
    );
  }
);

export default ToggleForm;
