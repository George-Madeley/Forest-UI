import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import DependencyTable from "~/components/DependencyTable";
import Section from "~/components/layout/Section";
import strengthSample from "~/examples/PasswordField-strength?raw";
import usageSample from "~/examples/PasswordField-usage?raw";
import validationSample from "~/examples/PasswordField-validation?raw";
import getPageId from "~/utils/getPageId";

export default async function Page() {
  const pageId = await getPageId(__filename);

  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
    zxcvbn: "latest",
  };
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>PasswordField</Code> is an expansion upon the Material UI{" "}
          <Code>TextField</Code>. <Code>PasswordField</Code> extends all of the{" "}
          <Code>TextField</Code> props but adds the ability to toggle the
          visibility of the password and show the strength of the entered
          password.
        </Typography>
        <Alert severity="info">
          <AlertTitle>Requirements</AlertTitle>
          <Code>PasswordField</Code> relies on the <Code>zxcvbn</Code> library.
          To install this library with yarn, please use the following code:
          <pre>
            <code>
              yarn add zxcvbn
              <br />
              yarn add -D @types/zxcvbn
            </code>
          </pre>
        </Alert>
      </Stack>
      <Divider />
      <Section id={`${pageId}-api`} title="API">
        <Section id={`${pageId}-usage`} level={1} title="Usage">
          <Typography>
            Rendering the <Code>PasswordField</Code> shows a{" "}
            <Code>TextField</Code> component with an <Code>IconButton</Code> as
            its end adornment. Clicking this button toggles the visibility of
            the user input. If you do not want to show this end adornment, use
            the <Code>TextField</Code> component instead.
          </Typography>
          <Typography>
            It should be noted that if the browser has an password management
            extension installed (i.e., KeePass), a secondary password visibility
            toggle may be visible. This will not interfere with the{" "}
            <Code>PasswordFields</Code>&apos;s <Code>IconButton</Code>.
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
        </Section>
        <Divider />
        <Section id={`${pageId}-strength`} level={1} title="Show Strength">
          <Typography>
            The <Code>PasswordField</Code> contains a a{" "}
            <Code>showStrength</Code> prop which when set, the component will
            render a password strength measurement. This is calculated using{" "}
            <Code>zxcvbn</Code> library.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies,
            }}
            files={{
              "/App.tsx": strengthSample,
            }}
            showCode
            showPreview
          />
        </Section>
        <Divider />
        <Section
          id={`${pageId}-validation`}
          level={1}
          title="Validate Strength"
        >
          <Typography>
            <Code>zxcvbn</Code> provides a function that can be used to check
            the strength of the entered password. This can be combined with a
            form validation library such as <Code>react-hook-form</Code> to
            ensure a user enters a password of s given strength.
          </Typography>
          <CodePreview
            customSetup={{
              dependencies: {
                ...dependencies,
                "react-hook-form": "latest",
              },
            }}
            files={{
              "/App.tsx": validationSample,
            }}
            showCode
            showPreview
          />
        </Section>
      </Section>
      <Section id={`${pageId}-dependencies`} title="Dependencies">
        <DependencyTable file="components/PasswordField.tsx" />
      </Section>
    </Stack>
  );
}
