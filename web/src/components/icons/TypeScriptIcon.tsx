"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faTypescript } from "@fortawesome/free-brands-svg-icons/faTypescript";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function TypeScriptIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faTypescript} {...props} />;
}
