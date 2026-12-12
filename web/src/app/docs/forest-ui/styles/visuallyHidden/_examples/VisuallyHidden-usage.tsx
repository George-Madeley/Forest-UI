"use client";
import visuallyHidden from "@forest/ui/styles/visuallyHidden";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";

export default function App() {
  return (
    <Link href="https://mui.com" rel="noreferrer" target="_blank">
      MUI docs <OpenInNewIcon fontSize="inherit" />
      <Box component="span" sx={visuallyHidden}>
        (opens in a new tab)
      </Box>
    </Link>
  );
}
