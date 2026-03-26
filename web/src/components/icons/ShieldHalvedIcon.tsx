"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faShieldHalved } from "@fortawesome/free-solid-svg-icons/faShieldHalved";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function ShieldHalvedIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faShieldHalved} {...props} />;
}
