import { PropsWithChildren, ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { DialogProps, DialogsProvider, useDialogs } from "../src";
import { act, renderHook, screen, userEvent, waitFor } from "./utils/render";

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

  describe("confirm with state", () => {
    /**
     * Opens a confirmation with a checkbox held in the dialog's state.
     *
     * @param onClose - Called before the dialog closes.
     * @returns The pending confirmation.
     */
    const confirmWithCheckbox = (
      onClose?: (result: { deleteFiles: boolean } | null) => Promise<void>
    ) =>
      dialogs.confirm(
        ({ state, setState }) => (
          <label>
            <input
              checked={state.deleteFiles}
              onChange={(event) =>
                setState({ deleteFiles: event.target.checked })
              }
              type="checkbox"
            />
            Also delete its files
          </label>
        ),
        { initialState: { deleteFiles: false }, okText: "Delete", onClose }
      );

    it("re-renders the message as its state changes", async () => {
      renderDialogs();
      void confirmWithCheckbox();
      /** The checkbox in the message. */
      const checkbox = await screen.findByRole("checkbox", {
        name: "Also delete its files",
      });

      await userEvent.click(checkbox);

      expect(checkbox).toBeChecked();
    });

    it("resolves to the state when confirmed", async () => {
      renderDialogs();
      /** The pending confirmation. */
      const result = confirmWithCheckbox();

      await userEvent.click(await screen.findByRole("checkbox"));
      await userEvent.click(screen.getByRole("button", { name: "Delete" }));

      await expect(result).resolves.toEqual({ deleteFiles: true });
    });

    it("passes the state to onClose", async () => {
      renderDialogs();
      /** Called before the dialog closes. */
      const onClose = vi.fn(async () => {});
      /** The pending confirmation. */
      const result = confirmWithCheckbox(onClose);

      await userEvent.click(await screen.findByRole("checkbox"));
      await userEvent.click(screen.getByRole("button", { name: "Delete" }));
      await result;

      expect(onClose).toHaveBeenCalledWith({ deleteFiles: true });
    });

    it("resolves to the initial state when confirmed untouched", async () => {
      renderDialogs();
      /** The pending confirmation. */
      const result = confirmWithCheckbox();

      await userEvent.click(
        await screen.findByRole("button", { name: "Delete" })
      );

      await expect(result).resolves.toEqual({ deleteFiles: false });
    });

    it("resolves to null when cancelled", async () => {
      renderDialogs();
      /** The pending confirmation. */
      const result = confirmWithCheckbox();

      await userEvent.click(await screen.findByRole("checkbox"));
      await userEvent.click(screen.getByRole("button", { name: "Cancel" }));

      await expect(result).resolves.toBeNull();
    });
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

  it("progress runs the task, follows its reports and resolves its result", async () => {
    renderDialogs();
    /** Lets the test step the task. */
    let step!: () => void;
    /** The pending task. */
    const result = dialogs.progress(
      async (report) => {
        await new Promise<void>((resolve) => (step = resolve));
        report(40);
        await new Promise<void>((resolve) => (step = resolve));
        return "uploaded";
      },
      { title: "Uploading" }
    );

    /** The indicator. */
    const progress = await screen.findByRole("progressbar", {
      name: "Uploading",
    });
    expect(progress).not.toHaveAttribute("aria-valuenow");

    act(() => step());
    await waitFor(() =>
      expect(screen.getByRole("progressbar")).toHaveAttribute(
        "aria-valuenow",
        "40"
      )
    );

    act(() => step());
    await expect(result).resolves.toBe("uploaded");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("progress starts determinate at 0 with the variant", async () => {
    renderDialogs();
    void dialogs.progress(() => new Promise(() => {}), {
      variant: "determinate",
    });

    expect(await screen.findByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "0"
    );
  });

  it("progress cancel aborts the signal and resolves null at once", async () => {
    renderDialogs();
    /** The task's signal. */
    let signal!: AbortSignal;
    /** The pending task, which never ends by itself. */
    const result = dialogs.progress(
      (_, taskSignal) => {
        signal = taskSignal;
        return new Promise(() => {});
      },
      { cancellable: true }
    );

    await userEvent.click(
      await screen.findByRole("button", { name: "Cancel" })
    );

    await expect(result).resolves.toBeNull();
    expect(signal.aborted).toBe(true);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("progress ignores the task's outcome after a cancel", async () => {
    renderDialogs();
    /** Ends the task. */
    let fail!: (error: Error) => void;
    /** The pending task. */
    const result = dialogs.progress(
      () => new Promise((_, reject) => (fail = reject)),
      { cancellable: true }
    );

    await userEvent.click(
      await screen.findByRole("button", { name: "Cancel" })
    );
    fail(new Error("late"));

    await expect(result).resolves.toBeNull();
  });

  it("progress rejects with the task's error and closes", async () => {
    renderDialogs();
    /** The pending task. */
    const result = dialogs.progress(async () => {
      throw new Error("upload failed");
    });

    await expect(result).rejects.toThrow("upload failed");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("progress uses the Progress slot", async () => {
    renderDialogs({
      slots: {
        /**
         * A custom progress dialog.
         *
         * @param props - Its props.
         * @param props.value - The progress.
         * @returns The dialog.
         */
        Progress: ({ value }: { value?: number }) => (
          <p>custom {value ?? "spinning"}</p>
        ),
      },
    });
    void dialogs.progress(() => new Promise(() => {}));

    expect(await screen.findByText("custom spinning")).toBeInTheDocument();
  });

  it("edit resolves the edited text, or null on cancel", async () => {
    renderDialogs();
    /** The pending edit. */
    const saved = dialogs.edit("a = 1", { title: "Config", okText: "Save" });

    await userEvent.type(
      await screen.findByRole("textbox", { name: "Config" }),
      "0"
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await expect(saved).resolves.toBe("a = 10");

    /** The cancelled edit. */
    const cancelled = dialogs.edit("a = 1");
    await userEvent.click(
      await screen.findByRole("button", { name: "Cancel" })
    );
    await expect(cancelled).resolves.toBeNull();
  });

  it("edit uses the Editor slot", async () => {
    renderDialogs({
      slots: {
        /**
         * A custom editor dialog that saves an upper-cased value.
         *
         * @param props - Its props.
         * @param props.payload - The dialog's options and value.
         * @param props.onClose - Closes the dialog with a result.
         * @returns The dialog.
         */
        Editor: ({
          payload,
          onClose,
        }: DialogProps<{ value: string }, string | null>) => (
          <button
            onClick={() => void onClose(payload.value.toUpperCase())}
            type="button"
          >
            custom {payload.value}
          </button>
        ),
      },
    });
    /** The pending edit. */
    const saved = dialogs.edit("a = 1");

    await userEvent.click(
      await screen.findByRole("button", { name: "custom a = 1" })
    );
    await expect(saved).resolves.toBe("A = 1");
  });
});
