import {
  CodeEditorProps,
  PreviewProps,
  SandpackCodeEditor,
  SandpackConsole,
  SandpackPreview,
  SandpackProvider,
  SandpackProviderProps,
} from "@codesandbox/sandpack-react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

import darkModeToggleSample from "~/examples/DarkModeToggle?raw";
import demoSample from "~/examples/Demo?raw";
import themeSample from "~/examples/theme?raw";
import { sandpackImports } from "~/gen/forest-ui/package";

/**
 * Code Preview props
 */
interface CodePreviewProps extends SandpackProviderProps {
  /**
   * If the code pane should be forced open, closed, or auto
   */
  openCode?: boolean;
  /**
   * Show the code editor pane
   */
  showCode?: boolean;
  /**
   * Show the preview pane
   */
  showPreview?: boolean;
  /**
   * SandpackPreview component props
   */
  previewProps?: PreviewProps;
  /**
   * SandpackCodeEditor props
   */
  codeEditorProps?: CodeEditorProps;
}

/**
 * Wrapper around the Sandpack provider components. Allows the user to display
 * code examples with a preview
 */
export default function CodePreview(props: CodePreviewProps) {
  const {
    openCode,
    showCode,
    showPreview,
    previewProps,
    codeEditorProps,
    ...providerProps
  } = props;

  return (
    <SandpackProvider
      {...providerProps}
      customSetup={{
        ...providerProps.customSetup,
      }}
      files={{
        ...providerProps.files,
        /**
         * Provides access to the Demo container component
         */
        "/Demo.tsx": { code: demoSample, hidden: true },
        /**
         * Theme for the MUI components,
         */
        "/theme.ts": { code: themeSample, hidden: true },
        /**
         * Dark mode toggle for the Demo component
         */
        "/DarkModeToggle.tsx": { code: darkModeToggleSample, hidden: true },
        /**
         * Imports the package.json for the forest-ui library
         */
        "/node_modules/@forest/ui/package.json": {
          hidden: true,
          code: JSON.stringify({
            name: "@forest/ui",
            type: "module",
            main: "index.mjs",
          }),
        },
        ...sandpackImports,
      }}
      template="react-ts"
      theme="auto"
    >
      <Stack
        sx={{
          // This stops the _tearing_ when scrolling on dark mode
          ["& iframe"]: {
            background: "var(--mui-palette-background-default)",
          },
        }}
      >
        {showPreview && <SandpackPreview {...previewProps} />}
        {showCode && (
          <Accordion disableGutters elevation={0} expanded={openCode}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Chip label="Show code" />
            </AccordionSummary>
            <AccordionDetails sx={{ p: 0 }}>
              <SandpackCodeEditor {...codeEditorProps} />
            </AccordionDetails>
          </Accordion>
        )}
        {process.env.NODE_ENV === "development" ? <SandpackConsole /> : null}
      </Stack>
    </SandpackProvider>
  );
}
