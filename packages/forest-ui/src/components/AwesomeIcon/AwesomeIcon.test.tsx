import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderWithProviders, screen } from "../../../tests/utils/render";
import AwesomeIcon from "./AwesomeIcon";
import awesomeIconClasses, { awesomeIconName } from "./awesomeIconClasses";

/** A minimal Font Awesome icon: a filled square. */
const square: IconDefinition = {
  prefix: "fas",
  iconName: "square",
  icon: [512, 512, [], "f0c8", "M0 0h512v512H0z"],
};

/**
 * Gets the Font Awesome path.
 *
 * @returns The path.
 */
const faPath = () => document.querySelector("svg.fa-square path");

/**
 * Gets the outer MUI icon.
 *
 * @returns The outer svg.
 */
const muiIcon = () => document.querySelector<SVGSVGElement>(".MuiSvgIcon-root");

describe("AwesomeIcon", () => {
  it("renders the Font Awesome icon inside an MUI icon", () => {
    renderWithProviders(<AwesomeIcon icon={square} />);

    expect(faPath()).toHaveAttribute("d", "M0 0h512v512H0z");
    expect(muiIcon()).toContainElement(faPath() as SVGElement);
    expect(muiIcon()).toHaveAttribute("aria-hidden", "true");
  });

  it("is labelled by titleAccess", () => {
    renderWithProviders(<AwesomeIcon icon={square} titleAccess="Square" />);

    expect(screen.getByRole("img", { name: "Square" })).toBe(muiIcon());
  });

  it("passes SvgIcon props to the MUI icon", () => {
    renderWithProviders(
      <AwesomeIcon color="error" fontSize="large" icon={square} />
    );

    expect(muiIcon()).toHaveClass(
      "MuiSvgIcon-colorError",
      "MuiSvgIcon-fontSizeLarge"
    );
  });

  it("passes slot props to the Font Awesome icon", () => {
    renderWithProviders(
      <AwesomeIcon
        icon={square}
        slotProps={{ fontAwesome: { className: "fa-mine", spin: true } }}
      />
    );

    expect(document.querySelector("svg.fa-square")).toHaveClass(
      "fa-mine",
      "fa-spin"
    );
  });

  it("merges slotProps.fontAwesome.style with the sizing style", () => {
    renderWithProviders(
      <AwesomeIcon
        icon={square}
        slotProps={{ fontAwesome: { style: { color: "red" } } }}
      />
    );

    expect(document.querySelector("svg.fa-square")).toHaveStyle({
      color: "rgb(255, 0, 0)",
      width: "100%",
    });
  });

  it("applies the root class next to className", () => {
    renderWithProviders(<AwesomeIcon className="mine" icon={square} />);

    expect(muiIcon()).toHaveClass(awesomeIconClasses.root, "mine");
  });

  it("forwards the ref to the MUI icon", () => {
    /** Ref for the icon. */
    const ref = createRef<SVGSVGElement>();

    renderWithProviders(<AwesomeIcon icon={square} ref={ref} />);

    expect(ref.current).toBe(muiIcon());
  });

  it("reads default props from the theme", () => {
    renderWithProviders(<AwesomeIcon icon={square} />, {
      theme: createTheme({
        components: {
          [awesomeIconName]: { defaultProps: { fontSize: "small" } },
        },
      }),
    });

    expect(muiIcon()).toHaveClass("MuiSvgIcon-fontSizeSmall");
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <AwesomeIcon classes={{ root: "mine" }} icon={square} />
    );

    expect(document.querySelector(`.${awesomeIconClasses.root}`)).toHaveClass(
      "mine"
    );
  });
});

describe("AwesomeIcon accessibility", () => {
  it("has no violations when decorative", async () => {
    renderWithProviders(<AwesomeIcon icon={square} />);

    await expectNoA11yViolations();
  });

  it("has no violations when labelled", async () => {
    renderWithProviders(<AwesomeIcon icon={square} titleAccess="Square" />);

    await expectNoA11yViolations();
  });
});
