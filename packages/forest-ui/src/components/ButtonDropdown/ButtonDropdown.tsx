"use client";

import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Button from "@mui/material/Button";
import ButtonGroup, { ButtonGroupProps } from "@mui/material/ButtonGroup";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import Grow from "@mui/material/Grow";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import MenuList from "@mui/material/MenuList";
import Paper from "@mui/material/Paper";
import Popper from "@mui/material/Popper";
import {
  Breakpoint,
  styled,
  useTheme,
  useThemeProps,
} from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import useMediaQuery from "@mui/material/useMediaQuery";
import { ReactNode, useId, useRef, useState } from "react";

import { mergeClasses } from "../../utils/classes";
import buttonDropdownClasses, {
  ButtonDropdownClasses,
  buttonDropdownName,
} from "./buttonDropdownClasses";

/**
 * One action a `ButtonDropdown` offers.
 */
export interface ButtonDropdownOption {
  /**
   * The name of the action. It is shown in the menu, and on the main button when the button shows its label.
   */
  label: string;
  /**
   * The icon of the action. It is shown in the menu, and on the main button, so the button shows the icon of the action
   * that was chosen last.
   */
  icon: ReactNode;
  /**
   * Runs the action. It is called when the option is chosen in the menu, and when the main button is clicked while the
   * option is the current one.
   */
  onSelect: () => void;
  /**
   * Whether the option can be chosen.
   * @default false
   */
  disabled?: boolean;
}

/**
 * How much of the button is shown. `medium` shows the icon and the label. `small` shows only the icon of the current
 * option, and the toggle, so the button takes less room. The menu always shows the labels.
 */
export type ButtonDropdownSize = "medium" | "small";

/**
 * A size, or sizes keyed by breakpoint. A breakpoint's size applies from that breakpoint up, until the next breakpoint
 * that has one. A breakpoint without a size keeps the size of the one before it, and `medium` applies to the smallest.
 *
 * @example
 * `{ xs: "small", md: "medium" }` is icon-only below `md`, and icon and label from `md` up.
 */
export type ButtonDropdownResponsiveSize =
  | ButtonDropdownSize
  | Partial<Record<Breakpoint, ButtonDropdownSize>>;

/** Text of `ButtonDropdown`, for translation. */
export interface ButtonDropdownLabels {
  /** Accessible name of the toggle that opens the menu. */
  toggle: string;
}

/** Default text of `ButtonDropdown`. */
export const defaultButtonDropdownLabels: ButtonDropdownLabels = {
  toggle: "More options",
};

/**
 * Props for the `ButtonDropdown` component.
 */
export interface ButtonDropdownProps extends Pick<
  ButtonGroupProps,
  "variant" | "color" | "disabled" | "fullWidth" | "sx" | "className"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<ButtonDropdownClasses>;
  /**
   * The actions to offer. The main button runs the one chosen last.
   */
  options: ButtonDropdownOption[];
  /**
   * How much of the button is shown, at each breakpoint.
   * @default "medium"
   */
  size?: ButtonDropdownResponsiveSize;
  /**
   * The index of the option the main button starts with.
   * @default 0
   */
  defaultOption?: number;
  /**
   * The index of the option the main button runs. Set it to control the
   * option, with `onChange`; `defaultOption` is then ignored.
   */
  value?: number;
  /**
   * Called with the index of the option chosen in the menu, whether or not
   * `value` controls it, before the option's `onSelect`.
   *
   * @param index - The index of the chosen option.
   */
  onChange?: (index: number) => void;
  /**
   * Whether the main button shows a loading indicator.
   * @default false
   */
  loading?: boolean;
  /** Replaces the default text. */
  labels?: Partial<ButtonDropdownLabels>;
}

/**
 * The state the styled slots read.
 */
interface ButtonDropdownOwnerState {
  /** True when the main button shows only its icon. */
  iconOnly: boolean;
}

/** The breakpoints a size can be keyed by, from the smallest. */
const BREAKPOINTS: Breakpoint[] = ["xs", "sm", "md", "lg", "xl"];

/**
 * The size that applies, from the sizes keyed by breakpoint and the breakpoints the viewport is at least.
 * @param size - The size, or the sizes keyed by breakpoint.
 * @param atLeast - Whether the viewport is at least each breakpoint.
 * @returns The size that applies.
 */
function resolveSize(
  size: ButtonDropdownResponsiveSize,
  atLeast: Record<Breakpoint, boolean>
): ButtonDropdownSize {
  if (typeof size === "string") return size;
  /** The size of the largest breakpoint reached so far that has one. */
  let resolved: ButtonDropdownSize = "medium";
  for (const breakpoint of BREAKPOINTS) {
    /** The size keyed by this breakpoint, if any. */
    const value = size[breakpoint];
    if (value !== undefined && atLeast[breakpoint]) resolved = value;
  }
  return resolved;
}

/**
 * The root group, which holds the main button and the toggle. Styled with the same variants as MUI's `ButtonGroup`.
 */
const ButtonDropdownRoot = styled(ButtonGroup, {
  name: buttonDropdownName,
  slot: "root",
})(() => ({
  // Both controls fill the height of the group, so they match in every size.
  alignItems: "stretch",
}));

/**
 * The wrapper around the icon-only main button, which the tooltip needs. It fills the group's height, so the button
 * inside it does too.
 */
const ButtonDropdownIconAnchor = styled("span")(() => ({
  display: "flex",
}));

/**
 * The main button, which runs the current option.
 */
const ButtonDropdownButton = styled(Button, {
  name: buttonDropdownName,
  slot: "button",
})<{ ownerState: ButtonDropdownOwnerState }>(({ ownerState }) => ({
  ...(ownerState.iconOnly && {
    minWidth: 0,
    // Matches a medium ToggleButton (11px padding and a 1px border around a 24px icon), so icon buttons line up.
    padding: 12,
  }),
}));

/**
 * The toggle that opens the menu.
 */
const ButtonDropdownToggle = styled(Button, {
  name: buttonDropdownName,
  slot: "toggle",
})(() => ({
  paddingInline: 4,
  minWidth: 0,
}));

/**
 * The menu of options, which is as wide as the group.
 */
const ButtonDropdownMenu = styled(Popper, {
  name: buttonDropdownName,
  slot: "menu",
})(() => ({
  zIndex: 1300,
}));

/**
 * An option in the menu.
 */
const ButtonDropdownMenuItem = styled(MenuItem, {
  name: buttonDropdownName,
  slot: "menuItem",
})(() => ({}));

/**
 * A button with a dropdown of options. The main button runs the option that was chosen last, and shows its icon. The
 * dropdown lists every option, and is as wide as the button. With `size="small"`, or a size that is `small` at the
 * current breakpoint, the main button shows only its icon.
 *
 * @param inProps - The component props.
 * @returns The button with its dropdown.
 */
export default function ButtonDropdown(inProps: ButtonDropdownProps) {
  /** Props merged with theme default props for `buttonDropdownName`. */
  const themedProps: ButtonDropdownProps = useThemeProps({
    props: inProps,
    name: buttonDropdownName,
  });
  /** Props with their defaults applied. */
  const {
    options,
    size = "medium",
    defaultOption = 0,
    value,
    onChange,
    variant = "text",
    color = "primary",
    disabled = false,
    fullWidth = false,
    loading = false,
    sx,
    className,
    labels: labelsProp,
  } = themedProps;
  /** The text, with the consumer's replacements. */
  const labels = { ...defaultButtonDropdownLabels, ...labelsProp };
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(buttonDropdownClasses, themedProps.classes);

  /** Active theme, used to read the breakpoints. */
  const theme = useTheme();
  /** Whether the viewport is at least each breakpoint. */
  const atLeast: Record<Breakpoint, boolean> = {
    xs: true,
    sm: useMediaQuery(theme.breakpoints.up("sm")),
    md: useMediaQuery(theme.breakpoints.up("md")),
    lg: useMediaQuery(theme.breakpoints.up("lg")),
    xl: useMediaQuery(theme.breakpoints.up("xl")),
  };

  /** Index of the option chosen while uncontrolled. */
  const [uncontrolledSelected, setUncontrolledSelected] =
    useState<number>(defaultOption);
  /** Index of the option the main button runs, from `value` when set. */
  const selected = value ?? uncontrolledSelected;
  /** Whether the menu is open. */
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  /** The root group, which the menu is anchored to and sized by. */
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  /** Id of the menu, referenced by the toggle. */
  const menuId = useId();
  /** The toggle, which gets focus back when the menu closes from within. */
  const toggleRef = useRef<HTMLButtonElement>(null);

  /** The option the main button runs, falling back to the first. */
  const current = options[selected] ?? options[0];
  if (!current) return null;

  /** Whether the main button shows only its icon at the current breakpoint. */
  const iconOnly = resolveSize(size, atLeast) === "small";
  /** Styling state passed to the styled slots. */
  const ownerState: ButtonDropdownOwnerState = { iconOnly };

  /** Chooses an option: it becomes the main button's option, and its action runs. */
  const choose = (index: number) => {
    setUncontrolledSelected(index);
    setMenuOpen(false);
    toggleRef.current?.focus();
    onChange?.(index);
    options[index]?.onSelect();
  };

  /** The button that runs the current option. */
  const mainButton = (
    <ButtonDropdownButton
      aria-label={current.label}
      className={[classes.button, iconOnly ? classes.iconOnly : ""]
        .filter(Boolean)
        .join(" ")}
      disabled={disabled || current.disabled}
      loading={loading}
      onClick={() => current.onSelect()}
      ownerState={ownerState}
      startIcon={iconOnly ? undefined : current.icon}
    >
      {iconOnly ? current.icon : current.label}
    </ButtonDropdownButton>
  );

  return (
    <>
      <ButtonDropdownRoot
        className={[classes.root, className].filter(Boolean).join(" ")}
        color={color}
        disabled={disabled}
        fullWidth={fullWidth}
        ref={setAnchor}
        sx={sx}
        variant={variant}
      >
        {iconOnly ? (
          <Tooltip title={current.label}>
            <ButtonDropdownIconAnchor>{mainButton}</ButtonDropdownIconAnchor>
          </Tooltip>
        ) : (
          mainButton
        )}
        <ButtonDropdownToggle
          aria-controls={menuOpen ? menuId : undefined}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          aria-label={labels.toggle}
          className={classes.toggle}
          disabled={disabled}
          onClick={() => setMenuOpen((open) => !open)}
          ref={toggleRef}
        >
          <ArrowDropDownIcon />
        </ButtonDropdownToggle>
      </ButtonDropdownRoot>
      <ButtonDropdownMenu
        anchorEl={anchor}
        className={classes.menu}
        open={menuOpen && anchor !== null}
        placement="bottom-end"
        style={{ minWidth: anchor?.offsetWidth }}
        transition
      >
        {({ TransitionProps }) => (
          <Grow {...TransitionProps}>
            <Paper>
              <ClickAwayListener onClickAway={() => setMenuOpen(false)}>
                <MenuList
                  autoFocusItem
                  id={menuId}
                  onKeyDown={(event) => {
                    if (event.key === "Tab") {
                      // The menu is portalled to the end of the body, so Tab
                      // moves on from the toggle, as if the menu were next to it.
                      setMenuOpen(false);
                      toggleRef.current?.focus();
                      return;
                    }
                    if (event.key !== "Escape") return;
                    event.preventDefault();
                    setMenuOpen(false);
                    toggleRef.current?.focus();
                  }}
                >
                  {options.map((option, index) => (
                    <ButtonDropdownMenuItem
                      className={classes.menuItem}
                      disabled={option.disabled}
                      // Labels may repeat; options have no other identity.
                      key={index}
                      onClick={() => choose(index)}
                      selected={index === selected}
                    >
                      <ListItemIcon>{option.icon}</ListItemIcon>
                      <ListItemText>{option.label}</ListItemText>
                    </ButtonDropdownMenuItem>
                  ))}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </ButtonDropdownMenu>
    </>
  );
}
