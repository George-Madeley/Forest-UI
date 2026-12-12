import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import AlertDialog, { AlertDialogPayload } from "./AlertDialog";
import alertDialogClasses, { alertDialogName } from "./alertDialogClasses";

/**
 * Renders an open alert.
 *
 * @param payload - The alert's payload.
 * @param onClose - The close callback.
 */
const renderAlert = (
  payload: AlertDialogPayload,
  onClose = vi.fn(async () => {})
) =>
  renderWithProviders(
    <AlertDialog
      container={undefined}
      onClose={onClose}
      open
      payload={payload}
    />
  );

describe("AlertDialog", () => {
  it("shows the message under the default title and button", () => {
    renderAlert({ msg: "Saved" });

    expect(screen.getByRole("dialog", { name: "Alert" })).toHaveTextContent(
      "Saved"
    );
    expect(screen.getByRole("button", { name: "Ok" })).toBeInTheDocument();
  });

  it("uses the title and okText from the payload", () => {
    renderAlert({ msg: "Saved", title: "Done", okText: "Close" });

    expect(screen.getByRole("dialog", { name: "Done" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("closes from the button", async () => {
    /** Close callback. */
    const onClose = vi.fn(async () => {});
    renderAlert({ msg: "Saved" }, onClose);

    await userEvent.click(screen.getByRole("button", { name: "Ok" }));

    expect(onClose).toHaveBeenCalledOnce();
  });

  it("closes on Escape", async () => {
    /** Close callback. */
    const onClose = vi.fn(async () => {});
    renderAlert({ msg: "Saved" }, onClose);

    await userEvent.keyboard("{Escape}");

    expect(onClose).toHaveBeenCalledOnce();
  });

  it("disables the button while onClose is pending", async () => {
    /** Resolves the pending close. */
    let finish = () => {};
    renderAlert(
      { msg: "Saved" },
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
    renderAlert({ msg: "Saved", title: "Done" });

    await expectNoA11yViolations();
  });

  it("passes other props and the ref to the root", () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    /** Close callback. */
    const onClose = vi.fn(async () => {});
    renderWithProviders(
      <AlertDialog
        className="mine"
        container={undefined}
        id="dialog"
        onClose={onClose}
        open
        payload={{ msg: "Saved" }}
        ref={ref}
      />
    );

    /** The root of the dialog. */
    const root = document.getElementById("dialog");
    expect(root).toHaveClass(alertDialogClasses.root, "mine");
    expect(ref.current).toBe(root);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <AlertDialog
        classes={{ root: "mine", title: "other" }}
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Saved" }}
      />
    );

    expect(document.querySelector(`.${alertDialogClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${alertDialogClasses.title}`)).toHaveClass(
      "other"
    );
  });
});

describe("AlertDialog theming", () => {
  it("reads default options from the theme", () => {
    renderWithProviders(
      <AlertDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Saved" }}
      />,
      {
        theme: createTheme({
          components: {
            [alertDialogName]: { defaultProps: { okText: "Got it" } },
          },
        }),
      }
    );

    expect(screen.getByRole("button", { name: "Got it" })).toBeInTheDocument();
  });

  it("prefers the payload to the theme's defaults", () => {
    renderWithProviders(
      <AlertDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Saved", okText: "Close" }}
      />,
      {
        theme: createTheme({
          components: {
            [alertDialogName]: { defaultProps: { okText: "Got it" } },
          },
        }),
      }
    );

    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("names its parts with its classes", () => {
    renderWithProviders(
      <AlertDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Saved" }}
      />
    );

    expect(
      document.querySelector(`.${alertDialogClasses.root}`)
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Alert" })).toHaveClass(
      alertDialogClasses.title
    );
    expect(screen.getByRole("button", { name: "Ok" })).toHaveClass(
      alertDialogClasses.okButton
    );
  });

  it("applies the theme's style overrides", () => {
    renderWithProviders(
      <AlertDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Saved" }}
      />,
      {
        theme: createTheme({
          components: {
            [alertDialogName]: {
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
