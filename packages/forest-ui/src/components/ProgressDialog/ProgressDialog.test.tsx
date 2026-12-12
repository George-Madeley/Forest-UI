import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import ProgressDialog, {
  ProgressStore,
  ProgressTaskDialog,
} from "./ProgressDialog";
import progressDialogClasses, {
  progressDialogName,
} from "./progressDialogClasses";

describe("ProgressDialog", () => {
  it("spins without a value, labelled by the title", () => {
    renderWithProviders(<ProgressDialog open title="Uploading" />);

    /** The indicator. */
    const progress = screen.getByRole("progressbar", { name: "Uploading" });
    expect(progress).not.toHaveAttribute("aria-valuenow");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("defaults the title", () => {
    renderWithProviders(<ProgressDialog open />);

    expect(
      screen.getByRole("heading", { name: "Please wait" })
    ).toBeInTheDocument();
  });

  it.each(["circular", "linear"] as const)(
    "shows the %s value and percentage",
    (progress) => {
      renderWithProviders(
        <ProgressDialog msg="Sending" open progress={progress} value={42.6} />
      );

      expect(screen.getByRole("progressbar")).toHaveAttribute(
        "aria-valuenow",
        "43"
      );
      expect(screen.getByRole("progressbar")).toHaveAccessibleDescription(
        "Sending"
      );
      expect(screen.getByText("43%")).toBeInTheDocument();
    }
  );

  it("is determinate at 0 with the variant and no value, and clamps values", () => {
    /** The rendered dialog. */
    const { rerender } = renderWithProviders(
      <ProgressDialog open variant="determinate" />
    );
    expect(screen.getByText("0%")).toBeInTheDocument();

    rerender(<ProgressDialog open value={140} />);
    expect(screen.getByText("100%")).toBeInTheDocument();

    rerender(<ProgressDialog open value={40} variant="indeterminate" />);
    expect(screen.queryByText("40%")).not.toBeInTheDocument();
  });

  it("cancels with the button and Escape", async () => {
    /** Cancel spy. */
    const onCancel = vi.fn();
    renderWithProviders(
      <ProgressDialog cancelText="Stop" onCancel={onCancel} open />
    );

    await userEvent.click(screen.getByRole("button", { name: "Stop" }));
    await userEvent.keyboard("{Escape}");

    expect(onCancel).toHaveBeenCalledTimes(2);
  });

  it("can't be dismissed without onCancel", async () => {
    renderWithProviders(<ProgressDialog open />);

    await userEvent.keyboard("{Escape}");

    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("passes other props and the ref to the root", () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    renderWithProviders(
      <ProgressDialog className="mine" id="dialog" open ref={ref} />
    );

    /** The root of the dialog. */
    const root = document.getElementById("dialog");
    expect(root).toHaveClass(progressDialogClasses.root, "mine");
    expect(ref.current).toBe(root);
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <ProgressDialog classes={{ root: "mine", title: "other" }} open />
    );

    expect(
      document.querySelector(`.${progressDialogClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${progressDialogClasses.title}`)
    ).toHaveClass("other");
  });
});

describe("ProgressTaskDialog", () => {
  it("follows the store and cancels", async () => {
    /** The listeners of the store. */
    const listeners = new Set<() => void>();
    /** The reported value. */
    let value: number | undefined;
    /** A store the test reports to. */
    const store: ProgressStore = {
      /**
       * Gives the reported value.
       *
       * @returns The value.
       */
      get: () => value,
      /**
       * Adds a listener.
       *
       * @param listener - The dialog's listener.
       * @returns Removes it.
       */
      subscribe: (listener) => {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },
    };
    /** Cancel spy. */
    const cancel = vi.fn();
    renderWithProviders(
      <ProgressTaskDialog
        container={undefined}
        onClose={async () => {}}
        open
        payload={{ store, cancel, title: "Uploading" }}
      />
    );
    expect(screen.getByRole("progressbar")).not.toHaveAttribute(
      "aria-valuenow"
    );

    act(() => {
      value = 30;
      listeners.forEach((listener) => listener());
    });
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "30"
    );

    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(cancel).toHaveBeenCalledOnce();
  });
});

describe("ProgressDialog theming", () => {
  it("reads default options from the theme", () => {
    renderWithProviders(
      <ProgressDialog msg="Uploading" onCancel={vi.fn()} open value={50} />,
      {
        theme: createTheme({
          components: {
            [progressDialogName]: { defaultProps: { cancelText: "Stop" } },
          },
        }),
      }
    );

    expect(screen.getByRole("button", { name: "Stop" })).toBeInTheDocument();
  });

  it("names its parts with its classes", () => {
    renderWithProviders(
      <ProgressDialog msg="Uploading" onCancel={vi.fn()} open value={50} />
    );

    expect(
      document.querySelector(`.${progressDialogClasses.root}`)
    ).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveClass(
      progressDialogClasses.indicator
    );
    expect(screen.getByText("50%")).toHaveClass(progressDialogClasses.label);
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveClass(
      progressDialogClasses.cancelButton
    );
  });

  it("marks the root with the indicator and the caller's class", () => {
    renderWithProviders(
      <ProgressDialog className="my-progress" open progress="linear" />
    );

    /** The root of the dialog. */
    const root = document.querySelector(`.${progressDialogClasses.root}`);
    expect(root).toHaveClass(progressDialogClasses.linear, "my-progress");
    expect(root).not.toHaveClass(progressDialogClasses.circular);
  });

  it("applies the theme's style overrides", () => {
    renderWithProviders(
      <ProgressDialog msg="Uploading" onCancel={vi.fn()} open value={50} />,
      {
        theme: createTheme({
          components: {
            [progressDialogName]: {
              styleOverrides: { cancelButton: { textTransform: "none" } },
            },
          },
        }),
      }
    );

    expect(screen.getByRole("button", { name: "Cancel" })).toHaveStyle({
      textTransform: "none",
    });
  });
});

describe("ProgressDialog accessibility", () => {
  it("has no violations while indeterminate", async () => {
    renderWithProviders(<ProgressDialog msg="Counting records" open />);

    await expectNoA11yViolations();
  });

  it("has no violations while determinate", async () => {
    renderWithProviders(<ProgressDialog open progress="linear" value={50} />);

    await expectNoA11yViolations();
  });

  it("has no violations when cancellable", async () => {
    renderWithProviders(<ProgressDialog onCancel={() => {}} open value={10} />);

    await expectNoA11yViolations();
  });
});
