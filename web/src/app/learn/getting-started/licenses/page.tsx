import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Fragment } from "react";

import SectionHeading from "~/components/layout/SectionHeading";
import license from "~/gen/learn/LICENSE.CC-BY-4.0?raw";

export default async function Page() {
  return (
    <Stack spacing={4}>
      <SectionHeading id="explanation">Explanation</SectionHeading>
      <Typography>
        These learning resources are developed, maintained and provided by
        George Madeley. To use this library of notes/learning material, it was
        requested that the license associated with the material be displayed on
        the website (as seen below).
      </Typography>
      <Typography>
        The educational material seen here is only a proportion of the material
        that George Madeley provides on their{" "}
        <Link href="https://github.com/George-Madeley/Notes">repository</Link>.
        If you want to read or learn about other fields of computer science and
        electronic engineering that go beyond fullstack web development, please
        visit the{" "}
        <Link href="https://github.com/George-Madeley/Notes">repository</Link>.
      </Typography>
      <Stack spacing={2}>
        <SectionHeading id="creative-commons-license">
          Creative Commons License
        </SectionHeading>
        <Box>
          {license
            .replaceAll(/(?<!\n)\r\n(?!\r)\s*/g, " ")
            .split(
              "======================================================================="
            )
            .map((para, index) =>
              index === 0 ? (
                <Typography
                  key={index}
                  sx={{
                    textWrap: "wrap",
                    whiteSpace: "pre-wrap",
                    fontFamily: "monospace",
                  }}
                >
                  {para}
                </Typography>
              ) : (
                <Fragment key={index}>
                  <Divider flexItem />
                  <Typography
                    sx={{
                      textWrap: "wrap",
                      whiteSpace: "pre-wrap",
                      fontFamily: "monospace",
                    }}
                  >
                    {para}
                  </Typography>
                </Fragment>
              )
            )}
        </Box>
      </Stack>
    </Stack>
  );
}
