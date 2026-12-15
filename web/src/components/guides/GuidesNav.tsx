"use client";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { guideArticles } from "~/app/guides/item";
import NextLink from "~/components/NextLink";
import { GuideTrackId, guideTracks } from "~/constants/links";
import useGuideProgress from "~/hooks/useGuideProgress";

interface GuidesNavProps {
  /** Called when a link is followed, e.g. to close the drawer it's in. */
  onNavigate?: () => void;
}

/**
 * Every guide track with its articles. The current track starts expanded;
 * steps of an ordered track are numbered and ticked once done.
 */
export default function GuidesNav({ onNavigate }: GuidesNavProps) {
  const pathname = usePathname();
  const { completed } = useGuideProgress();
  const currentTrack = guideTracks.find(
    (track) => pathname === track.href || pathname.startsWith(`${track.href}/`)
  )?.id;
  const [expanded, setExpanded] = useState<Set<GuideTrackId>>(
    () => new Set(currentTrack ? [currentTrack] : [])
  );

  const toggle = (id: GuideTrackId) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <Box aria-label="Guides" component="nav">
      <List dense>
        <ListItem disablePadding>
          <ListItemButton
            component={NextLink}
            href="/guides"
            onClick={onNavigate}
            sx={{ borderRadius: 2 }}
          >
            <ListItemText
              primary="All guides"
              slotProps={{ primary: { sx: { fontWeight: 600 } } }}
            />
          </ListItemButton>
        </ListItem>
        {guideTracks.map((track) => {
          const articles = guideArticles[track.id];
          const open = expanded.has(track.id);
          const listId = `guides-nav-${track.id}`;
          return (
            <Box component="li" key={track.id} sx={{ listStyle: "none" }}>
              <ListItem
                component="div"
                disablePadding
                secondaryAction={
                  articles.length > 0 && (
                    <IconButton
                      aria-controls={listId}
                      aria-expanded={open}
                      aria-label={`${open ? "Collapse" : "Expand"} ${track.title}`}
                      edge="end"
                      onClick={() => toggle(track.id)}
                      size="small"
                    >
                      {open ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    </IconButton>
                  )
                }
              >
                <ListItemButton
                  aria-current={pathname === track.href ? "page" : undefined}
                  component={NextLink}
                  href={track.href}
                  onClick={onNavigate}
                  selected={pathname === track.href}
                  sx={{ borderRadius: 2 }}
                >
                  <ListItemIcon sx={{ minWidth: 36, color: "primary.main" }}>
                    {track.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={track.title}
                    slotProps={{ primary: { sx: { fontWeight: 600 } } }}
                  />
                </ListItemButton>
              </ListItem>
              <Collapse in={open}>
                <List component="ol" dense disablePadding id={listId}>
                  {articles.map((article, index) => {
                    const current = pathname === article.href;
                    const done =
                      track.ordered && completed.includes(article.href);
                    return (
                      <Box
                        component="li"
                        key={article.href}
                        sx={{ listStyle: "none" }}
                      >
                        <ListItemButton
                          aria-current={current ? "page" : undefined}
                          component={NextLink}
                          href={article.href}
                          onClick={onNavigate}
                          selected={current}
                          sx={{ pl: 6.5, borderRadius: 2 }}
                        >
                          <ListItemText
                            primary={
                              track.ordered
                                ? `${index + 1}. ${article.title}`
                                : article.title
                            }
                          />
                          {done && (
                            <CheckCircleIcon
                              aria-label="Complete"
                              color="success"
                              fontSize="small"
                              titleAccess="Complete"
                            />
                          )}
                        </ListItemButton>
                      </Box>
                    );
                  })}
                </List>
              </Collapse>
            </Box>
          );
        })}
      </List>
    </Box>
  );
}
