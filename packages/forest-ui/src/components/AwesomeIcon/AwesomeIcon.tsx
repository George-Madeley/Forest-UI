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
import awesomeIconClasses, {
  AwesomeIconClassKey,
  awesomeIconName,
} from "./awesomeIconClasses";

/**
 * Props for the AwesomeIcon component
 */
export interface AwesomeIconProps extends SvgIconProps {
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
    const { icon, slotProps, className, ...svgProps } = useThemeProps({
      props: inProps,
      name: awesomeIconName,
    });

    return (
      <AwesomeIconRoot
        ref={ref}
        {...svgProps}
        className={[awesomeIconClasses.root, className]
          .filter(Boolean)
          .join(" ")}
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
