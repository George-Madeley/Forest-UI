import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { toLabel } from "~/api/labels";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import * as Icons from "~/gen/forest-ui/esm/icons";
import getPageId from "~/utils/getPageId";

const dynamicComponents = Object.fromEntries(
  Object.entries(Icons).map(([name, Component]) => [name, Component])
);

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
          <Card>
            <CardContent>
              <Grid
                columns={{ xs: 6, sm: 8, md: 6, lg: 8, xl: 12 }}
                container
                spacing={2}
              >
                {Object.entries(dynamicComponents).map(([file, Component]) => (
                  <Grid key={file} size={1}>
                    <Stack alignItems="center" gap={1} justifyContent="center">
                      <Component {...{ fontSize: "large" }} />
                      <Typography
                        noWrap
                        textAlign="center"
                        textOverflow="ellipsis"
                        variant="caption"
                        width="100%"
                      >
                        {toLabel(file.replace("Icon", "")).label}
                      </Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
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
