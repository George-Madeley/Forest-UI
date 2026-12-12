import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import EditorDialog, { EditorDialogPayload } from "./EditorDialog";
import editorDialogClasses, { editorDialogName } from "./editorDialogClasses";

/**
 * Renders an open editor.
 *
 * @param payload - The editor's payload.
 * @param onClose - The close callback.
 * @returns The render result and the close spy.
 */
const renderEditor = (
  payload: EditorDialogPayload,
  onClose = vi.fn<(result: string | null) => Promise<void>>(async () => {})
) => ({
  ...renderWithProviders(
    <EditorDialog
      container={undefined}
      onClose={onClose}
      open
      payload={payload}
    />
  ),
  onClose,
});

/** The `matchMedia` stub of the test setup, which never matches. */
const matchMediaStub = vi.mocked(window.matchMedia).getMockImplementation()!;

/**
 * Pretends the screen is extra small or not.
 *
 * @param small - Whether `(max-width: ...)` queries match.
 */
const setSmallScreen = (small: boolean) =>
  vi.mocked(window.matchMedia).mockImplementation((query) => ({
    ...matchMediaStub(query),
    matches: small && query.includes("max-width"),
  }));

describe("EditorDialog", () => {
  afterEach(() =>
    vi.mocked(window.matchMedia).mockImplementation(matchMediaStub)
  );

  it("shows the initial text in a focused editor named by the title", () => {
    renderEditor({ value: "a = 1", title: "Config", msg: "Edit the file" });

    /** The editor. */
    const editor = screen.getByRole("textbox", { name: "Config" });
    expect(editor).toHaveValue("a = 1");
    expect(editor).toHaveFocus();
    expect(editor).toHaveAccessibleDescription("Edit the file");
  });

  it("defaults the title and buttons", () => {
    renderEditor({ value: "" });

    expect(screen.getByRole("heading", { name: "Edit" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ok" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
  });

  it("resolves the edited text on OK", async () => {
    /** The rendered editor. */
    const { onClose } = renderEditor({ value: "a", okText: "Save" });

    await userEvent.type(screen.getByRole("textbox"), "{End}\nb");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(onClose).toHaveBeenCalledWith("a\nb");
  });

  it("resolves null on Cancel and Escape, not on an outside click", async () => {
    /** The rendered editor. */
    const { onClose } = renderEditor({ value: "a" });

    await userEvent.keyboard("{Escape}");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onClose.mock.calls).toEqual([[null], [null]]);

    await userEvent.click(document.querySelector(".MuiBackdrop-root")!);
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("blocks OK and shows the validate message", async () => {
    /** Rejects empty text. */
    const validate = (text: string) => (text.trim() ? null : "Required");
    /** The rendered editor. */
    const { onClose } = renderEditor({ value: "", validate });

    expect(screen.queryByText("Required")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Ok" }));

    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByText("Required")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription("Required");
    expect(screen.getByRole("button", { name: "Ok" })).toBeDisabled();

    await userEvent.type(screen.getByRole("textbox"), "x");
    expect(screen.queryByText("Required")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Ok" }));
    expect(onClose).toHaveBeenCalledWith("x");
  });

  it("fills the screen on extra-small screens, or as asked", () => {
    setSmallScreen(true);
    /** The rendered editor. */
    const { unmount } = renderEditor({ value: "" });
    expect(document.querySelector(".MuiDialog-paperFullScreen")).not.toBeNull();
    unmount();

    setSmallScreen(false);
    renderEditor({ value: "", fullScreen: true });
    expect(document.querySelector(".MuiDialog-paperFullScreen")).not.toBeNull();
  });

  it("is not full screen on larger screens", () => {
    setSmallScreen(false);
    renderEditor({ value: "" });

    expect(document.querySelector(".MuiDialog-paperFullScreen")).toBeNull();
  });

  it("passes other props and the ref to the root", () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    /** Close callback. */
    const onClose = vi.fn(async () => {});
    renderWithProviders(
      <EditorDialog
        className="mine"
        container={undefined}
        id="dialog"
        onClose={onClose}
        open
        payload={{ value: "text" }}
        ref={ref}
      />
    );

    /** The root of the dialog. */
    const root = document.getElementById("dialog");
    expect(root).toHaveClass(editorDialogClasses.root, "mine");
    expect(ref.current).toBe(root);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <EditorDialog
        classes={{ root: "mine", title: "other" }}
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ value: "text" }}
      />
    );

    expect(document.querySelector(`.${editorDialogClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${editorDialogClasses.title}`)).toHaveClass(
      "other"
    );
  });
});

describe("EditorDialog theming", () => {
  it("reads default options from the theme", () => {
    renderWithProviders(
      <EditorDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ value: "a = 1", msg: "Config" }}
      />,
      {
        theme: createTheme({
          components: {
            [editorDialogName]: { defaultProps: { okText: "Save" } },
          },
        }),
      }
    );

    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("prefers the payload to the theme's defaults", () => {
    renderWithProviders(
      <EditorDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ value: "a = 1", okText: "Apply" }}
      />,
      {
        theme: createTheme({
          components: {
            [editorDialogName]: { defaultProps: { okText: "Save" } },
          },
        }),
      }
    );

    expect(screen.getByRole("button", { name: "Apply" })).toBeInTheDocument();
  });

  it("names its parts with its classes", () => {
    renderWithProviders(
      <EditorDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ value: "a = 1", msg: "Config" }}
      />
    );

    expect(
      document.querySelector(`.${editorDialogClasses.root}`)
    ).toBeInTheDocument();
    expect(screen.getByText("Config")).toHaveClass(editorDialogClasses.message);
    expect(screen.getByRole("button", { name: "Ok" })).toHaveClass(
      editorDialogClasses.okButton
    );
  });

  it("marks the root when it fills the screen", () => {
    renderEditor({ value: "", fullScreen: true });

    expect(document.querySelector(`.${editorDialogClasses.root}`)).toHaveClass(
      editorDialogClasses.fullScreen
    );
  });

  it("applies the theme's style overrides", () => {
    renderWithProviders(
      <EditorDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ value: "a = 1", msg: "Config" }}
      />,
      {
        theme: createTheme({
          components: {
            [editorDialogName]: {
              styleOverrides: { okButton: { textTransform: "none" } },
            },
          },
        }),
      }
    );

    expect(screen.getByRole("button", { name: "Ok" })).toHaveStyle({
      textTransform: "none",
    });
  });
});

describe("EditorDialog accessibility", () => {
  // jsdom has no layout, so every element is 0x0 and axe takes the title inside
  // the dialog's scrolling paper for clipped, failing label-title-only.
  beforeEach(() => {
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
      DOMRect.fromRect({ width: 100, height: 100 })
    );
  });
  afterEach(() => vi.restoreAllMocks());

  it("has no violations", async () => {
    renderEditor({ value: "a = 1", msg: "Edit the file", title: "Config" });

    await expectNoA11yViolations();
  });

  it("has no violations with a validation error", async () => {
    renderEditor({
      value: "",
      /**
       * Rejects every text.
       *
       * @returns The error.
       */
      validate: () => "Required",
    });
    await userEvent.click(screen.getByRole("button", { name: "Ok" }));

    await expectNoA11yViolations();
  });
});
