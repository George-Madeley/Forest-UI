import { PropsWithChildren, ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { DialogProps, DialogsProvider, useDialogs } from "../src";
import { renderHook, screen, userEvent, waitFor } from "./utils/render";

/** The dialog functions from the most recent render. */
let dialogs: ReturnType<typeof useDialogs>;

/**
 * Renders the hook inside a DialogsProvider that unmounts closed dialogs
 * straight away, and keeps its functions in {@link dialogs}.
 *
 * @param props - Extra provider props.
 */
const renderDialogs = (
  props: Partial<Parameters<typeof DialogsProvider>[0]> = {}
) => {
  /**
   * Provides the dialogs.
   *
   * @param wrapperProps - The children.
   * @returns The children inside the provider.
   */
  const wrapper = (wrapperProps: PropsWithChildren) => (
    <DialogsProvider unmountAfter={0} {...props}>
      {wrapperProps.children}
    </DialogsProvider>
  );
  dialogs = renderHook(() => useDialogs(), { wrapper }).result.current;
};

describe("useDialogs with DialogsProvider", () => {
  it("throws outside a DialogsProvider", () => {
    expect(() => renderHook(() => useDialogs())).toThrow(/Dialog Provider/);
  });

  it("alert shows the message and resolves when dismissed", async () => {
    renderDialogs();
    /** The pending alert. */
    const result = dialogs.alert("Saved", { title: "Done", okText: "Close" });

    expect(await screen.findByRole("dialog")).toHaveTextContent("Done");
    expect(screen.getByRole("dialog")).toHaveTextContent("Saved");

    await userEvent.click(screen.getByRole("button", { name: "Close" }));

    await expect(result).resolves.toBeUndefined();
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it.each([
    ["Delete", true],
    ["Keep", false],
  ])("confirm resolves to %s → %s", async (button, expected) => {
    renderDialogs();
    /** The pending confirmation. */
    const result = dialogs.confirm("Delete the device?", {
      okText: "Delete",
      cancelText: "Keep",
    });

    await userEvent.click(await screen.findByRole("button", { name: button }));

    await expect(result).resolves.toBe(expected);
  });

  it("prompt resolves to the typed text", async () => {
    renderDialogs();
    /** The pending prompt. */
    const result = dialogs.prompt("Name the device");

    await userEvent.type(await screen.findByRole("textbox"), "Sensor 1");
    await userEvent.click(screen.getByRole("button", { name: "Ok" }));

    await expect(result).resolves.toBe("Sensor 1");
  });

  it("prompt resolves to null when cancelled", async () => {
    renderDialogs();
    /** The pending prompt. */
    const result = dialogs.prompt("Name the device");

    await userEvent.click(
      await screen.findByRole("button", { name: "Cancel" })
    );

    await expect(result).resolves.toBeNull();
  });

  it("awaits onClose with the result before resolving", async () => {
    renderDialogs();
    /** Calls in order. */
    const order: string[] = [];
    /** onClose that records when it runs. */
    const onClose = vi.fn(async (result: boolean) => {
      order.push(`onClose ${result}`);
    });
    /** The pending confirmation. */
    const result = dialogs
      .confirm("Sure?", { onClose })
      .then((value) => order.push(`resolved ${value}`));

    await userEvent.click(await screen.findByRole("button", { name: "Ok" }));
    await result;

    expect(order).toEqual(["onClose true", "resolved true"]);
  });

  it("opens a custom dialog with its payload and closes it from outside", async () => {
    /**
     * Dialog that shows its payload.
     *
     * @param props - The dialog props.
     * @returns The dialog.
     */
    function Custom(props: DialogProps<{ text: string }, number>) {
      return props.open ? <div role="dialog">{props.payload.text}</div> : null;
    }
    renderDialogs();
    /** The pending custom dialog. */
    const dialog = dialogs.open(Custom, { text: "Custom content" });

    expect(await screen.findByRole("dialog")).toHaveTextContent(
      "Custom content"
    );

    await dialogs.close(dialog, 7);

    await expect(dialog).resolves.toBe(7);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("stacks dialogs opened together", async () => {
    renderDialogs();

    dialogs.alert("First");
    dialogs.alert("Second");

    await waitFor(() =>
      expect(screen.getAllByRole("dialog", { hidden: true })).toHaveLength(2)
    );
    expect(screen.getByRole("dialog")).toHaveTextContent("Second");
  });

  it("uses dialogs passed through slots", async () => {
    /**
     * Replacement alert dialog.
     *
     * @param props - The dialog props.
     * @returns The dialog.
     */
    function BrandedAlert(props: DialogProps<{ msg: ReactNode }>) {
      return props.open ? (
        <div role="alertdialog">Branded: {props.payload.msg}</div>
      ) : null;
    }
    renderDialogs({ slots: { Alert: BrandedAlert } });

    dialogs.alert("Hello");

    expect(await screen.findByRole("alertdialog")).toHaveTextContent(
      "Branded: Hello"
    );
  });
});
