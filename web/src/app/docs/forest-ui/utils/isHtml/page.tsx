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

import { isHtmlNavItem } from "./item";

export const metadata = pageMetadata(isHtmlNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);
  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          <Code>isHtml()</Code> checks whether a string contains raw HTML
          markup, for example before deciding to render it as HTML or as text.
        </Typography>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <CodeBlock language="tsx">
            {`import { isHtml } from "@forest/ui";

isHtml("<p>Hello</p>"); // true
isHtml("a < b and c > d"); // false`}
          </CodeBlock>
          <Typography>
            The input is parsed with <Code>DOMParser</Code>, so the function
            must run in the browser. It returns <Code>true</Code> when:
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                it contains a doctype or an <Code>html</Code>, <Code>head</Code>{" "}
                or <Code>body</Code> tag,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                the parsed body contains a common tag (<Code>div</Code>,{" "}
                <Code>p</Code>, <Code>a</Code>, <Code>br</Code>,{" "}
                <Code>table</Code>, headings, lists, ...), or
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>it contains at least three elements.</Typography>
            </BulletListItem>
          </List>
          <Typography>
            Empty strings and text without angle brackets return{" "}
            <Code>false</Code>.
          </Typography>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/utils/isHtml" />
    </Stack>
  );
}
