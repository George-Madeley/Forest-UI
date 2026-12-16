import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import notiContext, { NotiContext } from "../../contexts/notiContext";
import NotiAlert, { getNotiSeverity } from "./NotiAlert";
import notiAlertClasses from "./notiAlertClasses";

/** The dismiss button, if shown. */
const dismissButton = () =>
  screen.queryByRole("button", { name: "Dismiss notification" });

describe("NotiAlert", () => {
  it("shows the message in a status with the classes", () => {
    renderWithProviders(
      <NotiAlert message="Device saved" notiKey={1} onClose={vi.fn()} />
    );

    /** The alert. */
    const alert = screen.getByRole("status");
    expect(alert).toHaveTextContent("Device saved");
    expect(alert).toHaveClass(notiAlertClasses.content, "MuiAlert-colorInfo");
    expect(alert.closest(`.${notiAlertClasses.root}`)).not.toBeNull();
  });

  it.each([
    ["info", "status", "Info"],
    ["success", "status", "Success"],
    ["warning", "status", "Warning"],
    ["error", "alert", "Error"],
  ] as const)("shows variant %s as a %s", (variant, role, severity) => {
    renderWithProviders(
      <NotiAlert message="Message" notiKey={1} variant={variant} />
    );

    expect(screen.getByRole(role)).toHaveClass(`MuiAlert-color${severity}`);
  });

  it("calls onClose with its key from the dismiss button", async () => {
    /** Closes the notification. */
    const onClose = vi.fn();
    renderWithProviders(
      <NotiAlert message="Closing" notiKey="k" onClose={onClose} />
    );

    await userEvent.click(dismissButton()!);

    expect(onClose).toHaveBeenCalledWith("k");
  });

  it("closes through the surrounding provider without onClose", async () => {
    /** The provider's close. */
    const closeNoti = vi.fn();
    /** A provider's context with only `closeNoti` in use. */
    const context: NotiContext = {
      closeNoti,
      committed: [],
      drawerOpen: false,
      enqueueNoti: vi.fn(),
      setCommitted: vi.fn(),
      staged: [],
      toggleDrawerOpen: vi.fn(),
    };
    renderWithProviders(
      <notiContext.Provider value={context}>
        <NotiAlert message="Closing" notiKey={7} />
      </notiContext.Provider>
    );

    await userEvent.click(dismissButton()!);

    expect(closeNoti).toHaveBeenCalledWith(7);
  });

  it("has no dismiss button with nothing to close", () => {
    renderWithProviders(<NotiAlert message="Stays" notiKey={1} />);

    expect(dismissButton()).toBeNull();
  });

  it("renders an action beside the dismiss button", () => {
    renderWithProviders(
      <NotiAlert
        action={<button type="button">Undo</button>}
        message="With action"
        notiKey={1}
        onClose={vi.fn()}
      />
    );

    expect(
      screen.getByRole("button", { name: "Undo" }).parentElement
    ).toHaveClass(notiAlertClasses.actions);
    expect(dismissButton()).toHaveClass(notiAlertClasses.closeButton);
  });

  it("calls a function action with the notification's key", () => {
    /** Builds the action. */
    const action = vi.fn(() => <button type="button">Retry</button>);
    renderWithProviders(
      <NotiAlert action={action} message="With action" notiKey={42} />
    );

    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
    expect(action).toHaveBeenCalledWith(42);
  });

  it("passes other props and the ref to the root", async () => {
    /** Ref for the root. */
    const ref = createRef<HTMLDivElement>();
    /** Click handler. */
    const onClick = vi.fn();
    renderWithProviders(
      <NotiAlert
        className="mine"
        message="Clickable"
        notiKey={1}
        onClick={onClick}
        ref={ref}
        style={{ opacity: 0.5 }}
      />
    );

    expect(ref.current).toHaveClass(notiAlertClasses.root, "mine");
    expect(ref.current).toHaveStyle({ opacity: "0.5" });
    await userEvent.click(screen.getByText("Clickable"));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("is an action area that its buttons don't trigger", async () => {
    /** The action area's callback. */
    const actionArea = vi.fn();
    /** The dismiss callback. */
    const onClose = vi.fn();
    /** The render result. */
    const { container } = renderWithProviders(
      <NotiAlert
        action={<button type="button">Undo</button>}
        actionArea={actionArea}
        message="SSID: Enter the network's name"
        notiKey={7}
        onClose={onClose}
      />
    );
    /** The action area. */
    const area = screen.getByRole("button", {
      name: "SSID: Enter the network's name",
    });

    expect(area).toHaveClass(notiAlertClasses.actionArea);
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByText("SSID: Enter the network's name"));
    expect(actionArea).toHaveBeenCalledWith(7);
    area.focus();
    await userEvent.keyboard("{Enter}");
    expect(actionArea).toHaveBeenCalledTimes(2);
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));
    await userEvent.click(dismissButton()!);

    expect(onClose).toHaveBeenCalledWith(7);
    expect(actionArea).toHaveBeenCalledTimes(2);
  });

  it("reads style overrides from the theme", () => {
    renderWithProviders(<NotiAlert message="Themed" notiKey={1} />, {
      theme: createTheme({
        components: {
          ForestNotiAlert: {
            styleOverrides: { root: { marginTop: "7px" } },
          },
        },
      }),
    });

    expect(
      screen.getByRole("status").closest(`.${notiAlertClasses.root}`)
    ).toHaveStyle({ marginTop: "7px" });
  });

  it("fills in an outlined Alert, so the page doesn't show through", () => {
    /** A theme whose Alerts are outlined by default. */
    const theme = createTheme({
      components: { MuiAlert: { defaultProps: { variant: "outlined" } } },
    });
    renderWithProviders(<NotiAlert message="Saved" notiKey={1} />, { theme });

    expect(screen.getByRole("status")).toHaveStyle({
      backgroundColor: theme.palette.background.paper,
    });
  });

  it("adds classes to its slots", () => {
    renderWithProviders(<NotiAlert message="Saved" notiKey={1} />, {
      theme: createTheme({
        components: {
          ForestNotiAlert: {
            defaultProps: { classes: { root: "mine", content: "other" } },
          },
        },
      }),
    });

    expect(document.querySelector(`.${notiAlertClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${notiAlertClasses.content}`)).toHaveClass(
      "other"
    );
  });

  describe("accessibility", () => {
    it("has no violations as a status with a dismiss button", async () => {
      renderWithProviders(
        <NotiAlert
          message="Device saved"
          notiKey={1}
          onClose={vi.fn()}
          variant="success"
        />
      );

      await expectNoA11yViolations();
    });

    it("has no violations as an alert with an action", async () => {
      renderWithProviders(
        <NotiAlert
          action={<button type="button">Retry</button>}
          message="Failed"
          notiKey={1}
          onClose={vi.fn()}
          variant="error"
        />
      );

      await expectNoA11yViolations();
    });

    it("has no violations without a dismiss button", async () => {
      renderWithProviders(<NotiAlert message="Stays" notiKey={1} />);

      await expectNoA11yViolations();
    });
  });
});

describe("getNotiSeverity", () => {
  it("keeps a built-in variant and shows the others as info", () => {
    expect(getNotiSeverity("warning")).toBe("warning");
    expect(getNotiSeverity("upload")).toBe("info");
    expect(getNotiSeverity(undefined)).toBe("info");
  });
});
