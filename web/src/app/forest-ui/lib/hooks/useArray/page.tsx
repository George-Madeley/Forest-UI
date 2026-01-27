import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import Contents from "~/components/Contents";
import basicSample from "~/examples/useArray-basic?raw";

import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import BulletListItem from "~/components/BulletListItem";

export default function Page() {
  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
  };
  return (
    <Stack gap={4}>
      <Contents links={[{ href: "#use-array-basic", label: "Usage" }]} />
      <Divider />
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>useArray</Code> hook is a generic wrapper around{" "}
          <Code>useState</Code> which allows the developer to make changes to an
          array state in a immutable manner.{" "}
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="use-array-basic">
        <Typography variant="h5">Usage</Typography>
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
              <Code>set</Code> is a function that allows you to set the state to
              a new value,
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
              array by passing a callback function. Only the item that return a
              truthy value will be kept, other values will be removed from the
              array state.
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
              <Code>remove</Code> is a function that will allow you to remove an
              element at a specific index of the array.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <Code>clear</Code> is a function that will enable you to clear the
              array.
            </Typography>
          </BulletListItem>
        </List>
        <Typography>
          All the functions that change the array state use the{" "}
          <Code>setArray</Code>
          function. Still, they do it in a way that preserves the immutability
          of the state by creating a new array, adding or removing the elements,
          and then passing it to the setArray function.
        </Typography>
        <CodePreview
          showPreview
          showCode
          previewProps={{
            style: {
              height: "350px",
            },
          }}
          files={{
            "/App.tsx": basicSample,
          }}
          customSetup={{
            dependencies,
          }}
        />
      </Stack>
    </Stack>
  );
}
