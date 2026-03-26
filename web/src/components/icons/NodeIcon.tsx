"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faNode } from "@fortawesome/free-brands-svg-icons/faNode";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function NodeIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faNode} {...props} />;
}
