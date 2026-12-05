import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodePreview from "~/components/code/CodePreview";
import SectionHeading from "~/components/layout/SectionHeading";
import MuiEnhancedChip from "~/components/MuiEnhancedChip";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import FormatExample from "./_examples/CoordinateField-format";
import formatExample from "./_examples/CoordinateField-format?raw";
import UsageExample from "./_examples/CoordinateField-usage";
import usageExample from "./_examples/CoordinateField-usage?raw";
import { coordinateFieldNavItem } from "./item";

export const metadata = pageMetadata(coordinateFieldNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="CoordinateField"
        overridePath="/components/CoordinateField/coordinateFieldOverrides"
      />
      <Typography variant="subtitle1">
        <Code>CoordinateField</Code> is a controlled input for latitude and
        longitude values. It supports three coordinate representations:
        <Code>Decimal</Code>, <Code>DDM</Code> (degrees + decimal minutes), and
        <Code>DMS</Code> (degrees + minutes + seconds).
      </Typography>

      <Divider />

      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>

          <Typography>
            To use the <Code>CoordinateField</Code>, you must provide a{" "}
            <Code>direction</Code> prop (<Code>lat</Code> or <Code>lng</Code>)
            and a controlled <Code>value</Code> with an <Code>onChange</Code>{" "}
            callback. The inputs set <Code>inputMode</Code>, so mobile devices
            show a numeric or decimal keypad. A <Code>ref</Code> reaches the
            root element, and <Code>CoordinateFieldProps</Code> is exported for
            typing wrappers.
          </Typography>

          <CodePreview code={usageExample} language="tsx">
            <UsageExample />
          </CodePreview>

          <Alert severity="warning">
            <AlertTitle>Controlled Components</AlertTitle>
            <Typography color="inherit">
              <Code>CoordinateField</Code> is fully controlled. You must provide
              both a <Code>value</Code> and an <Code>onChange</Code> handler.
            </Typography>
          </Alert>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-format`} level={1}>
            Formats
          </SectionHeading>

          <Typography>
            Pass the desired format through the <Code>format</Code> prop. The
            component supports:
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                <Code>&quot;decimal&quot;</Code> (default)
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>&quot;DDM&quot;</Code> — Degrees and Decimal Minutes
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>&quot;DMS&quot;</Code> — Degrees, Minutes, and Seconds
              </Typography>
            </BulletListItem>
          </List>

          <Typography>
            The component is type-safe: changing the <Code>format</Code> updates
            the expected value type automatically via{" "}
            <Code>CoordinateFormatType</Code>. Use <Code>toNumber()</Code> when
            you need a numerical representation.
          </Typography>
          <Typography>
            In the DDM and DMS formats, <Code>helperText</Code> is shown once
            for all inputs, and an <Code>id</Code> becomes{" "}
            <Code>{"${id}-degrees"}</Code>, <Code>{"${id}-minutes"}</Code> and,
            for DMS, <Code>{"${id}-seconds"}</Code>. Typing the maximum degrees
            (90 for latitude, 180 for longitude) resets the minutes and seconds
            to 0, so the value stays in range. DMS seconds are whole numbers,
            which limits the precision to about 30 m.
          </Typography>
          <CodePreview code={formatExample} language="tsx">
            <FormatExample />
          </CodePreview>

          <Alert severity="warning">
            <AlertTitle>Cardinal Sign Handling</AlertTitle>
            <Typography color="inherit">
              The signed direction is stored in the coordinate&apos;s{" "}
              <Code>cardinal</Code> field, not by storing negative numeric
              values in the individual subfields. This avoids problems with
              JavaScript&apos;s handling of negative zero and makes it easier to
              preserve the user&apos;s intended direction.
            </Typography>
            <Typography color="inherit">
              For example, a latitude of <Code>12.5°</Code> in the southern
              hemisphere is represented as <Code>degrees: 12.5</Code> with{" "}
              <Code>cardinal: &quot;S&quot;</Code>. Use <Code>toNumber()</Code>{" "}
              to convert it into a signed numeric value when required.
            </Typography>
          </Alert>

          <Typography>
            The <Code>spacing</Code> prop adjusts the spacing between split
            input fields when using a multi-part format such as <Code>DDM</Code>{" "}
            or <Code>DMS</Code>.
          </Typography>

          <Typography>
            The entered values are validated to ensure the user cannot enter an
            invalid coordinate:
          </Typography>

          <List dense>
            <BulletListItem>
              <Typography>
                <b>Degrees</b> — limited to between -90 and +90 for latitude,
                and between -180 and +180 for longitude.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <b>Minutes / Seconds</b> — limited to between 0 and 60.
              </Typography>
            </BulletListItem>
          </List>

          <Alert severity="info">
            <AlertTitle>Editing behavior</AlertTitle>
            <Typography color="inherit">
              During editing, the component allows intermediate values such as{" "}
              <Code>-</Code>, <Code>&quot;&quot;</Code>, and <Code>.</Code>{" "}
              while the user is still typing. These temporary values are not
              emitted to the parent until a valid coordinate is available.
            </Typography>
            <Typography color="inherit">
              When the field loses focus, the last valid value is restored,
              preventing the input from being left in a partially edited state.
            </Typography>
          </Alert>
        </Stack>

        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-utilities`} level={1}>
            Utilities
          </SectionHeading>

          <Typography>
            <Code>CoordinateField</Code> is built on a set of coordinate utility
            functions and types that convert between formats and serialize
            values. These helpers are exported from the coordinate utilities
            module.
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Code>Direction</Code>
                  </TableCell>
                  <TableCell>
                    <Code>&quot;lat&quot; | &quot;lng&quot;</Code>
                  </TableCell>
                  <TableCell>The coordinate direction.</TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>CoordinateFormat</Code>
                  </TableCell>
                  <TableCell>
                    <Code>
                      &quot;decimal&quot; | &quot;DDM&quot; | &quot;DMS&quot;
                    </Code>
                  </TableCell>
                  <TableCell>A supported coordinate output format.</TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>LatitudeCardinal</Code>
                  </TableCell>
                  <TableCell>
                    <Code>&quot;N&quot; | &quot;S&quot;</Code>
                  </TableCell>
                  <TableCell>
                    The cardinal direction for latitude coordinates.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>LongitudeCardinal</Code>
                  </TableCell>
                  <TableCell>
                    <Code>&quot;E&quot; | &quot;W&quot;</Code>
                  </TableCell>
                  <TableCell>
                    The cardinal direction for longitude coordinates.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>Cardinal</Code>
                  </TableCell>
                  <TableCell>
                    <Code>LatitudeCardinal | LongitudeCardinal</Code>
                  </TableCell>
                  <TableCell>A valid coordinate cardinal value.</TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>Decimal</Code>
                  </TableCell>
                  <TableCell>
                    <Code>
                      &#123; degrees: number; cardinal: Cardinal; &#125;
                    </Code>
                  </TableCell>
                  <TableCell>A decimal coordinate object.</TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>DDM</Code>
                  </TableCell>
                  <TableCell>
                    <Code>
                      &#123; degrees: number; minutes: number; cardinal:
                      Cardinal; &#125;
                    </Code>
                  </TableCell>
                  <TableCell>
                    A degrees + decimal minutes coordinate object.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>DMS</Code>
                  </TableCell>
                  <TableCell>
                    <Code>
                      &#123; degrees: number; minutes: number; seconds: number;
                      cardinal: Cardinal; &#125;
                    </Code>
                  </TableCell>
                  <TableCell>
                    A degrees + minutes + seconds coordinate object.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>toDecimal</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    Converts a numeric value to a <Code>Decimal</Code> object.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>toDDM</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    Converts a numeric value to a <Code>DDM</Code> object.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>toDMS</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    Converts a numeric value to a <Code>DMS</Code> object.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>serializeDecimal</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    Serializes a <Code>Decimal</Code> value into a string.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>serializeDDM</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    Serializes a <Code>DDM</Code> value into a string.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>serializeDMS</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    Serializes a <Code>DMS</Code> value into a string.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>toNumber</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    Converts a coordinate object to a signed numeric value.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>format</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    Converts a numeric coordinate to the requested format.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>serialize</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    Serializes a coordinate object to a readable string.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>isDecimal</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    A type guard for <Code>Decimal</Code> values.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>isDDM</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    A type guard for <Code>DDM</Code> values.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>isDMS</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    A type guard for <Code>DMS</Code> values.
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Code>geographicCenter</Code>
                  </TableCell>
                  <TableCell>
                    <Code>Function</Code>
                  </TableCell>
                  <TableCell>
                    The centre of a set of points, given as arrays of latitudes
                    and longitudes. Handles points either side of the
                    antimeridian. Returns <Code>null</Code> for empty or
                    mismatched arrays.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>
      </Stack>

      <SeeMore href="/docs/forest-ui/components/CoordinateField" />
    </Stack>
  );
}
