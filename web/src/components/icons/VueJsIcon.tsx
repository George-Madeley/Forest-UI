"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faVuejs } from "@fortawesome/free-brands-svg-icons/faVuejs";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function VueJsIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faVuejs} {...props} />;
}
