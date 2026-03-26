"use client";

import AwesomeIcon from "@forest/ui/components/AwesomeIcon";
import { faHtml5 } from "@fortawesome/free-brands-svg-icons/faHtml5";
import { SvgIconProps } from "@mui/material/SvgIcon";
import React from "react";

export default function HtmlIcon(props: SvgIconProps) {
  return <AwesomeIcon icon={faHtml5} {...props} />;
}
