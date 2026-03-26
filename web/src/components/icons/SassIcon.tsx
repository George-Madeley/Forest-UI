"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faSass } from "@fortawesome/free-brands-svg-icons/faSass";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function SassIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faSass} {...props} />;
}
