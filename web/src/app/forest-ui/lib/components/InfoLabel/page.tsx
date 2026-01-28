import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import Contents from "~/components/Contents";
import alertPositionSample from "~/examples/InfoLabel-alertPosition?raw";
import basicSample from "~/examples/InfoLabel-basic?raw";
import labelSample from "~/examples/InfoLabel-label?raw";
import nestedSample from "~/examples/InfoLabel-nested?raw";
import sizeSample from "~/examples/InfoLabel-size?raw";
import slotPropsSample from "~/examples/InfoLabel-slotProps?raw";
import variantsSample from "~/examples/InfoLabel-variants?raw";

export default function Page() {
  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
    notistack: "latest",
  };
  return (
    <Stack gap={4}>
      <Contents
        links={[
          { href: "#info-label-basic", label: "Basic" },
          { href: "#info-label-sizes", label: "Sizes" },
          { href: "#info-label-nesting", label: "Nesting" },
          { href: "#info-label-variants", label: "Variants" },
          {
            href: "#info-label-alert-positions",
            label: "Alert Positions",
            nesting: 1,
          },
        ]}
      />
      <Divider />
      <Stack gap={2}>
        <Box>
          <Typography variant="subtitle1">
            InfoLabel allows the user to wrap any component with an
            accommodating info button and an optional label. It provides the use
            the ability to chose how to display the info text:
          </Typography>
          <List dense>
            <BulletListItem>- Alert (default)</BulletListItem>
            <BulletListItem>- Tooltip</BulletListItem>
            <BulletListItem>- Noti</BulletListItem>
          </List>
        </Box>
        <Alert severity="info">
          If you are unfamiliar with the Noti system, please learn more at{" "}
          <Link
            href="/forest-ui/lib/modules/noti"
            style={{
              color: "inherit",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            /forest-ui/modules/Noti
          </Link>
        </Alert>
      </Stack>
      <Divider />
      <Stack gap={2} id="info-label-basic">
        <Typography variant="h5">Basic InfoLabel</Typography>
        <Typography>
          The <Code>InfoLabel</Code> component wraps a given child with a info
          button only requiring the info message to display.
        </Typography>
        <CodePreview
          customSetup={{
            dependencies,
          }}
          files={{
            "/App.tsx": basicSample,
          }}
          showCode
          showPreview
        />
        <Typography>
          <Code>InfoLabel</Code> require an <Code>info</Code> prop, however, a{" "}
          <Code>label</Code> prop can also be provided
        </Typography>
        <CodePreview
          customSetup={{
            dependencies,
          }}
          files={{
            "/App.tsx": labelSample,
          }}
          showCode
          showPreview
        />
      </Stack>
      <Divider />
      <Stack gap={2} id="info-label-sizes">
        <Typography variant="h5">Sizes</Typography>
        <Typography>
          The <Code>InfoLabel</Code> contains a <Code>size</Code> props with two
          sizes; <Code>&quot;medium&quot;</Code> and{" "}
          <Code>&quot;small&quot;</Code>. By default, the <Code>InfoLabel</Code>{" "}
          component will decide what size to use based on your screen size,
          however, by setting the prop, you can force the component to always
          use one size over the other.
        </Typography>
        <CodePreview
          customSetup={{
            dependencies,
          }}
          files={{
            "/App.tsx": sizeSample,
          }}
          previewProps={{
            style: {
              height: "450px",
            },
          }}
          showCode
          showPreview
        />
      </Stack>
      <Divider />
      <Stack gap={2} id="info-label-nesting">
        <Typography variant="h5">Nesting</Typography>
        <Typography>
          The <Code>InfoLabel</Code> contains a <Code>nested</Code> which allows
          the user to modify the left padding of the component whilst still
          keeping the contents inline. This is useful for when you want to show
          that a given field is a child of another.
        </Typography>
        <CodePreview
          customSetup={{
            dependencies,
          }}
          files={{
            "/App.tsx": nestedSample,
          }}
          previewProps={{
            style: {
              height: "450px",
            },
          }}
          showCode
          showPreview
        />
        <Typography>
          Unlike adjusting the padding/margin of a containing component,{" "}
          <Code>nested</Code> ensures the other wrapped child component stays
          inline with neighboring <Code>InfoLabel</Code> with different nesting
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="info-label-variants">
        <Typography variant="h5">Variants</Typography>
        <Typography>
          The <Code>InfoLabel</Code> contains a <Code>variant</Code> prop which
          allows the user to modify how the info message is displayed. There are
          three variants: <Code>&quot;alert&quot;</Code>,{" "}
          <Code>&quot;tooltip&quot;</Code>, and <Code>&quot;noti&quot;</Code>.
        </Typography>
        <Alert severity="warning">
          <AlertTitle>
            Using <Code>&quot;noti&quot;</Code> variant
          </AlertTitle>
          To use the <Code>&quot;noti&quot;</Code> variant, you first need to
          setup the Noti system and then use the <Code>InfoLabel</Code> as a
          child component of the <Code>NotiProvider</Code>. To learn how to set
          up the Noti system, please see:{" "}
          <Link
            href="/forest-ui/lib/modules/noti"
            style={{
              color: "inherit",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            /forest-ui/modules/Noti
          </Link>
        </Alert>
        <CodePreview
          customSetup={{
            dependencies,
          }}
          files={{
            "/App.tsx": variantsSample,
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
          Each variant has their own associated component.{" "}
          <Code>InfoLabel</Code> exposes these components props via the{" "}
          <Code>slotProps</Code> prop. This allows the user to modify the props
          of the <Code>Alert</Code>, <Code>Tooltip</Code>, and <Code>Noti</Code>{" "}
          components. To learn more about these components APIs, please see:
        </Typography>
        <List dense>
          <BulletListItem>
            Alert:
            <Link
              href="https://mui.com/material-ui/api/alert/"
              style={{
                color: "inherit",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              https://mui.com/material-ui/api/alert/
            </Link>
          </BulletListItem>
          <BulletListItem>
            Tooltip:
            <Link
              href="https://mui.com/material-ui/api/tooltip/"
              style={{
                color: "inherit",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              https://mui.com/material-ui/api/tooltip/
            </Link>
          </BulletListItem>
          <BulletListItem>
            Noti:
            <Link
              href="/forest-ui/lib/modules/noti"
              style={{
                color: "inherit",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              /forest-ui/modules/Noti
            </Link>
          </BulletListItem>
        </List>
        <Typography>
          Despite exposing the underlying API for these components, the user
          cannot change the variant of the <Code>Alert</Code> nor the{" "}
          <Code>Noti</Code> component.
        </Typography>
        <CodePreview
          customSetup={{
            dependencies,
          }}
          files={{
            "/App.tsx": slotPropsSample,
          }}
          previewProps={{
            style: {
              height: "350px",
            },
          }}
          showCode
          showPreview
        />
        <Stack gap={1} id="info-label-alert-positions">
          <Typography variant="h6">Alert Position</Typography>
          <Typography>
            The exposed <Code>Alert</Code> API contains an additional prop
            unique to this variant which is not apart of the standard Material
            UI API. This prop is the <Code>position</Code> prop which dictates
            whether the <Code>Alert</Code> appears above or below the{" "}
            <Code>InfoLabel</Code>.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": alertPositionSample,
            }}
            previewProps={{
              style: {
                height: "300px",
              },
            }}
            showCode
            showPreview
          />
        </Stack>
      </Stack>
    </Stack>
  );
}
