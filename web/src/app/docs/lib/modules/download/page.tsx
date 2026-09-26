import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);
  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>Download</Code> module is a context-provider-hook system
          which enables the developer to automatically download a given file.
        </Typography>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            In a standard React CSR app, if a developer wanted to
            programmatically download a given piece of data to the file system,
            they would construct the BLOB and dynamically create a{" "}
            <Code>&lt;a&gt;</Code> component, attach the BLOBs URL, and click
            it. This works in a purely CSR system where their is no routing.
            However, React Router v7 Framework does have a routing system and
            this approach will cause a navigation. The only way to prevent this
            is to use React Routers <Code>&lt;Link /&gt;</Code>
            component. Unfortunately, one cannot dynamically create one of these
            like you can with <Code>&lt;a&gt;</Code>. This context-provider-hook
            system solves this issue by rendering a <Code>&lt;Link /&gt;</Code>{" "}
            component in the provider and then providing methods, via the hook,
            which download the given BLOB with the given filename to the
            computer without causing a re-render.
          </Typography>
          <Alert severity="warning">
            <AlertTitle>React Router Framework in no-SSR</AlertTitle>
            If you are using the React Router Framework but have configured the
            app to not use SSR rendering, you will still need to use this system
            and the underlying routing system in React Router Framework is
            fundamentally different from that in the data for declarative routes
            React Router provide.
          </Alert>
          <Typography>
            Before you can download files, ensure the{" "}
            <Code>&lt;DownloadProvider /&gt;</Code> is placed in a HOC or at the
            root of your React Router app. The <Code>useDownload()</Code> hook
            returns a <Code>handleDownload()</Code> function which takes in two
            arguments:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>link</Code> is the generated link for the BLOB,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>filename</Code> is the filename to save the blob as.,
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            The <Code>handleDownload()</Code> function will return false if the
            provider fails to download the file from the given link.
          </Typography>
        </Stack>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable
          file={["hooks/useDownload.ts", "providers/DownloadProvider.tsx"]}
        />
      </Stack>
    </Stack>
  );
}
