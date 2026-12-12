import { createTheme, Theme, ThemeProvider } from "@mui/material/styles";
import { OptionsObject, SnackbarProvider, useSnackbar } from "notistack";
import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  renderHook,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import NotiAlert from "./NotiAlert";
import notiAlertClasses from "./notiAlertClasses";

/**
 * Renders notistack with NotiAlert as the content of every variant.
 *
 * @param theme - The theme to render in.
 * @returns The function that queues a notification.
 */
const renderSnackbar = (theme: Theme = createTheme()) => {
  /**
   * Provides the theme and notistack.
   *
   * @param props - The children.
   * @returns The children inside both providers.
   */
  const wrapper = (props: PropsWithChildren) => (
    <ThemeProvider theme={theme}>
      <SnackbarProvider
        Components={{
          default: NotiAlert,
          error: NotiAlert,
          info: NotiAlert,
          success: NotiAlert,
          warning: NotiAlert,
        }}
      >
        {props.children}
      </SnackbarProvider>
    </ThemeProvider>
  );
  /** The rendered hook. */
  const { result } = renderHook(() => useSnackbar(), { wrapper });

  return (message: string, options?: OptionsObject) => {
    /** The new notification's key. */
    let key: ReturnType<typeof result.current.enqueueSnackbar> | undefined;
    act(() => {
      key = result.current.enqueueSnackbar(message, options);
    });
    return key;
  };
};

describe("NotiAlert", () => {
  it("shows the message in an alert with the classes", async () => {
    /** Queues a notification. */
    const enqueue = renderSnackbar();

    enqueue("Device saved");

    /** The alert. */
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Device saved");
    expect(alert).toHaveClass(notiAlertClasses.content);
    expect(alert.closest(`.${notiAlertClasses.root}`)).not.toBeNull();
  });

  it.each([
    ["default", "Info"],
    ["info", "Info"],
    ["success", "Success"],
    ["warning", "Warning"],
    ["error", "Error"],
  ] as const)("shows variant %s as %s", async (variant, severity) => {
    /** Queues a notification. */
    const enqueue = renderSnackbar();

    enqueue("Message", { variant });

    expect(await screen.findByRole("alert")).toHaveClass(
      `MuiAlert-color${severity}`
    );
  });

  it("closes from the dismiss button", async () => {
    /** Queues a notification. */
    const enqueue = renderSnackbar();
    enqueue("Closing", { persist: true });

    await userEvent.click(
      await screen.findByRole("button", { name: "Dismiss notification" })
    );

    await waitFor(() => expect(screen.queryByText("Closing")).toBeNull());
  });

  it("renders an action beside the dismiss button", async () => {
    /** Queues a notification. */
    const enqueue = renderSnackbar();

    enqueue("With action", {
      action: (
        <button className="undo" type="button">
          Undo
        </button>
      ),
    });

    /** The action. */
    const undo = await screen.findByRole("button", { name: "Undo" });
    expect(undo.parentElement).toHaveClass(notiAlertClasses.actions);
    expect(
      screen.getByRole("button", { name: "Dismiss notification" })
    ).toHaveClass(notiAlertClasses.closeButton);
  });

  it("calls a function action with the notification's key", async () => {
    /** Builds the action. */
    const action = vi.fn(() => <button type="button">Retry</button>);
    /** Queues a notification. */
    const enqueue = renderSnackbar();

    /** The notification's key. */
    const key = enqueue("With action", { action });

    expect(
      await screen.findByRole("button", { name: "Retry" })
    ).toBeInTheDocument();
    expect(action).toHaveBeenCalledWith(key);
  });

  it("reads style overrides from the theme", async () => {
    /** Queues a notification. */
    const enqueue = renderSnackbar(
      createTheme({
        components: {
          ForestNotiAlert: {
            styleOverrides: { root: { marginTop: "7px" } },
          },
        },
      })
    );

    enqueue("Themed");

    expect(
      (await screen.findByRole("alert")).closest(`.${notiAlertClasses.root}`)
    ).toHaveStyle({ marginTop: "7px" });
  });

  it("has no accessibility violations", async () => {
    /** Queues a notification. */
    const enqueue = renderSnackbar();

    enqueue("Device saved", { variant: "success" });
    await screen.findByRole("alert");

    await expectNoA11yViolations();
  });

  it("adds classes to its slots", async () => {
    renderSnackbar(
      createTheme({
        components: {
          ForestNotiAlert: {
            defaultProps: { classes: { root: "mine", content: "other" } },
          },
        },
      })
    )("Saved");
    await screen.findByRole("alert");

    expect(document.querySelector(`.${notiAlertClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${notiAlertClasses.content}`)).toHaveClass(
      "other"
    );
  });
});
