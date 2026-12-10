import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  fireEvent,
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import responsiveButtonClasses from "../ResponsiveButton/responsiveButtonClasses";
import FileButton from "./FileButton";
import fileButtonClasses, { fileButtonName } from "./fileButtonClasses";

/**
 * Gets the hidden file input.
 *
 * @returns The input.
 */
const fileInput = () =>
  document.querySelector<HTMLInputElement>("input[type=file]")!;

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

/** An icon, findable by its test id. */
const icon = <svg data-testid="icon" />;

/** A JSON file. */
const config = new File(['{"a":1}'], "config.json", {
  type: "application/json",
});

describe("FileButton", () => {
  it("opens the file picker when clicked", async () => {
    renderWithProviders(<FileButton onFiles={vi.fn()}>Import</FileButton>);
    /** The input's `click`, which opens the picker. */
    const click = vi.spyOn(fileInput(), "click");

    await userEvent.click(screen.getByRole("button", { name: "Import" }));

    expect(click).toHaveBeenCalledOnce();
  });

  it("opens the file picker from the keyboard", async () => {
    renderWithProviders(<FileButton onFiles={vi.fn()}>Import</FileButton>);
    /** The input's `click`, which opens the picker. */
    const click = vi.spyOn(fileInput(), "click");

    await userEvent.tab();
    await userEvent.keyboard("{Enter}");

    expect(click).toHaveBeenCalledOnce();
  });

  it("doesn't open the picker when onClick prevents it", async () => {
    renderWithProviders(
      <FileButton onClick={(event) => event.preventDefault()} onFiles={vi.fn()}>
        Import
      </FileButton>
    );
    /** The input's `click`, which opens the picker. */
    const click = vi.spyOn(fileInput(), "click");

    await userEvent.click(screen.getByRole("button", { name: "Import" }));

    expect(click).not.toHaveBeenCalled();
  });

  it("reports the picked files", async () => {
    /** Called with the picked files. */
    const onFiles = vi.fn();
    renderWithProviders(
      <FileButton multiple onFiles={onFiles}>
        Import
      </FileButton>
    );
    /** A second file. */
    const notes = new File(["hi"], "notes.txt", { type: "text/plain" });

    await userEvent.upload(fileInput(), [config, notes]);

    expect(onFiles).toHaveBeenCalledWith([config, notes]);
  });

  it("doesn't report a cancelled pick", () => {
    /** Called with the picked files. */
    const onFiles = vi.fn();
    renderWithProviders(<FileButton onFiles={onFiles}>Import</FileButton>);

    fireEvent.change(fileInput(), { target: { files: [] } });

    expect(onFiles).not.toHaveBeenCalled();
  });

  it("clears the input so the same file can be picked again", async () => {
    /** Called with the picked files. */
    const onFiles = vi.fn();
    renderWithProviders(<FileButton onFiles={onFiles}>Import</FileButton>);

    await userEvent.upload(fileInput(), config);
    expect(fileInput().value).toBe("");
    await userEvent.upload(fileInput(), config);

    expect(onFiles).toHaveBeenCalledTimes(2);
  });

  it("passes accept and multiple to the input", () => {
    renderWithProviders(
      <FileButton accept=".json,application/json" multiple onFiles={vi.fn()}>
        Import
      </FileButton>
    );

    expect(fileInput()).toHaveAttribute("accept", ".json,application/json");
    expect(fileInput()).toHaveAttribute("multiple");
    expect(fileInput()).not.toBeVisible();
  });

  it("is a single file picker by default", () => {
    renderWithProviders(<FileButton onFiles={vi.fn()}>Import</FileButton>);

    expect(fileInput()).not.toHaveAttribute("multiple");
  });

  it("passes Button props and its ref to the button", () => {
    /** The button's ref. */
    const ref = createRef<HTMLButtonElement>();
    renderWithProviders(
      <FileButton
        className="my-button"
        onFiles={vi.fn()}
        ref={ref}
        variant="contained"
      >
        Import
      </FileButton>
    );

    /** The button. */
    const button = screen.getByRole("button", { name: "Import" });
    expect(ref.current).toBe(button);
    expect(button).toHaveClass(
      fileButtonClasses.root,
      "my-button",
      "MuiButton-contained"
    );
    expect(fileInput()).toHaveClass(fileButtonClasses.input);
  });

  it("disables the button and the input", () => {
    renderWithProviders(
      <FileButton disabled onFiles={vi.fn()}>
        Import
      </FileButton>
    );

    expect(screen.getByRole("button", { name: "Import" })).toBeDisabled();
    expect(fileInput()).toBeDisabled();
  });

  it("reads default props from the theme", () => {
    renderWithProviders(<FileButton onFiles={vi.fn()}>Import</FileButton>, {
      theme: createTheme({
        components: { [fileButtonName]: { defaultProps: { accept: ".csv" } } },
      }),
    });

    expect(fileInput()).toHaveAttribute("accept", ".csv");
  });
});

describe("FileButton with a breakpoint", () => {
  it("renders the labelled button with the icon at or above the breakpoint", () => {
    setViewportWidth(1000);
    renderWithProviders(
      <FileButton
        breakpoint="sm"
        icon={icon}
        onFiles={vi.fn()}
        title="Import"
      />
    );

    /** The button. */
    const button = screen.getByRole("button", { name: "Import" });
    expect(button).toHaveClass(fileButtonClasses.root);
    expect(button).not.toHaveClass(responsiveButtonClasses.icon);
    expect(screen.getByTestId("icon").parentElement).toHaveClass(
      "MuiButton-startIcon"
    );
  });

  it("collapses to the icon below the breakpoint, labelled by its title", () => {
    setViewportWidth(500);
    renderWithProviders(
      <FileButton
        breakpoint="sm"
        icon={icon}
        onFiles={vi.fn()}
        title="Import"
      />
    );

    /** The button. */
    const button = screen.getByRole("button", { name: "Import" });
    expect(button).toHaveClass(
      fileButtonClasses.root,
      responsiveButtonClasses.icon
    );
    expect(button).not.toHaveTextContent("Import");
  });

  it("opens the picker and reports the files when collapsed", async () => {
    setViewportWidth(500);
    /** Called with the picked files. */
    const onFiles = vi.fn();
    renderWithProviders(
      <FileButton
        breakpoint="sm"
        icon={icon}
        onFiles={onFiles}
        title="Import"
      />
    );
    /** The input's `click`, which opens the picker. */
    const click = vi.spyOn(fileInput(), "click");

    await userEvent.click(screen.getByRole("button", { name: "Import" }));
    await userEvent.upload(fileInput(), config);

    expect(click).toHaveBeenCalledOnce();
    expect(onFiles).toHaveBeenCalledWith([config]);
  });

  it("disables the collapsed button and the input", () => {
    setViewportWidth(500);
    renderWithProviders(
      <FileButton
        breakpoint="sm"
        disabled
        icon={icon}
        onFiles={vi.fn()}
        title="Import"
      />
    );

    expect(screen.getByRole("button", { name: "Import" })).toBeDisabled();
    expect(fileInput()).toBeDisabled();
  });
});

describe("FileButton accessibility", () => {
  it("has no violations", async () => {
    renderWithProviders(<FileButton onFiles={vi.fn()}>Import</FileButton>);

    await expectNoA11yViolations();
  });

  it("has no violations when disabled", async () => {
    renderWithProviders(
      <FileButton disabled onFiles={vi.fn()}>
        Import
      </FileButton>
    );

    await expectNoA11yViolations();
  });

  it.each([1000, 500])(
    "has no violations with a breakpoint at a %ipx viewport",
    async (width) => {
      setViewportWidth(width);
      renderWithProviders(
        <FileButton
          breakpoint="sm"
          icon={icon}
          onFiles={vi.fn()}
          title="Import"
        />
      );

      await expectNoA11yViolations();
    }
  );
});
