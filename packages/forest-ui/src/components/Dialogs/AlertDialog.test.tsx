import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import AlertDialog, { AlertDialogPayload } from "./AlertDialog";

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
});
