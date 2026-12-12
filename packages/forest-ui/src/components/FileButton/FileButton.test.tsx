import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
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
import ResponsiveButton from "../ResponsiveButton/ResponsiveButton";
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
  it("opens the file picker when its button is clicked", async () => {
    renderWithProviders(
      <FileButton onFiles={vi.fn()}>
        <Button>Import</Button>
      </FileButton>
    );
    /** The input's `click`, which opens the picker. */
    const click = vi.spyOn(fileInput(), "click");

    await userEvent.click(screen.getByRole("button", { name: "Import" }));

    expect(click).toHaveBeenCalledOnce();
  });

  it("opens the file picker from the keyboard", async () => {
    renderWithProviders(
      <FileButton onFiles={vi.fn()}>
        <Button>Import</Button>
      </FileButton>
    );
    /** The input's `click`, which opens the picker. */
    const click = vi.spyOn(fileInput(), "click");

    await userEvent.tab();
    await userEvent.keyboard("{Enter}");

    expect(click).toHaveBeenCalledOnce();
  });

  it("calls the button's onClick, and doesn't open the picker when it prevents it", async () => {
    /** The button's click handler. */
    const onClick = vi.fn((event: { preventDefault: () => void }) =>
      event.preventDefault()
    );
    renderWithProviders(
      <FileButton onFiles={vi.fn()}>
        <Button onClick={onClick}>Import</Button>
      </FileButton>
    );
    /** The input's `click`, which opens the picker. */
    const click = vi.spyOn(fileInput(), "click");

    await userEvent.click(screen.getByRole("button", { name: "Import" }));

    expect(onClick).toHaveBeenCalledOnce();
    expect(click).not.toHaveBeenCalled();
  });

  it("reports the picked files", async () => {
    /** Called with the picked files. */
    const onFiles = vi.fn();
    renderWithProviders(
      <FileButton multiple onFiles={onFiles}>
        <Button>Import</Button>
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
    renderWithProviders(
      <FileButton onFiles={onFiles}>
        <Button>Import</Button>
      </FileButton>
    );

    fireEvent.change(fileInput(), { target: { files: [] } });

    expect(onFiles).not.toHaveBeenCalled();
  });

  it("clears the input so the same file can be picked again", async () => {
    /** Called with the picked files. */
    const onFiles = vi.fn();
    renderWithProviders(
      <FileButton onFiles={onFiles}>
        <Button>Import</Button>
      </FileButton>
    );

    await userEvent.upload(fileInput(), config);
    expect(fileInput().value).toBe("");
    await userEvent.upload(fileInput(), config);

    expect(onFiles).toHaveBeenCalledTimes(2);
  });

  it("passes accept and multiple to the input", () => {
    renderWithProviders(
      <FileButton accept=".json,application/json" multiple onFiles={vi.fn()}>
        <Button>Import</Button>
      </FileButton>
    );

    expect(fileInput()).toHaveAttribute("accept", ".json,application/json");
    expect(fileInput()).toHaveAttribute("multiple");
    expect(fileInput()).not.toBeVisible();
  });

  it("is a single file picker by default", () => {
    renderWithProviders(
      <FileButton onFiles={vi.fn()}>
        <Button>Import</Button>
      </FileButton>
    );

    expect(fileInput()).not.toHaveAttribute("multiple");
  });

  it("keeps the button's props and ref, and adds its classes", () => {
    /** The button's ref. */
    const ref = createRef<HTMLButtonElement>();
    renderWithProviders(
      <FileButton onFiles={vi.fn()}>
        <Button className="my-button" ref={ref} variant="contained">
          Import
        </Button>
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

  it("disables the input with the button", () => {
    renderWithProviders(
      <FileButton onFiles={vi.fn()}>
        <Button disabled>Import</Button>
      </FileButton>
    );

    expect(screen.getByRole("button", { name: "Import" })).toBeDisabled();
    expect(fileInput()).toBeDisabled();
  });

  it("reads default props from the theme", () => {
    renderWithProviders(
      <FileButton onFiles={vi.fn()}>
        <Button>Import</Button>
      </FileButton>,
      {
        theme: createTheme({
          components: {
            [fileButtonName]: { defaultProps: { accept: ".csv" } },
          },
        }),
      }
    );

    expect(fileInput()).toHaveAttribute("accept", ".csv");
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <FileButton classes={{ root: "mine", input: "other" }} onFiles={vi.fn()}>
        <Button>Import</Button>
      </FileButton>
    );

    expect(document.querySelector(`.${fileButtonClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${fileButtonClasses.input}`)).toHaveClass(
      "other"
    );
  });
});

describe("FileButton with other buttons", () => {
  it("opens the picker from an IconButton", async () => {
    /** Called with the picked files. */
    const onFiles = vi.fn();
    renderWithProviders(
      <FileButton onFiles={onFiles}>
        <IconButton aria-label="Import">{icon}</IconButton>
      </FileButton>
    );
    /** The input's `click`, which opens the picker. */
    const click = vi.spyOn(fileInput(), "click");

    await userEvent.click(screen.getByRole("button", { name: "Import" }));
    await userEvent.upload(fileInput(), config);

    expect(click).toHaveBeenCalledOnce();
    expect(onFiles).toHaveBeenCalledWith([config]);
  });

  it.each([1000, 500])(
    "opens the picker from a ResponsiveButton at a %ipx viewport",
    async (width) => {
      setViewportWidth(width);
      renderWithProviders(
        <FileButton onFiles={vi.fn()}>
          <ResponsiveButton breakpoint="sm" icon={icon} title="Import" />
        </FileButton>
      );
      /** The input's `click`, which opens the picker. */
      const click = vi.spyOn(fileInput(), "click");
      /** The button. */
      const button = screen.getByRole("button", { name: "Import" });

      await userEvent.click(button);

      expect(click).toHaveBeenCalledOnce();
      expect(button).toHaveClass(fileButtonClasses.root);
      if (width < 600) expect(button).toHaveClass(responsiveButtonClasses.icon);
    }
  );
});

describe("FileButton accessibility", () => {
  it("has no violations", async () => {
    renderWithProviders(
      <FileButton onFiles={vi.fn()}>
        <Button>Import</Button>
      </FileButton>
    );

    await expectNoA11yViolations();
  });

  it("has no violations when disabled", async () => {
    renderWithProviders(
      <FileButton onFiles={vi.fn()}>
        <Button disabled>Import</Button>
      </FileButton>
    );

    await expectNoA11yViolations();
  });

  it("has no violations around an IconButton", async () => {
    renderWithProviders(
      <FileButton onFiles={vi.fn()}>
        <IconButton aria-label="Import">{icon}</IconButton>
      </FileButton>
    );

    await expectNoA11yViolations();
  });

  it.each([1000, 500])(
    "has no violations around a ResponsiveButton at a %ipx viewport",
    async (width) => {
      setViewportWidth(width);
      renderWithProviders(
        <FileButton onFiles={vi.fn()}>
          <ResponsiveButton breakpoint="sm" icon={icon} title="Import" />
        </FileButton>
      );

      await expectNoA11yViolations();
    }
  );
});
