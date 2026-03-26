"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faDatabase } from "@fortawesome/free-solid-svg-icons/faDatabase";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function DatabaseIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faDatabase} {...props} />;
}
