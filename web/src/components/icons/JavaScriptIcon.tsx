"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faJs } from "@fortawesome/free-brands-svg-icons/faJs";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function JavaScriptIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faJs} {...props} />;
}
