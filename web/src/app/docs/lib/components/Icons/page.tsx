import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";
import DependencyTable from "~/components/DependencyTable";
import SectionHeading from "~/components/layout/SectionHeading";
import getPageId from "~/utils/getPageId";

import IconList from "./_components/IconList";
import tauriExample from "./_examples/Icons-tauri.sh?raw";
import tutorialExample from "./_examples/Icons-tutorial?raw";

export default async function Page() {
  const pageId = await getPageId(__filename);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          Icons is a collection of custom made icons that adhere to the Material
          UI standard. They work just like any other MUI icon!
        </Typography>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-icons`} level={1}>
            Search Forest-UI Icons
          </SectionHeading>
          <Typography>
            Browse through the icons below to find the one you need.
          </Typography>
          <IconList />
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-tutorial`} level={1}>
            Tutorial
          </SectionHeading>
          <Typography>
            You can create your own icon based on the MUI theme using{" "}
            <Link href="https://mui.com/material-ui/icons/#createsvgicon">
              <Code>createSvgIcon</Code>
            </Link>
            . But how do you create your own icon? You need an image vector
            editor such as{" "}
            <Link href="https://www.adobe.com/uk/products/illustrator/campaign/pricing.html?mv=search&mv=search&mv2=paidsearch&sdid=GMCWY69B&ef_id=EAIaIQobChMIt_zO3IDNkwMVZJZQBh2ALhDyEAAYASAAEgJ73vD_BwE:G:s&s_kwcid=AL!3085!3!763734636366!e!!g!!illustrator!22787824044!180268878657&gad_source=1&gad_campaignid=22787824044&gclid=EAIaIQobChMIt_zO3IDNkwMVZJZQBh2ALhDyEAAYASAAEgJ73vD_BwE">
              Adobe Illustrator
            </Link>
            (Paid) or{" "}
            <Link href="https://inkscape.org/release/inkscape-1.4.2/windows/64-bit/msi/dl/">
              InkScape
            </Link>
            (Free).
          </Typography>
          <Typography>
            Once downloaded an installed, create a new document where the canvas
            is 24px x 24px (All MUI icons adhere to this sizing). You can then
            draw any icon you but ensure you have a 1px padding between your
            icon and the canvas edge. Also ensure that your icon is of a
            singular block color (a single color with no transparency). Once
            finished, export the drawing as an SVG ensuring that you export the{" "}
            <i>whole</i> canvas as the SVG and not just the layer or what is
            selected.
          </Typography>
          <Typography>
            Once exported, copy the children elements of the{" "}
            <Code>&lt;svg&gt;</Code> in the code section below. For each
            element, remove all props bar the <Code>d</Code> which details the
            path of the element.
          </Typography>
          <CodeBlock language="typescript">{tutorialExample}</CodeBlock>
          <Typography>
            Remember to replace <Code>MyIcon</Code>wit the name of your icon
            (Keeping the second <Code>Icon</Code> as a suffix). Now, you can use
            this icon like any other MUI icon.
          </Typography>
          <SectionHeading id={`${pageId}-issues`} level={2}>
            Common Issues
          </SectionHeading>
          <Stack>
            <Typography sx={{ fontWeight: "bold" }} variant="subtitle1">
              Icon is bigger than other MUI icons
            </Typography>
            <Typography>
              <Link href="https://inkscape.org/release/inkscape-1.4.2/windows/64-bit/msi/dl/">
                InkScape
              </Link>{" "}
              and other vector image editing software may have applied a scaling
              to your drawing. Evening through you created the canvas with a
              size of 24px x 24px, the software may have a applied a x3 scaling
              making the true canvas size be 72px x 72px. The software may have
              also defaulted all your measurement to another unit of measure
              other than px such as millimeter or inches.
            </Typography>
          </Stack>
          <Stack>
            <Typography sx={{ fontWeight: "bold" }} variant="subtitle1">
              Icon is not rendering correctly with multiple paths
            </Typography>
            <Typography>
              If you have this issue, you can combine all layers into a single
              layer then join all paths to create a single object. Do not worry,
              this will not actually connect all of your paths; it will just
              treat them as one object. You can then re-export and the generated
              SVG will not have a single <Code>&lt;path&gt;</Code> element with
              one very long <Code>d</Code> element.
            </Typography>
          </Stack>
          <SectionHeading id={`${pageId}-tauri`} level={2}>
            Tauri Icons
          </SectionHeading>
          <Typography>
            You can generate all the icons Tauri requires from the icon you
            designed in InkScape using the following command:
          </Typography>
          <CodeBlock language="bash">{tauriExample}</CodeBlock>
          <Typography>
            More information about this command can be found on the{" "}
            <Link href="https://v2.tauri.app/reference/cli/#icon">
              Tauri Website
            </Link>
          </Typography>
          <Alert severity="info">
            <AlertTitle>Tauri generates .ico</AlertTitle>
            The <Code>yarn tauri icon</Code> command generates a series of
            different images. One such image is an .ico used by the web to
            render a tab icon.
          </Alert>
        </Stack>
      </Stack>
      <Divider flexItem />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-dependencies`}>
          Dependencies
        </SectionHeading>
        <DependencyTable file="icons/index.ts" />
      </Stack>
    </Stack>
  );
}
