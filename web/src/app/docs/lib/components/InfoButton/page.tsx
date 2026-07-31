import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";

import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import usageSample from "~/examples/InfoButton-usage?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
    notistack: "latest",
    dompurify: "latest",
  };
  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          InfoButton allows the user to quickly display an information button
          that, when clicked, will send off a notification (via the Noti system)
          with the given info message.
        </Typography>
        <Alert severity="warning">
          <AlertTitle>Requires the Noti System</AlertTitle>
          To use <Code>InfoButton</Code>, you first need to setup the Noti
          system and then use the <Code>InfoButton</Code> as a child component
          of the <Code>NotiProvider</Code>. To learn how to set up the Noti
          system, please see:{" "}
          <Link
            href="/docs/lib/modules/noti"
            style={{
              color: "inherit",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            /docs/modules/Noti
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
            The <Code>InfoButton</Code> component takes in an <Code>info</Code>{" "}
            prop. This is what is displayed when the user clicks on the{" "}
            <Code>InfoButton</Code>. <Code>info</Code> accepts any{" "}
            <Code>ReactNode</Code> component, not just <Code>strings</Code>.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": usageSample,
            }}
            showCode
            showPreview
          />
          <Typography>
            The <Code>InfoButton</Code> exposes options to the Noti API under
            the <Code>options</Code> prop. This gives you access to all the
            options would would get with the <Code>addNoti()</Code> function,
            however, you do not get the ability to change the Noti variant; this
            is fixed to <Code>&quot;info&quot;</Code>
          </Typography>
        </Stack>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/InfoButton.tsx" />
      </Stack>
    </Stack>
  );
}
