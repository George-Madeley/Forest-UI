import { infoLabelClasses } from "@forest/ui/components/InfoLabel";
import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import { formGutterClasses } from "../FormGutter";
import FormField, {
  getFieldIds,
  hasHelperText,
  highlightDuration,
  revealField,
} from "./FormField";
import formFieldClasses, {
  formFieldName,
  getFormFieldUtilityClass,
} from "./formFieldClasses";

describe("getFieldIds", () => {
  it("derives the parts' ids from the field's", () => {
    expect(getFieldIds("wifi_ssid")).toEqual({
      inputId: "wifi_ssid-input",
      labelId: "wifi_ssid-label",
      helperTextId: "wifi_ssid-helper-text",
      severityId: "wifi_ssid-severity",
    });
  });
});

describe("hasHelperText", () => {
  it.each([undefined, null, false, ""])("is false for %j", (text) => {
    expect(hasHelperText(text)).toBe(false);
  });

  it.each(["Text", 0, <b key="b">Text</b>])("is true for %j", (text) => {
    expect(hasHelperText(text)).toBe(true);
  });
});

describe("FormField", () => {
  it("labels the input and describes it with the helper text", async () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormField
        helperText="Shown on the network"
        id="host"
        info={null}
        label="Hostname"
      >
        <input aria-describedby="host-helper-text" id="host-input" />
      </FormField>
    );

    expect(
      screen.getByRole("textbox", { name: "Hostname" })
    ).toHaveAccessibleDescription("Shown on the network");
    expect(container.querySelector("#host")).toHaveClass(formFieldClasses.root);
    expect(screen.getByText("Hostname")).toHaveClass(formFieldClasses.label);
    await expectNoA11yViolations(container);
  });

  it("shows an info button for info", async () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormField id="host" info="Shown on the network" label="Hostname">
        <input id="host-input" />
      </FormField>
    );

    expect(
      screen.getByRole("button", { name: "Show information" })
    ).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("leaves out the InfoLabel with hideInfo", async () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormField
        helperText="Help"
        hideInfo
        id="host"
        info={null}
        label="Hostname"
      >
        <input aria-label="Hostname" id="host-input" />
      </FormField>
    );

    expect(
      container.querySelector(`.${infoLabelClasses.root}`)
    ).not.toBeInTheDocument();
    expect(screen.getByText("Help")).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("leaves out an empty helper text", () => {
    renderWithProviders(
      <FormField helperText="" id="host" info={null} label="Hostname">
        <input id="host-input" />
      </FormField>
    );

    expect(document.getElementById("host-helper-text")).toBeNull();
  });

  it("colours the field and its helper text with the severity", async () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormField
        containedHelperText
        helperText="Will restart"
        id="host"
        info={null}
        label="Hostname"
        severity="warning"
      >
        <input aria-describedby="host-helper-text" id="host-input" />
      </FormField>
    );

    expect(container.querySelector("#host")).toHaveClass(
      formFieldClasses.severityWarning
    );
    expect(screen.getByText("Will restart")).toHaveClass(
      "ForestFormHelperText-severityWarning",
      "ForestFormHelperText-contained"
    );
    await expectNoA11yViolations(container);
  });

  it("passes the ref, classes, className and sx to the root", () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    /** The render result. */
    const { container } = renderWithProviders(
      <FormField
        className="extra"
        classes={{ root: "mine" }}
        id="host"
        info={null}
        ref={ref}
        sx={{ m: 2 }}
      >
        <input aria-label="Host" id="host-input" />
      </FormField>
    );

    expect(ref.current).toBe(container.querySelector("#host"));
    expect(ref.current).toHaveClass("mine", "extra");
  });

  it("lines the label up with the middle of the field by default", () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormField id="host" info={null} label="Hostname">
        <input id="host-input" />
      </FormField>
    );

    expect(container.querySelector("#host")).toHaveClass(
      formFieldClasses.labelAlignCenter
    );
    expect(container.querySelector("#host-input")?.parentElement).toHaveClass(
      formFieldClasses.input
    );
  });

  it("lines the label up with the top of the field", () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormField id="host" info={null} label="Hostname" labelAlign="start">
        <input id="host-input" />
      </FormField>
    );

    expect(container.querySelector("#host")).toHaveClass(
      formFieldClasses.labelAlignStart
    );
  });

  it("passes slot props to the InfoLabel, label and helper text", async () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormField
        helperText="Shown on the network"
        id="host"
        info="Clients see this name."
        label="Hostname"
        slotProps={{
          helperText: { className: "help" },
          infoLabel: { classes: { root: "info-label" }, severity: "warning" },
          label: { className: "name", title: "Host name" },
        }}
      >
        <input aria-describedby="host-helper-text" id="host-input" />
      </FormField>
    );

    expect(screen.getByText("Shown on the network")).toHaveClass(
      "help",
      formFieldClasses.helperText
    );
    expect(screen.getByTitle("Host name")).toHaveClass(
      "name",
      formFieldClasses.label
    );
    expect(container.querySelector(".info-label")).toBeInTheDocument();
    expect(screen.getByTestId("WarningIcon")).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormField id="host" info={null} label="Hostname">
        <input id="host-input" />
      </FormField>,
      {
        theme: createTheme({
          components: {
            [formFieldName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormFieldUtilityClass("root")).toBe(formFieldClasses.root);
  });
});

/**
 * Renders a hostname field.
 *
 * @param props - Extra `FormField` props.
 * @returns The render result.
 */
const renderHost = (props: Partial<Parameters<typeof FormField>[0]> = {}) =>
  renderWithProviders(
    <FormField
      id="host"
      info="The device's name on the network."
      label="Hostname"
      {...props}
    >
      <input id="host-input" />
    </FormField>
  );

describe("FormField deep links", () => {
  /** Records the scrolls. */
  const scrollIntoView = vi.fn();

  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    window.history.replaceState(null, "", "/");
    scrollIntoView.mockReset();
    vi.useRealTimers();
  });

  it("reveals the field the URL's hash names on mount", () => {
    window.history.replaceState(null, "", "/#host");
    /** The render result. */
    const { container } = renderHost();
    /** The root. */
    const root = container.querySelector("#host");

    act(() => vi.advanceTimersToNextFrame());

    expect(screen.getByRole("textbox", { name: "Hostname" })).toHaveFocus();
    expect(scrollIntoView).toHaveBeenCalledWith({
      block: "center",
      behavior: "smooth",
    });
    expect(root).toHaveClass(formFieldClasses.highlighted);
    act(() => vi.advanceTimersByTime(highlightDuration));
    expect(root).not.toHaveClass(formFieldClasses.highlighted);
  });

  it("reveals the field when the hash changes to its id", () => {
    renderHost();
    expect(screen.getByRole("textbox")).not.toHaveFocus();

    act(() => {
      window.history.replaceState(null, "", "/#host");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });

    expect(screen.getByRole("textbox")).toHaveFocus();
  });

  it("reveals the field revealField names", () => {
    renderHost();

    act(() => revealField("other"));
    expect(screen.getByRole("textbox")).not.toHaveFocus();
    act(() => revealField("host"));

    expect(screen.getByRole("textbox")).toHaveFocus();
    expect(scrollIntoView).toHaveBeenCalledOnce();
  });

  it("scrolls at once under reduced motion", () => {
    renderHost();
    vi.mocked(window.matchMedia).mockReturnValueOnce({
      matches: true,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    } satisfies MediaQueryList);

    act(() => revealField("host"));

    expect(scrollIntoView).toHaveBeenCalledWith({
      block: "center",
      behavior: "auto",
    });
  });

  it("ignores deep links with disableDeepLink", () => {
    window.history.replaceState(null, "", "/#host");
    renderHost({ disableDeepLink: true });

    act(() => revealField("host"));

    expect(screen.getByRole("textbox")).not.toHaveFocus();
    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});

describe("FormField changed state", () => {
  it("marks a changed field and resets it from its button", async () => {
    /** Records the resets. */
    const onReset = vi.fn();
    /** The render result. */
    const { container } = renderHost({ dirty: true, onReset, showDirty: true });

    expect(container.querySelector("#host")).toHaveClass(
      formFieldClasses.dirty
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Reset Hostname" })
    );

    expect(onReset).toHaveBeenCalledOnce();
    expect(container.querySelector(`.${formFieldClasses.gutter}`)).toHaveClass(
      formGutterClasses.active,
      formGutterClasses.positionLeft
    );
    expect(
      screen
        .getByRole("button", { name: "Reset Hostname" })
        .closest(`.${infoLabelClasses.actions}`)
    ).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("keeps the reset button's place while the field is unchanged", async () => {
    /** The render result. */
    const { container } = renderHost({ onReset: vi.fn(), showDirty: true });

    expect(container.querySelector("#host")).not.toHaveClass(
      formFieldClasses.dirty
    );
    expect(screen.queryByRole("button", { name: /Reset/ })).toBeNull();
    expect(
      container.querySelector(`.${formFieldClasses.resetSlot}`)
    ).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("shows no marker without showDirty", () => {
    /** The render result. */
    const { container } = renderHost({ dirty: true, onReset: vi.fn() });

    expect(container.querySelector("#host")).not.toHaveClass(
      formFieldClasses.dirty
    );
    expect(container.querySelector(`.${formFieldClasses.gutter}`)).toBeNull();
  });

  it("marks an error in its colour while the field is unchanged", () => {
    /** The render result. */
    const { container } = renderHost({
      gutterPosition: "right",
      severity: "error",
      showDirty: true,
    });

    expect(container.querySelector(`.${formFieldClasses.gutter}`)).toHaveClass(
      formGutterClasses.active,
      formGutterClasses.severityError,
      formGutterClasses.positionRight
    );
  });

  it("leaves out the reset button with hideReset", () => {
    /** The render result. */
    const { container } = renderHost({
      dirty: true,
      hideReset: true,
      onReset: vi.fn(),
      showDirty: true,
    });

    expect(screen.queryByRole("button", { name: /Reset/ })).toBeNull();
    expect(
      container.querySelector(`.${formFieldClasses.resetSlot}`)
    ).toBeNull();
    expect(container.querySelector(`.${formFieldClasses.gutter}`)).toHaveClass(
      formGutterClasses.active
    );
  });

  it("shows the infoLabel's actions beside the reset button", () => {
    renderHost({
      dirty: true,
      onReset: vi.fn(),
      showDirty: true,
      slotProps: {
        infoLabel: { actions: <button type="button">Copy</button> },
      },
    });

    expect(screen.getByRole("button", { name: "Copy" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Reset Hostname" })
    ).toBeInTheDocument();
  });

  it("puts the reset button beside the input with hideInfo", async () => {
    /** The render result. */
    const { container } = renderHost({
      dirty: true,
      hideInfo: true,
      info: null,
      onReset: vi.fn(),
      showDirty: true,
    });

    expect(
      container.querySelector(
        `.${formFieldClasses.input} > .${formFieldClasses.resetSlot}`
      )
    ).toBeInTheDocument();
    expect(
      container.querySelector(`.${formFieldClasses.control} > #host-input`)
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
  });

  it("names the reset button from slotProps.reset", () => {
    renderHost({
      dirty: true,
      hideInfo: true,
      onReset: vi.fn(),
      showDirty: true,
      slotProps: { reset: { "aria-label": "Réinitialiser" } },
    });

    expect(
      screen.getByRole("button", { name: "Réinitialiser" }).textContent
    ).toBe("");
  });
});
