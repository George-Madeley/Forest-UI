import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import usageSample from "~/examples/useArray-usage?raw";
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
          The <Code>useArray</Code> hook is a generic wrapper around{" "}
          <Code>useState</Code> which allows the developer to make changes to an
          array state in a immutable manner.{" "}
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
            The hook takes in a default value which is used to initialize the
            state. It then returns an object with several properties:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>array</Code> is the current state value,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>set</Code> is a function that allows you to set the state
                to a new value,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>push</Code> is a function that will enable you to add an
                element to the end of the array,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>filter</Code> is a function that allows you to filter the
                array by passing a callback function. Only the item that return
                a truthy value will be kept, other values will be removed from
                the array state.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>update</Code> is a function that will enable you to update
                an element at a specific index of the array.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>remove</Code> is a function that will allow you to remove
                an element at a specific index of the array.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>clear</Code> is a function that will enable you to clear
                the array.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            All the functions that change the array state use the{" "}
            <Code>setArray</Code>
            function. Still, they do it in a way that preserves the immutability
            of the state by creating a new array, adding or removing the
            elements, and then passing it to the setArray function.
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
        <DependencyTable file="hooks/useArray.ts" />
      </Stack>
    </Stack>
  );
}
