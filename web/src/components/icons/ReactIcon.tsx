"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faReact } from "@fortawesome/free-brands-svg-icons/faReact";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function ReactIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faReact} {...props} />;
}
