"use client";

import { IconProp } from "@fortawesome/fontawesome-svg-core";
import {
  FontAwesomeIcon,
  FontAwesomeIconProps,
} from "@fortawesome/react-fontawesome";
import { styled, useThemeProps } from "@mui/material/styles";
import SvgIcon, { SvgIconProps } from "@mui/material/SvgIcon";
import { forwardRef } from "react";

import { ExplicitOmit } from "../../types/utility";
import { mergeClasses } from "../../utils/classes";
import awesomeIconClasses, {
  AwesomeIconClasses,
  AwesomeIconClassKey,
  awesomeIconName,
} from "./awesomeIconClasses";

/**
 * Props for the AwesomeIcon component
 */
export interface AwesomeIconProps extends Omit<SvgIconProps, "classes"> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<AwesomeIconClasses>;
  /**
   * The selected font awesome icon
   */
  icon: IconProp;
  /**
   * Slot props for child components
   */
  slotProps?: {
    /**
     * Font awesome icon props (without the icon prop)
     */
    fontAwesome?: ExplicitOmit<FontAwesomeIconProps, "icon">;
  };
}

/**
 * Awesome icon root component
 */
const AwesomeIconRoot = styled(SvgIcon, {
  name: awesomeIconName,
  slot: "root" satisfies AwesomeIconClassKey,
})(() => ({}));

/**
 * MUI icon wrapper around the Font Awesome icon. Used to ensure the Font
 * Awesome icons adhere to the MUI icon standard
 */
const AwesomeIcon = forwardRef<SVGSVGElement, AwesomeIconProps>(
  function MuiAwesomeIcon(inProps, ref) {
    /** Theme-resolved props, split into the icon, slot props and the remaining `SvgIcon` props. */
    const {
      icon,
      slotProps,
      className,
      classes: classesProp,
      ...svgProps
    } = useThemeProps({
      props: inProps,
      name: awesomeIconName,
    });
    /** The utility classes, with the consumer's `classes` added. */
    const classes = mergeClasses(awesomeIconClasses, classesProp);

    return (
      <AwesomeIconRoot
        ref={ref}
        {...svgProps}
        className={[classes.root, className].filter(Boolean).join(" ")}
      >
        <svg
          height="24"
          preserveAspectRatio="xMidYMid meet"
          viewBox="0 0 24 20"
          width="24"
        >
          <FontAwesomeIcon
            {...slotProps?.fontAwesome}
            icon={icon}
            style={{
              width: "100%",
              height: "unset",
              ...slotProps?.fontAwesome?.style,
            }}
          />
        </svg>
      </AwesomeIconRoot>
    );
  }
);

export default AwesomeIcon;
