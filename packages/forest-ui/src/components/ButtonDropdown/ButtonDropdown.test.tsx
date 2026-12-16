import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import ButtonDropdown, { ButtonDropdownOption } from "./ButtonDropdown";
import buttonDropdownClasses, {
  buttonDropdownName,
} from "./buttonDropdownClasses";

/**
 * Builds the options, each with its own action.
 *
 * @returns The options.
 */
const makeOptions = (): ButtonDropdownOption[] => [
  { label: "Save", icon: <span>S</span>, onSelect: vi.fn() },
  { label: "Export", icon: <span>E</span>, onSelect: vi.fn() },
  { label: "Delete", icon: <span>D</span>, onSelect: vi.fn(), disabled: true },
];

/**
 * Gets the toggle that opens the menu.
 *
 * @returns The toggle.
 */
const toggle = () => screen.getByRole("button", { name: "More options" });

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

describe("ButtonDropdown", () => {
  it("shows the first option and runs it from the main button", async () => {
    /** The options. */
    const options = makeOptions();
    renderWithProviders(<ButtonDropdown options={options} />);

    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(screen.getByRole("button", { name: "Save" })).toHaveTextContent(
      "SSave"
    );
    expect(options[0].onSelect).toHaveBeenCalledOnce();
  });

  it("starts with defaultOption", () => {
    renderWithProviders(
      <ButtonDropdown defaultOption={1} options={makeOptions()} />
    );

    expect(screen.getByRole("button", { name: "Export" })).toBeInTheDocument();
  });

  it("falls back to the first option for an out-of-range defaultOption", () => {
    renderWithProviders(
      <ButtonDropdown defaultOption={9} options={makeOptions()} />
    );

    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("renders nothing without options", () => {
    /** The rendered dropdown. */
    const { container } = renderWithProviders(<ButtonDropdown options={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("lists every option in the menu, marking the current one", async () => {
    renderWithProviders(<ButtonDropdown options={makeOptions()} />);

    await userEvent.click(toggle());

    /** The menu items. */
    const items = screen.getAllByRole("menuitem");
    expect(items.map((item) => item.textContent)).toEqual([
      "SSave",
      "EExport",
      "DDelete",
    ]);
    expect(items[0]).toHaveClass("Mui-selected");
    expect(items[2]).toHaveAttribute("aria-disabled", "true");
  });

  it("choosing an option runs it, closes the menu and makes it current", async () => {
    /** The options. */
    const options = makeOptions();
    renderWithProviders(<ButtonDropdown options={options} />);

    await userEvent.click(toggle());
    await userEvent.click(screen.getAllByRole("menuitem")[1]);

    expect(options[1].onSelect).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());

    await userEvent.click(screen.getByRole("button", { name: "Export" }));
    expect(options[1].onSelect).toHaveBeenCalledTimes(2);
    expect(options[0].onSelect).not.toHaveBeenCalled();
  });

  it("follows value, and reports the chosen option with onChange", async () => {
    /** The options. */
    const options = makeOptions();
    /** Change callback. */
    const onChange = vi.fn();
    /** The rendered dropdown. */
    const { rerender } = renderWithProviders(
      <ButtonDropdown onChange={onChange} options={options} value={1} />
    );
    expect(screen.getByRole("button", { name: "Export" })).toBeInTheDocument();

    await userEvent.click(toggle());
    await userEvent.click(screen.getAllByRole("menuitem")[0]);

    expect(onChange).toHaveBeenCalledWith(0);
    expect(options[0].onSelect).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: "Export" })).toBeInTheDocument();

    rerender(
      <ButtonDropdown onChange={onChange} options={options} value={0} />
    );
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("closes the menu on a click outside", async () => {
    renderWithProviders(<ButtonDropdown options={makeOptions()} />);

    await userEvent.click(toggle());
    await userEvent.click(document.body);

    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("disables the main button for a disabled current option", () => {
    renderWithProviders(
      <ButtonDropdown defaultOption={2} options={makeOptions()} />
    );

    expect(screen.getByRole("button", { name: "Delete" })).toBeDisabled();
    expect(toggle()).toBeEnabled();
  });

  it("disables both buttons when disabled", () => {
    renderWithProviders(<ButtonDropdown disabled options={makeOptions()} />);

    expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
    expect(toggle()).toBeDisabled();
  });

  it("shows only the icon with size small", () => {
    renderWithProviders(
      <ButtonDropdown options={makeOptions()} size="small" />
    );

    /** The main button. */
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveTextContent(/^S$/);
    expect(button).toHaveClass(buttonDropdownClasses.iconOnly);
  });

  it.each([
    [500, "small"],
    [1000, "medium"],
  ] as const)("a responsive size at %ipx wide is %s", (width, expected) => {
    setViewportWidth(width);

    renderWithProviders(
      <ButtonDropdown
        options={makeOptions()}
        size={{ xs: "small", md: "medium" }}
      />
    );

    expect(
      screen
        .getByRole("button", { name: "Save" })
        .classList.contains(buttonDropdownClasses.iconOnly)
    ).toBe(expected === "small");
  });

  it("applies the classes and merges className", async () => {
    /** The rendered dropdown. */
    const { container } = renderWithProviders(
      <ButtonDropdown className="mine" options={makeOptions()} />
    );

    expect(container.firstChild).toHaveClass(
      buttonDropdownClasses.root,
      "mine"
    );
    expect(screen.getByRole("button", { name: "Save" })).toHaveClass(
      buttonDropdownClasses.button
    );
    expect(toggle()).toHaveClass(buttonDropdownClasses.toggle);

    await userEvent.click(toggle());
    expect(screen.getAllByRole("menuitem")[0]).toHaveClass(
      buttonDropdownClasses.menuItem
    );
  });

  it("reads default props from the theme", () => {
    renderWithProviders(<ButtonDropdown options={makeOptions()} />, {
      theme: createTheme({
        components: {
          [buttonDropdownName]: { defaultProps: { defaultOption: 1 } },
        },
      }),
    });

    expect(screen.getByRole("button", { name: "Export" })).toBeInTheDocument();
  });

  it("closes the menu on Escape and returns focus to the toggle", async () => {
    renderWithProviders(<ButtonDropdown options={makeOptions()} />);

    await userEvent.click(toggle());
    expect(await screen.findByRole("menu")).toBeInTheDocument();

    await userEvent.keyboard("{Escape}");

    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(toggle()).toHaveFocus();
  });

  it("returns focus to the toggle after choosing an option", async () => {
    renderWithProviders(<ButtonDropdown options={makeOptions()} />);

    await userEvent.click(toggle());
    await userEvent.keyboard("{ArrowDown}{Enter}");

    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(toggle()).toHaveFocus();
  });

  it("closes the menu on Tab and moves on from the toggle", async () => {
    renderWithProviders(
      <>
        <ButtonDropdown options={makeOptions()} />
        <button type="button">Next</button>
      </>
    );

    await userEvent.click(toggle());
    expect(await screen.findByRole("menu")).toBeInTheDocument();
    await userEvent.tab();

    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(screen.getByRole("button", { name: "Next" })).toHaveFocus();
  });

  it("takes the toggle's name from labels", () => {
    renderWithProviders(
      <ButtonDropdown labels={{ toggle: "Plus" }} options={makeOptions()} />
    );

    expect(screen.getByRole("button", { name: "Plus" })).toBeInTheDocument();
  });

  it("exposes the menu state on the toggle", async () => {
    renderWithProviders(<ButtonDropdown options={makeOptions()} />);
    expect(toggle()).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(toggle());

    expect(toggle()).toHaveAttribute("aria-expanded", "true");
    expect(toggle()).toHaveAttribute(
      "aria-controls",
      (await screen.findByRole("menu")).id
    );
  });

  it("renders options that share a label", async () => {
    /** Console errors, such as React's duplicate key warning. */
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    renderWithProviders(
      <ButtonDropdown
        options={[
          { label: "Copy", icon: <span>C</span>, onSelect: vi.fn() },
          { label: "Copy", icon: <span>C</span>, onSelect: vi.fn() },
        ]}
      />
    );

    await userEvent.click(toggle());

    expect(await screen.findAllByRole("menuitem")).toHaveLength(2);
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <ButtonDropdown
        classes={{ root: "mine", button: "other" }}
        options={makeOptions()}
      />
    );

    expect(
      document.querySelector(`.${buttonDropdownClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${buttonDropdownClasses.button}`)
    ).toHaveClass("other");
  });
});

describe("ButtonDropdown accessibility", () => {
  it("has no violations when closed", async () => {
    renderWithProviders(<ButtonDropdown options={makeOptions()} />);

    await expectNoA11yViolations();
  });

  it("has no violations with the menu open", async () => {
    renderWithProviders(<ButtonDropdown options={makeOptions()} />);

    await userEvent.click(toggle());

    await expectNoA11yViolations();
  });
});
