import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import ResponsiveButton from "./ResponsiveButton";
import responsiveButtonClasses, {
  responsiveButtonName,
} from "./responsiveButtonClasses";

/** The icon, findable by its test id. */
const icon = <svg data-testid="icon" />;

/**
 * Makes min-width media queries match as for a viewport of the given width.
 *
 * @param width - The viewport width in pixels.
 */
const setViewportWidth = (width: number) => {
  vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
    matches: Number(/min-width:\s*([\d.]+)px/.exec(query)?.[1]) <= width,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
};

describe("ResponsiveButton", () => {
  describe("at or above the breakpoint", () => {
    it("renders the labelled button with the icon", () => {
      setViewportWidth(1000);

      renderWithProviders(
        <ResponsiveButton breakpoint="md" icon={icon} title="Add device" />
      );

      /** The button. */
      const button = screen.getByRole("button", { name: "Add device" });
      expect(button).toHaveClass(responsiveButtonClasses.root);
      expect(button).not.toHaveClass(responsiveButtonClasses.icon);
      expect(screen.getByTestId("icon").parentElement).toHaveClass(
        "MuiButton-startIcon"
      );
    });
  });

  describe("below the breakpoint", () => {
    it("renders only the icon, with the title in a tooltip", async () => {
      setViewportWidth(500);
      renderWithProviders(
        <ResponsiveButton breakpoint="md" icon={icon} title="Add device" />
      );

      /** The button. */
      const button = screen.getByRole("button");
      expect(button).toHaveClass(
        responsiveButtonClasses.root,
        responsiveButtonClasses.icon
      );
      expect(button).not.toHaveTextContent("Add device");
      expect(button).toContainElement(screen.getByTestId("icon"));

      await userEvent.hover(button);

      expect(await screen.findByRole("tooltip")).toHaveTextContent(
        "Add device"
      );
    });

    it("names the icon button after the title", () => {
      setViewportWidth(500);
      renderWithProviders(
        <ResponsiveButton breakpoint="md" icon={icon} title="Add device" />
      );

      expect(
        screen.getByRole("button", { name: "Add device" })
      ).toBeInTheDocument();
    });

    it("puts the tooltip class on the tooltip, not the wrapper", async () => {
      setViewportWidth(500);
      renderWithProviders(
        <ResponsiveButton
          breakpoint="md"
          icon={icon}
          slotProps={{ tooltip: { open: true } }}
          title="Add device"
        />
      );

      expect(
        (await screen.findByRole("tooltip")).querySelector(
          `.${responsiveButtonClasses.tooltip}`
        )
      ).not.toBeNull();
      expect(screen.getByRole("button").parentElement).not.toHaveClass(
        responsiveButtonClasses.tooltip
      );
    });

    it("passes slot props to the tooltip", async () => {
      setViewportWidth(500);
      renderWithProviders(
        <ResponsiveButton
          breakpoint="md"
          icon={icon}
          slotProps={{ tooltip: { placement: "left", open: true } }}
          title="Add device"
        />
      );

      expect(await screen.findByRole("tooltip")).toHaveAttribute(
        "data-popper-placement",
        expect.stringMatching(/^left/)
      );
    });
  });

  it("calls onClick in both states", async () => {
    /** Click callback. */
    const onClick = vi.fn();
    setViewportWidth(1000);
    /** The rendered button. */
    const { unmount } = renderWithProviders(
      <ResponsiveButton
        breakpoint="md"
        icon={icon}
        onClick={onClick}
        title="Add device"
      />
    );
    await userEvent.click(screen.getByRole("button"));
    unmount();

    setViewportWidth(500);
    renderWithProviders(
      <ResponsiveButton
        breakpoint="md"
        icon={icon}
        onClick={onClick}
        title="Add device"
      />
    );
    await userEvent.click(screen.getByRole("button"));

    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("passes button props through", () => {
    setViewportWidth(1000);

    renderWithProviders(
      <ResponsiveButton
        breakpoint="md"
        disabled
        icon={icon}
        title="Add device"
        variant="contained"
      />
    );

    /** The button. */
    const button = screen.getByRole("button", { name: "Add device" });
    expect(button).toBeDisabled();
    expect(button).toHaveClass("MuiButton-contained");
  });

  it("forwards the ref to the button", () => {
    /** Ref for the button. */
    const ref = createRef<HTMLButtonElement>();

    renderWithProviders(
      <ResponsiveButton
        breakpoint="md"
        icon={icon}
        ref={ref}
        title="Add device"
      />
    );

    expect(ref.current).toBe(screen.getByRole("button"));
  });

  it("reads default props from the theme", () => {
    setViewportWidth(1000);

    renderWithProviders(
      <ResponsiveButton breakpoint="md" icon={icon} title="Add device" />,
      {
        theme: createTheme({
          components: {
            [responsiveButtonName]: { defaultProps: { variant: "outlined" } },
          },
        }),
      }
    );

    expect(screen.getByRole("button")).toHaveClass("MuiButton-outlined");
  });

  it.each([
    ["above", 1000],
    ["below", 500],
  ])("keeps the consumer's className %s the breakpoint", (_, width) => {
    setViewportWidth(width);
    renderWithProviders(
      <ResponsiveButton
        breakpoint="md"
        className="mine"
        icon={icon}
        title="Add device"
      />
    );

    expect(screen.getByRole("button")).toHaveClass(
      responsiveButtonClasses.root,
      "mine"
    );
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <ResponsiveButton
        breakpoint="md"
        classes={{ root: "mine", icon: "other" }}
        icon={icon}
        title="Add device"
      />
    );

    expect(
      document.querySelector(`.${responsiveButtonClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${responsiveButtonClasses.icon}`)
    ).toHaveClass("other");
  });
});

describe("ResponsiveButton neutral", () => {
  it.each([
    ["above", 1000],
    ["below", 500],
  ])("uses the text colour %s the breakpoint", (_, width) => {
    setViewportWidth(width);
    renderWithProviders(
      <ResponsiveButton
        breakpoint="md"
        icon={icon}
        neutral
        title="Add device"
        variant="outlined"
      />
    );

    /** The button. */
    const button = screen.getByRole("button");
    expect(button).toHaveClass(responsiveButtonClasses.neutral);
    expect(button).not.toHaveAttribute("neutral");
    expect(button).toHaveStyle({ color: "rgba(0, 0, 0, 0.87)" });
  });

  it("keeps the button's colour by default", () => {
    setViewportWidth(1000);
    renderWithProviders(
      <ResponsiveButton breakpoint="md" icon={icon} title="Add device" />
    );

    expect(screen.getByRole("button")).not.toHaveClass(
      responsiveButtonClasses.neutral
    );
  });
});

describe("ResponsiveButton accessibility", () => {
  it("has no violations at or above the breakpoint", async () => {
    setViewportWidth(1000);
    renderWithProviders(
      <ResponsiveButton breakpoint="md" icon={icon} title="Add device" />
    );

    await expectNoA11yViolations();
  });

  it("has no violations below the breakpoint, with the tooltip shown", async () => {
    setViewportWidth(500);
    renderWithProviders(
      <ResponsiveButton breakpoint="md" icon={icon} title="Add device" />
    );
    await userEvent.hover(screen.getByRole("button"));
    await screen.findByRole("tooltip");

    await expectNoA11yViolations();
  });
});
