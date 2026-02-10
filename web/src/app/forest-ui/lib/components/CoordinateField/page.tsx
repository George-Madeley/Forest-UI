import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import formatSample from "~/examples/CoordinateField-format?raw";
import splitSample from "~/examples/CoordinateField-split?raw";
import usageSample from "~/examples/CoordinateField-usage?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
    notistack: "latest",
  };
  return (
    <Stack gap={4}>
      <Typography variant="subtitle1">
        <Code>CoordinateField</Code> is a field that extends MUIs{" "}
        <Code>TextField</Code> to provide the user the ability to enter at
        latitude/longitude coordinate in either Decimal, Degree Decimal Minutes,
        or Degree Minutes Second format.
      </Typography>
      <Divider />
      <Stack gap={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack gap={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            To use the <Code>CoordinateField</Code>, one must provide a{" "}
            <Code>direction</Code> prop (either <Code>lat</Code> or{" "}
            <Code>lng</Code> for latitude and longitude respectively).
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
          <Alert severity="warning">
            <AlertTitle>Controlled Components</AlertTitle>
            The <Code>CoordinateField</Code> is exclusively controlled only. You
            need to provide a value and an <Code>onChange</Code> handler.
          </Alert>
        </Stack>
        <Stack gap={2}>
          <SectionHeading id={`${pageId}-format`} level={1}>
            Format
          </SectionHeading>
          <Typography>
            To specify a coordinate format, pass in the desired format into the{" "}
            <Code>format</Code> prop. Whn entering a value in DDM or DMS format,
            the value received in the <Code>onChange</Code> handler has
            automatically been converted to decimal format.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": formatSample,
            }}
            previewProps={{
              style: {
                height: "350px",
              },
            }}
            showCode
            showPreview
          />
          <Typography>
            It should be noted that for the user to type in a °, they should use
            an *.
          </Typography>
        </Stack>
        <Stack gap={2}>
          <SectionHeading id={`${pageId}-split`} level={1}>
            Split
          </SectionHeading>
          <Typography>
            It may be difficult for the user to use this interface for entering
            coordinates especially in Degrees Decimal Minutes and Degrees
            Minutes Seconds. To solve this, the <Code>CoordinateField</Code>{" "}
            contains a <Code>split</Code> prop which when set, splits the{" "}
            <Code>TextField</Code> into multiple <Code>TextField</Code>&apos;s
            depending on the format.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": splitSample,
            }}
            previewProps={{
              style: {
                height: "350px",
              },
            }}
            showCode
            showPreview
          />
          <Typography>
            <Code>CoordinateField</Code> provides a <Code>gap</Code> prop which
            can be used to adjust the gap between each of the split fields.
          </Typography>
        </Stack>
        <Stack gap={2}>
          <SectionHeading id={`${pageId}-utilities`} level={1}>
            Utilities
          </SectionHeading>
          <Typography>
            The <Code>CoordinateField</Code> is built on top of a series of
            custom utilities that are used to convert between the three formats
            and to serialize the values. These utilities are provided bu
            Forest-UI:
          </Typography>
          <TableContainer>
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
                <TableCell>The coordinate directions.</TableCell>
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
                <TableCell>
                  The coordinate format. A <Code>coordinateFormat</Code> array
                  is also exposed allowing you to loop over the supported
                  formats.
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <Code>Cardinal</Code>
                </TableCell>
                <TableCell>
                  <Code>
                    &quot;N&quot; | &quot;E&quot; | &quot;S&quot; |
                    &quot;W&quot;
                  </Code>
                </TableCell>
                <TableCell>
                  The cardinal direction of the latitude/longitude value.
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <Code>DdmUnits</Code>
                </TableCell>
                <TableCell>
                  <Code>&quot;°&quot; | &quot;&apos;&quot;</Code>
                </TableCell>
                <TableCell>
                  The units used in the Degrees Decimal Minutes format.
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <Code>DDM</Code>
                </TableCell>
                <TableCell>
                  <pre>
                    <Code>
                      export interface DDM &#123;
                      <br />
                      &nbsp;&nbsp;degrees: number;
                      <br />
                      &nbsp;&nbsp;minutes: number;
                      <br />
                      &nbsp;&nbsp;cardinal: Cardinal;
                      <br />
                      &#125;
                    </Code>
                  </pre>
                </TableCell>
                <TableCell>
                  The interface to a Degrees Decimal Minutes format include the
                  cardinal direction.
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
                  Converts a decimal coordinate value to Degrees and Decimal
                  Minutes. Takes in a decimal (<Code>number</Code>) coordinate
                  and a direction (<Code>Direction</Code>) and returns the
                  corresponding Degrees Decimal Minutes format.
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
                  Serializes the given <Code>DDM</Code> value. Takes in a
                  coordinate (<Code>DDM</Code>), formats and returns the result
                  as a <Code>string</Code>.
                  <Alert severity="info" sx={{ mt: 1 }}>
                    Minutes value is fixed to two decimal places.
                  </Alert>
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
                  A type narrowing function which returns true if the given
                  coordinate is of type <Code>DDM</Code>.
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <Code>DmsUnits</Code>
                </TableCell>
                <TableCell>
                  <Code>
                    &quot;°&quot; | &quot;&apos;&quot; | &quot;&quot;&quot;
                  </Code>
                </TableCell>
                <TableCell>
                  The units used in the Degrees Minutes Second format.
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <Code>DMS</Code>
                </TableCell>
                <TableCell>
                  <pre>
                    <Code>
                      export interface DMS &#123;
                      <br />
                      &nbsp;&nbsp;degrees: number;
                      <br />
                      &nbsp;&nbsp;minutes: number;
                      <br />
                      &nbsp;&nbsp;seconds: number;
                      <br />
                      &nbsp;&nbsp;cardinal: Cardinal;
                      <br />
                      &#125;
                    </Code>
                  </pre>
                </TableCell>
                <TableCell>
                  The interface to a Degrees Minutes Seconds format include the
                  cardinal direction.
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
                  Converts a decimal coordinate value to Degrees Minutes
                  Seconds. Takes in a decimal (<Code>number</Code>) coordinate
                  and a direction (<Code>Direction</Code>) and returns the
                  corresponding Degrees Minutes Seconds format.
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
                  Serializes the given <Code>DMS</Code> value. Takes in a
                  coordinate (<Code>DMS</Code>), formats and returns the result
                  as a <Code>string</Code>.
                  <Alert severity="info" sx={{ mt: 1 }}>
                    Minutes and Seconds value are fixed to two decimal places.
                  </Alert>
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
                  A type narrowing function which returns true if the given
                  coordinate is of type <Code>DMS</Code>.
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
                  Converts a decimal coordinate value to decimal. Takes in a
                  decimal (<Code>DDM</Code> or <Code>DMS</Code>) coordinate and
                  returns the corresponding Decimal format.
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
                  Formats the given coordinate (<Code>number</Code>) and
                  direction (<Code>Direction</Code>) into the specified
                  coordinate format (<Code>DDM</Code>, <Code>DMS</Code>, or{" "}
                  <Code>number</Code>).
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
                  Serializes the given coordinate (<Code>DDM</Code>,{" "}
                  <Code>DMS</Code>, or <Code>number</Code>). Infers the
                  coordinate format and calls its corresponding serialization
                  function.
                </TableCell>
              </TableRow>
            </TableBody>
          </TableContainer>
        </Stack>
      </Stack>
      <Stack gap={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/CoordinateField.tsx" />
      </Stack>
    </Stack>
  );
}
