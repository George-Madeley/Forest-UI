"use client";

import {
  FontAwesomeIcon,
  FontAwesomeIconProps,
} from "@fortawesome/react-fontawesome";
import { styled, SxProps, useThemeProps } from "@mui/material/styles";
import { forwardRef } from "react";

export const awesomeIconName = "MuiAwesomeIcon" as const;

export interface MuiAwesomeIconProps extends FontAwesomeIconProps {
  sx?: SxProps;
}

const MuiAwesomeIconRoot = styled(FontAwesomeIcon, {
  name: awesomeIconName,
  slot: "root",
})(() => ({
  aspectRatio: 1,
  height: "unset",
}));

const MuiAwesomeIcon = forwardRef<SVGSVGElement, MuiAwesomeIconProps>(
  function MuiAwesomeIcon(inProps, ref) {
    const props = useThemeProps({ props: inProps, name: awesomeIconName });
    return <MuiAwesomeIconRoot ref={ref} {...props} />;
  }
);

export default MuiAwesomeIcon;
