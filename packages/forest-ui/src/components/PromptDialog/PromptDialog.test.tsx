import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import PromptDialog, { PromptDialogPayload } from "./PromptDialog";
import promptDialogClasses, { promptDialogName } from "./promptDialogClasses";

/**
 * Renders an open prompt.
 *
 * @param payload - The prompt's payload.
 * @param onClose - The close callback.
 */
const renderPrompt = (
  payload: PromptDialogPayload,
  onClose = vi.fn<(result: string | null) => Promise<void>>(async () => {})
) =>
  renderWithProviders(
    <PromptDialog
      container={undefined}
      onClose={onClose}
      open
      payload={payload}
    />
  );

describe("PromptDialog", () => {
  it("shows the message with a focused text field", () => {
    renderPrompt({ msg: "Name the device" });

    expect(screen.getByRole("dialog")).toHaveTextContent("Name the device");
    expect(screen.getByRole("textbox")).toHaveFocus();
  });

  it("defaults the title to Prompt", () => {
    renderPrompt({ msg: "Name the device" });

    expect(screen.getByRole("heading", { name: "Prompt" })).toBeInTheDocument();
  });

  it("names the text field after the message, without a trailing space", () => {
    renderPrompt({ msg: "Name the device" });

    expect(
      screen.getByRole("textbox", { name: "Name the device" })
    ).toBeInTheDocument();
    expect(screen.getByText("Name the device").textContent).toBe(
      "Name the device"
    );
  });

  it("gives stacked prompts distinct input ids", () => {
    renderWithProviders(
      <>
        <PromptDialog
          container={undefined}
          onClose={async () => {}}
          open
          payload={{ msg: "First" }}
        />
        <PromptDialog
          container={undefined}
          onClose={async () => {}}
          open
          payload={{ msg: "Second" }}
        />
      </>
    );
    /** Ids of both text fields. */
    const ids = screen
      .getAllByRole("textbox", { hidden: true })
      .map((input) => input.id);

    expect(new Set(ids).size).toBe(2);
    expect(ids).not.toContain("name");
  });

  it("uses the title and button texts from the payload", () => {
    renderPrompt({
      msg: "Name the device",
      title: "Rename",
      okText: "Save",
      cancelText: "Back",
    });

    expect(screen.getByRole("dialog", { name: "Rename" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Back" })).toBeInTheDocument();
  });

  it("closes with the typed text from the button", async () => {
    /** Close callback. */
    const onClose = vi.fn<(result: string | null) => Promise<void>>(
      async () => {}
    );
    renderPrompt({ msg: "Name the device" }, onClose);

    await userEvent.type(screen.getByRole("textbox"), "Sensor 1");
    await userEvent.click(screen.getByRole("button", { name: "Ok" }));

    expect(onClose).toHaveBeenCalledExactlyOnceWith("Sensor 1");
  });

  it("closes with the typed text on Enter", async () => {
    /** Close callback. */
    const onClose = vi.fn<(result: string | null) => Promise<void>>(
      async () => {}
    );
    renderPrompt({ msg: "Name the device" }, onClose);

    await userEvent.type(screen.getByRole("textbox"), "Sensor 1{Enter}");

    expect(onClose).toHaveBeenCalledExactlyOnceWith("Sensor 1");
  });

  it("requires some text", async () => {
    /** Close callback. */
    const onClose = vi.fn<(result: string | null) => Promise<void>>(
      async () => {}
    );
    renderPrompt({ msg: "Name the device" }, onClose);

    await userEvent.click(screen.getByRole("button", { name: "Ok" }));

    expect(screen.getByRole("textbox")).toBeRequired();
    expect(onClose).not.toHaveBeenCalled();
  });

  it("closes with null from Cancel", async () => {
    /** Close callback. */
    const onClose = vi.fn<(result: string | null) => Promise<void>>(
      async () => {}
    );
    renderPrompt({ msg: "Name the device" }, onClose);

    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onClose).toHaveBeenCalledExactlyOnceWith(null);
  });

  it("closes with null on Escape", async () => {
    /** Close callback. */
    const onClose = vi.fn<(result: string | null) => Promise<void>>(
      async () => {}
    );
    renderPrompt({ msg: "Name the device" }, onClose);

    await userEvent.keyboard("{Escape}");

    expect(onClose).toHaveBeenCalledExactlyOnceWith(null);
  });

  it("disables Ok while onClose is pending", async () => {
    /** Resolves the pending close. */
    let finish = () => {};
    renderPrompt(
      { msg: "Name the device" },
      vi.fn(
        () =>
          new Promise<void>((resolve) => {
            finish = resolve;
          })
      )
    );

    await userEvent.type(screen.getByRole("textbox"), "Sensor 1{Enter}");

    expect(screen.getByRole("button", { name: "Ok" })).toBeDisabled();
    finish();
  });

  it("starts from defaultValue and shows the placeholder", () => {
    renderPrompt({
      msg: "Name the device",
      defaultValue: "Sensor 1",
      placeholder: "Device name",
    });

    expect(screen.getByRole("textbox")).toHaveValue("Sensor 1");
    expect(screen.getByRole("textbox")).toHaveAttribute(
      "placeholder",
      "Device name"
    );
  });

  describe("validation", () => {
    /**
     * Refuses names with spaces.
     *
     * @param value - The entered name.
     * @returns The error, or `null`.
     */
    const validate = (value: string) =>
      value.includes(" ") ? "No spaces" : null;

    it("shows the error once edited and blocks Ok", async () => {
      /** Close callback. */
      const onClose = vi.fn<(result: string | null) => Promise<void>>(
        async () => {}
      );
      renderPrompt({ msg: "Name the device", validate }, onClose);

      expect(screen.queryByText("No spaces")).toBeNull();
      await userEvent.type(screen.getByRole("textbox"), "Sensor 1{Enter}");

      expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
        "No spaces"
      );
      expect(screen.getByRole("textbox")).toBeInvalid();
      expect(screen.getByRole("button", { name: "Ok" })).toBeDisabled();
      expect(onClose).not.toHaveBeenCalled();
    });

    it("clears the error once the text is valid", async () => {
      renderPrompt({ msg: "Name the device", validate });

      await userEvent.type(
        screen.getByRole("textbox"),
        "a b{Backspace}{Backspace}"
      );

      expect(screen.queryByText("No spaces")).toBeNull();
      expect(screen.getByRole("button", { name: "Ok" })).toBeEnabled();
    });
  });

  describe("onSubmit", () => {
    it("runs before closing with the text", async () => {
      /** Order of the calls. */
      const calls: string[] = [];
      renderPrompt(
        {
          msg: "Name the device",
          /**
           * Records the submission.
           *
           * @param value - The submitted text.
           */
          onSubmit: async (value) => {
            calls.push(`submit ${value}`);
          },
        },
        vi.fn(async (value) => {
          calls.push(`close ${value}`);
        })
      );

      await userEvent.type(screen.getByRole("textbox"), "Sensor 1{Enter}");

      expect(calls).toEqual(["submit Sensor 1", "close Sensor 1"]);
    });

    it("shows a spinner on Ok and disables Cancel while pending", async () => {
      /** Resolves the pending submission. */
      let finish = () => {};
      renderPrompt({
        msg: "Name the device",
        /**
         * Stays pending until `finish` is called.
         *
         * @returns The pending submission.
         */
        onSubmit: () =>
          new Promise<void>((resolve) => {
            finish = resolve;
          }),
      });

      await userEvent.type(screen.getByRole("textbox"), "Sensor 1{Enter}");

      expect(screen.getByRole("button", { name: "Ok" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
      finish();
    });

    it.each([
      ["returns", async () => "Name taken"],
      [
        "throws",
        async () => {
          throw new Error("Name taken");
        },
      ],
    ])(
      "stays open with the message when it %s one",
      async (_, onSubmit: () => Promise<string | void>) => {
        /** Close callback. */
        const onClose = vi.fn<(result: string | null) => Promise<void>>(
          async () => {}
        );
        renderPrompt({ msg: "Name the device", onSubmit }, onClose);

        await userEvent.type(screen.getByRole("textbox"), "Sensor 1{Enter}");

        expect(await screen.findByRole("alert")).toHaveTextContent(
          "Name taken"
        );
        expect(screen.getByRole("textbox")).toHaveFocus();
        expect(onClose).not.toHaveBeenCalled();

        await userEvent.type(screen.getByRole("textbox"), "0");
        expect(screen.queryByText("Name taken")).toBeNull();
      }
    );
  });

  it("has no accessibility violations", async () => {
    renderPrompt({ msg: "Name the device", title: "Rename" });

    await expectNoA11yViolations();
  });

  it("has no accessibility violations while showing an error", async () => {
    // jsdom has no layout, so axe takes the message labelling the field for
    // clipped, failing label-title-only once the error describes the field.
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
      DOMRect.fromRect({ width: 100, height: 100 })
    );
    renderPrompt({
      msg: "Name the device",
      title: "Rename",
      /**
       * Rejects every text.
       *
       * @returns The error.
       */
      validate: () => "No spaces",
    });

    await userEvent.type(screen.getByRole("textbox"), "a");

    await expectNoA11yViolations();
  });

  it("passes other props and the ref to the root", () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    /** Close callback. */
    const onClose = vi.fn(async () => {});
    renderWithProviders(
      <PromptDialog
        className="mine"
        container={undefined}
        id="dialog"
        onClose={onClose}
        open
        payload={{ msg: "Name it" }}
        ref={ref}
      />
    );

    /** The root of the dialog. */
    const root = document.getElementById("dialog");
    expect(root).toHaveClass(promptDialogClasses.root, "mine");
    expect(ref.current).toBe(root);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <PromptDialog
        classes={{ root: "mine", title: "other" }}
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Name it" }}
      />
    );

    expect(document.querySelector(`.${promptDialogClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${promptDialogClasses.title}`)).toHaveClass(
      "other"
    );
  });
});

describe("PromptDialog theming", () => {
  it("reads default options from the theme", () => {
    renderWithProviders(
      <PromptDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Your name" }}
      />,
      {
        theme: createTheme({
          components: {
            [promptDialogName]: { defaultProps: { title: "Question" } },
          },
        }),
      }
    );

    expect(
      screen.getByRole("heading", { name: "Question" })
    ).toBeInTheDocument();
  });

  it("prefers the payload to the theme's defaults", () => {
    renderWithProviders(
      <PromptDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Your name", title: "Rename" }}
      />,
      {
        theme: createTheme({
          components: {
            [promptDialogName]: { defaultProps: { title: "Question" } },
          },
        }),
      }
    );

    expect(screen.getByRole("heading", { name: "Rename" })).toBeInTheDocument();
  });

  it("names its parts with its classes", () => {
    renderWithProviders(
      <PromptDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Your name" }}
      />
    );

    expect(
      document.querySelector(`.${promptDialogClasses.root}`)
    ).toBeInTheDocument();
    expect(screen.getByText("Your name")).toHaveClass(
      promptDialogClasses.message
    );
    expect(screen.getByRole("button", { name: "Ok" })).toHaveClass(
      promptDialogClasses.okButton
    );
  });

  it("applies the theme's style overrides", () => {
    renderWithProviders(
      <PromptDialog
        container={undefined}
        onClose={vi.fn(async () => {})}
        open
        payload={{ msg: "Your name" }}
      />,
      {
        theme: createTheme({
          components: {
            [promptDialogName]: {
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
