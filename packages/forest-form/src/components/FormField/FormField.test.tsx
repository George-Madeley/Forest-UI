import { infoLabelClasses } from "@forest/ui/components/InfoLabel";
import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderWithProviders, screen } from "../../../tests/utils/render";
import FormField, { getFieldIds, hasHelperText } from "./FormField";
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

  it("leaves out the InfoLabel with disableLabel", async () => {
    /** The render result. */
    const { container } = renderWithProviders(
      <FormField
        disableLabel
        helperText="Help"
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
