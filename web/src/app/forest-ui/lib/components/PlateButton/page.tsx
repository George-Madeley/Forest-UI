import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/Code";
import CodePreview from "~/components/CodePreview";
import Contents from "~/components/Contents";
import basicSample from "~/examples/PlateButton-basic?raw";
import colorSample from "~/examples/PlateButton-color?raw";

export default function Page() {
  const dependencies = {
    "@mui/material": "latest",
    "@mui/icons-material": "latest",
    "@emotion/styled": "latest",
    "@emotion/react": "latest",
  };
  return (
    <Stack gap={4}>
      <Contents
        links={[
          { href: "#plate-button-basic", label: "Usage" },
          { href: "#plate-button-colors", label: "Colors" },
        ]}
      />
      <Divider />
      <Stack gap={2}>
        <Typography variant="subtitle1">
          The <Code>PlateButton</Code> is an enlarged button with a mesh
          background and icon suitable when displaying a series of options to a
          user in a thumbnail-esq fashion.
        </Typography>
      </Stack>
      <Divider />
      <Stack gap={2} id="plate-button-basic">
        <Typography variant="h5">Basic</Typography>
        <Typography>
          The <Code>PlateButton</Code> extends the <Code>CardActionArea</Code>{" "}
          props but requires the developer to provide an <Code>Icon</Code> prop.
          This can be set to any icon from the Material UI library.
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
      </Stack>
      <Divider />
      <Stack gap={2} id="plate-button-colors">
        <Typography variant="h5">Colors</Typography>
        <Typography>
          The <Code>PlateButton</Code> provides a <Code>color</Code> prop
          allowing the developer to change the background color. This limited to
          the colors defined within the Material UI&apos;s theme color palette.
        </Typography>
        <CodePreview
          customSetup={{
            dependencies,
          }}
          files={{
            "/App.tsx": colorSample,
          }}
          showCode
          showPreview
        />
        <Typography>
          The color placement is randomized causing differences each mount. To
          ensure the colors remain in a fixed location after each mount, the{" "}
          <Code>PlateButton</Code> provides a <Code>seed</Code> prop. The color
          placement of the colors is dependent on this <Code>seed</Code>,
          therefore changing it changes the color placement.
        </Typography>
      </Stack>
    </Stack>
  );
}
