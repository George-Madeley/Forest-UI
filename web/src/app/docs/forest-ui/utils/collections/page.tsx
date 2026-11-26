import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";
import SectionHeading from "~/components/layout/SectionHeading";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import { collectionsNavItem } from "./item";

export const metadata = pageMetadata(collectionsNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);
  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          Helpers for transforming objects and other collections.
        </Typography>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-map-properties`} level={1}>
            mapProperties
          </SectionHeading>
          <Typography>
            <Code>mapProperties()</Code> maps an object to a new object, like{" "}
            <Code>Array.prototype.map</Code> for its properties. It takes two
            arguments:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>obj</Code> is the object to map. Only its own enumerable
                string-keyed properties are visited, and it is not modified.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>mapper</Code> receives each <Code>[key, value]</Code>{" "}
                entry and returns the new entry, or <Code>null</Code> to leave
                the property out.
              </Typography>
            </BulletListItem>
          </List>
          <CodeBlock language="tsx">
            {`import { mapProperties } from "@forest/ui";

mapProperties({ a: 1, b: 2, c: 3 }, ([key, value]) =>
  value > 1 ? [key.toUpperCase(), value * 10] : null
); // { B: 20, C: 30 }`}
          </CodeBlock>
          <Typography>
            When two entries map to the same key, the later one wins.
          </Typography>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/utils/collections" />
    </Stack>
  );
}
