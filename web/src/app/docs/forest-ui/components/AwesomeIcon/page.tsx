import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import MuiEnhancedChip from "~/components/MuiEnhancedChip";
import Link from "~/components/NextLink";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import usageExample from "./_examples/AwesomeIcon-usage?raw";
import { awesomeIconNavItem } from "./item";

export const metadata = pageMetadata(awesomeIconNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="AwesomeIcon"
        overridePath="/components/AwesomeIcon/awesomeIconOverrides"
      />
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          <Code>AwesomeIcon</Code> is a Material UI wrapper around FontAwesome
          icons ensuring these third-party icons adhere to the Material UI
          standard
        </Typography>
        <Alert severity="warning">
          <AlertTitle>Requires FontAwesome</AlertTitle>
          To use <Code>AwesomeIcon</Code>, you first need to install the
          FontAwesome library. To learn how to install FontAwesome, please see:{" "}
          <Link
            href="https://docs.fontawesome.com/web/use-with/react/"
            style={{
              color: "inherit",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            https://docs.fontawesome.com/web/use-with/react/
          </Link>
        </Alert>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            The <Code>AwesomeIcon</Code> component takes in an <Code>icon</Code>{" "}
            prop which operated the exact same way as the{" "}
            <Code>FontAwesomeIcon</Code> <Code>icon</Code> prop.
          </Typography>
          <CodePreview code={usageExample} language="tsx" />
          <Typography>
            The <Code>AwesomeIcon</Code> exposes the rest of the{" "}
            <Code>FontAwesomeIcon</Code> props via the <Code>slotProps</Code>{" "}
            prop.
          </Typography>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/components/AwesomeIcon" />
    </Stack>
  );
}
