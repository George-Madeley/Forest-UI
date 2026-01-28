import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Route } from "next";
import Link from "next/link";
import { ReactNode } from "react";

import BulletListItem from "./BulletListItem";

interface ContentsProps {
  links: {
    href: Route;
    label: ReactNode;
    nesting?: number;
  }[];
}

export default function Contents(props: ContentsProps) {
  return (
    <Stack>
      <Typography variant="h6">Contents</Typography>
      <List dense>
        {props.links.map((link, index) => (
          <BulletListItem key={index}>
            <Link
              href={link.href}
              style={{
                color: "inherit",
                textDecoration: "none",
                fontWeight: 700,
                paddingLeft: (link.nesting ?? 0) * 16,
              }}
            >
              {link.label}
            </Link>
          </BulletListItem>
        ))}
      </List>
    </Stack>
  );
}
