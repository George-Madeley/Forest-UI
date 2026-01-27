"use client";

import { styled, useThemeProps } from "@mui/material/styles";
import { forwardRef, PropsWithChildren } from "react";

export interface CodeProps extends PropsWithChildren {
  variant?: "outlined" | "text";
}

type CodeOwnerState = CodeProps;

const CodeRoot = styled("code", { name: "MuiCode", slot: "root" })<{
  ownerState: CodeOwnerState;
}>(({ theme, ownerState }) => ({
  borderRadius: "3px",
  display: "inline",
  padding: "2px 4px",
  ...(ownerState.variant === "outlined" && {
    border: `1px solid ${theme.vars?.palette.divider}`,
  }),
  ...(ownerState.variant !== "text" && {
    background: theme.vars?.palette.action.hover,
  }),
}));

const Code = forwardRef<HTMLDivElement, CodeProps>(function Code(inProps, ref) {
  const props = useThemeProps({ props: inProps, name: "MuiCode" });
  const { children, variant } = props;

  const ownerState = { ...props, variant };

  return (
    <CodeRoot ref={ref} ownerState={ownerState}>
      {children}
    </CodeRoot>
  );
});

export default Code;
