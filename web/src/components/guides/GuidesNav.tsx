"use client";

import DashboardList from "@forest/ui/components/DashboardList";
import dashboardContext, {
  DashboardContext,
} from "@forest/ui/contexts/dashboardContext";
import { LayoutNavigation } from "@forest/ui/types/navigation";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Box from "@mui/material/Box";
import { useMemo } from "react";

import { guideArticles } from "~/app/guides/item";
import { guideTracks } from "~/constants/links";
import useGuideProgress from "~/hooks/useGuideProgress";

/**
 * A sidebar that is always expanded: outside `DashboardLayout`, nothing else
 * provides the drawer state `DashboardList` reads.
 */
const expandedSidebar: DashboardContext = {
  drawerState: "expanded",
  viewport: "desktop",
  drawerExpanded: true,
  hasExpanded: true,
  hasCollapsed: false,
  hasTransitions: false,
  drawerMiniWidth: 64,
  drawerExpandedWidth: 260,
};

interface GuidesNavProps {
  /** Called when a link is followed, e.g. to close the drawer it's in. */
  onNavigate?: () => void;
}

/**
 * Every guide track with its overview and articles. The current track starts
 * expanded; steps of an ordered track are numbered and ticked once done.
 */
export default function GuidesNav({ onNavigate }: GuidesNavProps) {
  const { completed } = useGuideProgress();

  const navigation = useMemo<LayoutNavigation<string>>(
    () => [
      { title: "All guides", href: "/guides" },
      { kind: "divider" },
      ...guideTracks.map((track) => ({
        title: track.title,
        href: track.href,
        icon: track.icon,
        children: [
          { title: "Overview", href: track.href },
          ...guideArticles[track.id].map((article, index) => ({
            title: track.ordered
              ? `${index + 1}. ${article.title}`
              : String(article.title),
            href: article.href,
            ...(track.ordered &&
              completed.includes(article.href) && {
                action: (
                  <CheckCircleIcon
                    color="success"
                    fontSize="small"
                    titleAccess="Complete"
                  />
                ),
              }),
          })),
        ],
      })),
    ],
    [completed]
  );

  return (
    <Box aria-label="Guides" component="nav">
      <dashboardContext.Provider value={expandedSidebar}>
        <DashboardList
          navigation={navigation}
          onLinkClick={onNavigate ?? (() => {})}
          size="small"
        />
      </dashboardContext.Provider>
    </Box>
  );
}
