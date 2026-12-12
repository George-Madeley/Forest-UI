import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderWithProviders, screen } from "../../../tests/utils/render";
import IconStatus from "./IconStatus";
import iconStatusClasses, { iconStatusName } from "./iconStatusClasses";

/** An icon that can be found by its test id. */
const icon = <svg data-testid="icon" />;

/**
 * Gets the root element.
 *
 * @returns The root.
 */
const root = () =>
  document.querySelector<HTMLElement>(`.${iconStatusClasses.root}`);

/**
 * Makes media queries for widths below `sm` match or not.
 *
 * @param narrow - Whether the viewport is below `sm`.
 */
const setNarrow = (narrow: boolean) => {
  vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
    matches: narrow && query.includes("max-width"),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
};

describe("IconStatus", () => {
  it("renders the heading, caption lines and icon", () => {
    renderWithProviders(
      <IconStatus
        caption={["Line 1", "Line 2"]}
        color="success"
        heading="Online"
        icon={icon}
      />
    );

    expect(screen.getByText("Online")).toBeInTheDocument();
    expect(screen.getByText("Line 1")).toBeInTheDocument();
    expect(screen.getByText("Line 2")).toBeInTheDocument();
    expect(screen.getByTestId("icon").parentElement).toHaveClass(
      iconStatusClasses.icon
    );
  });

  it.each([
    ["one line", "Line 1", "center", false],
    ["several lines", ["Line 1", "Line 2"], "start", true],
  ])(
    "aligns a medium status's icon with %s",
    (_, caption, alignItems, multiline) => {
      renderWithProviders(
        <IconStatus
          caption={caption}
          color="success"
          heading="Online"
          icon={icon}
          size="medium"
        />
      );

      /** The icon's container. */
      const container = screen.getByTestId("icon").parentElement;
      expect(container).toHaveStyle({ alignItems });
      expect(container?.parentElement).toHaveStyle({ alignItems });
      if (multiline) {
        expect(container?.parentElement).toHaveClass(
          iconStatusClasses.multiline
        );
      } else {
        expect(container?.parentElement).not.toHaveClass(
          iconStatusClasses.multiline
        );
      }
    }
  );

  it("wraps a text heading in a Typography, and leaves elements alone", () => {
    /** The rendered status. */
    const { rerender } = renderWithProviders(
      <IconStatus color="success" heading="Online" icon={icon} />
    );
    expect(screen.getByText("Online")).toHaveClass("MuiTypography-root");

    rerender(
      <IconStatus
        color="success"
        heading={<strong>Custom</strong>}
        icon={icon}
      />
    );
    expect(screen.getByText("Custom").tagName).toBe("STRONG");
    expect(screen.getByText("Custom")).not.toHaveClass("MuiTypography-root");
  });

  it("truncates a text heading with disableWrap", () => {
    renderWithProviders(
      <IconStatus color="success" disableWrap heading="Online" icon={icon} />
    );

    expect(screen.getByText("Online")).toHaveClass("MuiTypography-noWrap");
  });

  it("leaves caption lines unstyled with disableCaptionStyling", () => {
    renderWithProviders(
      <IconStatus
        caption="Plain"
        color="success"
        disableCaptionStyling
        heading="Online"
        icon={icon}
      />
    );

    expect(screen.getByText("Plain")).toHaveClass(iconStatusClasses.caption);
  });

  it.each([
    ["success", iconStatusClasses.colorSuccess],
    ["warning", iconStatusClasses.colorWarning],
    ["error", iconStatusClasses.colorError],
    ["disabled", iconStatusClasses.colorDisabled],
  ] as const)("applies the class for color %s", (color, className) => {
    renderWithProviders(
      <IconStatus color={color} heading="Status" icon={icon} />
    );

    expect(root()).toHaveClass(className);
  });

  it("colours the icon from the palette, or as disabled when disabled", () => {
    /** The palette the icon colours come from. */
    const { palette } = createTheme();
    /** The rendered status. */
    const { rerender } = renderWithProviders(
      <IconStatus color="error" heading="Status" icon={icon} />
    );
    expect(screen.getByTestId("icon")).toHaveStyle({
      color: palette.error.main,
    });

    rerender(
      <IconStatus color="error" disabled heading="Status" icon={icon} />
    );
    expect(root()).toHaveClass(iconStatusClasses.disabled);
    expect(screen.getByTestId("icon")).toHaveStyle({
      color: palette.action.disabled,
    });
  });

  it("colours the icon with a CSS colour and adds no color class", () => {
    renderWithProviders(
      <IconStatus color="rgb(1, 2, 3)" heading="Status" icon={icon} />
    );

    expect(screen.getByTestId("icon")).toHaveStyle({ color: "rgb(1, 2, 3)" });
    expect(root()?.className).not.toMatch(/color[A-Z]/);
  });

  it("colours a CSS-coloured icon as disabled when disabled", () => {
    renderWithProviders(
      <IconStatus color="rgb(1, 2, 3)" disabled heading="Status" icon={icon} />
    );

    expect(screen.getByTestId("icon")).toHaveStyle({
      color: createTheme().palette.action.disabled,
    });
  });

  it.each([
    [false, iconStatusClasses.medium],
    [true, iconStatusClasses.small],
  ])(
    "without a size, a viewport narrower than sm (%s) gives %s",
    (narrow, className) => {
      setNarrow(narrow);

      renderWithProviders(
        <IconStatus color="success" heading="Status" icon={icon} />
      );

      expect(root()).toHaveClass(className);
    }
  );

  it("an explicit size wins over the viewport", () => {
    setNarrow(true);

    renderWithProviders(
      <IconStatus color="success" heading="Status" icon={icon} size="medium" />
    );

    expect(root()).toHaveClass(iconStatusClasses.medium);
  });

  it("places a centred icon between the heading and caption only when medium", () => {
    /** The rendered status. */
    const { rerender } = renderWithProviders(
      <IconStatus
        caption="Caption"
        color="success"
        heading="Status"
        icon={icon}
        iconPosition="center"
        size="medium"
      />
    );
    expect(
      screen.getByTestId("icon").closest(`.${iconStatusClasses.content}`)
    ).not.toBeNull();

    rerender(
      <IconStatus
        caption="Caption"
        color="success"
        heading="Status"
        icon={icon}
        iconPosition="center"
        size="small"
      />
    );
    expect(
      screen.getByTestId("icon").closest(`.${iconStatusClasses.content}`)
    ).toBeNull();
  });

  it("renders no icon container without an icon", () => {
    renderWithProviders(
      <IconStatus color="success" heading="Status" icon={null} />
    );

    expect(document.querySelector(`.${iconStatusClasses.icon}`)).toBeNull();
  });

  it("forwards the ref to the root", () => {
    /** Ref for the root. */
    const ref = createRef<HTMLDivElement>();

    renderWithProviders(
      <IconStatus color="success" heading="Status" icon={icon} ref={ref} />
    );

    expect(ref.current).toBe(root());
  });

  it("reads default props from the theme", () => {
    renderWithProviders(
      <IconStatus color="success" heading="Status" icon={icon} />,
      {
        theme: createTheme({
          components: {
            [iconStatusName]: { defaultProps: { size: "small" } },
          },
        }),
      }
    );

    expect(root()).toHaveClass(iconStatusClasses.small);
  });

  it.each([true, false])(
    "renders the boolean heading %s as text",
    (heading) => {
      renderWithProviders(
        <IconStatus color="success" heading={heading} icon={icon} />
      );

      expect(screen.getByText(String(heading))).toBeInTheDocument();
    }
  );

  it("renders a caption of 0", () => {
    renderWithProviders(
      <IconStatus caption={0} color="success" heading="Count" icon={icon} />
    );

    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("passes className, sx and other attributes to the root", () => {
    renderWithProviders(
      <IconStatus
        className="mine"
        color="success"
        data-testid="status"
        heading="Online"
        icon={icon}
        sx={{ opacity: 0.5 }}
      />
    );

    expect(screen.getByTestId("status")).toBe(root());
    expect(root()).toHaveClass(iconStatusClasses.root, "mine");
    expect(root()).toHaveStyle({ opacity: "0.5" });
  });

  it("has no accessibility violations", async () => {
    renderWithProviders(
      <IconStatus
        caption={["Last seen 5 minutes ago", "Battery 80%"]}
        color="success"
        heading="Online"
        icon={icon}
      />
    );

    await expectNoA11yViolations();
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <IconStatus
        classes={{ root: "mine", heading: "other" }}
        color="success"
        heading="Online"
        icon={icon}
      />
    );

    expect(document.querySelector(`.${iconStatusClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${iconStatusClasses.heading}`)).toHaveClass(
      "other"
    );
  });
});
