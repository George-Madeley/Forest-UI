import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { renderForm } from "../../../tests/utils/form";
import {
  act,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import { formFieldClasses } from "../FormField";
import FormTextField from "./FormTextField";
import formTextFieldClasses, {
  formTextFieldName,
  getFormTextFieldUtilityClass,
} from "./formTextFieldClasses";

/** The form's values. */
interface Values {
  /** The device's name. */
  hostname: string;
}

describe("FormTextField", () => {
  it("binds the field in an InfoLabel with a helper text", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormTextField
          control={control}
          helperText="Shown on the network"
          info="The device's name"
          label="Hostname"
          name="hostname"
          onChange={onChange}
        />
      ),
      { defaultValues: { hostname: "forest" } }
    );
    /** The input. */
    const input = screen.getByRole("textbox", { name: "Hostname" });

    expect(input).toHaveValue("forest");
    expect(input).toHaveAccessibleDescription("Shown on the network");
    expect(container.querySelector("#hostname")).toHaveClass(
      formTextFieldClasses.root
    );
    expect(screen.getByText("Shown on the network")).toHaveClass(
      "ForestFormHelperText-contained"
    );
    expect(container.querySelector(".MuiTextField-root")).toHaveClass(
      "MuiFormControl-fullWidth"
    );

    await userEvent.type(input, "-1");

    expect(form().getValues("hostname")).toBe("forest-1");
    expect(onChange).toHaveBeenCalled();
    await expectNoA11yViolations(container);
  });

  it("shows a validation error", async () => {
    /** The render result and the form. */
    const { container, form } = renderForm<Values>(
      (control) => (
        <FormTextField
          control={control}
          info={null}
          label="Hostname"
          name="hostname"
          rules={{ required: "Enter a hostname" }}
        />
      ),
      { defaultValues: { hostname: "" } }
    );

    await act(() => form().trigger());
    /** The input. */
    const input = screen.getByRole("textbox", { name: "Hostname" });

    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Enter a hostname");
    await expectNoA11yViolations(container);
  });

  it("marks the field touched on blur and calls onBlur", async () => {
    /** Records the blurs. */
    const onBlur = vi.fn();
    /** The render result and the form. */
    const { form } = renderForm<Values>(
      (control) => (
        <FormTextField
          control={control}
          info={null}
          label="Hostname"
          name="hostname"
          onBlur={onBlur}
        />
      ),
      { defaultValues: { hostname: "" } }
    );

    await userEvent.click(screen.getByRole("textbox", { name: "Hostname" }));
    await userEvent.tab();

    expect(form().getFieldState("hostname").isTouched).toBe(true);
    expect(onBlur).toHaveBeenCalled();
  });

  it("splits slotProps between the field's parts and the TextField", () => {
    renderForm<Values>(
      (control) => (
        <FormTextField
          control={control}
          helperText="Shown on the network"
          info="Clients see this name."
          label="Hostname"
          name="hostname"
          slotProps={{
            helperText: { className: "help" },
            htmlInput: { maxLength: 63 },
            infoLabel: { variant: "tooltip" },
          }}
        />
      ),
      { defaultValues: { hostname: "" } }
    );

    expect(screen.getByRole("textbox", { name: "Hostname" })).toHaveAttribute(
      "maxLength",
      "63"
    );
    expect(screen.getByText("Shown on the network")).toHaveClass("help");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("focuses the input from react-hook-form's setFocus", async () => {
    /** The render result and the form. */
    const { form } = renderForm<Values>(
      (control) => (
        <FormTextField
          control={control}
          info={null}
          label="Hostname"
          name="hostname"
        />
      ),
      { defaultValues: { hostname: "" } }
    );

    act(() => form().setFocus("hostname"));

    await waitFor(() =>
      expect(screen.getByRole("textbox", { name: "Hostname" })).toHaveFocus()
    );
  });

  it("shows the label itself with disableLabel", async () => {
    /** The render result. */
    const { container } = renderForm<Values>(
      (control) => (
        <FormTextField
          control={control}
          disableLabel
          info={null}
          label="Hostname"
          name="hostname"
          variant="standard"
        />
      ),
      { defaultValues: { hostname: "" } }
    );

    expect(container.querySelector(".MuiInputLabel-root")).toHaveTextContent(
      "Hostname"
    );
    expect(
      screen.getByRole("textbox", { name: "Hostname" })
    ).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("takes its value from props with disableController", async () => {
    /** Records the changes. */
    const onChange = vi.fn();
    /** The render result. */
    const { container } = renderWithProviders(
      <FormTextField
        disableController
        helperText="Only on this page"
        info={null}
        label="Note"
        name="note"
        onChange={onChange}
        severity="info"
        value="Hello"
      />
    );
    /** The input. */
    const input = screen.getByRole("textbox", { name: "Note" });

    expect(input).toHaveValue("Hello");
    expect(container.querySelector("#note")).toHaveClass(
      formFieldClasses.severityInfo
    );

    await userEvent.type(input, "!");

    expect(onChange).toHaveBeenCalledOnce();
    await expectNoA11yViolations(container);
  });

  it("passes the ref and sx to the root", () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    /** The render result. */
    const { container } = renderWithProviders(
      <FormTextField
        disableController
        info={null}
        label="Note"
        name="note"
        ref={ref}
        sx={{ m: 1 }}
      />
    );

    expect(ref.current).toBe(container.querySelector("#note"));
  });

  it("takes default props from the theme", () => {
    renderWithProviders(
      <FormTextField disableController info={null} label="Note" name="note" />,
      {
        theme: createTheme({
          components: {
            [formTextFieldName]: { defaultProps: { helperText: "Themed" } },
          },
        }),
      }
    );

    expect(screen.getByText("Themed")).toBeInTheDocument();
  });

  it("generates its utility classes", () => {
    expect(getFormTextFieldUtilityClass("root")).toBe(
      formTextFieldClasses.root
    );
  });
});
