import { faCss3Alt } from "@fortawesome/free-brands-svg-icons/faCss3Alt";
import { faDev } from "@fortawesome/free-brands-svg-icons/faDev";
import { faHtml5 } from "@fortawesome/free-brands-svg-icons/faHtml5";
import { faJs } from "@fortawesome/free-brands-svg-icons/faJs";
import { faNode } from "@fortawesome/free-brands-svg-icons/faNode";
import { faReact } from "@fortawesome/free-brands-svg-icons/faReact";
import { faSass } from "@fortawesome/free-brands-svg-icons/faSass";
import { faTypescript } from "@fortawesome/free-brands-svg-icons/faTypescript";
import { faVuejs } from "@fortawesome/free-brands-svg-icons/faVuejs";
import { faDatabase } from "@fortawesome/free-solid-svg-icons/faDatabase";
import { faServer } from "@fortawesome/free-solid-svg-icons/faServer";
import { faShieldHalved } from "@fortawesome/free-solid-svg-icons/faShieldHalved";
import { faSwatchbook } from "@fortawesome/free-solid-svg-icons/faSwatchbook";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import { svgIconClasses } from "@mui/material/SvgIcon";
import { Navigation } from "@toolpad/core/AppProvider";

import ExpressJsIcon from "~/components/icons/ExpressIcon";
import JQueryIcon from "~/components/icons/JQueryIcon";
import MuiAwesomeIcon from "~/components/icons/MuiAwesomeIcon";
import ReduxIcon from "~/components/icons/ReduxIcon";
import SectionHeading from "~/components/layout/SectionHeading";
import TileButton from "~/components/TileButton";
import {
  gm01601NavItem,
  gm01602NavItem,
  gm01603NavItem,
  gm01604NavItem,
  gm01611NavItem,
  gm01612NavItem,
  gm01613NavItem,
  gm01614NavItem,
  gm01615NavItem,
  gm01616NavItem,
  gm01621NavItem,
  gm01622NavItem,
  gm01623NavItem,
  gm01624NavItem,
  gm01631NavItem,
  gm01651NavItem,
  gm01701NavItem,
} from "~/gen/learn";
import { NavigationItemExt } from "~/types/global";

export default function Page() {
  const noteSections: Navigation = [
    {
      title: "Frontend",
      children: [
        {
          ...gm01601NavItem,
          icon: <MuiAwesomeIcon icon={faHtml5} />,
          description:
            "The foundational markup language of the web that structures content using elements and tags",
        },
        {
          ...gm01602NavItem,
          icon: <MuiAwesomeIcon icon={faCss3Alt} />,
          description:
            "The styling language that controls the visual presentation of HTML elements",
        },
        {
          ...gm01603NavItem,
          icon: <MuiAwesomeIcon icon={faSass} />,
          description:
            "A CSS preprocessor that extends CSS with powerful features like variables, nesting, mixins, and functions",
        },
        {
          ...gm01604NavItem,
          icon: <MuiAwesomeIcon icon={faSwatchbook} />,
          description:
            " The principles and practices that guide effective user interface and user experience design",
        },
        {
          ...gm01611NavItem,
          icon: <MuiAwesomeIcon icon={faJs} />,
          description:
            "The programming language of the web that enables interactive and dynamic functionality in browsers",
        },
        {
          ...gm01612NavItem,
          icon: <MuiAwesomeIcon icon={faTypescript} />,
          description:
            "A strongly-typed superset of JavaScript developed by Microsoft that adds static type checking and enhanced IDE support",
        },
        {
          ...gm01613NavItem,
          icon: <MuiAwesomeIcon icon={faReact} />,
          description:
            "A declarative JavaScript library for building user interfaces through reusable components",
        },
        {
          ...gm01614NavItem,
          icon: <ReduxIcon />,
          description:
            "A predictable state management library commonly used with React applications",
        },
        {
          ...gm01615NavItem,
          icon: <JQueryIcon />,
          description:
            "A fast, lightweight JavaScript library that simplifies DOM manipulation, event handling, and AJAX requests",
        },
        {
          ...gm01616NavItem,
          icon: <MuiAwesomeIcon icon={faVuejs} />,
          description:
            "A progressive JavaScript framework for building user interfaces with an approachable, flexible architecture",
        },
      ] as NavigationItemExt[],
    },
    {
      title: "Backend",
      children: [
        {
          ...gm01621NavItem,
          icon: <MuiAwesomeIcon icon={faNode} />,
          description:
            "A JavaScript runtime built on Chrome's V8 engine that enables server-side JavaScript execution",
        },
        {
          ...gm01622NavItem,
          icon: <ExpressJsIcon />,
          description:
            "A minimal and flexible Node.js web application framework that provides robust features for building web and mobile APIs",
        },
        {
          ...gm01623NavItem,
          icon: <MuiAwesomeIcon icon={faServer} />,
          description:
            "The process and practices for publishing applications to production environments",
        },
        {
          ...gm01624NavItem,
          icon: <MuiAwesomeIcon icon={faShieldHalved} />,
          description:
            "The strategies and techniques for protecting server infrastructure and applications from threats",
        },
        {
          ...gm01631NavItem,
          icon: <MuiAwesomeIcon icon={faDev} />,
          description:
            "A culture and set of practices that combines software development and IT operations to shorten development cycles and provide continuous delivery",
        },
        {
          ...gm01651NavItem,
          icon: <MuiAwesomeIcon icon={faDatabase} />,
          description:
            "The standard language for managing and querying relational databases",
        },
      ] as NavigationItemExt[],
    },
    {
      title: "Fullstack",
      children: [
        {
          ...gm01701NavItem,
          icon: <MuiAwesomeIcon icon={faReact} />,
          description:
            "A framework for building native mobile applications using React and JavaScript",
        },
      ] as NavigationItemExt[],
    },
  ];

  return (
    <Stack gap={4}>
      {noteSections
        .map((parent, parentIndex) => {
          if (
            (parent.kind === "page" || parent.kind === undefined) &&
            parent.children?.length
          ) {
            return (
              <Stack gap={2} key={parentIndex}>
                {parentIndex !== 0 && <Divider flexItem />}
                <SectionHeading id={parent.title ?? ""} level={1}>
                  {parent.title}
                </SectionHeading>
                <Grid columns={{ xs: 4, sm: 8, md: 12 }} container spacing={2}>
                  {parent.children
                    ?.map((child, childIndex) => {
                      if (child.kind === "divider" || child.kind === "header")
                        return null;
                      return (
                        <Grid key={childIndex} size={4}>
                          <TileButton
                            href={`/${child.segment}`}
                            item={child}
                            sx={{
                              height: "100%",
                              aspectRatio: { xs: "unset", sm: 5 / 3 },
                              overflow: "hidden",
                              [`& .${svgIconClasses.root}, .svg-inline--fa`]: {
                                width: "1.5rem !important",
                                aspectRatio: "1 !important",
                                height: "unset !important",
                              },
                            }}
                          />
                        </Grid>
                      );
                    })
                    .filter((child) => child !== null)}
                </Grid>
              </Stack>
            );
          } else {
            return null;
          }
        })
        .filter((parent) => parent !== null)}
    </Stack>
  );
}
