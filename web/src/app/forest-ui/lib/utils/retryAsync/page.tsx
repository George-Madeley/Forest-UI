import Code from "~/components/Code";
import Contents from "~/components/Contents";

import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import BulletListItem from "~/components/BulletListItem";

export default function Page() {
  return (
    <Stack gap={4}>
      <Contents links={[{ href: "#retry-async-basic", label: "Usage" }]} />
      <Divider />
      <Stack gap={2}>
        <Typography variant="subtitle1">
          <Code>retryAsync()</Code> retries the given asynchronous function
          multiple times until the promise is fulfilled or until the number of
          attempts reaches the number of retries.
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="retry-async-basic">
        <Typography variant="h5">Usage</Typography>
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
              <Code>delayMs</Code> is the optional delay in milliseconds between
              each failed attempt.
            </Typography>
          </BulletListItem>
        </List>
        <Typography>
          <Code>retry()</Code> returns the result of the asynchronous function
          or error thrown by the function.
        </Typography>
      </Stack>
    </Stack>
  );
}
