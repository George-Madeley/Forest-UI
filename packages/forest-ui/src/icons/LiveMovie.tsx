"use client";

import { createSvgIcon } from "@mui/material/utils";

/** Material UI SvgIcon for a movie with a live indicator. */
const LiveMovieIcon = createSvgIcon(
  <svg
    fill="currentColor"
    height="24"
    id="svg1"
    version="1.1"
    viewBox="0 0 24 24"
    width="24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M 4,4 C 2.9,4 2.0097656,4.9 2.0097656,6 L 2,18 c 0,1.1 0.9,2 2,2 h 16 c 1.1,0 2,-0.9 2,-2 V 4 h -4 l 2,4 H 17 L 15,4 h -2 l 2,4 H 12 L 10,4 H 8 l 2,4 H 7 L 5,4 Z m 8,6.5 A 3.5,3.5 0 0 1 15.5,14 3.5,3.5 0 0 1 12,17.5 3.5,3.5 0 0 1 8.5,14 3.5,3.5 0 0 1 12,10.5 Z" />
  </svg>,
  "LiveMovie"
);

export default LiveMovieIcon;
