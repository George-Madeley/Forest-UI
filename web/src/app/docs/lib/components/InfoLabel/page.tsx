import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import CssClassesTable, {
  CssClassDescriptor,
} from "~/components/CssClassesTable";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import MuiEnhancedChip from "~/components/MuiEnhancedChip";
import alertPositionSample from "~/examples/InfoLabel-alertPosition?raw";
import iconsSample from "~/examples/InfoLabel-icons?raw";
import labelSample from "~/examples/InfoLabel-label?raw";
import nestedSample from "~/examples/InfoLabel-nested?raw";
import severitySample from "~/examples/InfoLabel-severity?raw";
import sizeSample from "~/examples/InfoLabel-size?raw";
import slotPropsSample from "~/examples/InfoLabel-slotProps?raw";
import usageSample from "~/examples/InfoLabel-usage?raw";
import variantsSample from "~/examples/InfoLabel-variants?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
    notistack: "latest",
    dompurify: "latest",
  };

  const cssClasses: CssClassDescriptor[] = [
    {
      name: "root",
      description: (
        <>
          The root of the <Code>InfoLabel</Code> component
        </>
      ),
    },
    {
      name: "label",
      description: (
        <>
          The container of the <Code>InfoLabel</Code> label
        </>
      ),
    },
    {
      name: "info",
      description: (
        <>
          The container of the <Code>InfoLabel</Code> info button
        </>
      ),
    },
    { name: "button", description: <>The info button</> },
    {
      name: "stack",
      description: <>The Stack component that wraps the Alert variant</>,
    },
    {
      name: "alert",
      description: <>The alert component rendered in the alert variant</>,
    },
    {
      name: "child",
      description: (
        <>
          The container of the <Code>InfoLabel</Code> child
        </>
      ),
    },
    {
      name: "disabled",
      description: (
        <>
          The root of the <Code>InfoLabel</Code> component if the{" "}
          <Code>disabled</Code> prop is set
        </>
      ),
    },
    {
      name: "small",
      description: (
        <>
          The root of the <Code>InfoLabel</Code> component if the{" "}
          <Code>size</Code> is small
        </>
      ),
    },
    {
      name: "medium",
      description: (
        <>
          The root of the <Code>InfoLabel</Code> component if the{" "}
          <Code>size</Code> is medium
        </>
      ),
    },
  ];

  return (
    <Stack spacing={4}>
      <MuiEnhancedChip
        componentName="InfoLabel"
        overridePath="/components/InfoLabel/infoLabelOverrides"
      />
      <Stack spacing={2}>
        <Box>
          <Typography variant="subtitle1">
            InfoLabel allows the user to wrap any component with an
            accommodating info button and an optional label. It provides the use
            the ability to chose how to display the info text:
          </Typography>
          <List dense>
            <BulletListItem>Alert (default)</BulletListItem>
            <BulletListItem>Tooltip</BulletListItem>
            <BulletListItem>Noti</BulletListItem>
          </List>
        </Box>
        <Alert severity="info">
          If you are unfamiliar with the Noti system, please learn more at{" "}
          <NextLink
            href="/docs/lib/modules/noti"
            style={{
              color: "inherit",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            /docs/modules/Noti
          </NextLink>
        </Alert>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            The <Code>InfoLabel</Code> component wraps a given child with a info
            button only requiring the info message to display.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": usageSample,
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
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-sizes`} level={1}>
            Sizes
          </SectionHeading>
          <Typography>
            The <Code>InfoLabel</Code> contains a <Code>size</Code> props with
            two sizes; <Code>&quot;medium&quot;</Code> and{" "}
            <Code>&quot;small&quot;</Code>. By default, the{" "}
            <Code>InfoLabel</Code> component will decide what size to use based
            on your screen size, however, by setting the prop, you can force the
            component to always use one size over the other.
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
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-nesting`} level={1}>
            Nesting
          </SectionHeading>
          <Typography>
            The <Code>InfoLabel</Code> contains a <Code>nested</Code> which
            allows the user to modify the left padding of the component whilst
            still keeping the contents inline. This is useful for when you want
            to show that a given field is a child of another.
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
            inline with neighboring <Code>InfoLabel</Code> with different
            nesting
          </Typography>
        </Stack>
        <Divider />
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-severity`} level={1}>
            Severity
          </SectionHeading>
          <Typography>
            The <Code>InfoLabel</Code>, despite have &quot;info&quot; in its
            name, supports different severities such as{" "}
            <Code>&quot;info&quot;</Code> (default),{" "}
            <Code>&quot;success&quot;</Code>, <Code>&quot;warning&quot;</Code>,
            and <Code>&quot;error&quot;</Code>:
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": severitySample,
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
            Again, the severity styling can be modified using the MUI theme.
          </Typography>
        </Stack>
        <Divider />
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-variants`} level={1}>
            Variants
          </SectionHeading>
          <Typography>
            The <Code>InfoLabel</Code> contains a <Code>variant</Code> prop
            which allows the user to modify how the info message is displayed.
            There are three variants: <Code>&quot;alert&quot;</Code>,{" "}
            <Code>&quot;tooltip&quot;</Code>, and <Code>&quot;noti&quot;</Code>.
          </Typography>
          <Alert severity="warning">
            <AlertTitle>
              Using <Code>&quot;noti&quot;</Code> variant
            </AlertTitle>
            To use the <Code>&quot;noti&quot;</Code> variant, you first need to
            setup the Noti system and then use the <Code>InfoLabel</Code> as a
            child component of the <Code>NotiProvider</Code>. To learn how to
            set up the Noti system, please see:{" "}
            <NextLink
              href="/docs/lib/modules/noti"
              style={{
                color: "inherit",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              /docs/modules/Noti
            </NextLink>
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
            <Code>slotProps</Code> prop. This allows the user to modify the
            props of the <Code>Alert</Code>, <Code>Tooltip</Code>, and{" "}
            <Code>Noti</Code> components. To learn more about these components
            APIs, please see:
          </Typography>
          <List dense>
            <BulletListItem>
              <Link
                href="https://mui.com/material-ui/api/alert/"
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                Alert
              </Link>
            </BulletListItem>
            <BulletListItem>
              <Link
                href="https://mui.com/material-ui/api/tooltip/"
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                Tooltip
              </Link>
            </BulletListItem>
            <BulletListItem>
              <Link
                href="/docs/lib/modules/noti"
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                Noti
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
          <Stack spacing={2}>
            <SectionHeading id={`${pageId}-alert-positions`} level={2}>
              Alert Position
            </SectionHeading>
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
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-icons`} level={1}>
            Icons
          </SectionHeading>
          <Typography>
            <Code>InfoLabel</Code> has a <Code>slots</Code> props that allows
            you to replace the default active and cancel icons for all the
            different variants.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": iconsSample,
            }}
            previewProps={{
              style: {
                height: "350px",
              },
            }}
            showCode
            showPreview
          />
        </Stack>
      </Stack>
      <Divider flexItem />
      <CssClassesTable
        componentName="ForestInfoLabel"
        cssClasses={cssClasses}
        id={`${pageId}-css-classes`}
      />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="components/InfoLabel/index.ts" />
      </Stack>
    </Stack>
  );
}
