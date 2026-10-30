"use client";

import { createSvgIcon } from "@mui/material/utils";

/** Material UI SvgIcon for a magnet, the on counterpart of `MagnetOffIcon`. */
const MagnetOnIcon = createSvgIcon(
  <svg
    fill="currentColor"
    height="24"
    id="svg1"
    version="1.1"
    viewBox="0 0 24 24"
    width="24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="m 21,8 v 5 c 0,4.970566 -4.029437,8.999996 -9,8.999996 -4.9705626,0 -9,-4.02943 -9,-8.999996 V 8 h 7 v 5 c 0,2.666666 4,2.666666 4,0 V 8 Z M 21,2 V 6 H 14 V 2 Z M 10,2 V 6 H 3 V 2 Z" />
  </svg>,
  "MagnetOn"
);

export default MagnetOnIcon;
