"use client";

import Checkbox, { checkboxClasses } from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { styled, useThemeProps } from "@mui/material/styles";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup, {
  ToggleButtonGroupProps,
} from "@mui/material/ToggleButtonGroup";
import Tooltip from "@mui/material/Tooltip";
import { ReactElement, Ref, SyntheticEvent, useMemo, useState } from "react";

import { mergeClasses } from "../../utils/classes";
import weekdayPickerClasses, {
  WeekdayPickerClasses,
  weekdayPickerName,
} from "./weekdayPickerClasses";
import { Weekday, weekdays } from "./weekdays";

/**
 * Text used by `WeekdayPicker`.
 */
export interface WeekdayPickerLabels {
  /** Accessible name of the group of buttons. */
  group: string;
}

/**
 * How `WeekdayPicker` draws the days: `"buttons"`, a row of joined toggle
 * buttons; `"circles"`, a circle per day, filled when selected; or
 * `"checkboxes"`, a checkbox per day with its name above.
 */
export type WeekdayPickerVariant = "buttons" | "circles" | "checkboxes";

/**
 * The text each day shows, an `Intl.DateTimeFormat` weekday style: `"narrow"`
 * (e.g. `M`), `"short"` (`Mon`) or `"long"` (`Monday`).
 */
export type WeekdayPickerDayFormat = "narrow" | "short" | "long";

/** Default text of `WeekdayPicker`. */
export const defaultWeekdayPickerLabels: WeekdayPickerLabels = {
  group: "Days of the week",
};

/**
 * WeekdayPicker props. Other props and the ref go to the root element: MUI's
 * `ToggleButtonGroup` for the `"buttons"` variant, otherwise a `div`.
 */
export interface WeekdayPickerProps extends Omit<
  ToggleButtonGroupProps,
  | "value"
  | "defaultValue"
  | "onChange"
  | "exclusive"
  | "classes"
  | "children"
  | "ref"
> {
  /**
   * The selected days, for a controlled component. Any order is accepted. Passing the
   * prop at all, even as `undefined`, controls the picker; leave it out to let
   * the picker keep its own value, starting from `defaultValue`.
   */
  value?: Weekday[] | undefined;
  /**
   * The days selected at first, for an uncontrolled component.
   *
   * @defaultValue []
   */
  defaultValue?: Weekday[];
  /**
   * Called when a day is toggled.
   *
   * @param event - The click on the day's button, or the change of its
   * checkbox.
   * @param value - The selected days, in week order from Monday whatever
   * `firstDay` is.
   */
  onChange?: (event: SyntheticEvent, value: Weekday[]) => void;
  /**
   * How the days are drawn: `"buttons"`, a row of joined toggle buttons;
   * `"circles"`, a circle per day, filled when selected; or `"checkboxes"`, a
   * checkbox per day with its text above. The circles and checkboxes are
   * checkboxes to assistive technology.
   *
   * @defaultValue "buttons"
   */
  variant?: WeekdayPickerVariant;
  /**
   * The text each day shows: `"narrow"` (e.g. `M`), `"short"` (`Mon`) or
   * `"long"` (`Monday`), in the `locale`. Unless it is `"long"`, a tooltip
   * shows the full name.
   *
   * @defaultValue "narrow"
   */
  dayFormat?: WeekdayPickerDayFormat;
  /**
   * The day the row of buttons starts with.
   *
   * @defaultValue "monday"
   */
  firstDay?: "monday" | "sunday";
  /**
   * The locale of the day names, a BCP 47 tag such as `"fr-FR"`. Days show
   * the name in `dayFormat` and take the full name as their accessible name.
   * Pass it in server-rendered apps, or the server's names may not match the
   * browser's and break hydration.
   *
   * @defaultValue The browser's locale.
   */
  locale?: string;
  /**
   * The size of the days.
   *
   * @defaultValue "medium"
   */
  size?: ToggleButtonGroupProps["size"];
  /**
   * The colour of the selected days. `"standard"` is grey for buttons and
   * the primary colour for circles and checkboxes.
   *
   * @defaultValue "standard"
   */
  color?: ToggleButtonGroupProps["color"];
  /**
   * Fills the container's width: buttons stretch, and circles and checkboxes
   * spread out. Otherwise they sit together.
   *
   * @defaultValue false
   */
  fullWidth?: boolean;
  /**
   * Disables every day.
   *
   * @defaultValue false
   */
  disabled?: boolean;
  /** Replaces the default text. */
  labels?: Partial<WeekdayPickerLabels>;
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<WeekdayPickerClasses>;
  /** Ref to the root element. */
  ref?: Ref<HTMLDivElement>;
}

/** The value of an uncontrolled picker without a `defaultValue`. */
const noDays: Weekday[] = [];

/** The days in the order of a week starting on Sunday. */
const weekdaysFromSunday: readonly Weekday[] = [
  "sunday",
  ...weekdays.slice(0, -1),
];

/** Props that style the circles and checkboxes. */
interface WeekdayPickerOwnerState {
  /** The variant drawn. */
  variant: Exclude<WeekdayPickerVariant, "buttons">;
  /** The size of the days. */
  size: NonNullable<WeekdayPickerProps["size"]>;
  /** The palette colour of the selected days. */
  color: Exclude<NonNullable<WeekdayPickerProps["color"]>, "standard">;
  /** Whether the days fill the width. */
  fullWidth: boolean;
  /** Whether the days are in a column. */
  vertical: boolean;
}

/**
 * Keeps `ownerState` off the DOM and MUI components.
 *
 * @param prop - Prop name being forwarded.
 * @returns Whether to forward it.
 */
const notOwnerState = (prop: string) => prop !== "ownerState";

/**
 * The root element of the `"buttons"` variant, the group of buttons.
 */
const WeekdayPickerRoot = styled(ToggleButtonGroup, {
  name: weekdayPickerName,
  slot: "root",
  /**
   * Applies the `root` and `buttons` style overrides.
   *
   * @param _props - The component's props.
   * @param styles - The theme's style overrides.
   * @returns The overrides to apply.
   */
  overridesResolver: (_props, styles) => [styles.root, styles.buttons],
})({});

/**
 * The root element of the `"circles"` and `"checkboxes"` variants.
 */
const WeekdayPickerGroup = styled("div", {
  name: weekdayPickerName,
  slot: "root",
  shouldForwardProp: notOwnerState,
  /**
   * Applies the `root` and variant style overrides.
   *
   * @param props - The component's props.
   * @param styles - The theme's style overrides.
   * @returns The overrides to apply.
   */
  overridesResolver: (props, styles) => [
    styles.root,
    styles[props.ownerState.variant],
  ],
})<{ ownerState: WeekdayPickerOwnerState }>(({ theme, ownerState }) => ({
  display: "inline-flex",
  flexDirection: ownerState.vertical ? "column" : "row",
  gap: theme.spacing(0.5),
  ...(ownerState.fullWidth && {
    display: "flex",
    width: "100%",
    justifyContent: "space-between",
  }),
}));

/** Height of a circle, by size. */
const circleHeights = { small: 32, medium: 40, large: 48 };

/** Font size of a circle's text, by size. */
const circleFontSizes = { small: 13, medium: 14, large: 15 };

/**
 * A day's checkbox, with a circle as its icon in the `"circles"` variant.
 */
const WeekdayPickerCheckbox = styled(Checkbox, {
  name: weekdayPickerName,
  slot: "day",
  shouldForwardProp: notOwnerState,
})<{ ownerState: WeekdayPickerOwnerState }>(({ theme, ownerState }) =>
  ownerState.variant === "circles"
    ? { padding: theme.spacing(0.5), borderRadius: 9999 }
    : {}
);

/**
 * The circle around a day's text, filled when the day is selected. With a
 * longer `dayFormat`, it widens into a pill.
 */
const WeekdayPickerCircle = styled("span", {
  name: weekdayPickerName,
  slot: "circle",
  /**
   * Keeps `ownerState` and `checked` off the DOM.
   *
   * @param prop - Prop name being forwarded.
   * @returns Whether to forward it.
   */
  shouldForwardProp: (prop) => prop !== "ownerState" && prop !== "checked",
})<{ ownerState: WeekdayPickerOwnerState; checked: boolean }>(({
  theme,
  ownerState,
  checked,
}) => {
  /** The palette colour of the selected days. */
  const palette = (theme.vars ?? theme).palette[ownerState.color];
  /** The circle's height. */
  const height = circleHeights[ownerState.size];
  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    height,
    minWidth: height,
    paddingInline: theme.spacing(1),
    borderRadius: 9999,
    border: "1px solid",
    borderColor: palette.main,
    ...theme.typography.button,
    fontSize: theme.typography.pxToRem(circleFontSizes[ownerState.size]),
    lineHeight: 1,
    textTransform: "none",
    color: checked ? palette.contrastText : palette.main,
    backgroundColor: checked ? palette.main : "transparent",
    transition: theme.transitions.create(["background-color", "color"], {
      duration: theme.transitions.duration.shortest,
    }),
    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
    ".Mui-focusVisible &": {
      outline: `2px solid ${palette.main}`,
      outlineOffset: 2,
    },
    [`.${checkboxClasses.disabled} &`]: {
      borderColor: (theme.vars ?? theme).palette.action.disabled,
      color: (theme.vars ?? theme).palette.action.disabled,
      backgroundColor: checked
        ? (theme.vars ?? theme).palette.action.disabledBackground
        : "transparent",
    },
  };
});

/**
 * A day of the `"checkboxes"` variant, its checkbox with its text above.
 */
const WeekdayPickerLabel = styled(FormControlLabel, {
  name: weekdayPickerName,
  slot: "label",
})({
  flexDirection: "column-reverse",
  margin: 0,
});

/**
 * A day's toggle button.
 */
const WeekdayPickerDay = styled(ToggleButton, {
  name: weekdayPickerName,
  slot: "day",
})({
  minWidth: "3em",
});

/**
 * Names each day in a locale, in a given style.
 *
 * @param locale - The locale, or `undefined` for the browser's.
 * @param style - `"long"` for full names, `"short"` for abbreviations,
 * `"narrow"` for letters.
 * @returns The names of the days, keyed by day.
 */
function dayNames(
  locale: string | undefined,
  style: WeekdayPickerDayFormat
): Record<Weekday, string> {
  /** Formats a date as its day name. */
  const format = new Intl.DateTimeFormat(locale, {
    weekday: style,
    timeZone: "UTC",
  });
  return Object.fromEntries(
    // 1 January 2024 was a Monday.
    weekdays.map((day, index) => [
      day,
      format.format(Date.UTC(2024, 0, 1 + index)),
    ])
  ) as Record<Weekday, string>;
}

/**
 * A multi-select of the days of the week: a row of toggle buttons, circles or
 * checkboxes (`variant`) showing each day's letter, abbreviation or name
 * (`dayFormat`), with its full name as the accessible name and tooltip.
 * Pair it with `weekdaysToMask` and `maskToWeekdays` to store the days as a
 * number.
 *
 * @param inProps - The component props.
 * @returns The rendered component.
 */
export default function WeekdayPicker(inProps: WeekdayPickerProps) {
  /** Props merged with theme default props for `ForestWeekdayPicker`. */
  const themedProps: WeekdayPickerProps = useThemeProps({
    props: inProps,
    name: weekdayPickerName,
  });
  /** Props of the picker; `rootProps` go to the root element. */
  const {
    value: valueProp,
    defaultValue,
    onChange,
    variant = "buttons",
    dayFormat = "narrow",
    firstDay = "monday",
    locale,
    disabled = false,
    size = "medium",
    color = "standard",
    fullWidth = false,
    orientation = "horizontal",
    labels: labelsProp,
    className,
    classes: classesProp,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(weekdayPickerClasses, classesProp);
  /** Text of the component. */
  const labels = { ...defaultWeekdayPickerLabels, ...labelsProp };

  /** The selected days. */
  /**
   * Whether `value` controls the picker, fixed at mount. A form library may
   * pass `undefined` before it has a value, so the prop's presence decides.
   */
  // eslint-disable-next-line react/hook-use-state -- never changes
  const [controlled] = useState(() => "value" in inProps);
  /** The value while uncontrolled. */
  const [uncontrolledValue, setUncontrolledValue] = useState(
    defaultValue ?? noDays
  );
  /** The selected days. */
  const value = controlled ? (valueProp ?? noDays) : uncontrolledValue;

  /** Full day names and the text shown, in the locale. */
  const names = useMemo(
    () => ({
      long: dayNames(locale, "long"),
      shown: dayNames(locale, dayFormat),
    }),
    [locale, dayFormat]
  );
  /** The days, in the order shown. */
  const days = firstDay === "sunday" ? weekdaysFromSunday : weekdays;

  /**
   * Stores and reports the new selection in week order.
   *
   * @param event - The event that toggled a day.
   * @param selected - The selected days, in any order.
   */
  const handleChange = (event: SyntheticEvent, selected: Weekday[]) => {
    /** The selected days, in order from Monday. */
    const ordered = weekdays.filter((day) => selected.includes(day));
    if (!controlled) setUncontrolledValue(ordered);
    onChange?.(event, ordered);
  };

  /**
   * Wraps a day in a tooltip of its full name, unless it already shows it.
   * Tooltip warns about a disabled child, and couldn't open anyway.
   *
   * @param day - The day.
   * @param element - The day's element.
   * @returns The element, in a tooltip if needed.
   */
  const withTooltip = (day: Weekday, element: ReactElement) =>
    disabled || dayFormat === "long" ? (
      element
    ) : (
      <Tooltip
        describeChild={variant !== "buttons"}
        key={day}
        title={names.long[day]}
      >
        {element}
      </Tooltip>
    );
  /** The root's classes. */
  const rootClassName = [classes.root, classes[variant], className]
    .filter(Boolean)
    .join(" ");

  if (variant === "buttons") {
    return (
      <WeekdayPickerRoot
        aria-label={labels.group}
        {...rootProps}
        className={rootClassName}
        color={color}
        disabled={disabled}
        fullWidth={fullWidth}
        onChange={handleChange}
        orientation={orientation}
        size={size}
        value={value}
      >
        {days.map((day) =>
          withTooltip(
            day,
            <WeekdayPickerDay
              aria-label={names.long[day]}
              className={classes.day}
              key={day}
              value={day}
            >
              {names.shown[day]}
            </WeekdayPickerDay>
          )
        )}
      </WeekdayPickerRoot>
    );
  }

  /** Props that style the circles and checkboxes. */
  const ownerState: WeekdayPickerOwnerState = {
    variant,
    size,
    color: color === "standard" ? "primary" : color,
    fullWidth,
    vertical: orientation === "vertical",
  };

  /**
   * Toggles a day from its checkbox.
   *
   * @param day - The day.
   * @returns The checkbox's change handler.
   */
  const toggle = (day: Weekday) => (event: SyntheticEvent, checked: boolean) =>
    handleChange(
      event,
      checked ? [...value, day] : value.filter((other) => other !== day)
    );

  return (
    <WeekdayPickerGroup
      aria-label={labels.group}
      role="group"
      {...rootProps}
      className={rootClassName}
      ownerState={ownerState}
    >
      {days.map((day) => {
        /** Props of the day's checkbox. */
        const checkboxProps = {
          checked: value.includes(day),
          className: classes.day,
          color: ownerState.color,
          disabled,
          onChange: toggle(day),
          ownerState,
          slotProps: { input: { "aria-label": names.long[day] } },
        };
        return variant === "circles"
          ? withTooltip(
              day,
              <WeekdayPickerCheckbox
                {...checkboxProps}
                checkedIcon={
                  <WeekdayPickerCircle
                    aria-hidden
                    checked
                    className={classes.circle}
                    ownerState={ownerState}
                  >
                    {names.shown[day]}
                  </WeekdayPickerCircle>
                }
                icon={
                  <WeekdayPickerCircle
                    aria-hidden
                    checked={false}
                    className={classes.circle}
                    ownerState={ownerState}
                  >
                    {names.shown[day]}
                  </WeekdayPickerCircle>
                }
                key={day}
              />
            )
          : withTooltip(
              day,
              <WeekdayPickerLabel
                className={classes.label}
                control={
                  <WeekdayPickerCheckbox {...checkboxProps} size={size} />
                }
                disabled={disabled}
                key={day}
                label={names.shown[day]}
                slotProps={{
                  typography: {
                    variant: size === "small" ? "body2" : "body1",
                  },
                }}
              />
            );
      })}
    </WeekdayPickerGroup>
  );
}
