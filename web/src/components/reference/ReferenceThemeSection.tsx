import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";
import NextLink from "~/components/NextLink";
import TocHeading from "~/components/toc/TocHeading";
import { Heading } from "~/contexts/tocContext";

interface ReferenceThemeSectionProps {
  /**
   * The heading ID used for adding heading to table of contents
   */
  id: string;
  /**
   * Table of contents level of the heading
   */
  level?: Heading["level"];
  /**
   * The component's key in the theme, e.g. `ForestPlateButton`
   */
  themeName: string;
  /**
   * The component's slots, which `styleOverrides` styles; empty when its theme
   * key takes only `defaultProps`
   */
  slots: string[];
}

/**
 * Shows where a component's `defaultProps` and `styleOverrides` go in the
 * theme.
 */
export default function ReferenceThemeSection(
  props: ReferenceThemeSectionProps
) {
  const slot = props.slots.includes("root") ? "root" : props.slots[0];
  const code = `const theme = createTheme({
  components: {
    ${props.themeName}: {
      defaultProps: {},${
        slot
          ? `
      styleOverrides: {
        ${slot}: {},
      },`
          : ""
      }
    },
  },
});`;

  return (
    <Stack spacing={2}>
      <TocHeading id={props.id} level={props.level}>
        Theme
      </TocHeading>
      <Typography>
        Its theme key is <Code>{props.themeName}</Code>: set its{" "}
        <Code>defaultProps</Code>
        {slot && (
          <>
            {" "}
            and style its slots with <Code>styleOverrides</Code>
          </>
        )}{" "}
        under <Code>components</Code> in your theme. See{" "}
        <Link
          component={NextLink}
          href="/docs/forest-ui/getting-started/Theming"
        >
          Theming
        </Link>
        .
      </Typography>
      <CodeBlock language="typescript">{code}</CodeBlock>
    </Stack>
  );
}
