import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import usageSample from "~/examples/Mesh-usage?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
  };
  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          The <Code>getMesh</Code> function is a style provide which styles your
          component to have a mesh-like background.
        </Typography>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>The function takes in three arguments:</Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>background</Code> is the background color to use for the
                component,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>colors</Code> is a list of colors for the mesh to pick
                from. The function will select a random color from this list to
                color each <i>blob</i>,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>seed</Code> random number generator. Used to ensure the
                background remains fixed after re-renders. If not specified,{" "}
                <Code>Math.random()</Code> is used instead causing the mesh to
                change color due to color selection when the component
                re-renders.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            This can be easily used to style a background to differ from a plain
            block color.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": usageSample,
            }}
            previewProps={{
              style: {
                height: "350px",
              },
            }}
            showCode
            showPreview
          />
        </Stack>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="styles/getMesh.ts" />
      </Stack>
    </Stack>
  );
}
