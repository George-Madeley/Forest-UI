import { createTheme, ThemeProvider } from "@mui/material/styles";
import { PropsWithChildren, useContext } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  renderHook,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import { NotiAlertProps } from "../../components/NotiAlert";
import notiContext, {
  NotiContext,
  NotiVariant,
} from "../../contexts/notiContext";
import NotiProvider, { NotiProviderProps } from "./NotiProvider";
import notiProviderClasses, { notiProviderName } from "./notiProviderClasses";

// Also typechecks the library against an app's added variant.
declare module "../../contexts/notiContext" {
  /** Adds the test's variant. */
  interface NotiVariantOverrides {
    /** A file upload's progress. */
    upload: true;
  }
}

/**
 * Shows the upload variant, without passing `ref` on.
 *
 * @param props - The notification's props.
 * @returns The message.
 */
const UploadAlert = (props: NotiAlertProps) => (
  <div data-testid="upload">{props.message}</div>
);

/** The rendered context; `current` is the latest. */
let context: { current: NotiContext };

/**
 * Renders a NotiProvider and reads its context into {@link context}.
 *
 * @param props - The provider props.
 * @param theme - The theme to render in.
 */
const renderProvider = (
  props: NotiProviderProps = {},
  theme = createTheme()
) => {
  /**
   * Provides the theme and the notifications.
   *
   * @param wrapperProps - The children.
   * @returns The children inside both providers.
   */
  const wrapper = (wrapperProps: PropsWithChildren) => (
    <ThemeProvider theme={theme}>
      <NotiProvider {...props}>{wrapperProps.children}</NotiProvider>
    </ThemeProvider>
  );
  context = renderHook(() => useContext(notiContext)!, { wrapper }).result;
};

/**
 * Shows a notification through the context.current.
 *
 * @param message - The message.
 * @param key - The notification's key.
 * @param variant - The notification's variant.
 */
const enqueue = (
  message: string,
  key: number,
  variant: NotiVariant = "info"
) => {
  act(() => context.current.enqueueNoti({ date: 0, key, message, variant }));
};

/**
 * The staging area.
 *
 * @returns The container.
 */
const container = () =>
  document.querySelector<HTMLElement>(`.${notiProviderClasses.container}`);

describe("NotiProvider", () => {
  it("renders an empty staging area until a notification is shown", () => {
    renderProvider();

    expect(container()).toBeEmptyDOMElement();

    enqueue("Hello", 1);

    expect(container()).toHaveTextContent("Hello");
    expect(
      screen.getByText("Hello").closest(`.${notiProviderClasses.snack}`)
    ).not.toBeNull();
  });

  it("makes a notification with actionArea an action area", async () => {
    /** The action area's callback. */
    const actionArea = vi.fn();
    renderProvider();

    act(() =>
      context.current.enqueueNoti({
        actionArea,
        date: 0,
        key: 3,
        message: "Open the device",
      })
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Open the device" })
    );

    expect(actionArea).toHaveBeenCalledWith(3);
  });

  it("stacks the notifications bottom left by default", () => {
    renderProvider();

    expect(container()).toHaveStyle({
      position: "fixed",
      bottom: "14px",
      left: "20px",
      flexDirection: "column-reverse",
    });
  });

  it("stacks the notifications at anchorOrigin", () => {
    renderProvider({ anchorOrigin: { vertical: "top", horizontal: "right" } });

    expect(container()).toHaveStyle({
      top: "14px",
      right: "20px",
      flexDirection: "column",
      alignItems: "flex-end",
    });
  });

  it("centres the notifications with translate", () => {
    renderProvider({ anchorOrigin: { vertical: "top", horizontal: "center" } });

    expect(container()).toHaveStyle({ left: "50%", alignItems: "center" });
  });

  it("lists the notifications on screen, then those queued, as staged", () => {
    renderProvider({ maxSnack: 1 });

    enqueue("Shown", 1);
    enqueue("Waiting", 2);

    expect(context.current.staged.map(({ message }) => message)).toEqual([
      "Shown",
      "Waiting",
    ]);
  });

  it("reads default props and style overrides from the theme", () => {
    renderProvider(
      {},
      createTheme({
        components: {
          [notiProviderName]: {
            defaultProps: { maxSnack: 1 },
            styleOverrides: { container: { marginTop: "7px" } },
          },
        },
      })
    );

    enqueue("First", 1);
    enqueue("Second", 2);

    expect(screen.queryByText("Second")).toBeNull();
    expect(container()).toHaveStyle({ marginTop: "7px" });
  });

  it("erases the committed notifications with disableCommitArea", () => {
    renderProvider({ disableCommitArea: true });

    act(() =>
      context.current.setCommitted([{ date: 0, key: 1, message: "Committed" }])
    );

    expect(context.current.committed).toEqual([]);
  });

  it("shows a variant with its component from components", () => {
    renderProvider({
      components: {
        upload: UploadAlert,
      },
    });

    enqueue("Uploading", 1, "upload");
    enqueue("Hello", 2);

    expect(screen.getByTestId("upload")).toHaveTextContent("Uploading");
    expect(screen.getByText("Hello").closest("[data-testid]")).toBeNull();
  });

  it("shows an added variant without a component as info", () => {
    renderProvider();

    enqueue("Uploading", 1, "upload");

    expect(screen.getByRole("status")).toHaveClass("MuiAlert-colorInfo");
  });

  describe("accessibility", () => {
    it("has no violations without notifications", async () => {
      renderProvider();

      await expectNoA11yViolations();
    });

    it("has no violations with a status and an alert", async () => {
      renderProvider();
      enqueue("Saved", 1);
      enqueue("Failed", 2, "error");

      expect(screen.getByRole("status")).toHaveTextContent("Saved");
      expect(screen.getByRole("alert")).toHaveTextContent("Failed");
      await expectNoA11yViolations();
    });

    it("has no violations with the drawer open", async () => {
      renderProvider();
      act(() => context.current.toggleDrawerOpen(true));
      await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());

      await expectNoA11yViolations();
    });
  });
});
