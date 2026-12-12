import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import ConfirmDialog, { ConfirmDialogPayload } from "./ConfirmDialog";
import confirmDialogClasses, {
  confirmDialogName,
} from "./confirmDialogClasses";

/**
 * Renders an open confirmation.
 *
 * @param payload - The confirmation's payload.
 * @param onClose - The close callback.
 */
const renderConfirm = (
  payload: ConfirmDialogPayload,
  onClose = vi.fn<(result: boolean) => Promise<void>>(async () => {})
) =>
  renderWithProviders(
    <ConfirmDialog
      container={undefined}
      onClose={onClose}
      open
      payload={payload}
    />
  );

describe("ConfirmDialog", () => {
  it("shows the message under the default title and buttons", () => {
    renderConfirm({ msg: "Delete the device?" });

    expect(screen.getByRole("dialog", { name: "Confirm" })).toHaveTextContent(
      "Delete the device?"
    );
    expect(screen.getByRole("button", { name: "Ok" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
  });

  it("uses the title and button texts from the payload", () => {
    renderConfirm({
      msg: "Delete the device?",
      title: "Delete",
      okText: "Yes",
      cancelText: "No",
    });

    expect(screen.getByRole("dialog", { name: "Delete" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Yes" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "No" })).toBeInTheDocument();
  });

  it.each([
    ["Ok", true],
    ["Cancel", false],
  ])("%s closes with %s", async (button, expected) => {
    /** Close callback. */
    const onClose = vi.fn<(result: boolean) => Promise<void>>(async () => {});
    renderConfirm({ msg: "Sure?" }, onClose);

    await userEvent.click(screen.getByRole("button", { name: button }));

    expect(onClose).toHaveBeenCalledExactlyOnceWith(expected);
  });

  it("closes with false on Escape", async () => {
    /** Close callback. */
    const onClose = vi.fn<(result: boolean) => Promise<void>>(async () => {});
    renderConfirm({ msg: "Sure?" }, onClose);

    await userEvent.keyboard("{Escape}");

    expect(onClose).toHaveBeenCalledExactlyOnceWith(false);
  });

  it("focuses Cancel first, so Enter doesn't confirm by accident", () => {
    renderConfirm({ msg: "Sure?" });

    expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();
  });

  it("colours the Ok button by severity", () => {
    renderConfirm({ msg: "Sure?", severity: "error" });

    expect(screen.getByRole("button", { name: "Ok" })).toHaveClass(
      "MuiButton-colorError"
    );
  });

  it("disables the clicked button while onClose is pending", async () => {
    /** Resolves the pending close. */
    let finish = () => {};
    renderConfirm(
      { msg: "Sure?" },
      vi.fn(
        () =>
          new Promise<void>((resolve) => {
            finish = resolve;
          })
      )
    );

    await userEvent.click(screen.getByRole("button", { name: "Ok" }));

    expect(screen.getByRole("button", { name: "Ok" })).toBeDisabled();
    finish();
  });

  it("has no accessibility violations", async () => {
    renderConfirm({ msg: "Delete the device?", title: "Delete" });

    await expectNoA11yViolations();
  });

  it("passes other props and the ref to the root", () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    /** Close callback. */
    const onClose = vi.fn(async () => {});
    renderWithProviders(
      <ConfirmDialog
        className="mine"
        container={undefined}
        id="dialog"
        onClose={onClose}
        open
        payload={{ msg: "Delete?" }}
        ref={ref}
      />
    );

    /** The root of the dialog. */
    const root = document.getElementById("dialog");
    expect(root).toHaveClass(confirmDialogClasses.root, "mine");
    expect(ref.current).toBe(root);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <ConfirmDialog
        classes={{ root: "mine", title: "other" }}
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Delete?" }}
      />
    );

    expect(document.querySelector(`.${confirmDialogClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(
      document.querySelector(`.${confirmDialogClasses.title}`)
    ).toHaveClass("other");
  });
});

describe("ConfirmDialog theming", () => {
  it("reads default options from the theme", () => {
    renderWithProviders(
      <ConfirmDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Delete?" }}
      />,
      {
        theme: createTheme({
          components: {
            [confirmDialogName]: { defaultProps: { cancelText: "No" } },
          },
        }),
      }
    );

    expect(screen.getByRole("button", { name: "No" })).toBeInTheDocument();
  });

  it("prefers the payload to the theme's defaults", () => {
    renderWithProviders(
      <ConfirmDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Delete?", cancelText: "Keep" }}
      />,
      {
        theme: createTheme({
          components: {
            [confirmDialogName]: { defaultProps: { cancelText: "No" } },
          },
        }),
      }
    );

    expect(screen.getByRole("button", { name: "Keep" })).toBeInTheDocument();
  });

  it("names its parts with its classes", () => {
    renderWithProviders(
      <ConfirmDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Delete?" }}
      />
    );

    expect(
      document.querySelector(`.${confirmDialogClasses.root}`)
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveClass(
      confirmDialogClasses.cancelButton
    );
    expect(screen.getByRole("button", { name: "Ok" })).toHaveClass(
      confirmDialogClasses.okButton
    );
  });

  it("applies the theme's style overrides", () => {
    renderWithProviders(
      <ConfirmDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Delete?" }}
      />,
      {
        theme: createTheme({
          components: {
            [confirmDialogName]: {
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
