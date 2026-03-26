"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faSwatchbook } from "@fortawesome/free-solid-svg-icons/faSwatchbook";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function SwatchbookIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faSwatchbook} {...props} />;
}
