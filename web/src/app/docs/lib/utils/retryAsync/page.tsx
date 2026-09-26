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
          <Code>retryAsync()</Code> retries the given asynchronous function
          multiple times until the promise is fulfilled or until the number of
          attempts reaches the number of retries.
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
                <Code>fn</Code> is the asynchronous function to call,
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>retires</Code> is the max number of attempts to retry the
                given <Code>fn</Code> until giving up.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>delayMs</Code> is the optional delay in milliseconds
                between each failed attempt.
              </Typography>
            </BulletListItem>
          </List>
          <Typography>
            <Code>retry()</Code> returns the result of the asynchronous function
            or error thrown by the function.
          </Typography>
        </Stack>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="utils/retryAsync.ts" />
      </Stack>
    </Stack>
  );
}
