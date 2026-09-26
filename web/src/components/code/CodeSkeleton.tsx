import Skeleton from "@mui/material/Skeleton";
import React from "react";

export default function CodeSkeleton() {
  return (
    <Skeleton
      sx={{
        width: "100%",
        height: "100%",
        borderRadius: 0,
      }}
      variant="rectangular"
    />
  );
}
