import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import getPageId from "~/utils/getPageId";

import IconList from "./_components/IconList";

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Typography variant="subtitle1">
          Icons is a collection of custom made icons that adhere to the Material
          UI standard. They work just like any other MUI icon!
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack gap={2}>
          <SectionHeading id={`${pageId}-icons`} level={1}>
            Search Forest-UI Icons
          </SectionHeading>
          <Typography>
            Browse through the icons below to find the one you need.
          </Typography>
          <IconList />
        </Stack>
      </Stack>
      <Divider flexItem />
      <Stack gap={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="icons/index.ts" />
      </Stack>
    </Stack>
  );
}
