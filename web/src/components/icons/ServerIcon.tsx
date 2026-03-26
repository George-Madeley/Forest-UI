"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faServer } from "@fortawesome/free-solid-svg-icons/faServer";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function ServerIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faServer} {...props} />;
}
