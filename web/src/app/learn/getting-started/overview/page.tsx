import Link from "@mui/material/Link";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import SectionHeading from "~/components/layout/SectionHeading";
import { GITHUB_LINK } from "~/constants/link";

export default function Page() {
  return (
    <Stack spacing={4}>
      <Typography variant="subtitle1">
        Forest-UI provides educational material on how to go from zero-to-hero
        in web development.
      </Typography>
      <Stack spacing={2}>
        <SectionHeading id="introduction">Introduction</SectionHeading>
        <Typography>
          The Forest-UI website is not just a home for documenting the libraries
          provided by the <Link href={GITHUB_LINK}>Forest-UI repository</Link>,
          but also a home for all things Web/JavaScript related.
        </Typography>
        <Typography>
          We understand that many programmers and software engineers do not know
          much about web developed or where to really start. That&apos;s why
          George Madeley has provided you with a comprehensive guide on learning
          web development. Starting from the basics of HTML all the way up to
          server-side rendering with Next.js and beyond.
        </Typography>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id="where-to-start">Where to start?</SectionHeading>
        <SectionHeading id="frontend" level={1}>
          Frontend
        </SectionHeading>
        <List dense sx={{ p: 0 }}>
          <BulletListItem>
            <Typography>
              <Link href="/learn/gm01601">HTML</Link> - The starting point for
              all things web. Learn the syntax to create details and accessible
              HTML documents.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <Link href="/learn/gm01602">CSS</Link> - start with the basic
              understand and syntax of styling your HTML elements, then go to
              learn critical mechanisms such as the box model. Finally, expand
              you CSS capabilities with Sass; a mature, feature rich, profession
              grade CSS extension for styling your apps.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <Link href="/learn/gm01611">JavaScript</Link> - learn the syntax
              of the backbone of frontend web development, JavaScript. Delve
              deep into promises and fetch requests and how JavaScript can
              interact the the HTML/CSS document object model. Elevate your
              build with TypeScript, a flexible and secure type-safe superset of
              JavaScript.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <Link href="/learn/gm01613">React</Link> - Go deep into one of the
              webs biggest libraries to makes app. Learn how Meta combined HTML,
              CSS, and JavaScript all into a single file primed for reusability.
              Develop your own components, hook, and providers, learn how to
              test your components with Jest, and understand how to take your
              apps to the next level with Server-Side Rendering Multi-Page
              Applications with Next.js and React Router.
            </Typography>
          </BulletListItem>
        </List>
        <SectionHeading id="backend" level={1}>
          Backend
        </SectionHeading>
        <List dense sx={{ p: 0 }}>
          <BulletListItem>
            <Typography>
              <Link href="/learn/gm01621">Node</Link> - Learn how JavaScript can
              be run on the server. Access filesystem, develop cross-platform
              code, and elevate your app with the Node Package Manager.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <Link href="/learn/gm01602">Express</Link> - learn how to quickly
              develop fast and secure HTTP servers with Express.js. Understand
              deployment, authentication, security infrastructure.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <Link href="/learn/gm01651">SQL</Link> - learn how to create your
              own SQL databases, write queries, and integrate into your servers.
              Understand the security and mechanisms behind PostgreSQL and
              relational databases.
            </Typography>
          </BulletListItem>
        </List>
        <List>
          <SectionHeading id="mobile" level={1}>
            Fullstack
          </SectionHeading>
          <BulletListItem>
            <Typography>
              <Link href="/learn/gm01701">React Native</Link> - Learn how to
              write native iOS and Android apps with React using native
              components instead of HTML. Understand the Exp build system that
              converts your JavaScript code into Java and Swift.
            </Typography>
          </BulletListItem>
        </List>
      </Stack>
      <Stack spacing={2}>
        <SectionHeading id="start">Start now</SectionHeading>
        <Typography>
          Get started with Forest-UI today through some of these useful
          resources:
        </Typography>
      </Stack>
    </Stack>
  );
}
