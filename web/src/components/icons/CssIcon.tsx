"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faCss3Alt } from "@fortawesome/free-brands-svg-icons/faCss3Alt";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function CssIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faCss3Alt} {...props} />;
}
