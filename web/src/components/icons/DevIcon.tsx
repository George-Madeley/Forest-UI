"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faDev } from "@fortawesome/free-brands-svg-icons/faDev";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function DevIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faDev} {...props} />;
}
