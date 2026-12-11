import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import IconButton from "@mui/material/IconButton";

import { GITHUB_LINK, PORTFOLIO_LINK } from "~/constants/links";
import branding from "~/styles/branding";

import Navbar from "./NavBar";
import SiteSearch from "./SiteSearch";

/**
 * The navbar of the pages outside the docs: the home page, the contributing
 * guide and the changelog.
 */
export default function SiteNavbar() {
  return (
    <Navbar
      branding={branding}
      buttons={[
        <SiteSearch key="search" />,
        <ThemeSwitcher key="theme-switcher" />,
        <IconButton
          aria-label="Portfolio"
          color="primary"
          href={PORTFOLIO_LINK}
          key="portfolio-button"
        >
          <LanguageIcon />
        </IconButton>,
        <IconButton
          aria-label="GitHub"
          color="primary"
          href={GITHUB_LINK}
          key="github-button"
        >
          <GitHubIcon />
        </IconButton>,
      ]}
    />
  );
}
